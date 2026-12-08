const env = require('./env');

function corsOrigin() {
  const list = String(env.CORS_ORIGINS || '')
    .split(',')
    .map((v) => v.trim())
    .filter(Boolean);

  if (list.length === 0) return true;

  const allowed = new Set(list);
  return (origin, callback) => {
    if (!origin || allowed.has(origin)) return callback(null, true);
    return callback(new Error(`CORS origin not allowed: ${origin}`));
  };
}

module.exports = { corsOrigin };
