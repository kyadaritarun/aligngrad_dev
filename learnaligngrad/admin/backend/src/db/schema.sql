CREATE TABLE IF NOT EXISTS learn_courses (
  slug TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'upcoming',
  tagline TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS learn_course_plans (
  id TEXT PRIMARY KEY,
  course_slug TEXT NOT NULL REFERENCES learn_courses(slug) ON DELETE CASCADE,
  plan_key TEXT NOT NULL,
  name TEXT NOT NULL,
  price_inr INTEGER NOT NULL CHECK (price_inr >= 1),
  currency TEXT NOT NULL DEFAULT '₹',
  cta_label TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  features JSONB NOT NULL DEFAULT '[]'::jsonb,
  featured BOOLEAN NOT NULL DEFAULT FALSE,
  badge TEXT,
  checkout_mode TEXT NOT NULL DEFAULT 'ENQUIRY' CHECK (checkout_mode IN ('RAZORPAY', 'ENQUIRY')),
  active BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (course_slug, plan_key)
);

CREATE INDEX IF NOT EXISTS idx_learn_course_plans_slug
  ON learn_course_plans (course_slug, sort_order);

CREATE TABLE IF NOT EXISTS learn_payments (
  id TEXT PRIMARY KEY,
  course_slug TEXT NOT NULL REFERENCES learn_courses(slug),
  plan_id TEXT NOT NULL REFERENCES learn_course_plans(id),
  plan_key TEXT NOT NULL,
  plan_name TEXT NOT NULL,
  order_id TEXT NOT NULL UNIQUE,
  payment_id TEXT,
  signature TEXT,
  amount_paise INTEGER NOT NULL CHECK (amount_paise > 0),
  currency TEXT NOT NULL DEFAULT 'INR',
  status TEXT NOT NULL DEFAULT 'CREATED' CHECK (status IN ('CREATED', 'PAID', 'FAILED')),
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  learner_role TEXT NOT NULL DEFAULT '',
  goal TEXT NOT NULL DEFAULT '',
  candidate_id TEXT NOT NULL DEFAULT '',
  paid_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE learn_payments
  ADD COLUMN IF NOT EXISTS candidate_id TEXT NOT NULL DEFAULT '';

CREATE INDEX IF NOT EXISTS idx_learn_payments_created_at
  ON learn_payments (created_at DESC);

CREATE TABLE IF NOT EXISTS learn_enquiries (
  id TEXT PRIMARY KEY,
  course_slug TEXT NOT NULL,
  course_name TEXT NOT NULL,
  plan_key TEXT NOT NULL DEFAULT '',
  learning_mode TEXT NOT NULL DEFAULT '',
  source TEXT NOT NULL DEFAULT 'advisor' CHECK (source IN ('advisor', 'modal', 'brochure')),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  candidate_id TEXT NOT NULL DEFAULT '',
  message TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'NEW' CHECK (status IN ('NEW', 'CONTACTED', 'CONVERTED', 'CLOSED')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE learn_enquiries
  ADD COLUMN IF NOT EXISTS candidate_id TEXT NOT NULL DEFAULT '';

CREATE TABLE IF NOT EXISTS learn_institutions (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  city TEXT NOT NULL DEFAULT '',
  code TEXT NOT NULL DEFAULT '',
  active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_learn_institutions_name_lower
  ON learn_institutions (LOWER(TRIM(name)));

CREATE INDEX IF NOT EXISTS idx_learn_enquiries_created_at
  ON learn_enquiries (created_at DESC);

CREATE TABLE IF NOT EXISTS learn_student_enquiries (
  id TEXT PRIMARY KEY,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  landing_path TEXT NOT NULL DEFAULT '/',
  status TEXT NOT NULL DEFAULT 'NEW' CHECK (status IN ('NEW', 'CONTACTED', 'CONVERTED', 'CLOSED')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_learn_student_enquiries_created_at
  ON learn_student_enquiries (created_at DESC);
