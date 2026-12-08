process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = process.env.JWT_SECRET || 'test-jwt-secret';

const test = require('node:test');
const assert = require('node:assert/strict');
const requireInternalKey = require('../../src/middleware/internalAuth');
const { createVerifyCandidateHandler } = require('../../src/modules/internal/internalCandidate.controller');

function mockRes() {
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
    }
  };
}

test('requireInternalKey enforces configured x-internal-key header', () => {
  const unconfigured = requireInternalKey('');
  const res503 = mockRes();
  unconfigured({ headers: { 'x-internal-key': 'anything' } }, res503, () => {
    throw new Error('should not call next');
  });
  assert.equal(res503.statusCode, 503);

  const configured = requireInternalKey('secret_key_123');
  const res401 = mockRes();
  configured({ headers: { 'x-internal-key': 'wrong_key' } }, res401, () => {
    throw new Error('should not call next');
  });
  assert.equal(res401.statusCode, 401);

  let called = false;
  configured({ headers: { 'x-internal-key': 'secret_key_123' } }, mockRes(), () => {
    called = true;
  });
  assert.equal(called, true);
});

test('verifyCandidate matches STUDENT regNo case-insensitively and returns no PII', async () => {
  const fakePrisma = {
    user: {
      async findFirst({ where, select }) {
        assert.equal(where.role, 'STUDENT');
        assert.deepEqual(select, { regNo: true });
        if (where.regNo.equals === 'CAN001') {
          return { regNo: 'CAN001' };
        }
        return null;
      }
    }
  };

  const handler = createVerifyCandidateHandler(fakePrisma);
  const okRes = mockRes();
  await handler({ body: { candidateId: ' can001 ' } }, okRes, (err) => { throw err; });
  assert.equal(okRes.statusCode, 200);
  assert.deepEqual(okRes.body, {
    success: true,
    verified: true,
    candidateId: 'CAN001'
  });

  const missingRes = mockRes();
  await handler({ body: { candidateId: 'CAN999' } }, missingRes, (err) => { throw err; });
  assert.equal(missingRes.statusCode, 404);
  assert.equal(missingRes.body.verified, false);
});
