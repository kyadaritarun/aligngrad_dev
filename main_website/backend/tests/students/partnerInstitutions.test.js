process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = process.env.JWT_SECRET || 'test-jwt-secret';

const test = require('node:test');
const assert = require('node:assert/strict');
const { listPartnerInstitutions } = require('../../src/modules/students/institutions.service');

test('listPartnerInstitutions fetches active institutions from learnaligngrad and degrades gracefully when unreachable', async () => {
  const institutions = await listPartnerInstitutions({
    baseUrl: 'http://localhost:5003/api/',
    fetchFn: async (url) => {
      assert.equal(url, 'http://localhost:5003/api/public/institutions');
      return {
        ok: true,
        async json() {
          return {
            success: true,
            institutions: [{ id: 'li_1', name: 'CVR College of Engineering', city: 'Hyderabad', code: 'CVR01' }]
          };
        }
      };
    }
  });
  assert.equal(institutions.length, 1);
  assert.equal(institutions[0].name, 'CVR College of Engineering');

  const offline = await listPartnerInstitutions({
    baseUrl: 'http://localhost:5003/api',
    fetchFn: async () => {
      throw new Error('ECONNREFUSED');
    }
  });
  assert.deepEqual(offline, []);

  const unconfigured = await listPartnerInstitutions({ baseUrl: '' });
  assert.deepEqual(unconfigured, []);
});
