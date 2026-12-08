const { verifyCandidateId } = require('./candidateVerification.service');

exports.verifyCandidate = async (req, res, next) => {
  try {
    const result = await verifyCandidateId(req.body.candidateId);
    if (!result.verified) {
      return res.status(404).json({
        success: false,
        verified: false,
        error: 'Candidate ID not found in AlignGrad. Check Profile → About You on your AlignGrad account.'
      });
    }
    return res.json({
      success: true,
      verified: true,
      candidateId: result.candidateId
    });
  } catch (err) {
    return next(err);
  }
};
