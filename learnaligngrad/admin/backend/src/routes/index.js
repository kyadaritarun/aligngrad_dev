const express = require('express');
const authRoutes = require('../modules/auth/auth.routes');
const candidateRoutes = require('../modules/candidates/candidate.routes');
const courseRoutes = require('../modules/courses/course.routes');
const institutionRoutes = require('../modules/institutions/institution.routes');
const paymentRoutes = require('../modules/payments/payment.routes');
const enquiryRoutes = require('../modules/enquiries/enquiry.routes');
const studentEnquiryRoutes = require('../modules/studentEnquiries/studentEnquiry.routes');

const router = express.Router();

// Public API for learnaligngrad/landingpage & main_website
router.use('/public/candidates', candidateRoutes.publicRouter);
router.use('/public/courses', courseRoutes.publicRouter);
router.use('/public/institutions', institutionRoutes.publicRouter);
router.use('/public/payments', paymentRoutes.publicRouter);
router.use('/public/enquiries', enquiryRoutes.publicRouter);
router.use('/public/student-enquiries', studentEnquiryRoutes.publicRouter);

// Authenticated Admin API for learnaligngrad/admin/frontend
router.use('/admin/auth', authRoutes);
router.use('/admin/courses', courseRoutes.adminRouter);
router.use('/admin/institutions', institutionRoutes.adminRouter);
router.use('/admin/payments', paymentRoutes.adminRouter);
router.use('/admin/enquiries', enquiryRoutes.adminRouter);
router.use('/admin/student-enquiries', studentEnquiryRoutes.adminRouter);

module.exports = router;
