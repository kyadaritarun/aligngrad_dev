const { z } = require('zod');

const slugSchema = z.string().trim().min(2).max(64).regex(/^[a-z0-9-]+$/, 'Invalid course slug.');
const planKeySchema = z.string().trim().min(2).max(40).regex(/^[a-z0-9_-]+$/, 'Invalid plan key.');

exports.publicPlansSchema = {
  params: z.object({ slug: slugSchema })
};

exports.updateCourseSchema = {
  params: z.object({ slug: slugSchema }),
  body: z.object({
    status: z.enum(['open', 'upcoming']).optional(),
    tagline: z.string().trim().min(1).max(200).optional()
  }).strict().refine((obj) => Object.keys(obj).length > 0, { message: 'Provide at least one field to update.' })
};

exports.updatePlanSchema = {
  params: z.object({ slug: slugSchema, planKey: planKeySchema }),
  body: z.object({
    name: z.string().trim().min(2).max(80).optional(),
    priceInr: z.number().int('Price must be a whole rupee amount.').min(1, 'Price must be at least ₹1.').max(10000000).optional(),
    currency: z.string().trim().min(1).max(4).optional(),
    ctaLabel: z.string().trim().min(2).max(80).optional(),
    description: z.string().trim().max(300).optional(),
    features: z.array(z.string().trim().min(1).max(160)).min(1, 'Add at least one feature.').max(12).optional(),
    featured: z.boolean().optional(),
    badge: z.string().trim().max(40).nullable().optional(),
    checkoutMode: z.enum(['RAZORPAY', 'ENQUIRY']).optional(),
    active: z.boolean().optional()
  }).strict().refine((obj) => Object.keys(obj).length > 0, { message: 'Provide at least one field to update.' })
};

exports.createPlanSchema = {
  params: z.object({ slug: slugSchema }),
  body: z.object({
    planKey: planKeySchema,
    name: z.string().trim().min(2).max(80),
    priceInr: z.number().int().min(1).max(10000000),
    currency: z.string().trim().min(1).max(4).optional().default('₹'),
    ctaLabel: z.string().trim().min(2).max(80).optional(),
    description: z.string().trim().max(300).optional().default(''),
    features: z.array(z.string().trim().min(1).max(160)).min(1).max(12),
    featured: z.boolean().optional().default(false),
    badge: z.string().trim().max(40).nullable().optional().default(null),
    checkoutMode: z.enum(['RAZORPAY', 'ENQUIRY']).optional().default('RAZORPAY'),
    active: z.boolean().optional().default(true)
  }).strict()
};

exports.deletePlanSchema = {
  params: z.object({ slug: slugSchema, planKey: planKeySchema })
};
