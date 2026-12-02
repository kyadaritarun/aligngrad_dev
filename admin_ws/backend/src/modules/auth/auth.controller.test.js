// Admin sign-in takes its one account from .env (ADMIN_EMAIL, ADMIN_PASSWORD), with nothing
// built in. Nothing here reads the real .env or reaches a database.
process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'test-secret';
process.env.DATABASE_URL = 'postgresql://test:test@127.0.0.1:1/none?schema=test';
process.env.ADMIN_EMAIL = 'Admin@Example.com';
process.env.ADMIN_PASSWORD = 'pa#ss$word';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const jwt = require('jsonwebtoken');
const env = require('../../config/env');
const { login } = require('./auth.controller');

const fakeRes = () => ({
  statusCode: 200,
  body: undefined,
  status(code) { this.statusCode = code; return this; },
  json(payload) { this.body = payload; return this; }
});
const signIn = async (body) => {
  const res = fakeRes();
  await login({ body }, res, (err) => { throw err; });
  return res;
};

test('the account from .env signs in, with the email in any case', async () => {
  const res = await signIn({ email: '  admin@example.COM ', password: 'pa#ss$word' });
  assert.equal(res.statusCode, 200);
  assert.equal(res.body.user.email, 'Admin@Example.com');
  assert.equal(jwt.verify(res.body.token, 'test-secret').role, 'ADMIN');
});

test('a wrong password or email is refused with the same message', async () => {
  const wrongPassword = await signIn({ email: 'admin@example.com', password: 'pa#ss$word ' });
  const wrongEmail = await signIn({ email: 'someone@example.com', password: 'pa#ss$word' });
  assert.equal(wrongPassword.statusCode, 401);
  assert.equal(wrongEmail.statusCode, 401);
  assert.equal(wrongPassword.body.error, wrongEmail.body.error);
});

test('without ADMIN_EMAIL / ADMIN_PASSWORD, sign-in is turned off', async () => {
  const saved = { email: env.ADMIN_EMAIL, password: env.ADMIN_PASSWORD };
  env.ADMIN_PASSWORD = '';
  try {
    const res = await signIn({ email: 'admin@example.com', password: 'anything' });
    assert.equal(res.statusCode, 503);
    assert.match(res.body.error, /not set up/);
  } finally {
    env.ADMIN_EMAIL = saved.email;
    env.ADMIN_PASSWORD = saved.password;
  }
});

test('email and password are both required', async () => {
  assert.equal((await signIn({ email: 'admin@example.com' })).statusCode, 400);
});
