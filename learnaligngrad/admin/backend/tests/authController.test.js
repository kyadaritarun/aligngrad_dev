const test = require('node:test');
const assert = require('node:assert/strict');
const jwt = require('jsonwebtoken');

process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = process.env.JWT_SECRET || 'test-secret-for-auth-controller';
process.env.ADMIN_EMAIL = 'admin-test@aligngrad.com';
process.env.ADMIN_PASSWORD = 'TestPassword#2026';

const env = require('../src/config/env');
env.NODE_ENV = 'test';
env.ADMIN_EMAIL = 'admin-test@aligngrad.com';
env.ADMIN_PASSWORD = 'TestPassword#2026';

const authController = require('../src/modules/auth/auth.controller');

function createMockRes() {
  return {
    statusCode: 200,
    body: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      this.body = payload;
      return this;
    },
  };
}

test('login succeeds with case-insensitive matching email and exact password', async () => {
  const res = createMockRes();
  await authController.login(
    { body: { email: '  Admin-Test@Aligngrad.com ', password: 'TestPassword#2026' } },
    res
  );

  assert.equal(res.statusCode, 200);
  assert.equal(res.body.success, true);
  assert.equal(res.body.admin.email, 'admin-test@aligngrad.com');
  const decoded = jwt.verify(res.body.token, env.JWT_SECRET);
  assert.equal(decoded.role, 'LEARN_ADMIN');
});

test('login returns 401 for wrong password or wrong email', async () => {
  const badPassRes = createMockRes();
  await authController.login(
    { body: { email: 'admin-test@aligngrad.com', password: 'WrongPassword' } },
    badPassRes
  );
  assert.equal(badPassRes.statusCode, 401);
  assert.equal(badPassRes.body.success, false);

  const badEmailRes = createMockRes();
  await authController.login(
    { body: { email: 'other@aligngrad.com', password: 'TestPassword#2026' } },
    badEmailRes
  );
  assert.equal(badEmailRes.statusCode, 401);
  assert.equal(badEmailRes.body.success, false);
});

test('parseAdminCredentialsFromRaw preserves # inside unquoted ADMIN_PASSWORD and strips inline comments', () => {
  const withHash = env.parseAdminCredentialsFromRaw('ADMIN_EMAIL=Admin@Aligngrad.com\nADMIN_PASSWORD=Pass$1234567890#1\n');
  assert.equal(withHash.email, 'admin@aligngrad.com');
  assert.equal(withHash.password, 'Pass$1234567890#1');
  assert.equal(withHash.password.length, 17);

  const withComment = env.parseAdminCredentialsFromRaw('ADMIN_EMAIL=a@b.com\nADMIN_PASSWORD=Pass#1 # trailing comment\n');
  assert.equal(withComment.password, 'Pass#1');

  const quoted = env.parseAdminCredentialsFromRaw("ADMIN_EMAIL=a@b.com\nADMIN_PASSWORD='Pass#1'\n");
  assert.equal(quoted.password, 'Pass#1');
});
