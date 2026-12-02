// How a candidate's phone and email look before the recruiter presses the eye.
const test = require('node:test');
const assert = require('node:assert');
const { maskEmail, maskPhone, maskCandidateContact, redactCandidateContact } = require('../../src/modules/recruiters/candidateContact');

test('email keeps its first letter and domain', () => {
  assert.strictEqual(maskEmail('sneha.reddy@gmail.com'), 's•••@gmail.com');
  assert.strictEqual(maskEmail('  A@b.co '), 'A•••@b.co');
  assert.strictEqual(maskEmail('not-an-email'), '•••••');
  assert.strictEqual(maskEmail(''), '');
  assert.strictEqual(maskEmail(null), '');
});

test('phone keeps its last three digits', () => {
  assert.strictEqual(maskPhone('+91 98765 43210'), '•••••••210');
  assert.strictEqual(maskPhone('12'), '•••');
  assert.strictEqual(maskPhone(''), '');
  assert.strictEqual(maskPhone(undefined), '');
});

test('a masked profile says so only when it had contact details', () => {
  assert.deepStrictEqual(maskCandidateContact({ id: 'p', phone: '9876543210', email: 'a@b.c', name: 'A' }),
    { id: 'p', phone: '•••••••210', email: 'a•••@b.c', name: 'A', contactMasked: true });
  assert.strictEqual(maskCandidateContact({ id: 'p', name: 'A' }).contactMasked, false);
  assert.strictEqual(maskCandidateContact(null), null);
});

test('applicants are masked, everyone else has no contact fields', () => {
  const profile = { id: 'p1', phone: '9876543210', email: 'a@b.c', dob: '2000-01-01', name: 'A' };
  assert.strictEqual(redactCandidateContact(profile, new Set(['p1'])).email, 'a•••@b.c');
  const other = redactCandidateContact(profile, new Set());
  assert.ok(!('email' in other) && !('phone' in other) && !('dob' in other));
});
