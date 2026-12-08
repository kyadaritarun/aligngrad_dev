const { getDB } = require('../../config/database');
const razorpayGateway = require('../../config/razorpay');
const paymentService = require('./payment.service');

exports.createOrder = async (req, res, next) => {
  try {
    const result = await paymentService.createPaymentOrder({
      db: getDB(),
      gateway: razorpayGateway,
      payload: req.body
    });
    return res.json({ success: true, ...result });
  } catch (err) {
    return next(err);
  }
};

exports.verifyPayment = async (req, res, next) => {
  try {
    const result = await paymentService.verifyPaymentOrder({
      db: getDB(),
      gateway: razorpayGateway,
      payload: req.body
    });
    return res.json({ success: true, ...result });
  } catch (err) {
    return next(err);
  }
};

exports.getAdminPayments = async (req, res, next) => {
  try {
    const rawStatus = String(req.query.status || '').trim();
    const statuses = rawStatus
      ? rawStatus.split(',').map((s) => s.trim().toUpperCase()).filter(Boolean)
      : null;
    const payments = await paymentService.listPayments(getDB(), statuses);
    return res.json({ success: true, payments });
  } catch (err) {
    return next(err);
  }
};
