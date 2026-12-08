const express = require('express');
const adminAuth = require('../../middleware/adminAuth');
const validate = require('../../middleware/validate');
const controller = require('./course.controller');
const { publicPlansSchema, updateCourseSchema, updatePlanSchema, createPlanSchema, deletePlanSchema } = require('./course.validator');

const publicRouter = express.Router();
publicRouter.get('/', controller.getPublicCourses);
publicRouter.get('/:slug/plans', validate(publicPlansSchema), controller.getPublicCoursePlans);

const adminRouter = express.Router();
adminRouter.use(adminAuth);
adminRouter.get('/', controller.getAdminCourses);
adminRouter.patch('/:slug', validate(updateCourseSchema), controller.updateCourse);
adminRouter.post('/:slug/plans', validate(createPlanSchema), controller.createCoursePlan);
adminRouter.patch('/:slug/plans/:planKey', validate(updatePlanSchema), controller.updateCoursePlan);
adminRouter.delete('/:slug/plans/:planKey', validate(deletePlanSchema), controller.deleteCoursePlan);

module.exports = { publicRouter, adminRouter };
