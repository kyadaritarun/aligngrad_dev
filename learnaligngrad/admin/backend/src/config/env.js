const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');

const ENV_FILE_PATH = path.resolve(__dirname, '../../.env');

dotenv.config({ path: ENV_FILE_PATH });

/**
 * Parse ADMIN_EMAIL and ADMIN_PASSWORD from raw .env text.
 * Standard dotenv treats any unquoted `#` as a comment, truncating passwords
 * that contain `#`. For unquoted ADMIN_PASSWORD lines, only treat `#` after
 * whitespace as an inline comment.
 */
function parseAdminCredentialsFromRaw(rawEnv) {
  const parsed = dotenv.parse(String(rawEnv || ''));
  let email = parsed.ADMIN_EMAIL;
  let password = parsed.ADMIN_PASSWORD;

  let rawPassLine = null;
  for (const line of String(rawEnv || '').split(/\r?\n/)) {
    const match = line.match(/^\s*(?:export\s+)?ADMIN_PASSWORD\s*=\s*(.*)$/);
    if (match) rawPassLine = match[1];
  }

  if (rawPassLine != null) {
    const trimmed = rawPassLine.trim();
    const isQuoted = trimmed.startsWith('"') || trimmed.startsWith("'");
    if (!isQuoted && trimmed.includes('#')) {
      password = trimmed.replace(/\s+#.*$/, '');
    }
  }

  return {
    email: typeof email === 'string' ? email.trim().toLowerCase() : undefined,
    password: typeof password === 'string' ? password : undefined,
  };
}

function buildDatabaseUrl() {
  if (process.env.DATABASE_URL) return process.env.DATABASE_URL;
  const host = process.env.DB_HOST;
  const name = process.env.DB_NAME;
  const user = process.env.DB_USER;
  const password = process.env.DB_PASSWORD;
  if (!host || !name || !user || password == null) return '';

  const port = process.env.DB_PORT || '5432';
  const schema = process.env.DB_SCHEMA || 'learn_aligngrad';
  const encodedUser = encodeURIComponent(user);
  const encodedPass = encodeURIComponent(password);
  return `postgresql://${encodedUser}:${encodedPass}@${host}:${port}/${encodeURIComponent(name)}?schema=${encodeURIComponent(schema)}`;
}

const isTest = process.env.NODE_ENV === 'test';
const DATABASE_URL = buildDatabaseUrl();
const JWT_SECRET = process.env.JWT_SECRET || (isTest ? 'test-jwt-secret' : '');

if (!isTest) {
  if (!DATABASE_URL) {
    throw new Error('[learn-admin] Database configuration missing. Set DATABASE_URL or DB_HOST/DB_NAME/DB_USER/DB_PASSWORD in learnaligngrad/admin/backend/.env.');
  }
  if (!JWT_SECRET) {
    throw new Error('[learn-admin] JWT_SECRET is missing in learnaligngrad/admin/backend/.env.');
  }
}

function getAdminCredentials() {
  let email = module.exports.ADMIN_EMAIL;
  let password = module.exports.ADMIN_PASSWORD;

  if (module.exports.NODE_ENV !== 'test' && fs.existsSync(ENV_FILE_PATH)) {
    try {
      const parsed = parseAdminCredentialsFromRaw(fs.readFileSync(ENV_FILE_PATH, 'utf8'));
      if (parsed.email !== undefined) email = parsed.email;
      if (parsed.password !== undefined) password = parsed.password;
    } catch {
      // Keep startup env values if .env is momentarily mid-write.
    }
  }

  return {
    email: String(email || '').trim().toLowerCase(),
    password: String(password || ''),
  };
}

const startupAdminCreds = !isTest && fs.existsSync(ENV_FILE_PATH)
  ? parseAdminCredentialsFromRaw(fs.readFileSync(ENV_FILE_PATH, 'utf8'))
  : {};

module.exports = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: Number(process.env.PORT || 5003),
  DATABASE_URL,
  DB_SCHEMA: process.env.DB_SCHEMA || 'learn_aligngrad',
  MAIN_API_BASE_URL: String(process.env.MAIN_API_BASE_URL || '').trim().replace(/\/+$/, ''),
  INTERNAL_LEARN_API_KEY: String(process.env.INTERNAL_LEARN_API_KEY || '').trim(),
  DB_POOL_MAX: Number(process.env.DB_POOL_MAX || 10),
  DB_POOL_TIMEOUT: Number(process.env.DB_POOL_TIMEOUT || 10),
  JWT_SECRET,
  ADMIN_EMAIL: startupAdminCreds.email ?? (process.env.ADMIN_EMAIL || ''),
  ADMIN_PASSWORD: startupAdminCreds.password ?? (process.env.ADMIN_PASSWORD || ''),
  RAZORPAY_KEY_ID: process.env.RAZORPAY_KEY_ID || '',
  RAZORPAY_KEY_SECRET: process.env.RAZORPAY_KEY_SECRET || '',
  CORS_ORIGINS: process.env.CORS_ORIGINS || '',
  getAdminCredentials,
  parseAdminCredentialsFromRaw,
};
