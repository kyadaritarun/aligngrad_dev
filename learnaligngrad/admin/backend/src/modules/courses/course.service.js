const CACHE_TTL_MS = 15 * 1000;
let publicCache = { expiresAt: 0, data: null };

function invalidatePublicCache() {
  publicCache = { expiresAt: 0, data: null };
}

function formatPlanRow(row) {
  return {
    id: row.plan_key,
    planId: row.id,
    courseSlug: row.course_slug,
    name: row.name,
    price: Number(row.price_inr),
    currency: row.currency || '₹',
    cta: row.cta_label,
    description: row.description,
    features: Array.isArray(row.features) ? row.features : [],
    featured: Boolean(row.featured),
    badge: row.badge || null,
    checkoutMode: row.checkout_mode || 'ENQUIRY',
    active: row.active !== false,
    sortOrder: Number(row.sort_order || 0),
    updatedAt: row.updated_at || null
  };
}

function groupCourses(courseRows, planRows) {
  const bySlug = new Map();
  for (const row of courseRows) {
    bySlug.set(row.slug, {
      slug: row.slug,
      name: row.name,
      status: row.status,
      tagline: row.tagline,
      sortOrder: Number(row.sort_order || 0),
      updatedAt: row.updated_at || null,
      plans: []
    });
  }
  for (const planRow of planRows) {
    const course = bySlug.get(planRow.course_slug);
    if (course) {
      course.plans.push(formatPlanRow(planRow));
    }
  }
  return [...bySlug.values()];
}

async function listAllCourses(db) {
  const [coursesRes, plansRes] = await Promise.all([
    db.query('SELECT slug, name, status, tagline, sort_order, updated_at FROM learn_courses ORDER BY sort_order ASC, name ASC'),
    db.query('SELECT * FROM learn_course_plans ORDER BY sort_order ASC, plan_key ASC')
  ]);
  return groupCourses(coursesRes.rows, plansRes.rows);
}

async function listPublicCourses(db) {
  if (publicCache.data && publicCache.expiresAt > Date.now()) {
    return publicCache.data;
  }
  const all = await listAllCourses(db);
  const filtered = all.map((course) => ({
    ...course,
    plans: course.plans.filter((plan) => plan.active)
  }));
  publicCache = { expiresAt: Date.now() + CACHE_TTL_MS, data: filtered };
  return filtered;
}

async function getPublicCoursePlans(db, slug) {
  const courses = await listPublicCourses(db);
  return courses.find((c) => c.slug === slug) || null;
}

async function findPlanForCheckout(db, courseSlug, planKey) {
  const res = await db.query(
    `SELECT p.*, c.name AS course_name
     FROM learn_course_plans p
     JOIN learn_courses c ON c.slug = p.course_slug
     WHERE p.course_slug = $1 AND p.plan_key = $2`,
    [courseSlug, planKey]
  );
  if (res.rows.length === 0) return null;
  const row = res.rows[0];
  return { ...formatPlanRow(row), courseName: row.course_name };
}

async function updateCourseStatus(db, slug, { status, tagline }) {
  const sets = [];
  const params = [];
  if (status !== undefined) {
    params.push(status);
    sets.push(`status = $${params.length}`);
  }
  if (tagline !== undefined) {
    params.push(tagline);
    sets.push(`tagline = $${params.length}`);
  }
  if (sets.length === 0) return null;
  params.push(slug);
  const res = await db.query(
    `UPDATE learn_courses SET ${sets.join(', ')}, updated_at = NOW() WHERE slug = $${params.length} RETURNING *`,
    params
  );
  if (res.rows.length === 0) return null;
  invalidatePublicCache();
  return res.rows[0];
}

async function updatePlan(db, courseSlug, planKey, patch) {
  const fieldMap = {
    name: 'name',
    priceInr: 'price_inr',
    currency: 'currency',
    ctaLabel: 'cta_label',
    description: 'description',
    featured: 'featured',
    badge: 'badge',
    checkoutMode: 'checkout_mode',
    active: 'active'
  };

  const sets = [];
  const params = [];

  for (const [jsKey, col] of Object.entries(fieldMap)) {
    if (patch[jsKey] !== undefined) {
      params.push(patch[jsKey]);
      sets.push(`${col} = $${params.length}`);
    }
  }
  if (patch.features !== undefined) {
    params.push(JSON.stringify(patch.features));
    sets.push(`features = $${params.length}::jsonb`);
  }

  if (sets.length === 0) return null;

  params.push(courseSlug, planKey);
  const res = await db.query(
    `UPDATE learn_course_plans
     SET ${sets.join(', ')}, updated_at = NOW()
     WHERE course_slug = $${params.length - 1} AND plan_key = $${params.length}
     RETURNING *`,
    params
  );
  if (res.rows.length === 0) return null;
  invalidatePublicCache();
  return formatPlanRow(res.rows[0]);
}

async function createPlan(db, courseSlug, payload) {
  const courseCheck = await db.query('SELECT slug FROM learn_courses WHERE slug = $1', [courseSlug]);
  if (courseCheck.rows.length === 0) return { notFound: true };

  const id = `${courseSlug}__${payload.planKey}`;
  const orderRes = await db.query(
    'SELECT COALESCE(MAX(sort_order), 0)::int + 1 AS next_order FROM learn_course_plans WHERE course_slug = $1',
    [courseSlug]
  );
  const sortOrder = orderRes.rows[0]?.next_order || 4;

  const res = await db.query(
    `INSERT INTO learn_course_plans (
       id, course_slug, plan_key, name, price_inr, currency, cta_label,
       description, features, featured, badge, checkout_mode, active, sort_order
     )
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9::jsonb, $10, $11, $12, $13, $14)
     RETURNING *`,
    [
      id,
      courseSlug,
      payload.planKey,
      payload.name,
      payload.priceInr,
      payload.currency || '₹',
      payload.ctaLabel || `Enroll in ${payload.name}`,
      payload.description || '',
      JSON.stringify(payload.features || []),
      Boolean(payload.featured),
      payload.badge || null,
      payload.checkoutMode || 'RAZORPAY',
      payload.active !== false,
      sortOrder
    ]
  );
  invalidatePublicCache();
  return { plan: formatPlanRow(res.rows[0]) };
}

async function deletePlan(db, courseSlug, planKey) {
  const existing = await db.query(
    `SELECT id, plan_key, name
     FROM learn_course_plans
     WHERE course_slug = $1 AND plan_key = $2`,
    [courseSlug, planKey]
  );
  if (existing.rows.length === 0) return { notFound: true };

  const planId = existing.rows[0].id;
  const paymentCheck = await db.query(
    'SELECT COUNT(*)::int AS cnt FROM learn_payments WHERE plan_id = $1',
    [planId]
  );
  if (Number(paymentCheck.rows[0]?.cnt || 0) > 0) {
    return { hasPayments: true };
  }

  const deletedRes = await db.query(
    'DELETE FROM learn_course_plans WHERE id = $1 RETURNING *',
    [planId]
  );
  invalidatePublicCache();
  return { deleted: formatPlanRow(deletedRes.rows[0]) };
}

module.exports = {
  formatPlanRow,
  groupCourses,
  listAllCourses,
  listPublicCourses,
  getPublicCoursePlans,
  findPlanForCheckout,
  updateCourseStatus,
  updatePlan,
  createPlan,
  deletePlan,
  invalidatePublicCache
};
