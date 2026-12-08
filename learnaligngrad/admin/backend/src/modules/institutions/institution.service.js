const crypto = require('crypto');

const CACHE_TTL_MS = 15 * 1000;
let publicCache = { expiresAt: 0, data: null };

function invalidatePublicCache() {
  publicCache = { expiresAt: 0, data: null };
}

function formatInstitutionRow(row) {
  return {
    id: row.id,
    name: row.name,
    city: row.city || '',
    code: row.code || '',
    active: row.active !== false,
    createdAt: row.created_at || null,
    updatedAt: row.updated_at || null
  };
}

async function listAllInstitutions(db) {
  const res = await db.query(
    `SELECT id, name, city, code, active, created_at, updated_at
     FROM learn_institutions
     ORDER BY LOWER(name) ASC, created_at ASC`
  );
  return res.rows.map(formatInstitutionRow);
}

async function listPublicInstitutions(db) {
  if (publicCache.data && publicCache.expiresAt > Date.now()) {
    return publicCache.data;
  }
  const res = await db.query(
    `SELECT id, name, city, code, active
     FROM learn_institutions
     WHERE active = TRUE
     ORDER BY LOWER(name) ASC`
  );
  const items = res.rows.map((row) => ({
    id: row.id,
    name: row.name,
    city: row.city || '',
    code: row.code || ''
  }));
  publicCache = { expiresAt: Date.now() + CACHE_TTL_MS, data: items };
  return items;
}

async function createInstitution(db, payload) {
  const id = `li_${crypto.randomUUID().replace(/-/g, '').slice(0, 20)}`;
  const res = await db.query(
    `INSERT INTO learn_institutions (id, name, city, code, active)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [
      id,
      payload.name.trim(),
      (payload.city || '').trim(),
      (payload.code || '').trim(),
      payload.active !== false
    ]
  );
  invalidatePublicCache();
  return formatInstitutionRow(res.rows[0]);
}

async function updateInstitution(db, id, patch) {
  const sets = [];
  const params = [];
  if (patch.name !== undefined) {
    params.push(patch.name.trim());
    sets.push(`name = $${params.length}`);
  }
  if (patch.city !== undefined) {
    params.push(patch.city.trim());
    sets.push(`city = $${params.length}`);
  }
  if (patch.code !== undefined) {
    params.push(patch.code.trim());
    sets.push(`code = $${params.length}`);
  }
  if (patch.active !== undefined) {
    params.push(Boolean(patch.active));
    sets.push(`active = $${params.length}`);
  }
  if (sets.length === 0) return null;

  params.push(id);
  const res = await db.query(
    `UPDATE learn_institutions
     SET ${sets.join(', ')}, updated_at = NOW()
     WHERE id = $${params.length}
     RETURNING *`,
    params
  );
  if (res.rows.length === 0) return null;
  invalidatePublicCache();
  return formatInstitutionRow(res.rows[0]);
}

async function deleteInstitution(db, id) {
  const res = await db.query(
    'DELETE FROM learn_institutions WHERE id = $1 RETURNING *',
    [id]
  );
  if (res.rows.length === 0) return null;
  invalidatePublicCache();
  return formatInstitutionRow(res.rows[0]);
}

module.exports = {
  formatInstitutionRow,
  listAllInstitutions,
  listPublicInstitutions,
  createInstitution,
  updateInstitution,
  deleteInstitution,
  invalidatePublicCache
};
