process.env.NODE_ENV = 'test';

const test = require('node:test');
const assert = require('node:assert/strict');
const courseService = require('../src/modules/courses/course.service');

function makeFakeDb() {
  const courses = [
    { slug: 'data-analytics', name: 'Data Analytics', status: 'open', tagline: 'SQL', sort_order: 1, updated_at: null }
  ];
  const plans = [
    {
      id: 'data-analytics__elearning',
      course_slug: 'data-analytics',
      plan_key: 'elearning',
      name: 'E-Learning',
      price_inr: 9999,
      currency: '₹',
      cta_label: 'Enroll Now',
      description: 'Self-paced',
      features: ['SQL'],
      featured: false,
      badge: null,
      checkout_mode: 'RAZORPAY',
      active: true,
      sort_order: 1,
      updated_at: null
    },
    {
      id: 'data-analytics__live',
      course_slug: 'data-analytics',
      plan_key: 'live',
      name: 'Live Sessions',
      price_inr: 19999,
      currency: '₹',
      cta_label: 'Enquire',
      description: 'Live',
      features: ['Live'],
      featured: true,
      badge: 'Most Preferred',
      checkout_mode: 'ENQUIRY',
      active: false,
      sort_order: 2,
      updated_at: null
    }
  ];

  return {
    plans,
    async query(sql, params = []) {
      if (sql.includes('FROM learn_courses')) return { rows: courses };
      if (sql.includes('FROM learn_payments WHERE plan_id')) {
        return { rows: [{ cnt: params[0] === 'data-analytics__elearning' ? 2 : 0 }] };
      }
      if (sql.startsWith('DELETE FROM learn_course_plans')) {
        const idx = plans.findIndex((p) => p.id === params[0]);
        if (idx === -1) return { rows: [] };
        const [removed] = plans.splice(idx, 1);
        return { rows: [removed] };
      }
      if (sql.includes('FROM learn_course_plans')) {
        if (params.length === 2) {
          return { rows: plans.filter((p) => p.course_slug === params[0] && p.plan_key === params[1]) };
        }
        return { rows: plans };
      }
      if (sql.startsWith('UPDATE learn_course_plans')) {
        const planKey = params[params.length - 1];
        const courseSlug = params[params.length - 2];
        const row = plans.find((p) => p.course_slug === courseSlug && p.plan_key === planKey);
        if (!row) return { rows: [] };
        row.price_inr = params[0];
        return { rows: [row] };
      }
      throw new Error(`Unexpected SQL: ${sql}`);
    }
  };
}

test('listPublicCourses filters inactive plans and caches until updatePlan invalidates', async () => {
  courseService.invalidatePublicCache();
  const db = makeFakeDb();

  const first = await courseService.listPublicCourses(db);
  assert.equal(first[0].plans.length, 1);
  assert.equal(first[0].plans[0].price, 9999);

  const updated = await courseService.updatePlan(db, 'data-analytics', 'elearning', { priceInr: 7499 });
  assert.equal(updated.price, 7499);

  const second = await courseService.listPublicCourses(db);
  assert.equal(second[0].plans[0].price, 7499);
});

test('deletePlan blocks plans with payment records and deletes unused plans cleanly', async () => {
  const db = makeFakeDb();
  const blocked = await courseService.deletePlan(db, 'data-analytics', 'elearning');
  assert.equal(blocked.hasPayments, true);

  const removed = await courseService.deletePlan(db, 'data-analytics', 'live');
  assert.equal(removed.deleted.id, 'live');
  assert.equal(db.plans.length, 1);

  const missing = await courseService.deletePlan(db, 'data-analytics', 'nonexistent');
  assert.equal(missing.notFound, true);
});
