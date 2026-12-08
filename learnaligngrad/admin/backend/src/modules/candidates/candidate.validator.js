const { z } = require('zod');

exports.verifyCandidateSchema = {
  body: z.object({
    candidateId: z.string().trim().min(3, 'Enter your AlignGrad Candidate ID (e.g. CAN001).').max(64)
  }).strict()
};
