const { z } = require('zod');

const MIN_REJECTION_REASON = 5;

const reviewCertificateSchema = {
  params: z.object({
    studentId: z.string().trim().min(1, 'Student ID is required.').max(64),
    certIndex: z.coerce.number().int().min(0, 'Invalid certificate index.').max(100)
  }),
  body: z
    .object({
      decision: z.enum(['APPROVE', 'REJECT']),
      reason: z.string().trim().max(1000).optional().default('')
    })
    .strict()
    .superRefine((data, ctx) => {
      if (data.decision === 'REJECT' && String(data.reason || '').trim().length < MIN_REJECTION_REASON) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['reason'],
          message: `Please enter a rejection reason (at least ${MIN_REJECTION_REASON} characters).`
        });
      }
    })
};

module.exports = {
  MIN_REJECTION_REASON,
  reviewCertificateSchema
};
