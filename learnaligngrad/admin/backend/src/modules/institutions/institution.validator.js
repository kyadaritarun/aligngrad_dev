const { z } = require('zod');

const idParam = z.object({
  id: z.string().trim().min(2).max(64)
});

exports.createInstitutionSchema = {
  body: z.object({
    name: z.string().trim().min(2, 'Institution name is required.').max(160),
    city: z.string().trim().max(100).optional().default(''),
    code: z.string().trim().max(40).optional().default(''),
    active: z.boolean().optional().default(true)
  }).strict()
};

exports.updateInstitutionSchema = {
  params: idParam,
  body: z.object({
    name: z.string().trim().min(2, 'Institution name is required.').max(160).optional(),
    city: z.string().trim().max(100).optional(),
    code: z.string().trim().max(40).optional(),
    active: z.boolean().optional()
  }).strict().refine((obj) => Object.keys(obj).length > 0, {
    message: 'Provide at least one field to update.'
  })
};

exports.deleteInstitutionSchema = {
  params: idParam
};
