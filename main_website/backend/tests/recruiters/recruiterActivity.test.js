// A recruiter's "last active" time (User.lastActiveAt) is stamped by the auth middleware,
// at most once every few minutes, and never for candidates. Runs on the in-memory test store.
process.env.NODE_ENV = 'test';
process.env.DATABASE_URL = '';

const test = require('node:test');
const assert = require('node:assert');
const jwt = require('jsonwebtoken');
const env = require('../../src/config/env');
const { prisma, isMock } = require('../../src/infrastructure/database');
const auth = require('../../src/middleware/auth');
const { noteRecruiterActivity, TOUCH_EVERY_MS, _forgetAll } = require('../../src/modules/recruiters/recruiterActivity');

const recruiterId = 'ac0000000000000000000001';
const studentId = 'ac0000000000000000000002';
const lastActive = async (id) => (await prisma.user.findUnique({ where: { id } })).lastActiveAt;

test('runs against the mock database', () => {
  assert.strictEqual(isMock(), true);
});

test('setup: a recruiter and a candidate', async () => {
  await prisma.user.create({ data: { id: recruiterId, email: 'hr@example.com', password: 'x', role: 'RECRUITER' } });
  await prisma.user.create({ data: { id: studentId, email: 'st@example.com', password: 'x', role: 'STUDENT' } });
});

test('a signed-in recruiter request records the time, and the request goes on', async () => {
  _forgetAll();
  const token = jwt.sign({ id: recruiterId, email: 'hr@example.com', role: 'RECRUITER' }, env.JWT_SECRET);
  let passed = false;
  const res = { status() { return this; }, json() { return this; } };
  auth({ headers: { authorization: `Bearer ${token}` } }, res, () => { passed = true; });
  assert.strictEqual(passed, true);
  await new Promise((resolve) => setImmediate(resolve)); // the write is fire-and-forget
  const at = await lastActive(recruiterId);
  assert.ok(at instanceof Date && Date.now() - at.getTime() < 5000, `lastActiveAt = ${at}`);
});

test('it writes at most once per interval, then again once the interval has passed', async () => {
  _forgetAll();
  const t0 = Date.now() + 60 * 60 * 1000; // an hour on, so the first write is due
  await noteRecruiterActivity({ id: recruiterId, role: 'RECRUITER' }, t0);
  assert.strictEqual((await lastActive(recruiterId)).getTime(), t0);

  assert.strictEqual(noteRecruiterActivity({ id: recruiterId, role: 'RECRUITER' }, t0 + 60 * 1000), null, 'a minute later: skipped');
  assert.strictEqual((await lastActive(recruiterId)).getTime(), t0);

  // Another server process (no memory of this one) can't write again within the interval either.
  _forgetAll();
  await noteRecruiterActivity({ id: recruiterId, role: 'RECRUITER' }, t0 + 2 * 60 * 1000);
  assert.strictEqual((await lastActive(recruiterId)).getTime(), t0);

  // Once the stored time is older than the interval, the next request writes again.
  _forgetAll();
  await noteRecruiterActivity({ id: recruiterId, role: 'RECRUITER' }, t0 + TOUCH_EVERY_MS + 1000);
  assert.strictEqual((await lastActive(recruiterId)).getTime(), t0 + TOUCH_EVERY_MS + 1000);
});

test('candidates are not tracked', async () => {
  _forgetAll();
  assert.strictEqual(noteRecruiterActivity({ id: studentId, role: 'STUDENT' }), null);
  assert.strictEqual(await lastActive(studentId), undefined);
});
