// A candidate can change their declared skills once every SKILL_CHANGE_DAYS. A new profile's
// first list is free, saving other sections with the same skills never counts, and 0 days turns
// the limit off. Runs on the in-memory test store.
process.env.NODE_ENV = 'test';
process.env.DATABASE_URL = '';

const test = require('node:test');
const assert = require('node:assert');
const env = require('../../src/config/env');
const { prisma, isMock } = require('../../src/infrastructure/database');
const controller = require('../../src/modules/students/student.controller');

function fakeRes() {
  return {
    statusCode: 200,
    body: undefined,
    status(code) { this.statusCode = code; return this; },
    json(payload) { this.body = payload; return this; }
  };
}
const user = { id: 'sk0000000000000000000001', role: 'STUDENT' };
const DAY = 24 * 60 * 60 * 1000;
const save = async (body) => {
  const res = fakeRes();
  await controller.updateProfile({ user, body }, res);
  return res;
};
const stored = () => prisma.profile.findUnique({ where: { userId: user.id } });
const names = (profile) => (profile.skills || []).map((s) => s.name);

test('runs against the mock database', () => {
  assert.strictEqual(isMock(), true);
});

test('setup: a 30-day limit and a profile with no skills yet', async () => {
  env.SKILL_CHANGE_DAYS = 30;
  await prisma.profile.create({ data: { userId: user.id, name: 'Asha', skills: [] } });
});

test('the first skills list is free and starts no wait', async () => {
  const res = await save({ skills: [{ name: 'Excel', rating: 6 }] });
  assert.strictEqual(res.statusCode, 200, JSON.stringify(res.body));
  assert.strictEqual(res.body.skillsLockedUntil, null);
  assert.ok(!(await stored()).skillsChangedAt);
});

test('the next change is allowed and starts the wait', async () => {
  const before = Date.now();
  const res = await save({ skills: [{ name: 'Excel', rating: 6 }, { name: 'Public speaking', rating: 5 }] });
  assert.strictEqual(res.statusCode, 200, JSON.stringify(res.body));
  const until = new Date(res.body.skillsLockedUntil).getTime();
  assert.ok(until >= before + 30 * DAY && until <= Date.now() + 30 * DAY, 'opens again in 30 days');
  assert.strictEqual(res.body.skillChangeDays, 30);
});

test('during the wait, adding, removing or re-rating a skill is refused and nothing changes', async () => {
  for (const skills of [
    [{ name: 'Excel', rating: 6 }, { name: 'Public speaking', rating: 5 }, { name: 'Figma', rating: 4 }],
    [{ name: 'Excel', rating: 6 }],
    [{ name: 'Excel', rating: 9 }, { name: 'Public speaking', rating: 5 }]
  ]) {
    const res = await save({ skills });
    assert.strictEqual(res.statusCode, 429, JSON.stringify(skills));
    assert.match(res.body.error, /once every 30 days/);
    assert.ok(res.body.skillsLockedUntil);
  }
  const profile = await stored();
  assert.deepStrictEqual(names(profile), ['Excel', 'Public speaking']);
  assert.strictEqual(profile.skills[0].rating, 6);
});

test('saving other sections with the same skills still works during the wait', async () => {
  const res = await save({ bio: 'Data analyst in training', skills: [{ name: 'public speaking ', rating: 5 }, { name: 'Excel', rating: 6 }] });
  assert.strictEqual(res.statusCode, 200, JSON.stringify(res.body));
  assert.strictEqual((await stored()).bio, 'Data analyst in training');
});

test('the profile says when skills open again', async () => {
  const res = fakeRes();
  await controller.getProfile({ user }, res);
  assert.strictEqual(res.statusCode, 200);
  assert.ok(res.body.skillsLockedUntil);
  assert.strictEqual(res.body.skillChangeDays, 30);
});

test('once the wait has passed, the next change goes through', async () => {
  const profile = await stored();
  await prisma.profile.update({ where: { id: profile.id }, data: { skillsChangedAt: new Date(Date.now() - 31 * DAY) } });
  const res = await save({ skills: [{ name: 'Excel', rating: 7 }, { name: 'Public speaking', rating: 5 }] });
  assert.strictEqual(res.statusCode, 200, JSON.stringify(res.body));
  assert.ok(res.body.skillsLockedUntil, 'and starts a new wait');
});

test('a limit of 0 days turns it off', async () => {
  env.SKILL_CHANGE_DAYS = 0;
  try {
    const res = await save({ skills: [{ name: 'Excel', rating: 8 }] });
    assert.strictEqual(res.statusCode, 200, JSON.stringify(res.body));
    assert.strictEqual(res.body.skillsLockedUntil, null);
  } finally {
    env.SKILL_CHANGE_DAYS = 30;
  }
});
