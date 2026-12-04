// "Set career goal" (2026-12-04): the fresher roles admins list (CareerRole, edited in admin_ws
// Career roles) and the up to 3 a candidate picks (CareerGoal, one row per candidate). Saving adds the picked
// roles' skills that aren't on the profile yet, at Level 1, the rating every new skill starts at;
// a passing skill test raises it. Nothing is removed, and these additions don't count against
// SKILL_CHANGE_DAYS: they only add names from the admins' list, never ratings.
const { prisma } = require('../../infrastructure/database');
const { getQuizSkills } = require('../skills/quizSkills');

const MAX_GOALS = 3;

const skillKey = (name) => String(name || '').trim().toLowerCase();
const list = (value) => (Array.isArray(value) ? value : []);

/** A role as candidates see it; `quizSkills` (lower-cased) marks the skills that have a test. */
const toCard = (role, quizSkills) => ({
  id: role.id,
  title: role.title,
  summary: role.summary,
  dayInRole: list(role.dayInRole),
  skills: list(role.skills).map((name) => ({ name, hasTest: quizSkills.has(skillKey(name)) }))
});

/**
 * `skills` plus each role skill not on it yet (case-insensitive) as { name, rating: 1 }, in role
 * order; `added` lists the names that were new.
 */
function addRoleSkills(skills, roles) {
  const next = [...list(skills)];
  const have = new Set(next.map((skill) => skillKey(skill?.name)));
  const added = [];
  for (const role of roles) {
    for (const skill of list(role.skills)) {
      const name = String(skill || '').trim();
      if (!name || have.has(skillKey(name))) continue;
      have.add(skillKey(name));
      next.push({ name, rating: 1 });
      added.push(name);
    }
  }
  return { skills: next, added };
}

function isStudent(req, res) {
  if (req.user?.role === 'STUDENT') return true;
  res.status(403).json({ error: 'Only candidates can set career goals.' });
  return false;
}

/** GET /student/career-roles: the listed roles and the candidate's current picks. */
async function listCareerRoles(req, res) {
  if (!isStudent(req, res)) return;
  try {
    const [roles, goal, quizSkills] = await Promise.all([
      prisma.careerRole.findMany({ where: { active: true }, orderBy: { createdAt: 'asc' } }),
      prisma.careerGoal.findUnique({ where: { userId: req.user.id } }),
      getQuizSkills()
    ]);
    const listed = new Set(roles.map((role) => role.id));
    res.json({
      roles: roles.map((role) => toCard(role, quizSkills)),
      selectedIds: list(goal?.roleIds).filter((id) => listed.has(id)),
      maxGoals: MAX_GOALS
    });
  } catch (err) {
    console.error('[careerGoals] list failed:', err);
    res.status(500).json({ error: 'Server error loading career roles' });
  }
}

/** PUT /student/career-goals { roleIds }: saves 1 to 3 picks and adds their skills. */
async function saveCareerGoals(req, res) {
  if (!isStudent(req, res)) return;
  try {
    const ids = [...new Set(req.body.roleIds)];
    const roles = await prisma.careerRole.findMany({ where: { id: { in: ids }, active: true } });
    if (roles.length !== ids.length) {
      return res.status(400).json({ error: 'One of those roles is no longer listed. Refresh the page and pick again.' });
    }
    const profile = await prisma.profile.findUnique({ where: { userId: req.user.id } });
    if (!profile) return res.status(404).json({ error: 'Profile not found' });

    const picked = ids.map((id) => roles.find((role) => role.id === id));
    const { skills, added } = addRoleSkills(profile.skills, picked);
    await prisma.$transaction(async (tx) => {
      await tx.careerGoal.upsert({
        where: { userId: req.user.id },
        create: { userId: req.user.id, roleIds: ids },
        update: { roleIds: ids }
      });
      if (added.length > 0) await tx.profile.update({ where: { userId: req.user.id }, data: { skills } });
    });
    const quizSkills = await getQuizSkills();
    res.json({ selectedIds: ids, added: added.map((name) => ({ name, hasTest: quizSkills.has(skillKey(name)) })) });
  } catch (err) {
    console.error('[careerGoals] save failed:', err);
    res.status(500).json({ error: 'Server error saving career goals' });
  }
}

module.exports = { MAX_GOALS, addRoleSkills, listCareerRoles, saveCareerGoals };
