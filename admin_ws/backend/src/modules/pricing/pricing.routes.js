const express = require('express');
const router = express.Router();
const controller = require('./pricing.controller');
const validate = require('../../middleware/validate');
const { createPackageSchema, updatePackageSchema, deletePackageSchema, createCouponSchema, updateCouponSchema } = require('./pricing.validator');

// Packages (sheet case 18) and coupons (case 5). Mounted behind admin sign-in in app.js.
router.get('/packages', controller.listPackages);
router.post('/packages', validate(createPackageSchema), controller.createPackage);
router.patch('/packages/:code', validate(updatePackageSchema), controller.updatePackage);
router.delete('/packages/:code', validate(deletePackageSchema), controller.deletePackage);
router.get('/coupons', controller.listCoupons);
router.post('/coupons', validate(createCouponSchema), controller.createCoupon);
router.patch('/coupons/:couponId', validate(updateCouponSchema), controller.updateCoupon);

module.exports = router;
