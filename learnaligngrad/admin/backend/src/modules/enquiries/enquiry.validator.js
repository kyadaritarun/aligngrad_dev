const { z } = require('zod');

exports.createEnquirySchema = {
  body: z.object({
    courseSlug: z.string().trim().max(64).optional().default(''),
    courseName: z.string().trim().min(1, 'Course is required.').max(100),
    planKey: z.string().trim().max(40).optional().default(''),
    learningMode: z.string().trim().max(100).optional().default(''),
    source: z.enum(['advisor', 'modal', 'brochure']).optional().default('advisor'),
    fullName: z.string().trim().min(1, 'Full name is required.').max(120),
    email: z.string().trim().email('Enter a valid email address.').max(160),
    phone: z.string().trim().min(7, 'Enter a valid phone number.').max(25),
    candidateId: z.string().trim().max(64).optional().default(''),
    message: z.string().trim().max(1000).optional().default('')
  }).strict()
};

exports.updateEnquiryStatusSchema = {
  params: z.object({ id: z.string().trim().min(1).max(64) }),
  body: z.object({
    status: z.enum(['NEW', 'CONTACTED', 'CONVERTED', 'CLOSED'])
  }).strict()
};
