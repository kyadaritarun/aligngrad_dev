const { z } = require('zod');
const { ID_REGEX } = require('../../utils/ids');

// Packages (sheet case 18) and coupons (case 5). Money is in paise. An empty allowance (null)
// means unlimited. The main backend reads these tables at checkout (main_website/backend
// src/modules/payments/plans.js and coupons.js).

const allowance = z.number().int().min(0).max(1000000).nullable().optional();

const packageCodeParams = z.object({ code: z.string().regex(/^[A-Z0-9_]{2,40}$/, 'Invalid package code') });

// How long a plan lasts, in whole months (up to 10 years); null = for life / no end.
const durationMonths = z.number().int().min(1, 'At least 1 month, or empty for no end').max(120).nullable().optional();

const createPackageSchema = {
  body: z.object({
    role: z.enum(['STUDENT', 'RECRUITER']),
    label: z.string().trim().min(1, 'Give the plan a name').max(60),
    amount: z.number().int().min(100, 'A plan costs at least ₹1').max(100000000), // paise
    durationMonths,
    jobCredits: allowance,
    profileViews: allowance,
    profileDownloads: allowance
  }).strict()
};

const updatePackageSchema = {
  params: packageCodeParams,
  body: z.object({
    label: z.string().trim().min(1, 'Give the package a name').max(60).optional(),
    amount: z.number().int().min(0).max(100000000).optional(), // paise
    active: z.boolean().optional(),
    durationMonths,
    jobCredits: allowance,
    profileViews: allowance,
    profileDownloads: allowance
  }).strict()
};

const deletePackageSchema = { params: packageCodeParams };

const isoDate = z.iso.datetime({ offset: true, error: 'Use a full date and time' }).nullable().optional();

const couponFields = {
  description: z.string().trim().max(200).optional(),
  maxRedemptions: z.number().int().min(1).max(1000000).nullable().optional(),
  validFrom: isoDate,
  validUntil: isoDate,
  active: z.boolean().optional()
};

const createCouponSchema = {
  body: z.object({
    code: z.string().trim().toUpperCase().regex(/^[A-Z0-9_-]{3,30}$/, 'Codes are 3–30 letters, numbers, - or _'),
    discountType: z.enum(['PERCENT', 'FLAT']),
    discountValue: z.number().int().min(1),
    role: z.enum(['STUDENT', 'RECRUITER', 'ALL']).default('ALL'),
    packageCode: z.string().regex(/^[A-Z0-9_]{2,40}$/).nullable().optional(),
    ...couponFields
  }).strict()
    .refine((body) => body.discountType !== 'PERCENT' || body.discountValue <= 100, { error: 'A percentage can be at most 100', path: ['discountValue'] })
    .refine((body) => !body.validFrom || !body.validUntil || new Date(body.validFrom) < new Date(body.validUntil), { error: 'The end must be after the start', path: ['validUntil'] })
};

const updateCouponSchema = {
  params: z.object({ couponId: z.string().regex(ID_REGEX, 'Invalid coupon ID') }),
  body: z.object(couponFields).strict()
};

module.exports = { createPackageSchema, updatePackageSchema, deletePackageSchema, createCouponSchema, updateCouponSchema };
