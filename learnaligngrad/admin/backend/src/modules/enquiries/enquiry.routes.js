const express = require('express');
const adminAuth = require('../../middleware/adminAuth');
const validate = require('../../middleware/validate');
const controller = require('./enquiry.controller');
const { createEnquirySchema, updateEnquiryStatusSchema } = require('./enquiry.validator');

const publicRouter = express.Router();
publicRouter.post('/', validate(createEnquirySchema), controller.createPublicEnquiry);

const adminRouter = express.Router();
adminRouter.use(adminAuth);
adminRouter.get('/', controller.listAdminEnquiries);
adminRouter.patch('/:id', validate(updateEnquiryStatusSchema), controller.updateEnquiryStatus);

module.exports = { publicRouter, adminRouter };
