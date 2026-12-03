const database = require('../../config/database');

// Packages (sheet case 18) and coupons (case 5) for the admin portal. Raw SQL on the tables the
// main backend's migration 20261202190000_packages_coupons_limits created. Package codes, roles and
// what "premium" means stay fixed here; admins change names, prices, credits and allowances.

const PACKAGE_COLUMNS = '"id", "code", "role", "label", "amount", "currency", "purchasable", "active", "premium", "jobCredits", "profileViews", "profileDownloads", "updatedAt"';
const PACKAGE_FIELDS = ['label', 'amount', 'active', 'jobCredits', 'profileViews', 'profileDownloads'];

exports.listPackages = async (req, res, next) => {
  try {
    const { rows } = await database.getDB().query(`SELECT ${PACKAGE_COLUMNS} FROM "Package" ORDER BY "role", "purchasable" DESC, "createdAt"`);
    res.json({ success: true, packages: rows });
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

const COUPON_COLUMNS = 'c."id", c."code", c."description", c."discountType", c."discountValue", c."role", c."packageCode", c."maxRedemptions", c."validFrom", c."validUntil", c."active", c."createdAt"';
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
