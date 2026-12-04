const database = require('../../config/database');

// Packages (sheet case 18) and coupons (case 5) for the admin portal. Raw SQL on the tables the
// main backend's migrations 20261202190000_packages_coupons_limits and 20261203120000_plan_durations
// created. Admins add as many plans per role as they like, with a length in months (null = for
// life / no end), and change names, prices, lengths, credits and allowances. A plan's code and role
// stay fixed once made (orders refer to the code); taking a plan off sale is `active: false`.
// A plan nobody has bought can be deleted (deletePackage).
const crypto = require('crypto');

const PACKAGE_COLUMNS = '"id", "code", "role", "label", "amount", "currency", "purchasable", "active", "premium", "durationMonths", "jobCredits", "profileViews", "profileDownloads", "createdAt", "updatedAt"';
const PACKAGE_FIELDS = ['label', 'amount', 'active', 'durationMonths', 'jobCredits', 'profileViews', 'profileDownloads'];
// What only recruiters' plans carry; a candidate plan buys Student Pro and nothing else.
const RECRUITER_ONLY = ['jobCredits', 'profileViews', 'profileDownloads'];

/** A new plan's code: STUDENT_3F9A1C or RECRUITER_7B20E4 (orders store it as planType). */
const newPackageCode = (role) => `${role}_${crypto.randomBytes(3).toString('hex').toUpperCase()}`;

exports.listPackages = async (req, res, next) => {
  try {
    const { rows } = await database.getDB().query(`SELECT ${PACKAGE_COLUMNS} FROM "Package" ORDER BY "role", "purchasable" DESC, "createdAt"`);
    res.json({ success: true, packages: rows });
  } catch (err) {
    next(err);
  }
};

exports.createPackage = async (req, res, next) => {
  try {
    const body = req.body;
    const recruiter = body.role === 'RECRUITER';
    if (!recruiter && RECRUITER_ONLY.some((key) => body[key] !== undefined && body[key] !== null)) {
      return res.status(400).json({ success: false, error: 'Candidate plans give Student Pro only: job credits, views and downloads are for recruiter plans.' });
    }
    const { rows } = await database.getDB().query(
      `INSERT INTO "Package" ("code", "role", "label", "amount", "purchasable", "active", "premium", "durationMonths", "jobCredits", "profileViews", "profileDownloads")
       VALUES ($1, $2, $3, $4, true, true, $5, $6, $7, $8, $9) RETURNING ${PACKAGE_COLUMNS}`,
      [
        newPackageCode(body.role), body.role, body.label, body.amount,
        !recruiter, // candidates' plans give Student Pro
        body.durationMonths ?? null,
        recruiter ? body.jobCredits ?? null : null,
        recruiter ? body.profileViews ?? null : null,
        recruiter ? body.profileDownloads ?? null : null
      ]
    );
    res.status(201).json({ success: true, package: rows[0] });
  } catch (err) {
    next(err);
  }
};

exports.updatePackage = async (req, res, next) => {
  try {
    const db = database.getDB();
    const { rows: found } = await db.query(`SELECT ${PACKAGE_COLUMNS} FROM "Package" WHERE "code" = $1`, [req.params.code]);
    const pkg = found[0];
    if (!pkg) return res.status(404).json({ success: false, error: 'Package not found' });
    const body = req.body;
    if (body.amount !== undefined) {
      if (pkg.purchasable && body.amount < 100) return res.status(400).json({ success: false, error: 'A package for sale costs at least ₹1.' });
      if (!pkg.purchasable && body.amount !== 0) return res.status(400).json({ success: false, error: 'The free plan has no price.' });
    }
    if (!pkg.purchasable && body.jobCredits !== undefined) {
      return res.status(400).json({ success: false, error: 'Job credits on the free plan come from the company account, not from here.' });
    }
    if (!pkg.purchasable && body.durationMonths !== undefined && body.durationMonths !== null) {
      return res.status(400).json({ success: false, error: 'The free plan has no end date.' });
    }
    if (pkg.role === 'STUDENT' && RECRUITER_ONLY.some((key) => body[key] !== undefined && body[key] !== null)) {
      return res.status(400).json({ success: false, error: 'Candidate plans give Student Pro only: job credits, views and downloads are for recruiter plans.' });
    }
    const fields = PACKAGE_FIELDS.filter((key) => body[key] !== undefined);
    if (fields.length === 0) return res.json({ success: true, package: pkg });
    const sets = fields.map((key, index) => `"${key}" = $${index + 2}`);
    const { rows } = await db.query(
      `UPDATE "Package" SET ${sets.join(', ')}, "updatedAt" = now() WHERE "code" = $1 RETURNING ${PACKAGE_COLUMNS}`,
      [pkg.code, ...fields.map((key) => body[key])]
    );
    res.json({ success: true, package: rows[0] });
  } catch (err) {
    next(err);
  }
};

/**
 * DELETE /packages/:code. Only a plan nobody has bought: purchase history shows the plan's name,
 * and older recruiter orders read their allowances from it. An order started in the last day may
 * still be paid (verifying it needs the plan), so that blocks it too. The free plan stays: every
 * recruiter's allowance starts from it. Coupons limited to a deleted plan can no longer be used.
 */
exports.deletePackage = async (req, res, next) => {
  try {
    const db = database.getDB();
    const { rows: found } = await db.query('SELECT "code", "label", "purchasable" FROM "Package" WHERE "code" = $1', [req.params.code]);
    const pkg = found[0];
    if (!pkg) return res.status(404).json({ success: false, error: 'Package not found' });
    if (!pkg.purchasable) return res.status(400).json({ success: false, error: 'The free plan can’t be deleted.' });
    const { rows: [orders] } = await db.query(
      `SELECT count(*) FILTER (WHERE "status" = 'PAID')::int AS "paid",
              count(*) FILTER (WHERE "status" = 'CREATED' AND "createdAt" > now() - interval '1 day')::int AS "pending"
         FROM "PaymentTransaction" WHERE "planType" = $1`,
      [pkg.code]
    );
    if (orders.paid > 0) {
      const times = orders.paid === 1 ? 'once' : `${orders.paid} times`;
      return res.status(409).json({ success: false, error: `“${pkg.label}” has been bought ${times}, so it can’t be deleted. Untick “On sale” to stop selling it.` });
    }
    if (orders.pending > 0) {
      return res.status(409).json({ success: false, error: `Someone started paying for “${pkg.label}” in the last day. Untick “On sale” now and delete it tomorrow.` });
    }
    await db.query('DELETE FROM "Package" WHERE "code" = $1', [pkg.code]);
    res.json({ success: true, code: pkg.code });
  } catch (err) {
    next(err);
  }
};

const COUPON_COLUMNS ='c."id", c."code", c."description", c."discountType", c."discountValue", c."role", c."packageCode", c."maxRedemptions", c."validFrom", c."validUntil", c."active", c."createdAt"';
const COUPON_FIELDS = ['description', 'maxRedemptions', 'validFrom', 'validUntil', 'active'];

exports.listCoupons = async (req, res, next) => {
  try {
    const { rows } = await database.getDB().query(
      `SELECT ${COUPON_COLUMNS}, count(r."id")::int AS "redemptions", coalesce(sum(r."amountOff"), 0)::int AS "amountOffTotal"
         FROM "Coupon" c LEFT JOIN "CouponRedemption" r ON r."couponId" = c."id"
        GROUP BY c."id" ORDER BY c."createdAt" DESC`
    );
    res.json({ success: true, coupons: rows });
  } catch (err) {
    next(err);
  }
};

exports.createCoupon = async (req, res, next) => {
  try {
    const db = database.getDB();
    const body = req.body;
    if (body.discountType === 'FLAT' && body.discountValue < 100) {
      return res.status(400).json({ success: false, error: 'A flat discount is at least ₹1.' });
    }
    if (body.packageCode) {
      const { rows } = await db.query('SELECT "code", "role" FROM "Package" WHERE "code" = $1 AND "purchasable"', [body.packageCode]);
      if (!rows[0]) return res.status(400).json({ success: false, error: 'That package doesn’t exist or isn’t for sale.' });
      if (body.role !== 'ALL' && rows[0].role !== body.role) return res.status(400).json({ success: false, error: 'That package is for the other account type.' });
    }
    const { rows: clash } = await db.query('SELECT 1 FROM "Coupon" WHERE "code" = $1', [body.code]);
    if (clash[0]) return res.status(409).json({ success: false, error: 'A coupon with this code already exists.' });
    const { rows } = await db.query(
      `INSERT INTO "Coupon" ("code", "description", "discountType", "discountValue", "role", "packageCode", "maxRedemptions", "validFrom", "validUntil", "active")
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10) RETURNING "id"`,
      [body.code, body.description || '', body.discountType, body.discountValue, body.role, body.packageCode || null, body.maxRedemptions ?? null, body.validFrom || null, body.validUntil || null, body.active ?? true]
    );
    res.status(201).json({ success: true, id: rows[0].id });
  } catch (err) {
    next(err);
  }
};

exports.updateCoupon = async (req, res, next) => {
  try {
    const body = req.body;
    const fields = COUPON_FIELDS.filter((key) => body[key] !== undefined);
    if (fields.length === 0) return res.status(400).json({ success: false, error: 'Nothing to change' });
    const sets = fields.map((key, index) => `"${key}" = $${index + 2}`);
    const { rows } = await database.getDB().query(
      `UPDATE "Coupon" SET ${sets.join(', ')}, "updatedAt" = now() WHERE "id" = $1 RETURNING "id"`,
      [req.params.couponId, ...fields.map((key) => (key === 'description' ? body[key] || '' : body[key]))]
    );
    if (!rows[0]) return res.status(404).json({ success: false, error: 'Coupon not found' });
    res.json({ success: true, id: rows[0].id });
  } catch (err) {
    next(err);
  }
};
