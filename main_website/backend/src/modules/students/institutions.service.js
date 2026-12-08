const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');
const env = require('../../config/env');

const ENV_FILE_PATH = path.resolve(__dirname, '../../../.env');

function resolveLearnApiBaseUrl(explicitBaseUrl) {
  if (explicitBaseUrl !== undefined) {
    return String(explicitBaseUrl || '').trim().replace(/\/+$/, '');
  }
  if (env.LEARN_API_BASE_URL) {
    return env.LEARN_API_BASE_URL;
  }
  if (env.NODE_ENV !== 'test' && fs.existsSync(ENV_FILE_PATH)) {
    try {
      const parsed = dotenv.parse(fs.readFileSync(ENV_FILE_PATH, 'utf8'));
      if (typeof parsed.LEARN_API_BASE_URL === 'string') {
        return parsed.LEARN_API_BASE_URL.trim().replace(/\/+$/, '');
      }
    } catch {
      // Ignore transient read issues while .env is being edited.
    }
  }
  return '';
}

/**
 * Fetches active partner institutions from learnaligngrad over HTTP so main_website
 * and learnaligngrad remain cleanly decoupled (no cross-project imports or shared SQL).
 */
async function listPartnerInstitutions({
  baseUrl,
  fetchFn = globalThis.fetch
} = {}) {
  const cleanBase = resolveLearnApiBaseUrl(baseUrl);
  if (!cleanBase || typeof fetchFn !== 'function') {
    return [];
  }

  try {
    const res = await fetchFn(`${cleanBase}/public/institutions`, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal: typeof AbortSignal?.timeout === 'function' ? AbortSignal.timeout(5000) : undefined
    });
    if (!res.ok) return [];
    const data = await res.json().catch(() => ({}));
    return Array.isArray(data?.institutions) ? data.institutions : [];
  } catch (err) {
    console.warn('[institutions] Could not fetch learnaligngrad partner institutions:', err.message);
    return [];
  }
}

module.exports = { listPartnerInstitutions };
