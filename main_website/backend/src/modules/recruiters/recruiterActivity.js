// Records when a recruiter or candidate last used the portal (User.lastActiveAt). admin_ws shows it
// per company; recruiters see it on candidate profiles. middleware/auth.js calls this on every
// signed-in request. It writes at most once every
// TOUCH_EVERY_MS per recruiter: this process remembers its last write, and the conditional
// update skips a write another server process made moments ago. It never blocks or fails
// the request; a failed write is logged and retried on the next request.
const { prisma } = require('../../infrastructure/database');

const TOUCH_EVERY_MS = 5 * 60 * 1000;
const MAX_REMEMBERED = 10000; // a forgotten recruiter only costs one extra conditional update
const lastWrite = new Map(); // user id → when this process last recorded them

const TRACKED_ROLES = new Set(['RECRUITER', 'STUDENT']);

function noteUserActivity(user, now = Date.now()) {
  if (!user || !TRACKED_ROLES.has(user.role) || !user.id) return null;
  const last = lastWrite.get(user.id);
  if (last !== undefined && now - last < TOUCH_EVERY_MS) return null;
  if (lastWrite.size >= MAX_REMEMBERED) lastWrite.clear();
  lastWrite.set(user.id, now);
  return prisma.user
    .updateMany({
      where: { id: user.id, OR: [{ lastActiveAt: null }, { lastActiveAt: { lt: new Date(now - TOUCH_EVERY_MS) } }] },
      data: { lastActiveAt: new Date(now) },
    })
    .catch((err) => {
      lastWrite.delete(user.id);
      console.error('[activity] could not record activity:', err.message);
    });
}

module.exports = { noteUserActivity, TOUCH_EVERY_MS, _forgetAll: () => lastWrite.clear() };
