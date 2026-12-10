process.env.NODE_ENV = 'test';

const test = require('node:test');
const assert = require('node:assert/strict');
const studentEnquiryService = require('../src/modules/studentEnquiries/studentEnquiry.service');

function makeFakeDb() {
  const rows = [];
  return {
    rows,
    async query(sql, params = []) {
      const trimmed = String(sql || '').trim();
      if (trimmed.startsWith('INSERT INTO learn_student_enquiries')) {
        const record = {
          id: params[0],
          full_name: params[1],
          email: params[2],
          phone: params[3],
          landing_path: params[4],
          status: 'NEW',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        };
        rows.unshift(record);
        return { rows: [record] };
      }
      if (trimmed.startsWith('SELECT * FROM learn_student_enquiries')) {
        return { rows: rows.slice(0, params[0] || 500) };
      }
      if (trimmed.startsWith('UPDATE learn_student_enquiries')) {
        const target = rows.find((r) => r.id === params[0]);
        if (!target) return { rows: [] };
        target.status = params[1];
        target.updated_at = new Date().toISOString();
        return { rows: [target] };
      }
      throw new Error(`Unexpected SQL: ${sql}`);
    }
  };
}

test('studentEnquiryService creates, lists, and updates status cleanly', async () => {
  const db = makeFakeDb();

  const created = await studentEnquiryService.createStudentEnquiry(db, {
    fullName: '  Ananya Sharma ',
    email: 'Ananya@Example.com ',
    phone: ' +91 9876543210 ',
    landingPath: '/data-analytics'
  });

  assert.match(created.id, /^lse_/);
  assert.equal(created.fullName, 'Ananya Sharma');
  assert.equal(created.email, 'ananya@example.com');
  assert.equal(created.phone, '+91 9876543210');
  assert.equal(created.landingPath, '/data-analytics');
  assert.equal(created.status, 'NEW');

  const listed = await studentEnquiryService.listStudentEnquiries(db);
  assert.equal(listed.length, 1);
  assert.equal(listed[0].id, created.id);

  const updated = await studentEnquiryService.updateStudentEnquiryStatus(db, created.id, 'CONTACTED');
  assert.equal(updated.status, 'CONTACTED');

  const missing = await studentEnquiryService.updateStudentEnquiryStatus(db, 'lse_missing', 'CLOSED');
  assert.equal(missing, null);
});
