// Contact-view summaries per company: totals, candidates, applicants, the last look, and the
// median time between applying and the first look.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { summariseContactViews, EMPTY_CONTACT_VIEWS } = require('./contactViews');

const H = 60 * 60 * 1000;
const at = (hours) => new Date(Date.UTC(2026, 11, 1) + hours * H).toISOString();

test('totals, candidates, applicants and the last look per company', () => {
  const rows = [
    { companyId: 'c1', profileId: 'p1', views: 3, firstViewedAt: at(2), lastViewedAt: at(30), appliedAt: at(0) },
    { companyId: 'c1', profileId: 'p2', views: 1, firstViewedAt: at(10), lastViewedAt: at(10), appliedAt: at(4) },
    { companyId: 'c2', profileId: 'p3', views: 2, firstViewedAt: at(48), lastViewedAt: at(50), appliedAt: at(0) }
  ];
  const out = summariseContactViews(rows, new Map([['c1', 5], ['c2', 1], ['c3', 4]]));
  assert.deepEqual(out.get('c1'), { views: 4, candidates: 2, applicants: 5, lastViewedAt: at(30), medianHoursToFirstView: 4 });
  assert.deepEqual(out.get('c2'), { views: 2, candidates: 1, applicants: 1, lastViewedAt: at(50), medianHoursToFirstView: 48 });
  assert.deepEqual(out.get('c3'), { views: 0, candidates: 0, applicants: 4, lastViewedAt: null, medianHoursToFirstView: null }, 'applicants but no looks');
});

test('the median uses the middle value, and a missing application date is left out', () => {
  const rows = [
    { companyId: 'c', profileId: 'a', views: 1, firstViewedAt: at(1), lastViewedAt: at(1), appliedAt: at(0) },
    { companyId: 'c', profileId: 'b', views: 1, firstViewedAt: at(5), lastViewedAt: at(5), appliedAt: at(0) },
    { companyId: 'c', profileId: 'd', views: 1, firstViewedAt: at(100), lastViewedAt: at(100), appliedAt: at(0) },
    { companyId: 'c', profileId: 'e', views: 1, firstViewedAt: at(3), lastViewedAt: at(3), appliedAt: null }
  ];
  assert.equal(summariseContactViews(rows).get('c').medianHoursToFirstView, 5);
});

test('no rows means nothing, and the empty value is all zeros', () => {
  assert.equal(summariseContactViews([], new Map()).size, 0);
  assert.deepEqual({ ...EMPTY_CONTACT_VIEWS }, { views: 0, candidates: 0, applicants: 0, lastViewedAt: null, medianHoursToFirstView: null });
});
