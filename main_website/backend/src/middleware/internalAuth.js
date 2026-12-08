const crypto = require('crypto');
const env = require('../config/env');

function safeEqual(a, b) {
  const bufA = Buffer.from(String(a || ''), 'utf8');
  const bufB = Buffer.from(String(b || ''), 'utf8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

/**
 * Authenticates server-to-server internal API calls from learnaligngrad.
 */
function requireInternalKey(expectedKey = env.INTERNAL_LEARN_API_KEY) {
  return (req, res, next) => {
    if (!expectedKey) {
      return res.status(503).json({
        success: false,
        error: 'Internal verification API key is not configured.'
      });
    }

    const provided = req.headers['x-internal-key'];
    if (typeof provided !== 'string' || !safeEqual(provided.trim(), expectedKey)) {
      return res.status(401).json({
        success: false,
        error: 'Unauthorized internal request.'
      });
    }

    return next();
  };
}

module.exports = requireInternalKey;
