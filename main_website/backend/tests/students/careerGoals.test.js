// "Set career goal": a candidate sees the roles admins listed and picks 1 to 3; saving adds the
// roles' skills that aren't on the profile yet at Level 1, removes nothing and ignores the skill
// change limit. Runs on the in-memory test store.
process.env.NODE_ENV = 'test';
process.env.DATABASE_URL = '';

const test = require('node:test');
const assert = require('node:assert');
const env = require('../../src/config/env');
const { prisma, isMock } = require('../../src/infrastructure/database');
const { mockDb } = require('../../src/infrastructure/database/mock/seed');
const careerGoals = require('../../src/modules/students/careerGoals');
const { saveCareerGoalsSchema } = require('../../src/modules/students/student.validator');

function fakeRes() {
  return {
    statusCode: 200,
    body: undefined,
    status(code) { this.statusCode = code; return this; },
    json(payload) { this.body = payload; return this; }
  };
}
const student = { id: 'cg0000000000000000000001', role: 'STUDENT' };
const call = async (handler, req) => {
  const res = fakeRes();
  await handler(req, res);
  return res;
};
const stored = () => prisma.profile.findUnique({ where: { userId: student.id } });
const picks = async () => (await prisma.careerGoal.findUnique({ where: { userId: student.id } }))?.roleIds;
const roles = {};

test('runs against the mock database', () => {
  assert.strictEqual(isMock(), true);
});

test('setup: three listed roles, one hidden role, a Python test, and a profile with Excel at 6', async () => {
  env.SKILL_CHANGE_DAYS = 30;
  mockDb.questions.push({ id: 'q1', skillName: 'Python', status: 'ACTIVE' });
  const add = (title, skills, active = true) => prisma.careerRole.create({
    data: { title, summary: `${title} summary`, dayInRole: ['Morning stand-up'], skills, active }
  });
  roles.data = await add('Data Analyst', ['SQL', 'Excel', 'Python']);
  roles.bi = await add('BI Analyst', ['sql', 'Power BI']);
  roles.mis = await add('MIS Analyst', ['Excel', 'Reporting']);
  roles.hidden = await add('Old role', ['COBOL'], false);
  // Skills changed today: a manual change would be refused for 30 days.
  await prisma.profile.create({ data: { userId: student.id, name: 'Asha', skills: [{ name: 'Excel', rating: 6, verifiedRating: 6 }], skillsChangedAt: new Date() } });
});

test('the list shows only listed roles, marks skills with a test, and no picks yet', async () => {
  const res = await call(careerGoals.listCareerRoles, { user: student });
  assert.strictEqual(res.statusCode, 200, JSON.stringify(res.body));
  assert.deepStrictEqual(res.body.roles.map((role) => role.title), ['Data Analyst', 'BI Analyst', 'MIS Analyst']);
  assert.deepStrictEqual(res.body.roles[0].skills.find((s) => s.name === 'Python'), { name: 'Python', hasTest: true });
  assert.deepStrictEqual(res.body.roles[0].dayInRole, ['Morning stand-up']);
  assert.deepStrictEqual(res.body.selectedIds, []);
  assert.strictEqual(res.body.maxGoals, 3);
});

test('saving adds the missing skills at Level 1, keeps existing ones, and ignores the 30-day limit', async () => {
  const res = await call(careerGoals.saveCareerGoals, { user: student, body: { roleIds: [roles.data.id, roles.bi.id] } });
  assert.strictEqual(res.statusCode, 200, JSON.stringify(res.body));
  assert.deepStrictEqual(res.body.added, [
    { name: 'SQL', hasTest: false },
    { name: 'Python', hasTest: true },
    { name: 'Power BI', hasTest: false }
  ]);
  const profile = await stored();
  assert.deepStrictEqual(profile.skills, [
    { name: 'Excel', rating: 6, verifiedRating: 6 },
    { name: 'SQL', rating: 1 },
    { name: 'Python', rating: 1 },
    { name: 'Power BI', rating: 1 }
  ]);
  assert.deepStrictEqual(await picks(), [roles.data.id, roles.bi.id]);
});

test('changing the picks adds only what is new and removes no skill', async () => {
  const res = await call(careerGoals.saveCareerGoals, { user: student, body: { roleIds: [roles.mis.id] } });
  assert.strictEqual(res.statusCode, 200, JSON.stringify(res.body));
  assert.deepStrictEqual(res.body.added, [{ name: 'Reporting', hasTest: false }]);
  const profile = await stored();
  assert.deepStrictEqual(profile.skills.map((s) => s.name), ['Excel', 'SQL', 'Python', 'Power BI', 'Reporting']);
  assert.deepStrictEqual(await picks(), [roles.mis.id]);
  const list = await call(careerGoals.listCareerRoles, { user: student });
  assert.deepStrictEqual(list.body.selectedIds, [roles.mis.id]);
});

test('a hidden or unknown role is refused and nothing changes', async () => {
  const res = await call(careerGoals.saveCareerGoals, { user: student, body: { roleIds: [roles.data.id, roles.hidden.id] } });
  assert.strictEqual(res.statusCode, 400);
  const profile = await stored();
  assert.deepStrictEqual(await picks(), [roles.mis.id]);
  assert.ok(!profile.skills.some((s) => s.name === 'COBOL'));
});

test('recruiters can neither list nor save career goals', async () => {
  const recruiter = { id: 'cg0000000000000000000002', role: 'RECRUITER' };
  assert.strictEqual((await call(careerGoals.listCareerRoles, { user: recruiter })).statusCode, 403);
  assert.strictEqual((await call(careerGoals.saveCareerGoals, { user: recruiter, body: { roleIds: [roles.data.id] } })).statusCode, 403);
});

test('the request must name 1 to 3 different roles', () => {
  const ok = (roleIds) => saveCareerGoalsSchema.body.safeParse({ roleIds }).success;
  const id = (n) => `aaaaaaaaaaaaaaaaaaaaaaa${n}`;
  assert.strictEqual(ok([id(1)]), true);
  assert.strictEqual(ok([id(1), id(2), id(3)]), true);
  assert.strictEqual(ok([]), false);
  assert.strictEqual(ok([id(1), id(2), id(3), id(4)]), false);
  assert.strictEqual(ok([id(1), id(1)]), false);
  assert.strictEqual(ok(['not-an-id']), false);
});
