const API_BASE = (import.meta.env.VITE_LEARN_ADMIN_API_BASE_URL || 'http://localhost:5003/api').replace(/\/+$/, '');
const TOKEN_KEY = 'learnAdminToken';

function authHeaders(extra = {}) {
  const token = localStorage.getItem(TOKEN_KEY);
  return {
    ...extra,
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  };
}

async function request(path, options = {}) {
  let res;
  try {
    res = await fetch(`${API_BASE}${path}`, options);
  } catch (err) {
    throw new Error("Can't reach the learnaligngrad admin backend.", { cause: err });
  }

  if (res.status === 401) {
    localStorage.removeItem(TOKEN_KEY);
    window.dispatchEvent(new Event('learn-admin-unauthorized'));
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.success === false) {
    throw new Error(data.error || `Request failed (${res.status}).`);
  }
  return data;
}

export const learnAdminApi = {
  tokenKey: TOKEN_KEY,
  login: (email, password) =>
    request('/admin/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    }),
  getCourses: () => request('/admin/courses', { headers: authHeaders() }),
  updateCourse: (slug, changes) =>
    request(`/admin/courses/${encodeURIComponent(slug)}`, {
      method: 'PATCH',
      headers: authHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(changes)
    }),
  updatePlan: (slug, planKey, changes) =>
    request(`/admin/courses/${encodeURIComponent(slug)}/plans/${encodeURIComponent(planKey)}`, {
      method: 'PATCH',
      headers: authHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(changes)
    }),
  createPlan: (slug, payload) =>
    request(`/admin/courses/${encodeURIComponent(slug)}/plans`, {
      method: 'POST',
      headers: authHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(payload)
    }),
  deletePlan: (slug, planKey) =>
    request(`/admin/courses/${encodeURIComponent(slug)}/plans/${encodeURIComponent(planKey)}`, {
      method: 'DELETE',
      headers: authHeaders()
    }),
  getInstitutions: () => request('/admin/institutions', { headers: authHeaders() }),
  createInstitution: (payload) =>
    request('/admin/institutions', {
      method: 'POST',
      headers: authHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(payload)
    }),
  updateInstitution: (id, changes) =>
    request(`/admin/institutions/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      headers: authHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(changes)
    }),
  deleteInstitution: (id) =>
    request(`/admin/institutions/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: authHeaders()
    }),
  getPayments: (status = '') =>
    request(`/admin/payments${status ? `?status=${encodeURIComponent(status)}` : ''}`, { headers: authHeaders() }),
  getEnquiries: () => request('/admin/enquiries', { headers: authHeaders() }),
  updateEnquiryStatus: (id, status) =>
    request(`/admin/enquiries/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      headers: authHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify({ status })
    }),
  getStudentEnquiries: () => request('/admin/student-enquiries', { headers: authHeaders() }),
  updateStudentEnquiryStatus: (id, status) =>
    request(`/admin/student-enquiries/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      headers: authHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify({ status })
    })
};
