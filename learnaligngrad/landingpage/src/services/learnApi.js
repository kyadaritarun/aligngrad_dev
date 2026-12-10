import { LEARN_API_BASE } from '../config/env';

async function request(path, options = {}) {
  const res = await fetch(`${LEARN_API_BASE}${path}`, options);
  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.success === false) {
    throw new Error(data.error || `Request failed (${res.status}).`);
  }
  return data;
}

export const learnApi = {
  fetchCoursePlans: (courseSlug) =>
    request(`/public/courses/${encodeURIComponent(courseSlug)}/plans`, {
      cache: 'no-store',
    }),

  verifyCandidate: (candidateId) =>
    request('/public/candidates/verify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ candidateId })
    }),

  createOrder: (payload) =>
    request('/public/payments/create-order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    }),

  verifyPayment: (payload) =>
    request('/public/payments/verify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    }),

  submitEnquiry: (payload) =>
    request('/public/enquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    }),

  submitStudentEnquiry: (payload) =>
    request('/public/student-enquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })
};
