const express = require('express');
const { z } = require('zod');
const validate = require('../../middleware/validate');
const requireInternalKey = require('../../middleware/internalAuth');
const { relaxedLimit } = require('../../middleware/rateLimiter');
const controller = require('./internalCandidate.controller');

const router = express.Router();

const verifyCandidateSchema = {
  body: z.object({
    candidateId: z.string().trim().min(3, 'Enter your AlignGrad Candidate ID.').max(64)
  }).strict()
};

router.post(
  '/candidates/verify',
  relaxedLimit,
  requireInternalKey(),
  validate(verifyCandidateSchema),
  controller.verifyCandidate
);

module.exports = router;
