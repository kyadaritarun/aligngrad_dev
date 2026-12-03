const crypto = require('crypto');
const Razorpay = require('razorpay');
const { prisma } = require('../../infrastructure/database');
const env = require('../../config/env');
const { getPackage, grantsOf, listPackages, offerForRole, offersForRole, addMonths, premiumState, premiumAfterPurchase } = require('./plans');
const { priceWithCoupon } = require('./coupons');
const { companyAllowance } = require('../recruiters/profileAllowance');

const PAYMENTS_NOT_CONFIGURED = 'Payments are not configured on the server. Please contact support.';

// With an empty secret anyone could compute a valid signature, so refuse to run.
const isConfigured = () => Boolean(env.RAZORPAY_KEY_ID && env.RAZORPAY_KEY_SECRET);

const getRazorpayInstance = () => new Razorpay({
  key_id: env.RAZORPAY_KEY_ID,
  key_secret: env.RAZORPAY_KEY_SECRET
});

/** Razorpay checkout signature: HMAC-SHA256(order_id|payment_id), compared in constant time. */
function isValidSignature(orderId, paymentId, signature) {
  const expected = crypto
    .createHmac('sha256', env.RAZORPAY_KEY_SECRET)
    .update(`${orderId}|${paymentId}`)
    .digest('hex');
  const given = Buffer.from(String(signature), 'utf8');
  const wanted = Buffer.from(expected, 'utf8');
  return given.length === wanted.length && crypto.timingSafeEqual(given, wanted);
}

// Job/internship posts use credits; gigs do not. `jobsPosted` is counted up when a job is
// posted (recruiter postJob) and never down, so closing or deleting a job returns no credit.
async function buildQuotaInfo(userId) {
  const company = await prisma.company.findUnique({ where: { userId } });
  const quota = company?.jobPostingQuota ?? 1;
  const totalJobs = company?.jobsPosted ?? 0;
  return {
    jobPostingQuota: quota,
    totalJobs,
    remainingJobs: Math.max(0, quota - totalJobs),
    canPostJob: (quota - totalJobs) > 0
  };
}

/** A recruiter's paid plans that still count now: [{ label, paidAt, validUntil }], newest first. */
async function currentPlans(userId, now = new Date()) {
  const [orders, packages] = await Promise.all([
    prisma.paymentTransaction.findMany({ where: { userId, status: 'PAID' }, orderBy: { createdAt: 'desc' } }),
    listPackages()
  ]);
  return orders
    .filter((order) => !order.validUntil || new Date(order.validUntil) > now)
    .map((order) => ({
      label: packages.find((pkg) => pkg.code === order.planType)?.label || order.planType,
      paidAt: order.paidAt || order.updatedAt,
      validUntil: order.validUntil || null
    }));
}

async function recruiterAllowance(userId) {
  const company = await prisma.company.findUnique({ where: { userId } });
  return company ? companyAllowance(prisma, company) : null;
}

/**
 * POST /payments/coupon { planType, code }: what a coupon would take off a package for the caller,
 * before paying (sheet case 5). The order checks it again.
 */
exports.checkCoupon = async (req, res) => {
  try {
    const plan = await getPackage(req.body.planType);
    if (!plan || !plan.purchasable || !plan.active || plan.role !== req.user.role) {
      return res.status(400).json({ error: 'This package isn’t available.' });
    }
    const priced = await priceWithCoupon(prisma, { code: req.body.code, user: req.user, pkg: plan });
    if (priced.error) return res.status(400).json({ error: priced.error });
    res.json({ code: priced.coupon.code, description: priced.coupon.description, amount: plan.amount, amountOff: priced.amountOff, finalAmount: priced.finalAmount });
  } catch (err) {
    console.error('[Payment] coupon check failed:', err);
    res.status(500).json({ error: 'Server error checking the coupon' });
  }
};

/**
 * Creates a Razorpay order for the caller's own plan (students: lifetime access,
 * recruiters: the job-credit pack).
 */
exports.createOrder = async (req, res) => {
  try {
    if (!isConfigured()) {
      return res.status(503).json({ error: PAYMENTS_NOT_CONFIGURED });
    }

    const { planType, couponCode } = req.body;
    const plan = await getPackage(planType);
    if (!plan || !plan.purchasable || !plan.active) {
      return res.status(400).json({ error: 'This package isn’t available.' });
    }
    if (plan.role !== req.user.role) {
      return res.status(403).json({ error: 'This plan is not available for your account type.' });
    }
    if (plan.premium && req.user.role === 'STUDENT') {
      const buyer = await prisma.user.findUnique({ where: { id: req.user.id }, select: { plan: true, planExpiresAt: true } });
      const state = premiumState(buyer);
      if (state.premium && !state.expiresAt) {
        return res.status(409).json({ error: 'You already have Student Pro for life.' });
      }
    }
    if (plan.jobCredits) {
      const company = await prisma.company.findUnique({ where: { userId: req.user.id } });
      if (!company) {
        return res.status(404).json({ error: 'Create your company profile before buying job credits.' });
      }
    }

    // A coupon is checked again here: the client's price is never trusted (sheet case 5).
    let amount = plan.amount;
    let coupon = null;
    let discount = null;
    if (couponCode) {
      const priced = await priceWithCoupon(prisma, { code: couponCode, user: req.user, pkg: plan });
      if (priced.error) return res.status(400).json({ error: priced.error });
      ({ coupon } = priced);
      amount = priced.finalAmount;
      discount = priced.amountOff;
    }

    const razorpay = getRazorpayInstance();
    const shortUserId = req.user.id.slice(-6);
    const receipt = `rcpt_${shortUserId}_${Date.now()}`.slice(0, 40);

    const order = await razorpay.orders.create({
      amount,
      currency: plan.currency,
      receipt,
      notes: {
        userId: req.user.id,
        userRole: req.user.role,
        planType,
        ...(coupon ? { couponCode: coupon.code } : {})
      }
    });

    await prisma.paymentTransaction.create({
      data: {
        userId: req.user.id,
        orderId: order.id,
        amount,
        currency: plan.currency,
        planType,
        status: 'CREATED',
        grants: grantsOf(plan), // what this purchase gives, fixed now (sheet case 18)
        couponId: coupon?.id || null,
        discount
      }
    });

    return res.status(201).json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: env.RAZORPAY_KEY_ID,
      planType,
      discount
    });
  } catch (err) {
    console.error('[Payment] Error creating order:', err);
    return res.status(500).json({ error: 'Failed to initiate payment order with gateway' });
  }
};

/**
 * Verifies a Razorpay payment and grants the plan exactly once.
 *
 * The order must belong to the caller and the plan comes from the stored order,
 * never from the request. The CREATED → PAID switch and the grant run in one
 * transaction, and the switch only matches an unpaid order, so replaying the same
 * signature (or racing two requests) can never credit twice (ISSUES P1).
 */
exports.verifyPayment = async (req, res) => {
  try {
    if (!isConfigured()) {
      return res.status(503).json({ error: PAYMENTS_NOT_CONFIGURED });
    }

    const {
      razorpay_order_id: orderId,
      razorpay_payment_id: paymentId,
      razorpay_signature: signature
    } = req.body;

    const transaction = await prisma.paymentTransaction.findUnique({ where: { orderId } });
    if (!transaction || transaction.userId !== req.user.id) {
      return res.status(404).json({ error: 'Payment order not found.' });
    }

    if (!isValidSignature(orderId, paymentId, signature)) {
      console.warn('[Payment] Invalid signature for order:', orderId);
      return res.status(400).json({ error: 'Invalid payment signature. Verification failed.' });
    }

    const plan = await getPackage(transaction.planType);
    if (!plan) {
      return res.status(400).json({ error: 'This order is for an unknown plan.' });
    }
    // What the order was sold with; orders from before packages were editable use the package now.
    const grants = transaction.grants || grantsOf(plan);
    if (plan.role !== req.user.role) {
      return res.status(403).json({ error: 'This plan is not available for your account type.' });
    }

    let granted = false;
    if (transaction.status === 'CREATED') {
      const now = new Date();
      granted = await prisma.$transaction(async (tx) => {
        const claimed = await tx.paymentTransaction.updateMany({
          where: { orderId, userId: req.user.id, status: 'CREATED' },
          // A plan with a length ends that many months after payment (null = no end).
          data: { paymentId, signature, status: 'PAID', paidAt: now, validUntil: grants.durationMonths ? addMonths(now, grants.durationMonths) : null }
        });
        if (claimed.count !== 1) return false; // a concurrent request got here first

        if (grants.premium) {
          // Time is added to any Pro time left; a lifetime plan stays for life.
          const buyer = await tx.user.findUnique({ where: { id: req.user.id }, select: { plan: true, planExpiresAt: true } });
          await tx.user.update({
            where: { id: req.user.id },
            data: { ...premiumAfterPurchase(buyer, grants.durationMonths, now), planPurchasedAt: now }
          });
        }
        if (grants.jobCredits) {
          await tx.company.update({
            where: { userId: req.user.id },
            data: { jobPostingQuota: { increment: grants.jobCredits } }
          });
        }
        // The coupon is used up only now that the payment went through (sheet case 5).
        if (transaction.couponId) {
          await tx.couponRedemption.createMany({
            data: [{ couponId: transaction.couponId, userId: req.user.id, orderId, amountOff: transaction.discount || 0 }],
            skipDuplicates: true
          });
        }
        return true;
      });
    }

    if (!granted) {
      // Already credited. Answer a retry of the same payment as a success without
      // granting again; anything else is a reuse attempt.
      const current = await prisma.paymentTransaction.findUnique({ where: { orderId } });
      if (current?.status !== 'PAID' || current.paymentId !== paymentId) {
        return res.status(409).json({ error: 'This payment order has already been used.' });
      }
    }

    const account = await prisma.user.findUnique({ where: { id: req.user.id }, select: { plan: true, planExpiresAt: true } });
    const state = premiumState(account);
    return res.json({
      success: true,
      alreadyProcessed: !granted,
      message: granted ? 'Payment verified and plan upgraded successfully!' : 'This payment was already verified.',
      plan: state.premium ? 'PREMIUM' : 'FREE',
      planExpiresAt: state.expiresAt,
      quotaInfo: grants.jobCredits ? await buildQuotaInfo(req.user.id) : null
    });
  } catch (err) {
    console.error('[Payment] Error verifying payment:', err);
    return res.status(500).json({ error: 'Server error during payment verification' });
  }
};

/**
 * The caller's plan, the plan they can buy (price comes from plans.js) and,
 * for recruiters, their job-credit quota.
 */
exports.getPlanStatus = async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: { id: true, email: true, role: true, plan: true, planPurchasedAt: true, planExpiresAt: true }
    });

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // A timed Student Pro plan counts only until its end date.
    const state = premiumState(user);
    return res.json({
      plan: state.premium ? 'PREMIUM' : 'FREE',
      planPurchasedAt: user.planPurchasedAt,
      planExpiresAt: state.expiresAt, // null = for life (or not premium)
      isPremium: state.premium,
      role: user.role,
      // Recruiters: the plans bought that still count now, with when each ends (null = no end).
      currentPlans: user.role === 'RECRUITER' ? await currentPlans(user.id) : null,
      offer: await offerForRole(user.role),
      offers: await offersForRole(user.role),
      quotaInfo: user.role === 'RECRUITER' ? await buildQuotaInfo(user.id) : null,
      // Profile views and downloads used and allowed (sheet case 16); limit null = unlimited.
      profileAllowance: user.role === 'RECRUITER' ? await recruiterAllowance(user.id) : null
    });
  } catch (err) {
    console.error('[Payment] Error fetching plan status:', err);
    return res.status(500).json({ error: 'Server error fetching plan status' });
  }
};

/** The caller's completed payments, newest first. Gateway ids and signatures are not returned. */
exports.getPaymentHistory = async (req, res) => {
  try {
    const packages = await listPackages();
    const rows = await prisma.paymentTransaction.findMany({
      where: { userId: req.user.id, status: 'PAID' },
      orderBy: { updatedAt: 'desc' },
      take: 100
    });

    return res.json({
      payments: rows.map((row) => ({
        id: row.id,
        planType: row.planType,
        label: packages.find((pkg) => pkg.code === row.planType)?.label || row.planType,
        amount: row.amount,
        currency: row.currency,
        status: row.status,
        paidAt: row.updatedAt,
        createdAt: row.createdAt
      }))
    });
  } catch (err) {
    console.error('[Payment] Error fetching payment history:', err);
    return res.status(500).json({ error: 'Server error fetching payment history' });
  }
};
