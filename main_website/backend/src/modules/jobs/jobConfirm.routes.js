const express = require('express');
const { z } = require('zod');
const validate = require('../../middleware/validate');
const { relaxedLimit } = require('../../middleware/rateLimiter');
const controller = require('./jobConfirm.controller');

// Public: the "Is this job still open?" email links (jobConfirmation.js). The signed token is the
// only credential; it names one job and lasts 14 days.
const router = express.Router();
const token = z.string().trim().min(10).max(2000);

router.get('/confirm', relaxedLimit, validate({ query: z.object({ token }) }), controller.previewJobConfirmation);
router.post('/confirm', relaxedLimit, validate({ body: z.object({ token }).strict() }), controller.confirmJobOpen);

module.exports = router;
