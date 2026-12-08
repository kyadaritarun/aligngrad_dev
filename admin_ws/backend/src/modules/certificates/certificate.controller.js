const { getDB } = require('../../config/database');
const { sendMail } = require('../../config/mailer');
const {
  getCertificateApprovalEmail,
  getCertificateRejectionEmail
} = require('./certificateVerificationEmail');

const STATUS_SORT_ORDER = { PENDING: 0, REJECTED: 1, APPROVED: 2 };

function resolveStatus(cert) {
  const status = String(cert?.verificationStatus || 'PENDING').toUpperCase();
  return STATUS_SORT_ORDER[status] !== undefined ? status : 'PENDING';
}

function formatItem(row, cert, certIndex) {
  const status = resolveStatus(cert);
  return {
    id: `${row.id}:${certIndex}`,
    studentId: row.id,
    studentRegNo: row.regNo || '',
    studentName: row.name || 'Student',
    studentEmail: row.email || '',
    studentPhone: row.phone || '',
    studentUsername: row.username || '',
    certIndex,
    title: cert.title || 'Untitled certificate',
    institutionId: cert.institutionId || '',
    institutionName: cert.institutionName || cert.org || '',
    startDate: cert.startDate || '',
    certNumber: cert.certNumber || '',
    link: cert.link || '',
    description: cert.description || '',
    attachment: cert.attachment || '',
    verificationStatus: status,
    verificationNote: cert.verificationNote || '',
    verificationReviewedAt: cert.verificationReviewedAt || null,
    verificationReviewedBy: cert.verificationReviewedBy || ''
  };
}

function extractInstitutionCertificates(rows) {
  const items = [];
  for (const row of Array.isArray(rows) ? rows : []) {
    const certs = Array.isArray(row.certificates) ? row.certificates : [];
    certs.forEach((cert, index) => {
      if (cert && cert.certType === 'institution') {
        items.push(formatItem(row, cert, index));
      }
    });
  }

  items.sort((a, b) => {
    const rank = STATUS_SORT_ORDER[a.verificationStatus] - STATUS_SORT_ORDER[b.verificationStatus];
    if (rank !== 0) return rank;
    return a.studentName.localeCompare(b.studentName);
  });

  return items;
}

function applyCertificateDecision({ certificates, certIndex, decision, reason, adminEmail, now = new Date().toISOString() }) {
  const list = Array.isArray(certificates) ? [...certificates] : [];
  const target = list[certIndex];
  if (!target || target.certType !== 'institution') {
    return { notFound: true };
  }

  const isApproval = decision === 'APPROVE';
  const updatedCert = {
    ...target,
    certType: 'institution',
    verificationStatus: isApproval ? 'APPROVED' : 'REJECTED',
    verificationNote: isApproval ? '' : String(reason || '').trim(),
    verificationReviewedAt: now,
    verificationReviewedBy: adminEmail || 'admin'
  };
  list[certIndex] = updatedCert;
  return { nextCertificates: list, updatedCert };
}

exports.extractInstitutionCertificates = extractInstitutionCertificates;
exports.applyCertificateDecision = applyCertificateDecision;

exports.listInstitutionCertificates = async (req, res, next) => {
  try {
    const db = getDB();
    const { rows } = await db.query(
      `SELECT u."id", u."email", u."regNo", p."name", p."username", p."phone", p."certificates"
       FROM "User" u
       JOIN "Profile" p ON p."userId" = u."id"
       WHERE u."role" = 'STUDENT'`
    );
    const items = extractInstitutionCertificates(rows);
    res.json({ success: true, items });
  } catch (err) {
    next(err);
  }
};

exports.reviewInstitutionCertificate = async (req, res, next) => {
  try {
    const { studentId, certIndex } = req.params;
    const { decision, reason } = req.body;
    const db = getDB();

    const { rows } = await db.query(
      `SELECT u."id", u."email", u."regNo", p."name", p."username", p."phone", p."certificates"
       FROM "User" u
       JOIN "Profile" p ON p."userId" = u."id"
       WHERE u."id" = $1 AND u."role" = 'STUDENT'
       LIMIT 1`,
      [studentId]
    );
    if (rows.length === 0) {
      return res.status(404).json({ success: false, error: 'Student profile not found.' });
    }

    const row = rows[0];
    const applied = applyCertificateDecision({
      certificates: row.certificates,
      certIndex,
      decision,
      reason,
      adminEmail: req.admin?.email || 'admin'
    });
    if (applied.notFound) {
      return res.status(404).json({ success: false, error: 'Institution certificate not found.' });
    }

    await db.query(
      'UPDATE "Profile" SET "certificates" = $1::jsonb WHERE "userId" = $2',
      [JSON.stringify(applied.nextCertificates), studentId]
    );

    const updatedItem = formatItem(row, applied.updatedCert, certIndex);
    const isApproval = decision === 'APPROVE';

    let emailSent = false;
    let emailError = null;
    if (row.email) {
      try {
        const template = isApproval
          ? getCertificateApprovalEmail({
              recipientName: updatedItem.studentName,
              studentRegNo: updatedItem.studentRegNo,
              certificateTitle: updatedItem.title,
              institutionName: updatedItem.institutionName
            })
          : getCertificateRejectionEmail({
              recipientName: updatedItem.studentName,
              studentRegNo: updatedItem.studentRegNo,
              certificateTitle: updatedItem.title,
              institutionName: updatedItem.institutionName,
              reason: applied.updatedCert.verificationNote
            });
        await sendMail({ to: row.email, ...template });
        emailSent = true;
      } catch (mailErr) {
        console.error('[AdminMailer] Failed to send certificate verification email:', mailErr.message);
        emailError = mailErr.message;
      }
    } else {
      emailError = 'Student account has no email address.';
    }

    return res.json({
      success: true,
      item: updatedItem,
      emailSent,
      emailError
    });
  } catch (err) {
    return next(err);
  }
};
