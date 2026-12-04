// Which courses teach a skill. The same rule as the candidate Courses page (frontend
// features/Student/learn/learnData.js `teaches`): the skill's name, as a whole word, in the
// course's title, category or tags. Keep the two in step.

const escape = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** True when `course` teaches `skillName` ("SQL" in "SQL basics", not in "MySQL"). */
function teachesSkill(course, skillName) {
  const name = String(skillName || '').trim().toLowerCase();
  if (!name || !course) return false;
  const pattern = new RegExp(`(^|[^a-z0-9+#.])${escape(name)}($|[^a-z0-9+#])`);
  return pattern.test([course.title, course.category, ...(course.tags || [])].join(' | ').toLowerCase());
}

/** The ids of every lesson in the course, in order. */
const lessonIdsOf = (course) => (Array.isArray(course?.modules) ? course.modules : []).flatMap((mod) => (mod.lessons || []).map((lesson) => lesson.id));

const YOUTUBE_LINK = /(?:youtu\.be\/|v\/|embed\/|watch\?v=|&v=)([A-Za-z0-9_-]{11})/;

// An uploaded video (ours or a direct link): the only kind whose playback the server can count.
function hasCountableVideo(lesson) {
  if (String(lesson?.videoKey || '').trim()) return true;
  const url = String(lesson?.videoUrl || '').trim();
  return Boolean(url) && !YOUTUBE_LINK.test(url);
}

/** True when the course has a lesson whose watching the server can count (not only YouTube links). */
const hasTimedVideo = (course) => (Array.isArray(course?.modules) ? course.modules : []).some((mod) => (mod.lessons || []).some(hasCountableVideo));

module.exports = { teachesSkill, lessonIdsOf, hasCountableVideo, hasTimedVideo, YOUTUBE_LINK };
