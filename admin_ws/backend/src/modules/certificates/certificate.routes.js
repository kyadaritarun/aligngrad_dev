const express = require('express');
const validate = require('../../middleware/validate');
const controller = require('./certificate.controller');
const { reviewCertificateSchema } = require('./certificate.validator');

const router = express.Router();

router.get('/', controller.listInstitutionCertificates);
router.patch('/:studentId/:certIndex/verification', validate(reviewCertificateSchema), controller.reviewInstitutionCertificate);

module.exports = router;
