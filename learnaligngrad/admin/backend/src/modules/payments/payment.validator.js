const { z } = require('zod');

exports.createOrderSchema = {
  body: z.object({
    courseSlug: z.string().trim().min(2).max(64).regex(/^[a-z0-9-]+$/),
    planKey: z.string().trim().min(2).max(40).regex(/^[a-z0-9_-]+$/),
    fullName: z.string().trim().min(2, 'Full name is required.').max(120).optional(),
    firstName: z.string().trim().max(80).optional(),
    lastName: z.string().trim().max(80).optional().default(''),
    email: z.string().trim().email('Enter a valid email address.').max(160),
    phone: z.string().trim().min(7, 'Enter a valid phone number.').max(25),
    candidateId: z
      .string()
      .trim()
      .max(64)
      .optional()
      .default('')
      .refine((v) => !v || v.length >= 3, 'Enter a valid AlignGrad Candidate ID.'),
    role: z.string().trim().max(80).optional().default(''),
    goal: z.string().trim().max(240).optional().default('')
  }).strict().refine(
    (data) => Boolean((data.fullName && data.fullName.trim()) || (data.firstName && data.firstName.trim())),
    { message: 'Full name is required.', path: ['fullName'] }
  )
};

exports.verifyPaymentSchema = {
  body: z.object({
    razorpay_order_id: z.string().trim().min(1, 'Order ID is required.'),
    razorpay_payment_id: z.string().trim().min(1, 'Payment ID is required.'),
    razorpay_signature: z.string().trim().min(1, 'Payment signature is required.')
  }).strict()
};

const ALLOWED_STATUSES = new Set(['CREATED', 'PAID', 'FAILED']);

exports.listPaymentsSchema = {
  query: z.object({
    status: z
      .string()
      .trim()
      .optional()
      .refine(
        (val) => !val || val.split(',').every((part) => ALLOWED_STATUSES.has(part.trim().toUpperCase())),
        { message: 'Invalid payment status filter.' }
      )
  })
};
