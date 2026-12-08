process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = process.env.JWT_SECRET || 'test-admin-secret';
process.env.DATABASE_URL = process.env.DATABASE_URL || 'postgresql://u:p@localhost:5432/db';

const test = require('node:test');
const assert = require('node:assert/strict');
const {
  extractInstitutionCertificates,
  applyCertificateDecision
} = require('./certificate.controller');
const {
  getCertificateApprovalEmail,
  getCertificateRejectionEmail
} = require('./certificateVerificationEmail');

test('extractInstitutionCertificates returns only certType === institution sorted PENDING first', () => {
  const rows = [
    {
      id: 'stu1',
      email: 'asha@example.com',
      regNo: 'CAN001',
      name: 'Asha',
      certificates: [
        { certType: 'general', title: 'Coursera SQL', org: 'Coursera' },
        { certType: 'institution', title: 'AI Lab', institutionName: 'CBIT', verificationStatus: 'APPROVED' },
        { certType: 'institution', title: 'Cloud Bootcamp', institutionName: 'Osmania University', verificationStatus: 'PENDING' }
      ]
    }
  ];

  const items = extractInstitutionCertificates(rows);
  assert.equal(items.length, 2);
  assert.equal(items[0].title, 'Cloud Bootcamp');
  assert.equal(items[0].certIndex, 2);
  assert.equal(items[1].verificationStatus, 'APPROVED');
  assert.equal(items[1].certIndex, 1);
});

test('applyCertificateDecision approves and rejects targeted certificate cleanly', () => {
  const certs = [
    { certType: 'general', title: 'AWS', org: 'AWS' },
    { certType: 'institution', title: 'Data Science', institutionName: 'JNTUH', verificationStatus: 'PENDING' }
  ];

  const approved = applyCertificateDecision({
    certificates: certs,
    certIndex: 1,
    decision: 'APPROVE',
    adminEmail: 'admin@aligngrad.com',
    now: '2026-12-08T12:00:00.000Z'
  });
  assert.equal(approved.updatedCert.verificationStatus, 'APPROVED');
  assert.equal(approved.updatedCert.verificationReviewedBy, 'admin@aligngrad.com');

  const rejected = applyCertificateDecision({
    certificates: certs,
    certIndex: 1,
    decision: 'REJECT',
    reason: 'Certificate image is blurry',
    adminEmail: 'admin@aligngrad.com'
  });
  assert.equal(rejected.updatedCert.verificationStatus, 'REJECTED');
  assert.equal(rejected.updatedCert.verificationNote, 'Certificate image is blurry');

  const wrongType = applyCertificateDecision({
    certificates: certs,
    certIndex: 0,
    decision: 'APPROVE'
  });
  assert.equal(wrongType.notFound, true);
});

test('email templates mention Verified Institution Student and HTML-escape untrusted text', () => {
  const ok = getCertificateApprovalEmail({
    recipientName: 'Tarun <script>',
    studentRegNo: 'CAN001',
    certificateTitle: 'Cloud Cert',
    institutionName: 'CBIT'
  });
  assert.match(ok.text, /Verified Institution Student/);
  assert.match(ok.html, /&lt;script&gt;/);

  const rej = getCertificateRejectionEmail({
    recipientName: 'Tarun',
    certificateTitle: 'Cloud Cert',
    institutionName: 'CBIT',
    reason: 'Missing seal & signature'
  });
  assert.match(rej.text, /Missing seal & signature/);
  assert.match(rej.html, /Missing seal &amp; signature/);
});
