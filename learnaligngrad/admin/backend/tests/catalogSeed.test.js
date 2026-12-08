process.env.NODE_ENV = 'test';

const test = require('node:test');
const assert = require('node:assert/strict');
const { CATALOG_SEED } = require('../src/db/catalogSeed');

test('catalog seed defines all 6 courses with 3 distinct plans each', () => {
  assert.equal(CATALOG_SEED.length, 6);
  const slugs = new Set();
  for (const course of CATALOG_SEED) {
    assert.ok(!slugs.has(course.slug), `duplicate slug ${course.slug}`);
    slugs.add(course.slug);
    assert.equal(course.plans.length, 3, `${course.slug} should have 3 plans`);
    assert.deepEqual(course.plans.map((p) => p.planKey), ['elearning', 'live', 'campus']);
    for (const plan of course.plans) {
      assert.ok(Number.isInteger(plan.priceInr) && plan.priceInr >= 1);
      assert.ok(Array.isArray(plan.features) && plan.features.length >= 1);
    }
  }
});
