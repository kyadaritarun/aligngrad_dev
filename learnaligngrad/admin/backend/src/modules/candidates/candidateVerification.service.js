const env = require('../../config/env');

class VerificationError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
    this.expose = true;
  }
}

function normalizeCandidateId(value) {
  return String(value || '').trim().toUpperCase();
}

/**
 * Verify an AlignGrad student Candidate ID via main_website's authenticated internal API
 * so learnaligngrad has zero direct database coupling and can run on its own PostgreSQL DB.
 */
async function verifyCandidateId(
  rawCandidateId,
  {
    baseUrl = env.MAIN_API_BASE_URL,
    internalKey = env.INTERNAL_LEARN_API_KEY,
    fetchFn = globalThis.fetch
  } = {}
) {
  const candidateId = normalizeCandidateId(rawCandidateId);
  if (!candidateId || candidateId.length < 3 || candidateId.length > 64) {
    return { verified: false, candidateId: '' };
  }

  const normalizedBase = String(baseUrl || '').trim().replace(/\/+$/, '');
  const trimmedKey = String(internalKey || '').trim();
  if (!normalizedBase || !trimmedKey) {
    throw new VerificationError(
      503,
      'AlignGrad candidate verification service is not configured on the server.'
    );
  }

  let response;
  try {
    response = await fetchFn(`${normalizedBase}/internal/candidates/verify`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-internal-key': trimmedKey
      },
      body: JSON.stringify({ candidateId }),
      signal: typeof AbortSignal?.timeout === 'function' ? AbortSignal.timeout(8000) : undefined
    });
  } catch {
    throw new VerificationError(
      502,
      'Could not reach AlignGrad account verification service. Try again shortly.'
    );
  }

  const payload = await response.json().catch(() => ({}));
  if (response.status === 404 && payload.verified === false) {
    return { verified: false, candidateId };
  }

  if (!response.ok) {
    if (response.status === 400) {
      throw new VerificationError(400, payload.error || 'Enter a valid AlignGrad Candidate ID.');
    }
    throw new VerificationError(
      502,
      payload.error || 'AlignGrad candidate verification service returned an unexpected error.'
    );
  }

  if (!payload.verified || !payload.candidateId) {
    return { verified: false, candidateId };
  }

  return {
    verified: true,
    candidateId: String(payload.candidateId).trim()
  };
}

module.exports = {
  VerificationError,
  normalizeCandidateId,
  verifyCandidateId
};
