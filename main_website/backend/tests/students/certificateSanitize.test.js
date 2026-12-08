process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = process.env.JWT_SECRET || 'test-jwt-secret';

const test = require('node:test');
const assert = require('node:assert/strict');
const { _sanitizeCertificates } = require('../../src/modules/students/student.controller');

test('sanitizeCertificates forces new institution certs to PENDING and preserves unchanged APPROVED certs', () => {
  const existing = [
    {
      certType: 'institution',
      title: 'Cloud Foundations',
      institutionName: 'Osmania University',
      org: 'Osmania University',
      certNumber: '12345',
      startDate: '2026-01-10',
      link: '',
      attachment: '',
      verificationStatus: 'APPROVED',
      verificationNote: '',
      verificationReviewedAt: '2026-12-08T10:00:00.000Z',
      verificationReviewedBy: 'admin@aligngrad.com'
    }
  ];

  const saved = _sanitizeCertificates(
    [
      { ...existing[0] }, // unchanged -> keep APPROVED
      {
        certType: 'institution',
        title: 'AI Bootcamp',
        institutionName: 'CBIT',
        org: 'CBIT',
        certNumber: '999',
        startDate: '2026-05-01',
        link: '',
        attachment: '',
        verificationStatus: 'APPROVED' // spoofed client payload -> reset to PENDING
      }
    ],
    existing
  );

  assert.equal(saved[0].verificationStatus, 'APPROVED');
  assert.equal(saved[0].verificationReviewedBy, 'admin@aligngrad.com');
  assert.equal(saved[1].verificationStatus, 'PENDING');
  assert.equal(saved[1].verificationReviewedAt, null);
});
