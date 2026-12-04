const database = require('../../config/database');

// Career roles (2026-12-04): the fresher roles candidates pick on the main site's "Set career goal"
// page (main_website students/careerGoals.js), which adds the picked roles' skills to their
// profile. Raw SQL on the "CareerRole" table from the main backend's migration
// 20261204120000_career_roles. dayInRole and skills are JSONB, so they are sent as JSON text.
// Deleting a role leaves the skills candidates already got; their saved pick is simply ignored.

const COLUMNS = '"id", "title", "summary", "dayInRole", "skills", "active", "createdAt", "updatedAt"';
const FIELDS = ['title', 'summary', 'dayInRole', 'skills', 'active'];
const JSON_FIELDS = new Set(['dayInRole', 'skills']);

const toParam = (key, value) => (JSON_FIELDS.has(key) ? JSON.stringify(value) : value);

exports.listCareerRoles = async (req, res, next) => {
  try {
    const { rows } = await database.getDB().query(`SELECT ${COLUMNS} FROM "CareerRole" ORDER BY "createdAt"`);
    res.json({ success: true, roles: rows });
  } catch (err) {
    next(err);
  }
};

/** Skill names with live questions in the bank, offered as suggestions in the skill boxes. */
exports.listSkillNames = async (req, res, next) => {
  try {
    const { rows } = await database.getDB().query(
      `SELECT DISTINCT "skillName" FROM "Question" WHERE "status" = 'ACTIVE' ORDER BY "skillName"`
    );
    res.json({ success: true, skills: rows.map((row) => row.skillName) });
  } catch (err) {
    next(err);
  }
};

exports.createCareerRole = async (req, res, next) => {
  try {
    const body = req.body;
    const { rows } = await database.getDB().query(
      `INSERT INTO "CareerRole" ("title", "summary", "dayInRole", "skills", "active")
       VALUES ($1, $2, $3::jsonb, $4::jsonb, $5) RETURNING ${COLUMNS}`,
      [body.title, body.summary, JSON.stringify(body.dayInRole), JSON.stringify(body.skills), body.active ?? true]
    );
    res.status(201).json({ success: true, role: rows[0] });
  } catch (err) {
    next(err);
  }
};

exports.updateCareerRole = async (req, res, next) => {
  try {
    const fields = FIELDS.filter((key) => req.body[key] !== undefined);
    if (fields.length === 0) return res.status(400).json({ success: false, error: 'Nothing to change' });
    const sets = fields.map((key, index) => `"${key}" = $${index + 2}${JSON_FIELDS.has(key) ? '::jsonb' : ''}`);
    const { rows } = await database.getDB().query(
      `UPDATE "CareerRole" SET ${sets.join(', ')}, "updatedAt" = now() WHERE "id" = $1 RETURNING ${COLUMNS}`,
      [req.params.roleId, ...fields.map((key) => toParam(key, req.body[key]))]
    );
    if (!rows[0]) return res.status(404).json({ success: false, error: 'Career role not found' });
    res.json({ success: true, role: rows[0] });
  } catch (err) {
    next(err);
  }
};

exports.deleteCareerRole = async (req, res, next) => {
  try {
    const { rowCount } = await database.getDB().query('DELETE FROM "CareerRole" WHERE "id" = $1', [req.params.roleId]);
    if (!rowCount) return res.status(404).json({ success: false, error: 'Career role not found' });
    res.json({ success: true, id: req.params.roleId });
  } catch (err) {
    next(err);
  }
};
