const { z } = require('zod');

// middleware/validate.js reads schema.body / .params / .query, so each schema is
// a plain object (a bare z.object would be skipped silently; ISSUES A7).

// A Package.code (packages are edited by admins, so the list isn't fixed here).
const planTypeSchema = z.string().trim().regex(/^[A-Z0-9_]{2,40}$/, 'Invalid plan type');
const couponCode = z.string().trim().min(1).max(40);

const createOrderSchema = {
  body: z.object({
    planType: planTypeSchema,
    couponCode: couponCode.optional().nullable()
  })
};

const checkCouponSchema = {
  body: z.object({ planType: planTypeSchema, code: couponCode })
};

// planType is accepted for older clients but ignored: the plan always comes from
// the stored order.
const verifyPaymentSchema = {
  body: z.object({
    razorpay_order_id: z.string().trim().min(1, 'razorpay_order_id is required').max(100),
    razorpay_payment_id: z.string().trim().min(1, 'razorpay_payment_id is required').max(100),
    razorpay_signature: z.string().trim().min(1, 'razorpay_signature is required').max(256),
    planType: planTypeSchema.optional()
  })
};

module.exports = {
  createOrderSchema,
  checkCouponSchema,
  verifyPaymentSchema
};
