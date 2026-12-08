const jwt = require('jsonwebtoken');
const env = require('../config/env');

module.exports = function adminAuth(req, res, next) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ success: false, error: 'Authentication required.' });
  }

  const token = header.split(' ')[1];
  try {
    const decoded = jwt.verify(token, env.JWT_SECRET);
    if (decoded.role !== 'LEARN_ADMIN') {
      return res.status(403).json({ success: false, error: 'Admin access required.' });
    }
    req.admin = decoded;
    return next();
  } catch {
    return res.status(401).json({ success: false, error: 'Session expired. Please sign in again.' });
  }
};
