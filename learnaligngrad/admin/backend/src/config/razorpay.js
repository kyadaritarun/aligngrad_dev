const crypto = require('crypto');
const Razorpay = require('razorpay');
const env = require('./env');

const isConfigured = () => Boolean(env.RAZORPAY_KEY_ID && env.RAZORPAY_KEY_SECRET);

function getClient() {
  if (!isConfigured()) {
    throw new Error('Razorpay is not configured on the server.');
  }
  return new Razorpay({
    key_id: env.RAZORPAY_KEY_ID,
    key_secret: env.RAZORPAY_KEY_SECRET
  });
}

function isValidSignature(orderId, paymentId, signature, secret = env.RAZORPAY_KEY_SECRET) {
  if (!secret || !orderId || !paymentId || !signature) return false;
  const expected = crypto
    .createHmac('sha256', secret)
    .update(`${orderId}|${paymentId}`)
    .digest('hex');
  const given = Buffer.from(String(signature), 'utf8');
  const wanted = Buffer.from(expected, 'utf8');
  return given.length === wanted.length && crypto.timingSafeEqual(given, wanted);
}

async function createOrder({ amountPaise, currency = 'INR', receipt, notes = {} }) {
  const client = getClient();
  return client.orders.create({
    amount: amountPaise,
    currency,
    receipt,
    notes
  });
}

module.exports = {
  isConfigured,
  isValidSignature,
  createOrder,
  getKeyId: () => env.RAZORPAY_KEY_ID
};
