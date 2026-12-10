const crypto = require('crypto');

function formatStudentEnquiryRow(row) {
  return {
    id: row.id,
    fullName: row.full_name,
    email: row.email,
    phone: row.phone,
    landingPath: row.landing_path || '/',
    status: row.status,
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

/**
 * Inserts a new first-visit Student Enquiry Form submission.
 */
async function createStudentEnquiry(db, payload) {
  const id = `lse_${crypto.randomUUID().replace(/-/g, '').slice(0, 20)}`;
  const fullName = String(payload.fullName || '').trim();
  const email = String(payload.email || '').trim().toLowerCase();
  const phone = String(payload.phone || '').trim();
  const landingPath = String(payload.landingPath || '/').trim() || '/';

  const result = await db.query(
    `INSERT INTO learn_student_enquiries (
       id, full_name, email, phone, landing_path
     )
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [id, fullName, email, phone, landingPath]
  );

  return formatStudentEnquiryRow(result.rows[0]);
}

/**
 * Lists recent Student Enquiry Form submissions ordered newest first.
 */
async function listStudentEnquiries(db, limit = 500) {
  const safeLimit = Number.isInteger(limit) && limit > 0 ? Math.min(limit, 1000) : 500;
  const result = await db.query(
    'SELECT * FROM learn_student_enquiries ORDER BY created_at DESC LIMIT $1',
    [safeLimit]
  );
  return result.rows.map(formatStudentEnquiryRow);
}

/**
 * Updates follow-up status for a single student enquiry entry.
 */
async function updateStudentEnquiryStatus(db, id, status) {
  const result = await db.query(
    `UPDATE learn_student_enquiries
        SET status = $2,
            updated_at = NOW()
      WHERE id = $1
      RETURNING *`,
    [id, status]
  );
  if (result.rows.length === 0) return null;
  return formatStudentEnquiryRow(result.rows[0]);
}

module.exports = {
  formatStudentEnquiryRow,
  createStudentEnquiry,
  listStudentEnquiries,
  updateStudentEnquiryStatus
};
