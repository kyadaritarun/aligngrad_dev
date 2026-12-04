const { z } = require('zod');
const { ID_REGEX } = require('../../utils/ids');

// A career role: title, one-line summary, a few lines on a day in the role, and skill names.
// Skill names should match the question bank's
// (e.g. "SQL", "Power BI") so the skills candidates get can be tested and matched to jobs.

const title = z.string().trim().min(1, 'Give the role a title').max(80);
const summary = z.string().trim().min(1, 'Write a one-line summary').max(300);
const dayInRole = z.array(z.string().trim().min(1, 'Remove empty day-in-the-role lines').max(160))
  .min(1, 'Add at least one line about a day in the role').max(6, 'Up to 6 lines about a day in the role');
const skills = z.array(z.string().trim().min(1, 'Every skill needs a name').max(60))
  .min(1, 'Add at least one skill').max(8, 'Up to 8 skills')
  .refine((list) => new Set(list.map((name) => name.toLowerCase())).size === list.length, 'Each skill can be listed once');

const params = z.object({ roleId: z.string().regex(ID_REGEX, 'Invalid career role ID') });

const createCareerRoleSchema = {
  body: z.object({ title, summary, dayInRole, skills, active: z.boolean().optional() }).strict()
};

const updateCareerRoleSchema = {
  params,
  body: z.object({
    title: title.optional(),
    summary: summary.optional(),
    dayInRole: dayInRole.optional(),
    skills: skills.optional(),
    active: z.boolean().optional()
  }).strict()
};

const careerRoleIdSchema = { params };

module.exports = { createCareerRoleSchema, updateCareerRoleSchema, careerRoleIdSchema };
