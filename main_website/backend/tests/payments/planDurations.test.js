// Plans admins create with a length in months (Package.durationMonths). A timed Student Pro plan
// ends at User.planExpiresAt and buying again adds to the time left; a recruiter plan's profile
// views and downloads stop counting when it ends. Runs on the in-memory test store.
process.env.NODE_ENV = 'test';
process.env.DATABASE_URL = '';

const test = require('node:test');
const assert = require('node:assert');
const crypto = require('crypto');
const env = require('../../src/config/env');
const { prisma, isMock } = require('../../src/infrastructure/database');
const { invalidate } = require('../../src/shared/cache/ttlCache');
const payments = require('../../src/modules/payments/payment.controller');
const { addMonths, premiumState, premiumAfterPurchase, offersForRole, offerForRole } = require('../../src/modules/payments/plans');
const { companyAllowance } = require('../../src/modules/recruiters/profileAllowance');

const DAY = 24 * 60 * 60 * 1000;
function fakeRes() {
  return {
    statusCode: 200,
    body: undefined,
    status(code) { this.statusCode = code; return this; },
    json(payload) { this.body = payload; return this; }
  };
}

let seq = 0;
async function makeUser(role) {
  seq += 1;
  const user = await prisma.user.create({ data: { email: `plan${seq}@durations.example`, password: 'x', role } });
  return { id: user.id, role, email: user.email };
}

/** Pays for `planType` as `user` through createOrder's checks and verifyPayment. */
async function buy(user, planType) {
  const orderId = `order_${crypto.randomBytes(5).toString('hex')}`;
  const pkg = await prisma.package.findUnique({ where: { code: planType } });
  await prisma.paymentTransaction.create({
    data: {
      userId: user.id, orderId, amount: pkg.amount, currency: 'INR', planType, status: 'CREATED',
      grants: { premium: pkg.premium, jobCredits: pkg.jobCredits ?? null, profileViews: pkg.profileViews ?? null, profileDownloads: pkg.profileDownloads ?? null, durationMonths: pkg.durationMonths ?? null }
    }
  });
  const signature = crypto.createHmac('sha256', env.RAZORPAY_KEY_SECRET).update(`${orderId}|pay_${orderId}`).digest('hex');
  const res = fakeRes();
  await payments.verifyPayment({ user, body: { razorpay_order_id: orderId, razorpay_payment_id: `pay_${orderId}`, razorpay_signature: signature } }, res);
  assert.strictEqual(res.statusCode, 200, JSON.stringify(res.body));
  return { res, orderId };
}

const status = async (user) => {
  const res = fakeRes();
  await payments.getPlanStatus({ user }, res);
  return res.body;
};

test.before(async () => {
  env.RAZORPAY_KEY_ID = 'rzp_test';
  env.RAZORPAY_KEY_SECRET = 'secret';
  await prisma.package.create({ data: { code: 'STUDENT_6M', role: 'STUDENT', label: 'Pro 6 months', amount: 99900, currency: 'INR', purchasable: true, active: true, premium: true, durationMonths: 6 } });
  await prisma.package.create({ data: { code: 'STUDENT_1M', role: 'STUDENT', label: 'Pro 1 month', amount: 29900, currency: 'INR', purchasable: true, active: true, premium: true, durationMonths: 1 } });
  await prisma.package.create({ data: { code: 'STUDENT_OFF', role: 'STUDENT', label: 'Old plan', amount: 100, currency: 'INR', purchasable: true, active: false, premium: true, durationMonths: 1 } });
  await prisma.package.create({ data: { code: 'RECRUITER_VIEWS', role: 'RECRUITER', label: 'Views pack', amount: 50000, currency: 'INR', purchasable: true, active: true, premium: false, profileViews: 5, durationMonths: 1 } });
  invalidate('packages:');
});

test('runs against the mock database', () => {
  assert.strictEqual(isMock(), true);
});

test('offers: every active plan for the role, cheapest first; quick checkout picks one with job credits for recruiters', async () => {
  assert.deepStrictEqual((await offersForRole('STUDENT')).map((offer) => [offer.planType, offer.durationMonths]), [
    ['STUDENT_1M', 1], ['STUDENT_6M', 6], ['STUDENT_LIFETIME', null]
  ]);
  assert.deepStrictEqual((await offersForRole('RECRUITER')).map((offer) => offer.planType), ['RECRUITER_VIEWS', 'RECRUITER_5_PACK']);
  assert.strictEqual((await offerForRole('RECRUITER')).planType, 'RECRUITER_5_PACK');
  assert.strictEqual((await offerForRole('STUDENT')).planType, 'STUDENT_1M');
});

test('Pro rules: timed plans end, buying again adds time, lifetime stays for life', () => {
  const now = new Date('2026-12-03T10:00:00Z');
  assert.deepStrictEqual(premiumState({ plan: 'FREE' }, now), { premium: false, expiresAt: null });
  assert.deepStrictEqual(premiumState({ plan: 'PREMIUM', planExpiresAt: null }, now), { premium: true, expiresAt: null });
  assert.strictEqual(premiumState({ plan: 'PREMIUM', planExpiresAt: new Date(now.getTime() - 1) }, now).premium, false, 'ended');

  assert.deepStrictEqual(premiumAfterPurchase({ plan: 'FREE' }, 1, now), { plan: 'PREMIUM', planExpiresAt: addMonths(now, 1) });
  const running = { plan: 'PREMIUM', planExpiresAt: addMonths(now, 2) };
  assert.deepStrictEqual(premiumAfterPurchase(running, 6, now).planExpiresAt, addMonths(running.planExpiresAt, 6), 'added to the time left');
  const lapsed = { plan: 'PREMIUM', planExpiresAt: new Date(now.getTime() - DAY) };
  assert.deepStrictEqual(premiumAfterPurchase(lapsed, 1, now).planExpiresAt, addMonths(now, 1), 'starts again from today');
  assert.deepStrictEqual(premiumAfterPurchase(running, null, now), { plan: 'PREMIUM', planExpiresAt: null }, 'lifetime replaces timed');
  assert.deepStrictEqual(premiumAfterPurchase({ plan: 'PREMIUM', planExpiresAt: null }, 1, now), { plan: 'PREMIUM', planExpiresAt: null }, 'lifetime stays');
});

test('a student buys 1 month, then 6 more; Pro shows its end date, and ends', async () => {
  const student = await makeUser('STUDENT');
  const { res, orderId } = await buy(student, 'STUDENT_1M');
  assert.strictEqual(res.body.plan, 'PREMIUM');
  const firstEnd = new Date(res.body.planExpiresAt);
  assert.ok(Math.abs(firstEnd - addMonths(new Date(), 1)) < 5000, `ends in a month: ${firstEnd.toISOString()}`);
  const order = await prisma.paymentTransaction.findUnique({ where: { orderId } });
  assert.ok(order.paidAt instanceof Date && order.validUntil instanceof Date);

  const again = await buy(student, 'STUDENT_6M');
  assert.strictEqual(new Date(again.res.body.planExpiresAt).getTime(), addMonths(firstEnd, 6).getTime(), '6 months on top of the month left');
  const shown = await status(student);
  assert.strictEqual(shown.isPremium, true);
  assert.strictEqual(new Date(shown.planExpiresAt).getTime(), addMonths(firstEnd, 6).getTime());

  // Time passes: the plan ended yesterday.
  await prisma.user.update({ where: { id: student.id }, data: { planExpiresAt: new Date(Date.now() - DAY) } });
  const after = await status(student);
  assert.deepStrictEqual([after.plan, after.isPremium, after.planExpiresAt], ['FREE', false, null]);
});

test('lifetime Pro can’t be bought twice, and turned-off plans can’t be bought', async () => {
  const student = await makeUser('STUDENT');
  await buy(student, 'STUDENT_LIFETIME');
  assert.strictEqual((await status(student)).planExpiresAt, null);
  const res = fakeRes();
  await payments.createOrder({ user: student, body: { planType: 'STUDENT_1M' } }, res);
  assert.strictEqual(res.statusCode, 409);
  assert.match(res.body.error, /for life/);

  const off = fakeRes();
  await payments.createOrder({ user: await makeUser('STUDENT'), body: { planType: 'STUDENT_OFF' } }, off);
  assert.strictEqual(off.statusCode, 400);
});

test('a recruiter plan’s views count while it runs; when it ends they go, and counting starts again', async () => {
  const recruiter = await makeUser('RECRUITER');
  const company = await prisma.company.create({ data: { userId: recruiter.id, name: 'Timed Co', photos: [], verificationStatus: 'APPROVED', verified: true } });
  await prisma.package.update({ where: { code: 'RECRUITER_FREE' }, data: { profileViews: 1 } });
  invalidate('packages:');
  try {
    const { orderId } = await buy(recruiter, 'RECRUITER_VIEWS');
    const twoHoursAgo = new Date(Date.now() - 2 * 60 * 60 * 1000);
    await prisma.profileView.createMany({ data: ['a', 'b', 'c'].map((profileId) => ({ companyId: company.id, profileId, createdAt: twoHoursAgo })) });
    assert.deepStrictEqual((await companyAllowance(prisma, company)).profileViews, { limit: 1 + 5, used: 3 });
    const current = (await status(recruiter)).currentPlans;
    assert.deepStrictEqual(current.map((plan) => plan.label), ['Views pack']);
    assert.ok(current[0].validUntil);

    // The plan ended an hour ago: only the free tier is left, and earlier views no longer count.
    const order = await prisma.paymentTransaction.findUnique({ where: { orderId } });
    await prisma.paymentTransaction.update({ where: { orderId }, data: { validUntil: new Date(Date.now() - 60 * 60 * 1000) } });
    assert.deepStrictEqual((await companyAllowance(prisma, company)).profileViews, { limit: 1, used: 0 });
    assert.deepStrictEqual((await status(recruiter)).currentPlans, []);
    assert.ok(order.paidAt);
  } finally {
    await prisma.package.update({ where: { code: 'RECRUITER_FREE' }, data: { profileViews: null } });
    invalidate('packages:');
  }
});
