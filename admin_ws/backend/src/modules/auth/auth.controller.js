const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const env = require('../../config/env');

// The one admin account comes from admin_ws/backend/.env (ADMIN_EMAIL, ADMIN_PASSWORD); nothing
// is built in. Email is compared without caring about case, the password exactly, and both in
// constant time (fixed-length digests), so the response time gives nothing away.
const digest = (value) => crypto.createHash('sha256').update(String(value)).digest();
const sameText = (a, b) => crypto.timingSafeEqual(digest(a), digest(b));

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        error: 'Email and password are required'
      });
    }

    if (!env.ADMIN_EMAIL || !env.ADMIN_PASSWORD) {
      console.error('[auth] admin sign-in refused: ADMIN_EMAIL / ADMIN_PASSWORD are not set in admin_ws/backend/.env');
      return res.status(503).json({
        success: false,
        error: 'Admin sign-in is not set up on this server.'
      });
    }

    const emailMatches = sameText(String(email).trim().toLowerCase(), env.ADMIN_EMAIL.toLowerCase());
    const passwordMatches = sameText(password, env.ADMIN_PASSWORD);
    if (emailMatches && passwordMatches) {
      const token = jwt.sign(
        { email: env.ADMIN_EMAIL, role: 'ADMIN' },
        env.JWT_SECRET,
        { expiresIn: '24h' }
      );

      return res.status(200).json({
        success: true,
        token,
        user: {
          email: env.ADMIN_EMAIL,
          role: 'ADMIN'
        }
      });
    }

    return res.status(401).json({
      success: false,
      error: 'Invalid email or password'
    });
  } catch (err) {
    next(err);
  }
};
