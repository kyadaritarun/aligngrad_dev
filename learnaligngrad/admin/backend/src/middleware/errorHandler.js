const env = require('../config/env');

module.exports = function errorHandler(err, req, res, _next) {
  const status = err.status || err.statusCode || 500;
  if (status >= 500) {
    console.error(`[learn-admin] ${req.method} ${req.originalUrl}:`, err);
  }
  const message = status >= 500 && !err.expose
    ? 'Something went wrong on our side. Please try again.'
    : err.message || 'Request failed.';

  const payload = { success: false, error: message };
  if (env.NODE_ENV !== 'production' && status >= 500) {
    payload.detail = err.message;
  }
  res.status(status).json(payload);
};
