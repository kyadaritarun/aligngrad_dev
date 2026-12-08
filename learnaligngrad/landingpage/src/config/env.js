export const LEARN_API_BASE = (
  import.meta.env.VITE_LEARN_API_BASE_URL || 'http://localhost:5003/api'
).replace(/\/+$/, '');
