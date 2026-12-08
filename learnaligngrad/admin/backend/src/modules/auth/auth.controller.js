const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const env = require('../../config/env');

function safeEqual(a, b) {
  const bufA = Buffer.from(String(a || ''), 'utf8');
  const bufB = Buffer.from(String(b || ''), 'utf8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

exports.login = async (req, res) => {
  const expected = env.getAdminCredentials();
  if (!expected.email || !expected.password) {
    return res.status(503).json({ success: false, error: 'Admin credentials are not configured on the server.' });
  }
  const email = String(req.body.email || '').trim().toLowerCase();
  const password = String(req.body.password || '');

  if (!safeEqual(email, expected.email) || !safeEqual(password, expected.password)) {
    return res.status(401).json({ success: false, error: 'Invalid email or password.' });
  }

  const token = jwt.sign({ email: expected.email, role: 'LEARN_ADMIN' }, env.JWT_SECRET, { expiresIn: '24h' });
  return res.json({ success: true, token, admin: { email: expected.email } });
};
