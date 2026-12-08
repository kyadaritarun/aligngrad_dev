process.env.NODE_ENV = 'test';

const crypto = require('crypto');
const test = require('node:test');
const assert = require('node:assert/strict');
const paymentService = require('../src/modules/payments/payment.service');

const SECRET = 'test_rzp_secret_123';

function makeGateway(configured = true) {
  return {
    isConfigured: () => configured,
    getKeyId: () => 'rzp_test_abc',
    async createOrder({ amountPaise }) {
      return { id: `order_${amountPaise}`, amount: amountPaise, currency: 'INR' };
    },
    isValidSignature(orderId, paymentId, signature) {
      const expected = crypto.createHmac('sha256', SECRET).update(`${orderId}|${paymentId}`).digest('hex');
      return signature === expected;
    }
  };
}

function makeFakeDb({ checkoutMode = 'RAZORPAY', priceInr = 9999, active = true } = {}) {
  const rows = [];
  return {
    rows,
    async query(sql, params = []) {
      if (sql.includes('FROM learn_course_plans p')) {
        return {
          rows: [
            {
              id: 'data-analytics__elearning',
              course_slug: 'data-analytics',
              course_name: 'Data Analytics',
              plan_key: 'elearning',
              name: 'E-Learning',
              price_inr: priceInr,
              currency: '₹',
              cta_label: 'Enroll Now',
              description: 'Self-paced',
              features: ['SQL'],
              featured: false,
              badge: null,
              checkout_mode: checkoutMode,
              active,
              sort_order: 1
            }
          ]
        };
      }
      if (sql.startsWith('INSERT INTO learn_payments')) {
        rows.push({
          id: params[0],
          course_slug: params[1],
          plan_id: params[2],
          plan_key: params[3],
          plan_name: params[4],
          order_id: params[5],
          amount_paise: params[6],
          currency: 'INR',
          status: 'CREATED',
          first_name: params[7],
          last_name: params[8],
          email: params[9],
          phone: params[10],
          learner_role: params[11],
          goal: params[12],
          candidate_id: params[13],
          payment_id: null,
          paid_at: null,
          created_at: new Date().toISOString()
        });
        return { rows: [] };
      }
      if (sql.startsWith('SELECT * FROM learn_payments WHERE order_id')) {
        return { rows: rows.filter((r) => r.order_id === params[0]) };
      }
      if (sql.startsWith('UPDATE learn_payments')) {
        const row = rows.find((r) => r.order_id === params[0] && r.status === 'CREATED');
        if (!row) return { rows: [] };
        row.status = 'PAID';
        row.payment_id = params[1];
        row.signature = params[2];
        row.paid_at = new Date().toISOString();
        return { rows: [row] };
      }
      throw new Error(`Unexpected SQL: ${sql}`);
    }
  };
}

const allowCandidate = async (candidateId) => ({
  verified: Boolean(candidateId && String(candidateId).toUpperCase() === 'CAN001'),
  candidateId: String(candidateId || '').trim().toUpperCase()
});

test('createPaymentOrder prices from server plan, requires verified candidateId, and refuses ENQUIRY plans', async () => {
  const db = makeFakeDb({ priceInr: 12500 });
  const order = await paymentService.createPaymentOrder({
    db,
    gateway: makeGateway(true),
    verifyCandidate: allowCandidate,
    payload: {
      courseSlug: 'data-analytics',
      planKey: 'elearning',
      fullName: 'Asha Rao',
      email: 'asha@example.com',
      phone: '9876543210',
      candidateId: 'can001'
    }
  });
  assert.equal(order.amount, 1250000);
  assert.equal(order.keyId, 'rzp_test_abc');
  assert.equal(order.candidateId, 'CAN001');
  assert.equal(db.rows[0].status, 'CREATED');
  assert.equal(db.rows[0].first_name, 'Asha');
  assert.equal(db.rows[0].last_name, 'Rao');
  assert.equal(db.rows[0].candidate_id, 'CAN001');

  const noCandidateOrder = await paymentService.createPaymentOrder({
    db,
    gateway: makeGateway(true),
    verifyCandidate: allowCandidate,
    payload: {
      courseSlug: 'data-analytics',
      planKey: 'elearning',
      fullName: 'Riya',
      email: 'riya@example.com',
      phone: '9876543210'
    }
  });
  assert.equal(noCandidateOrder.candidateId, '');
  assert.equal(db.rows[1].candidate_id, '');

  await assert.rejects(
    () => paymentService.createPaymentOrder({
      db,
      gateway: makeGateway(true),
      verifyCandidate: allowCandidate,
      payload: {
        courseSlug: 'data-analytics',
        planKey: 'elearning',
        fullName: 'Asha Rao',
        email: 'asha@example.com',
        phone: '9876543210',
        candidateId: 'CAN999'
      }
    }),
    /Candidate ID not found/
  );

  const enquiryDb = makeFakeDb({ checkoutMode: 'ENQUIRY' });
  await assert.rejects(
    () => paymentService.createPaymentOrder({
      db: enquiryDb,
      gateway: makeGateway(true),
      verifyCandidate: allowCandidate,
      payload: {
        courseSlug: 'data-analytics',
        planKey: 'live',
        fullName: 'Asha Rao',
        email: 'asha@example.com',
        phone: '9876543210',
        candidateId: 'CAN001'
      }
    }),
    /advisor enquiry/
  );
});

test('verifyPaymentOrder checks HMAC signature, supports idempotent replay, and blocks mismatched payment id', async () => {
  const db = makeFakeDb({ priceInr: 9999 });
  const gateway = makeGateway(true);
  const order = await paymentService.createPaymentOrder({
    db,
    gateway,
    verifyCandidate: allowCandidate,
    payload: {
      courseSlug: 'data-analytics',
      planKey: 'elearning',
      firstName: 'Asha',
      lastName: 'Rao',
      email: 'asha@example.com',
      phone: '9876543210',
      candidateId: 'CAN001'
    }
  });

  await assert.rejects(
    () => paymentService.verifyPaymentOrder({
      db,
      gateway,
      payload: {
        razorpay_order_id: order.orderId,
        razorpay_payment_id: 'pay_1',
        razorpay_signature: 'bad_sig'
      }
    }),
    /Invalid payment signature/
  );

  const sig = crypto.createHmac('sha256', SECRET).update(`${order.orderId}|pay_1`).digest('hex');
  const paid = await paymentService.verifyPaymentOrder({
    db,
    gateway,
    payload: { razorpay_order_id: order.orderId, razorpay_payment_id: 'pay_1', razorpay_signature: sig }
  });
  assert.equal(paid.alreadyProcessed, false);
  assert.equal(paid.payment.status, 'PAID');

  const replay = await paymentService.verifyPaymentOrder({
    db,
    gateway,
    payload: { razorpay_order_id: order.orderId, razorpay_payment_id: 'pay_1', razorpay_signature: sig }
  });
  assert.equal(replay.alreadyProcessed, true);

  const otherSig = crypto.createHmac('sha256', SECRET).update(`${order.orderId}|pay_2`).digest('hex');
  await assert.rejects(
    () => paymentService.verifyPaymentOrder({
      db,
      gateway,
      payload: { razorpay_order_id: order.orderId, razorpay_payment_id: 'pay_2', razorpay_signature: otherSig }
    }),
    /another payment ID/
  );
});

test('listPayments passes optional status array filter cleanly', async () => {
  const calls = [];
  const fakeDb = {
    async query(sql, params) {
      calls.push({ sql, params });
      return {
        rows: [
          {
            id: 'lp_1',
            course_slug: 'devops',
            course_name: 'DevOps',
            plan_key: 'campus',
            plan_name: 'Campus Immersion Program',
            order_id: 'order_1',
            payment_id: null,
            amount_paise: 4999900,
            currency: 'INR',
            status: 'CREATED',
            first_name: 'Tarun',
            last_name: '',
            email: 'tarun@example.com',
            phone: '9876543210',
            candidate_id: 'CAN001',
            created_at: new Date().toISOString()
          }
        ]
      };
    }
  };

  await paymentService.listPayments(fakeDb, ['paid']);
  assert.match(calls[0].sql, /WHERE p\.status = ANY\(\$1::text\[\]\)/);
  assert.deepEqual(calls[0].params, [['PAID']]);

  const rows = await paymentService.listPayments(fakeDb, ['CREATED', 'FAILED']);
  assert.deepEqual(calls[1].params, [['CREATED', 'FAILED']]);
  assert.equal(rows[0].candidateId, 'CAN001');
});
