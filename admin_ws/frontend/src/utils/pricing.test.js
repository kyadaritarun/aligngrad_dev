import { test } from 'node:test';
import assert from 'node:assert/strict';
import { allowanceText, audienceText, couponState, discountText, lengthText, parseAllowance, parseMonths, rupees, toPaise, toRupeeInput, usesText } from './pricing.js';

test('plan lengths: empty is for life / no end, otherwise 1 to 120 months', () => {
  assert.deepEqual(parseMonths(''), { value: null });
  assert.deepEqual(parseMonths(' 6 '), { value: 6 });
  assert.ok(parseMonths('0').error);
  assert.ok(parseMonths('1.5').error);
  assert.ok(parseMonths('121').error);
  assert.equal(lengthText(null, 'STUDENT'), 'For life');
  assert.equal(lengthText(null, 'RECRUITER'), 'No end date');
  assert.equal(lengthText(1, 'STUDENT'), '1 month');
  assert.equal(lengthText(12, 'RECRUITER'), '12 months');
});

test('rupees and paise both ways', () => {
  assert.equal(rupees(250000), '₹2,500');
  assert.equal(rupees(199950), '₹1,999.5');
  assert.equal(toPaise('2500'), 250000);
  assert.equal(toPaise('₹1,999.50'), 199950);
  assert.equal(toPaise('12.345'), null);
  assert.equal(toPaise('abc'), null);
  assert.equal(toRupeeInput(199950), '1999.5');
});

test('allowances: empty is unlimited, otherwise a whole number', () => {
  assert.deepEqual(parseAllowance(''), { value: null });
  assert.deepEqual(parseAllowance(' 40 '), { value: 40 });
  assert.ok(parseAllowance('4.5').error);
  assert.ok(parseAllowance('-1').error);
  assert.equal(allowanceText(null), 'Unlimited');
  assert.equal(allowanceText(0), '0');
});

test('coupon wording', () => {
  const packages = [{ code: 'RECRUITER_5_PACK', label: '5 job credits' }];
  assert.equal(discountText({ discountType: 'PERCENT', discountValue: 25 }), '25% off');
  assert.equal(discountText({ discountType: 'FLAT', discountValue: 50000 }), '₹500 off');
  assert.equal(audienceText({ role: 'ALL' }), 'Everyone');
  assert.equal(audienceText({ role: 'RECRUITER', packageCode: 'RECRUITER_5_PACK' }, packages), 'Recruiters · 5 job credits');
  assert.equal(usesText({ redemptions: 3, maxRedemptions: 100 }), '3 of 100 used');
  assert.equal(usesText({ redemptions: 1, maxRedemptions: null }), '1 use');
});

test('coupon state: turned off, not started, expired, used up, live', () => {
  const now = Date.parse('2026-12-02T12:00:00Z');
  const base = { active: true, redemptions: 0, maxRedemptions: null, validFrom: null, validUntil: null };
  assert.equal(couponState({ ...base, active: false }, now).label, 'Turned off');
  assert.match(couponState({ ...base, validFrom: '2026-12-10T00:00:00Z' }, now).label, /^Starts /);
  assert.equal(couponState({ ...base, validUntil: '2026-12-01T00:00:00Z' }, now).label, 'Expired');
  assert.equal(couponState({ ...base, maxRedemptions: 2, redemptions: 2 }, now).label, 'Used up');
  assert.equal(couponState(base, now).label, 'Live');
});
