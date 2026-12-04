// Career roles: what an admin may save, and that JSON columns go to PostgreSQL as JSON text.
// A fake getDB() stands in for PostgreSQL; nothing here reaches a database.
process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'test-secret';
process.env.DATABASE_URL = 'postgresql://test:test@127.0.0.1:1/none?schema=test';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const database = require('../../config/database');
const controller = require('./careerRole.controller');
const { createCareerRoleSchema, updateCareerRoleSchema } = require('./careerRole.validator');

const role = {
  title: ' Data Analyst ',
  summary: 'Turns business data into answers and dashboards.',
  dayInRole: ['Pulls data with SQL', 'Updates a sales dashboard'],
  skills: ['SQL', 'Power BI']
};

const fakeRes = () => ({
  statusCode: 200,
  body: undefined,
  status(code) { this.statusCode = code; return this; },
  json(payload) { this.body = payload; return this; }
});

/** Records each query; answers with `rows` / `rowCount`. */
function useFakeDb({ rows = [], rowCount = rows.length } = {}) {
  const calls = [];
  database.getDB = () => ({ query: async (sql, params) => { calls.push({ sql, params }); return { rows, rowCount }; } });
  return calls;
}

test('a role needs a title, a summary, at least one day line and 1 to 8 skill names', () => {
  const parse = (body) => createCareerRoleSchema.body.safeParse(body);
  const ok = parse(role);
  assert.equal(ok.success, true);
  assert.equal(ok.data.title, 'Data Analyst');
  assert.equal(parse({ ...role, title: '  ' }).success, false);
  assert.equal(parse({ ...role, summary: '' }).success, false);
  assert.equal(parse({ ...role, dayInRole: [] }).success, false);
  assert.equal(parse({ ...role, skills: [] }).success, false);
  assert.equal(parse({ ...role, skills: ['  '] }).success, false);
  assert.equal(parse({ ...role, skills: [{ name: 'SQL', bar: 7 }] }).success, false); // names only, no bars
  assert.equal(parse({ ...role, skills: ['SQL', 'sql'] }).success, false);
  assert.deepEqual(parse({ ...role, skills: [' SQL '] }).data.skills, ['SQL']);
  assert.equal(parse({ ...role, entryPay: '₹4 LPA' }).success, false); // only the four fields
});

test('an edit may change any field, and only those', () => {
  const parse = (body) => updateCareerRoleSchema.body.safeParse(body);
  assert.equal(parse({ active: false }).success, true);
  assert.equal(parse({ skills: ['Excel'] }).success, true);
  assert.equal(parse({ code: 'X' }).success, false);
});

test('creating sends the day lines and skills as JSON text', async () => {
  const calls = useFakeDb({ rows: [{ id: 'r1' }] });
  const res = fakeRes();
  await controller.createCareerRole({ body: createCareerRoleSchema.body.parse(role) }, res, (err) => { throw err; });
  assert.equal(res.statusCode, 201);
  const [, , dayParam, skillsParam, active] = calls[0].params;
  assert.deepEqual(JSON.parse(dayParam), role.dayInRole);
  assert.deepEqual(JSON.parse(skillsParam), role.skills);
  assert.equal(active, true);
  assert.match(calls[0].sql, /\$3::jsonb, \$4::jsonb/);
});

test('an edit updates only the fields sent; an unknown role is a 404', async () => {
  const calls = useFakeDb({ rows: [{ id: 'r1' }] });
  const res = fakeRes();
  await controller.updateCareerRole({ params: { roleId: 'r1' }, body: { skills: ['Excel'], active: false } }, res, (err) => { throw err; });
  assert.equal(res.statusCode, 200);
  assert.match(calls[0].sql, /"skills" = \$2::jsonb, "active" = \$3,/);
  assert.deepEqual(calls[0].params, ['r1', '["Excel"]', false]);

  useFakeDb({ rows: [] });
  const missing = fakeRes();
  await controller.updateCareerRole({ params: { roleId: 'r2' }, body: { active: true } }, missing, (err) => { throw err; });
  assert.equal(missing.statusCode, 404);
});

test('deleting an unknown role is a 404', async () => {
  useFakeDb({ rows: [], rowCount: 0 });
  const res = fakeRes();
  await controller.deleteCareerRole({ params: { roleId: 'r2' } }, res, (err) => { throw err; });
  assert.equal(res.statusCode, 404);
});
