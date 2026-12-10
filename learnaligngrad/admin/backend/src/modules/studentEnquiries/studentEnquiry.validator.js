const { z } = require('zod');

const STUDENT_ENQUIRY_STATUSES = ['NEW', 'CONTACTED', 'CONVERTED', 'CLOSED'];

exports.STUDENT_ENQUIRY_STATUSES = STUDENT_ENQUIRY_STATUSES;

exports.createStudentEnquirySchema = {
  body: z.object({
    fullName: z.string().trim().min(2, 'Full name is required.').max(120),
    email: z.string().trim().email('Enter a valid email address.').max(160),
    phone: z
      .string()
      .trim()
      .min(7, 'Enter a valid phone number.')
      .max(25)
      .regex(/^[+\d][\d\s()-]{6,24}$/, 'Enter a valid phone number.'),
    landingPath: z.string().trim().max(200).optional().default('/')
  }).strict()
};

exports.updateStudentEnquiryStatusSchema = {
  params: z.object({
    id: z.string().trim().min(1).max(64)
  }),
  body: z.object({
    status: z.enum(STUDENT_ENQUIRY_STATUSES)
  }).strict()
};
