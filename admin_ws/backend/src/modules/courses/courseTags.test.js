// Course skills (2026-12-04): admins tag a course with the skills it teaches, stored in the
// "Course"."tags" text[] column. The server trims, drops blanks and case duplicates, and refuses
// more than 10 or a name over 60 characters. A fake getDB() stands in for PostgreSQL.
process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'test-secret';
process.env.DATABASE_URL = 'postgresql://test:test@127.0.0.1:1/none?schema=test';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const database = require('../../config/database');
// course.controller takes getDB when it loads, so a stand-in that reads `current` goes in first.
let current = null;
database.getDB = () => current;
const controller = require('./course.controller');

const fakeRes = () => ({
  statusCode: 200,
  body: undefined,
  status(code) { this.statusCode = code; return this; },
  json(payload) { this.body = payload; return this; }
});
const fail = (err) => { throw err; };

/** Records each query; answers with `rows`. */
function useFakeDb(rows = [{ id: 'c1', title: 'A', tags: [] }]) {
  const calls = [];
  current = { query: async (sql, params) => { calls.push({ sql, params }); return { rows, rowCount: rows.length }; } };
  return calls;
}

test('cleanSkillTags trims, drops blanks and case duplicates, keeps the first spelling', () => {
  const clean = controller._cleanSkillTags;
  assert.deepEqual(clean([' SQL ', '', 'sql', 'Power BI']).value, ['SQL', 'Power BI']);
  assert.deepEqual(clean(undefined).value, []);
  assert.deepEqual(clean(null).value, []);
  assert.deepEqual(clean('Excel').value, ['Excel']);
  assert.match(clean(Array.from({ length: 11 }, (_, i) => `S${i}`)).error, /up to 10/);
  assert.match(clean(['x'.repeat(61)]).error, /60 characters/);
});

test('creating a course stores the cleaned skills; too many is a 400 and nothing is written', async () => {
  let calls = useFakeDb();
  const res = fakeRes();
  await controller.createCourse({ body: { title: 'SQL basics', description: 'Queries', tags: ['SQL', 'sql', ' Excel '] } }, res, fail);
  assert.equal(res.statusCode, 201, JSON.stringify(res.body));
  assert.deepEqual(calls[0].params[7], ['SQL', 'Excel']);

  calls = useFakeDb();
  const tooMany = fakeRes();
  await controller.createCourse({ body: { title: 'A', description: 'B', tags: Array.from({ length: 11 }, (_, i) => `S${i}`) } }, tooMany, fail);
  assert.equal(tooMany.statusCode, 400);
  assert.match(tooMany.body.error, /up to 10/);
  assert.equal(calls.length, 0);
});

test('updating a course without tags leaves them alone; with tags it stores the cleaned list', async () => {
  let calls = useFakeDb();
  await controller.updateCourse({ params: { id: 'c1' }, body: { title: 'New name' } }, fakeRes(), fail);
  assert.doesNotMatch(calls[0].sql, /"tags"/);

  calls = useFakeDb();
  const res = fakeRes();
  await controller.updateCourse({ params: { id: 'c1' }, body: { tags: [' Excel ', 'excel'] } }, res, fail);
  assert.equal(res.statusCode, 200, JSON.stringify(res.body));
  assert.match(calls[0].sql, /"tags" = \$1::text\[\]/);
  assert.deepEqual(calls[0].params[0], ['Excel']);

  calls = useFakeDb();
  const bad = fakeRes();
  await controller.updateCourse({ params: { id: 'c1' }, body: { tags: ['x'.repeat(61)] } }, bad, fail);
  assert.equal(bad.statusCode, 400);
  assert.equal(calls.length, 0);
});
