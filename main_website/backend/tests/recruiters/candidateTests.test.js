// A recruiter sees each candidate's last skill test per skill: date, score and whether it passed.
// Runs on the in-memory test store.
process.env.NODE_ENV = 'test';
process.env.DATABASE_URL = '';

const test = require('node:test');
const assert = require('node:assert');
const { prisma, isMock } = require('../../src/infrastructure/database');
const recruiter = require('../../src/modules/recruiters/recruiter.controller');

function fakeRes() {
  return {
    statusCode: 200,
    body: undefined,
    status(code) { this.statusCode = code; return this; },
    json(payload) { this.body = payload; return this; }
  };
}
const tests = async (candidateId) => {
  const res = fakeRes();
  await recruiter.getCandidateTests({ user: { id: 'rc0000000000000000000001', role: 'RECRUITER' }, params: { candidateId } }, res);
  return res;
};

const userId = 'ca0000000000000000000001';
let profile;

test('runs against the mock database', () => {
  assert.strictEqual(isMock(), true);
});

test('setup: a candidate who took Python twice and JavaScript once', async () => {
  profile = await prisma.profile.create({ data: { userId, name: 'Tester', username: 'tester', skills: [] } });
  const at = (daysAgo) => new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000);
  await prisma.testAttempt.create({ data: { profileId: profile.id, skillName: 'Python', score: 50, passed: false, createdAt: at(20) } });
  await prisma.testAttempt.create({ data: { profileId: profile.id, skillName: 'JavaScript', score: 60, passed: false, createdAt: at(5) } });
  await prisma.testAttempt.create({ data: { profileId: profile.id, skillName: 'Python', score: 80, passed: true, createdAt: at(1) } });
});

test('only the last test per skill is returned, newest first', async () => {
  const res = await tests(profile.id);
  assert.strictEqual(res.statusCode, 200, JSON.stringify(res.body));
  assert.deepStrictEqual(res.body.tests.map((t) => [t.skillName, t.score, t.passed]), [['Python', 80, true], ['JavaScript', 60, false]]);
  for (const t of res.body.tests) {
    assert.deepStrictEqual(Object.keys(t).sort(), ['passed', 'score', 'skillName', 'testedAt']);
  }
});

test('the candidate can be looked up by user id too', async () => {
  const res = await tests(userId);
  assert.strictEqual(res.statusCode, 200);
  assert.strictEqual(res.body.tests.length, 2);
});

test('an unknown candidate is a 404', async () => {
  const res = await tests('ffffffffffffffffffffffff');
  assert.strictEqual(res.statusCode, 404);
});
