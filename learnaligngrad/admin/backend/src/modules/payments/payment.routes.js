const express = require('express');
const adminAuth = require('../../middleware/adminAuth');
const validate = require('../../middleware/validate');
const controller = require('./payment.controller');
const { createOrderSchema, verifyPaymentSchema, listPaymentsSchema } = require('./payment.validator');

const publicRouter = express.Router();
publicRouter.post('/create-order', validate(createOrderSchema), controller.createOrder);
publicRouter.post('/verify', validate(verifyPaymentSchema), controller.verifyPayment);

const adminRouter = express.Router();
adminRouter.use(adminAuth);
adminRouter.get('/', validate(listPaymentsSchema), controller.getAdminPayments);

module.exports = { publicRouter, adminRouter };
