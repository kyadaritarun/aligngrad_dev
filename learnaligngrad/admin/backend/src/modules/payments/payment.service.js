const crypto = require('crypto');
const courseService = require('../courses/course.service');
const { verifyCandidateId } = require('../candidates/candidateVerification.service');

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
    this.expose = true;
  }
}

function splitNameParts(payload) {
  const full = String(payload.fullName || '').trim();
  if (full) {
    const parts = full.split(/\s+/);
    return {
      firstName: parts[0],
      lastName: parts.slice(1).join(' ')
    };
  }
  return {
    firstName: String(payload.firstName || '').trim(),
    lastName: String(payload.lastName || '').trim()
  };
}

async function createPaymentOrder({ db, gateway, payload, verifyCandidate = verifyCandidateId }) {
  if (!gateway.isConfigured()) {
    throw new HttpError(503, 'Razorpay is not configured on the server.');
  }

  let verifiedCandidateId = '';
  const rawCandidateId = String(payload.candidateId || '').trim();
  if (rawCandidateId) {
    const candidateCheck = await verifyCandidate(rawCandidateId);
    if (!candidateCheck || !candidateCheck.verified) {
      throw new HttpError(
        400,
        'Candidate ID not found in AlignGrad. Check Profile → About You on aligngrad.com or leave it blank.'
      );
    }
    verifiedCandidateId = candidateCheck.candidateId;
  }

  const plan = await courseService.findPlanForCheckout(db, payload.courseSlug, payload.planKey);
  if (!plan || !plan.active) {
    throw new HttpError(404, 'Selected course plan is not available.');
  }
  if (plan.checkoutMode !== 'RAZORPAY') {
    throw new HttpError(400, 'This plan uses advisor enquiry rather than direct checkout.');
  }

  const amountPaise = Math.round(Number(plan.price) * 100);
  if (!Number.isInteger(amountPaise) || amountPaise < 100) {
    throw new HttpError(400, 'Invalid plan amount.');
  }

  const { firstName, lastName } = splitNameParts(payload);
  const paymentRowId = `lp_${crypto.randomUUID().replace(/-/g, '').slice(0, 20)}`;
  const receipt = `lg_${Date.now().toString(36)}_${paymentRowId.slice(-6)}`;
  const order = await gateway.createOrder({
    amountPaise,
    currency: 'INR',
    receipt,
    notes: {
      courseSlug: payload.courseSlug,
      planKey: payload.planKey,
      email: payload.email,
      ...(verifiedCandidateId ? { candidateId: verifiedCandidateId } : {})
    }
  });

  await db.query(
    `INSERT INTO learn_payments (
       id, course_slug, plan_id, plan_key, plan_name, order_id, amount_paise, currency, status,
       first_name, last_name, email, phone, learner_role, goal, candidate_id
     )
     VALUES ($1, $2, $3, $4, $5, $6, $7, 'INR', 'CREATED', $8, $9, $10, $11, $12, $13, $14)`,
    [
      paymentRowId,
      payload.courseSlug,
      plan.planId,
      plan.id,
      plan.name,
      order.id,
      amountPaise,
      firstName,
      lastName,
      payload.email,
      payload.phone,
      payload.role || '',
      payload.goal || '',
      verifiedCandidateId
    ]
  );

  return {
    orderId: order.id,
    amount: amountPaise,
    currency: 'INR',
    keyId: gateway.getKeyId(),
    courseName: plan.courseName,
    planName: plan.name,
    candidateId: verifiedCandidateId
  };
}

async function verifyPaymentOrder({ db, gateway, payload }) {
  if (!gateway.isConfigured()) {
    throw new HttpError(503, 'Razorpay is not configured on the server.');
  }

  const { razorpay_order_id: orderId, razorpay_payment_id: paymentId, razorpay_signature: signature } = payload;
  if (!gateway.isValidSignature(orderId, paymentId, signature)) {
    throw new HttpError(400, 'Invalid payment signature.');
  }

  const found = await db.query('SELECT * FROM learn_payments WHERE order_id = $1', [orderId]);
  if (found.rows.length === 0) {
    throw new HttpError(404, 'Order not found.');
  }
  const existing = found.rows[0];
  if (existing.status === 'PAID') {
    if (existing.payment_id === paymentId) {
      return { alreadyProcessed: true, payment: formatPaymentRow(existing) };
    }
    throw new HttpError(409, 'This order was already paid with another payment ID.');
  }

  const updated = await db.query(
    `UPDATE learn_payments
     SET status = 'PAID', payment_id = $2, signature = $3, paid_at = NOW(), updated_at = NOW()
     WHERE order_id = $1 AND status = 'CREATED'
     RETURNING *`,
    [orderId, paymentId, signature]
  );

  if (updated.rows.length === 0) {
    throw new HttpError(409, 'Payment state changed concurrently. Please refresh.');
  }

  return { alreadyProcessed: false, payment: formatPaymentRow(updated.rows[0]) };
}

function formatPaymentRow(row) {
  return {
    id: row.id,
    courseSlug: row.course_slug,
    courseName: row.course_name || row.course_slug,
    planKey: row.plan_key,
    planName: row.plan_name,
    orderId: row.order_id,
    paymentId: row.payment_id || null,
    amountPaise: Number(row.amount_paise),
    amountInr: Math.round(Number(row.amount_paise) / 100),
    currency: row.currency || 'INR',
    status: row.status,
    firstName: row.first_name,
    lastName: row.last_name,
    fullName: [row.first_name, row.last_name].filter(Boolean).join(' '),
    email: row.email,
    phone: row.phone,
    candidateId: row.candidate_id || '',
    learnerRole: row.learner_role || '',
    goal: row.goal || '',
    paidAt: row.paid_at || null,
    createdAt: row.created_at
  };
}

async function listPayments(db, statuses = null) {
  const cleanStatuses = Array.isArray(statuses)
    ? statuses.map((s) => String(s).trim().toUpperCase()).filter(Boolean)
    : [];

  const params = [];
  let whereSql = '';
  if (cleanStatuses.length > 0) {
    params.push(cleanStatuses);
    whereSql = 'WHERE p.status = ANY($1::text[])';
  }

  const res = await db.query(
    `SELECT p.*, c.name AS course_name
     FROM learn_payments p
     LEFT JOIN learn_courses c ON c.slug = p.course_slug
     ${whereSql}
     ORDER BY p.created_at DESC
     LIMIT 300`,
    params
  );
  return res.rows.map(formatPaymentRow);
}

module.exports = {
  HttpError,
  createPaymentOrder,
  verifyPaymentOrder,
  listPayments,
  formatPaymentRow
};
