process.env.NODE_ENV = 'test';

const test = require('node:test');
const assert = require('node:assert/strict');
const {
  normalizeCandidateId,
  verifyCandidateId,
  VerificationError
} = require('../src/modules/candidates/candidateVerification.service');

test('normalizeCandidateId trims and uppercases candidate IDs', () => {
  assert.equal(normalizeCandidateId('  can001 '), 'CAN001');
  assert.equal(normalizeCandidateId(''), '');
});

test('verifyCandidateId calls main_website internal API with x-internal-key', async () => {
  let seenUrl = '';
  let seenHeaders = null;
  let seenBody = null;

  const mockFetch = async (url, options) => {
    seenUrl = url;
    seenHeaders = options.headers;
    seenBody = JSON.parse(options.body);
    if (seenBody.candidateId === 'CAN001') {
      return {
        ok: true,
        status: 200,
        async json() {
          return { success: true, verified: true, candidateId: 'CAN001' };
        }
      };
    }
    return {
      ok: false,
      status: 404,
      async json() {
        return { success: false, verified: false, error: 'Not found' };
      }
    };
  };

  const found = await verifyCandidateId(' can001 ', {
    baseUrl: 'http://localhost:5001/api/',
    internalKey: 'shared_secret_abc',
    fetchFn: mockFetch
  });

  assert.equal(seenUrl, 'http://localhost:5001/api/internal/candidates/verify');
  assert.equal(seenHeaders['x-internal-key'], 'shared_secret_abc');
  assert.deepEqual(seenBody, { candidateId: 'CAN001' });
  assert.deepEqual(found, { verified: true, candidateId: 'CAN001' });

  const missing = await verifyCandidateId('CAN999', {
    baseUrl: 'http://localhost:5001/api',
    internalKey: 'shared_secret_abc',
    fetchFn: mockFetch
  });
  assert.deepEqual(missing, { verified: false, candidateId: 'CAN999' });

  await assert.rejects(
    () => verifyCandidateId('CAN001', { baseUrl: '', internalKey: '' }),
    (err) => err instanceof VerificationError && err.status === 503
  );

  await assert.rejects(
    () =>
      verifyCandidateId('CAN001', {
        baseUrl: 'http://localhost:5001/api',
        internalKey: 'shared_secret_abc',
        fetchFn: async () => ({
          ok: false,
          status: 404,
          async json() {
            return { error: 'Endpoint not found' };
          }
        })
      }),
    (err) => err instanceof VerificationError && err.status === 502
  );
});
