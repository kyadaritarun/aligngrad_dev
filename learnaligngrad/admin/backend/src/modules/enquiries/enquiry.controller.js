const crypto = require('crypto');
const { getDB } = require('../../config/database');

function formatEnquiryRow(row) {
  return {
    id: row.id,
    courseSlug: row.course_slug,
    courseName: row.course_name,
    planKey: row.plan_key || '',
    learningMode: row.learning_mode || '',
    source: row.source,
    fullName: row.full_name,
    email: row.email,
    phone: row.phone,
    candidateId: row.candidate_id || '',
    message: row.message || '',
    status: row.status,
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

exports.createPublicEnquiry = async (req, res, next) => {
  try {
    const db = getDB();
    const id = `le_${crypto.randomUUID().replace(/-/g, '').slice(0, 20)}`;
    const {
      courseSlug,
      courseName,
      planKey,
      learningMode,
      source,
      fullName,
      email,
      phone,
      candidateId,
      message
    } = req.body;

    const result = await db.query(
      `INSERT INTO learn_enquiries (
         id, course_slug, course_name, plan_key, learning_mode, source,
         full_name, email, phone, candidate_id, message
       )
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
       RETURNING *`,
      [id, courseSlug, courseName, planKey, learningMode, source, fullName, email, phone, candidateId || '', message]
    );

    return res.status(201).json({ success: true, enquiry: formatEnquiryRow(result.rows[0]) });
  } catch (err) {
    return next(err);
  }
};

exports.listAdminEnquiries = async (req, res, next) => {
  try {
    const db = getDB();
    const result = await db.query('SELECT * FROM learn_enquiries ORDER BY created_at DESC LIMIT 300');
    return res.json({ success: true, enquiries: result.rows.map(formatEnquiryRow) });
  } catch (err) {
    return next(err);
  }
};

exports.updateEnquiryStatus = async (req, res, next) => {
  try {
    const db = getDB();
    const result = await db.query(
      `UPDATE learn_enquiries SET status = $2, updated_at = NOW() WHERE id = $1 RETURNING *`,
      [req.params.id, req.body.status]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ success: false, error: 'Enquiry not found.' });
    }
    return res.json({ success: true, enquiry: formatEnquiryRow(result.rows[0]) });
  } catch (err) {
    return next(err);
  }
};
