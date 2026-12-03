// Coupon codes (sheet case 5): created by admins in admin_ws, entered at checkout. Checked when the
// buyer applies one and again when the order is made; used up (CouponRedemption) only when the
// payment succeeds. Once per coupon and account.
const MIN_AMOUNT = 100; // Razorpay charges at least ₹1, so a coupon never takes the price below that

const normalizeCode = (code) => String(code || '').trim().toUpperCase();

/** How much `coupon` takes off `amount` (paise), never below MIN_AMOUNT. */
function discountFor(coupon, amount) {
  const raw = coupon.discountType === 'PERCENT' ? Math.round((amount * coupon.discountValue) / 100) : coupon.discountValue;
  return Math.max(0, Math.min(raw, amount - MIN_AMOUNT));
}

/**
 * The price of `pkg` for `user` with coupon `code`: { coupon, amountOff, finalAmount }, or
 * { error } saying plainly why the code can't be used.
 */
async function priceWithCoupon(prisma, { code, user, pkg, now = new Date() }) {
  const coupon = await prisma.coupon.findUnique({ where: { code: normalizeCode(code) } });
  if (!coupon || !coupon.active) return { error: 'This coupon code isn’t valid.' };
  if (coupon.validFrom && now < new Date(coupon.validFrom)) return { error: 'This coupon isn’t active yet.' };
  if (coupon.validUntil && now > new Date(coupon.validUntil)) return { error: 'This coupon has expired.' };
  if (coupon.role !== 'ALL' && coupon.role !== user.role) return { error: 'This coupon isn’t for your account type.' };
  if (coupon.packageCode && coupon.packageCode !== pkg.code) return { error: 'This coupon is for a different package.' };
  if (await prisma.couponRedemption.findFirst({ where: { couponId: coupon.id, userId: user.id } })) {
    return { error: 'You’ve already used this coupon.' };
  }
  if (coupon.maxRedemptions != null && (await prisma.couponRedemption.count({ where: { couponId: coupon.id } })) >= coupon.maxRedemptions) {
    return { error: 'This coupon has been fully used.' };
  }
  const amountOff = discountFor(coupon, pkg.amount);
  return { coupon, amountOff, finalAmount: pkg.amount - amountOff };
}

module.exports = { MIN_AMOUNT, normalizeCode, discountFor, priceWithCoupon };
