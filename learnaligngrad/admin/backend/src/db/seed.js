const { CATALOG_SEED } = require('./catalogSeed');

async function seedCatalog(client) {
  for (const course of CATALOG_SEED) {
    await client.query(
      `INSERT INTO learn_courses (slug, name, status, tagline, sort_order)
       VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT (slug) DO NOTHING`,
      [course.slug, course.name, course.status, course.tagline, course.sortOrder]
    );

    for (let i = 0; i < course.plans.length; i += 1) {
      const plan = course.plans[i];
      const id = `${course.slug}__${plan.planKey}`;
      await client.query(
        `INSERT INTO learn_course_plans (
           id, course_slug, plan_key, name, price_inr, currency, cta_label,
           description, features, featured, badge, checkout_mode, active, sort_order
         )
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9::jsonb, $10, $11, $12, true, $13)
         ON CONFLICT (course_slug, plan_key) DO NOTHING`,
        [
          id,
          course.slug,
          plan.planKey,
          plan.name,
          plan.priceInr,
          plan.currency,
          plan.ctaLabel,
          plan.description,
          JSON.stringify(plan.features),
          Boolean(plan.featured),
          plan.badge,
          plan.checkoutMode,
          i + 1
        ]
      );
    }
  }
}

module.exports = { seedCatalog };
