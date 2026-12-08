const { prisma } = require('../../infrastructure/database');

function normalizeCandidateId(value) {
  return String(value || '').trim().toUpperCase();
}

/**
 * Verifies whether a STUDENT account exists with the given Candidate ID (`User.regNo`).
 * Returns only verified status and normalized regNo; never exposes user PII.
 */
async function lookupCandidateByRegNo(db, rawCandidateId) {
  const candidateId = normalizeCandidateId(rawCandidateId);
  if (!candidateId || candidateId.length < 3 || candidateId.length > 64) {
    return null;
  }

  return db.user.findFirst({
    where: {
      role: 'STUDENT',
      regNo: { equals: candidateId, mode: 'insensitive' }
    },
    select: { regNo: true }
  });
}

function createVerifyCandidateHandler(db = prisma) {
  return async (req, res, next) => {
    try {
      const matched = await lookupCandidateByRegNo(db, req.body.candidateId);
      if (!matched || !matched.regNo) {
        return res.status(404).json({
          success: false,
          verified: false,
          error: 'Candidate ID not found in AlignGrad. Check Profile → About You on your AlignGrad account.'
        });
      }

      return res.json({
        success: true,
        verified: true,
        candidateId: String(matched.regNo).trim()
      });
    } catch (err) {
      return next(err);
    }
  };
}

module.exports = {
  normalizeCandidateId,
  lookupCandidateByRegNo,
  createVerifyCandidateHandler,
  verifyCandidate: createVerifyCandidateHandler()
};
