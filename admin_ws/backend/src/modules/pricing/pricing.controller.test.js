// Deleting a plan: only one nobody has bought or is paying for, never the free plan.
// A fake getDB() stands in for PostgreSQL; nothing here reaches a database.
process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'test-secret';
process.env.DATABASE_URL = 'postgresql://test:test@127.0.0.1:1/none?schema=test';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const database = require('../../config/database');
const { deletePackage } = require('./pricing.controller');

/** A fake db holding one plan and its order counts; records whether DELETE ran. */
function fakeDb({ pkg, paid = 0, pending = 0 }) {
  const db = { deleted: false };
  db.query = async (sql) => {
    if (sql.startsWith('SELECT "code"')) return { rows: pkg ? [pkg] : [] };
    if (sql.includes('FROM "PaymentTransaction"')) return { rows: [{ paid, pending }] };
    if (sql.startsWith('DELETE FROM "Package"')) { db.deleted = true; return { rows: [], rowCount: 1 }; }
    throw new Error(`unexpected query: ${sql}`);
  };
  return db;
}

const fakeRes = () => ({
  statusCode: 200,
  body: undefined,
  status(code) { this.statusCode = code; return this; },
  json(payload) { this.body = payload; return this; }
});

async function remove(state) {
  const db = fakeDb(state);
  database.getDB = () => db;
  const res = fakeRes();
  await deletePackage({ params: { code: 'STUDENT_3913A3' } }, res, (err) => { throw err; });
  return { res, deleted: db.deleted };
}

const plan = { code: 'STUDENT_3913A3', label: 'test plan', purchasable: true };

test('a plan nobody has bought is deleted', async () => {
  const { res, deleted } = await remove({ pkg: plan });
  assert.equal(res.statusCode, 200);
  assert.deepEqual(res.body, { success: true, code: 'STUDENT_3913A3' });
  assert.equal(deleted, true);
});

test('a bought plan stays, and the admin is told to take it off sale', async () => {
  const { res, deleted } = await remove({ pkg: plan, paid: 2 });
  assert.equal(res.statusCode, 409);
  assert.match(res.body.error, /bought 2 times/);
  assert.match(res.body.error, /On sale/);
  assert.equal(deleted, false);
});

test('a plan someone started paying for in the last day stays', async () => {
  const { res, deleted } = await remove({ pkg: plan, pending: 1 });
  assert.equal(res.statusCode, 409);
  assert.match(res.body.error, /last day/);
  assert.equal(deleted, false);
});

test('the free plan and a missing plan are refused', async () => {
  const free = await remove({ pkg: { code: 'RECRUITER_FREE', label: 'Free plan', purchasable: false } });
  assert.equal(free.res.statusCode, 400);
  assert.equal(free.deleted, false);
  const missing = await remove({ pkg: null });
  assert.equal(missing.res.statusCode, 404);
  assert.equal(missing.deleted, false);
});
