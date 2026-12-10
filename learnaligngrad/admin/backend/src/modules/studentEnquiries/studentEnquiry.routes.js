const express = require('express');
const adminAuth = require('../../middleware/adminAuth');
const validate = require('../../middleware/validate');
const controller = require('./studentEnquiry.controller');
const {
  createStudentEnquirySchema,
  updateStudentEnquiryStatusSchema
} = require('./studentEnquiry.validator');

const publicRouter = express.Router();
publicRouter.post('/', validate(createStudentEnquirySchema), controller.createPublicStudentEnquiry);

const adminRouter = express.Router();
adminRouter.use(adminAuth);
adminRouter.get('/', controller.listAdminStudentEnquiries);
adminRouter.patch('/:id', validate(updateStudentEnquiryStatusSchema), controller.updateStudentEnquiryStatus);

module.exports = { publicRouter, adminRouter };
