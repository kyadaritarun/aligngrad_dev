// Skill test tries (2026-12-04): two tries per skill with the SKILL_TEST_RETAKE_DAYS wait between
// them, a third only after one full video of that skill's course is watched after try 2, then
// learn.aligngrad.com. Runs on the in-memory test store.
process.env.NODE_ENV = 'test';
process.env.DATABASE_URL = '';

const test = require('node:test');
const assert = require('node:assert');
const env = require('../../src/config/env');
const { prisma, isMock } = require('../../src/infrastructure/database');
const { teachesSkill } = require('../../src/modules/courses/courseSkills');
const { tryState, fullVideoWatched, getTestTries } = require('../../src/modules/students/testTries');

const DAY = 24 * 60 * 60 * 1000;

test('runs against the mock database', () => {
  assert.strictEqual(isMock(), true);
});

test('tryState: 3 tries or 2 with no course → learnMore; 2 without the video → needsVideo; a pending wait → wait', () => {
  const later = new Date(Date.now() + DAY);
  assert.strictEqual(tryState({ triesUsed: 0, retakeAt: null, hasCourse: false, videoWatched: false }), 'open');
  assert.strictEqual(tryState({ triesUsed: 1, retakeAt: later, hasCourse: true, videoWatched: false }), 'wait');
  assert.strictEqual(tryState({ triesUsed: 1, retakeAt: null, hasCourse: false, videoWatched: false }), 'open');
  assert.strictEqual(tryState({ triesUsed: 2, retakeAt: null, hasCourse: false, videoWatched: false }), 'learnMore');
  assert.strictEqual(tryState({ triesUsed: 2, retakeAt: later, hasCourse: true, videoWatched: false }), 'needsVideo');
  assert.strictEqual(tryState({ triesUsed: 2, retakeAt: later, hasCourse: true, videoWatched: true }), 'wait');
  assert.strictEqual(tryState({ triesUsed: 2, retakeAt: null, hasCourse: true, videoWatched: true }), 'open');
  assert.strictEqual(tryState({ triesUsed: 3, retakeAt: null, hasCourse: true, videoWatched: true }), 'learnMore');
});

test('teachesSkill matches whole skill names in title, category or tags', () => {
  const course = (title, tags = []) => ({ title, category: 'General', tags });
  assert.ok(teachesSkill(course('SQL for beginners'), 'SQL'));
  assert.ok(teachesSkill(course('Databases', ['sql']), 'SQL'));
  assert.ok(!teachesSkill(course('MySQL administration'), 'SQL'));
  assert.ok(!teachesSkill(course('JavaScript basics'), 'Java'));
  assert.ok(!teachesSkill(course('C++ basics'), 'C'));
});

test('fullVideoWatched needs 95% of a lesson of a course for that skill, counted after try 2', () => {
  const courses = [{ id: 'c1', title: 'SQL basics', category: 'General', tags: [], modules: [{ lessons: [{ id: 'l1' }] }] }];
  const enrolled = (retest, duration = 20) => [{ courseId: 'c1', lessonProgress: { l1: { durationSeconds: duration, retestSeconds: retest } } }];
  assert.ok(fullVideoWatched('sql', courses, enrolled({ sql: 19 })));
  assert.ok(!fullVideoWatched('SQL', courses, enrolled({ sql: 18 })));
  assert.ok(!fullVideoWatched('SQL', courses, enrolled({}))); // watched before try 2: no retestSeconds
  assert.ok(!fullVideoWatched('Python', courses, enrolled({ python: 20 }))); // the course doesn't teach Python
  assert.ok(!fullVideoWatched('SQL', courses, [{ courseId: 'c1', lessonProgress: { gone: { durationSeconds: 20, retestSeconds: { sql: 20 } } } }]));
});

test('getTestTries counts starts since SKILL_TEST_TRIES_FROM, case-insensitively', async () => {
  const userId = 'tt0000000000000000000001';
  const from = new Date(Date.now() - 30 * DAY);
  env.SKILL_TEST_TRIES_FROM = from;
  env.SKILL_TEST_RETAKE_DAYS = 0;
  const startAt = (skillName, createdAt) => prisma.testSession.create({
    data: { userId, skillName, answerKey: [], expiresAt: new Date(createdAt.getTime() + 30 * 60 * 1000), createdAt }
  });
  await startAt('python', new Date(from.getTime() - 10 * DAY)); // before launch day: not a try
  await startAt('python', new Date(from.getTime() + DAY));
  await startAt('Python', new Date(from.getTime() + 2 * DAY));
  const tries = await getTestTries(userId, ['Python', 'Go']);
  assert.strictEqual(tries.get('python').triesUsed, 2);
  assert.strictEqual(tries.get('python').state, 'learnMore'); // no course for Python
  assert.deepStrictEqual(tries.get('go'), { state: 'open', triesUsed: 0, retakeAt: null });
});

// --- The student API enforces and reports the tries -----------------------------------------
const controller = require('../../src/modules/students/student.controller');

const fakeRes = () => ({
  statusCode: 200,
  body: undefined,
  status(code) { this.statusCode = code; return this; },
  json(payload) { this.body = payload; return this; }
});
const call = async (handler, req) => {
  const res = fakeRes();
  await handler(req, res);
  return res;
};
const student = { id: 'tt0000000000000000000002', role: 'STUDENT' };
const start = (skillName, user = student) => call(controller.generateSkillTest, { user, body: { skillName } });
// Moves every SQL test this user started `days` further into the past.
const age = async (days, user = student) => {
  for (const s of await prisma.testSession.findMany({ where: { userId: user.id } })) {
    if (s.skillName.toLowerCase() !== 'sql') continue;
    await prisma.testSession.update({ where: { id: s.id }, data: { createdAt: new Date(new Date(s.createdAt).getTime() - days * DAY) } });
  }
};
const completeProfile = (userId, name) => prisma.profile.create({
  data: { userId, name, username: name.toLowerCase(), bio: 'Bio text', gender: 'Female', email: `${name.toLowerCase()}@example.com`, dob: '2004-01-01', phone: '+91 9876543210', introVideoUrl: 'https://cdn.example.com/v.mp4', skills: [{ name: 'SQL', rating: 4 }] }
});

test('setup: a complete profile with SQL, 10 SQL questions, a 7-day wait, tries counted from yesterday', async () => {
  env.SKILL_TEST_RETAKE_DAYS = 7;
  env.SKILL_TEST_TRIES_FROM = new Date(Date.now() - DAY);
  await completeProfile(student.id, 'Asha');
  for (let i = 0; i < 10; i++) {
    await prisma.question.create({
      data: { skillName: 'SQL', subtopic: 'Joins', difficulty: 'Medium', question: `SQL question ${i + 1}?`, options: [`right ${i}`, `wrong ${i}a`, `wrong ${i}b`, `wrong ${i}c`], correctIndex: 0 }
    });
  }
});

test('try 1 starts; a second start waits', async () => {
  assert.strictEqual((await start('SQL')).statusCode, 200);
  assert.strictEqual((await start('SQL')).statusCode, 429);
});

test('try 2 starts after the wait; with no SQL course, try 3 goes to learn.aligngrad.com', async () => {
  await age(8);
  assert.strictEqual((await start('SQL')).statusCode, 200);
  await age(8);
  env.SKILL_TEST_TRIES_FROM = new Date(Date.now() - 30 * DAY); // both aged tries still count
  const res = await start('SQL');
  assert.strictEqual(res.statusCode, 403, JSON.stringify(res.body));
  assert.deepStrictEqual([res.body.state, res.body.learnUrl], ['learnMore', 'https://learn.aligngrad.com']);
  assert.match(res.body.error, /Learn more on learn\.aligngrad\.com/);
});

let sqlCourse;
test('with a published SQL course, try 3 needs its video, and the skills list says so', async () => {
  sqlCourse = await prisma.course.create({
    data: { title: 'SQL basics', description: 'Queries', isPublished: true, modules: [{ id: 'm1', title: 'Start', lessons: [{ id: 'v1', title: 'SELECT', videoKey: 'courses/v1.mp4' }] }] }
  });
  const res = await start('SQL');
  assert.strictEqual(res.statusCode, 403, JSON.stringify(res.body));
  assert.strictEqual(res.body.state, 'needsVideo');
  assert.match(res.body.error, /Watch a SQL video to unlock your last try/);
  const list = await call(controller.getTechnicalSkills, { user: student });
  const sql = list.body.technicalSkills.find((s) => s.name === 'SQL');
  assert.deepStrictEqual(sql.tries, { state: 'needsVideo', used: 2, max: 3 });
  assert.strictEqual(sql.learnUrl, 'https://learn.aligngrad.com');
});

test('with no wait (0 days) try 3 still needs the video', async () => {
  env.SKILL_TEST_RETAKE_DAYS = 0;
  try {
    const res = await start('SQL');
    assert.strictEqual(res.statusCode, 403);
    assert.strictEqual(res.body.state, 'needsVideo');
  } finally {
    env.SKILL_TEST_RETAKE_DAYS = 7;
  }
});

// --- Watching after try 2 unlocks try 3 ---------------------------------------------------------
const courseController = require('../../src/modules/courses/course.controller');
const { mockDb } = require('../../src/infrastructure/database/mock/seed');

const watch = (user, courseId, lessonId, seconds, duration) => call(
  (req, res) => courseController.reportWatch(req, res, (err) => { throw err; }),
  { user, params: { id: courseId, lessonId }, body: { seconds, duration } }
);
// The server limits watch credit by the real time since the lesson's last report; move it back.
const rewind = (user, courseId, lessonId, ms = 60000) => {
  const enrollment = mockDb.courseEnrollments.find((e) => e.userId === user.id && e.courseId === courseId);
  enrollment.lessonProgress[lessonId].lastReportAt = new Date(Date.now() - ms).toISOString();
};

const ravi = { id: 'tt0000000000000000000003', role: 'STUDENT' };

test('a full video watched before try 2 does not count; a rewatch after try 2 unlocks try 3, then learn.aligngrad.com', async () => {
  await completeProfile(ravi.id, 'Ravi');
  assert.strictEqual((await start('SQL', ravi)).statusCode, 200); // try 1
  const early = await watch(ravi, sqlCourse.id, 'v1', 20, 20); // whole video, but before try 2
  assert.strictEqual(early.statusCode, 200, JSON.stringify(early.body));
  assert.ok(early.body.enrollment.completedLessonIds.includes('v1'));
  await age(8, ravi);
  assert.strictEqual((await start('SQL', ravi)).statusCode, 200); // try 2
  await age(8, ravi);
  assert.strictEqual((await start('SQL', ravi)).body.state, 'needsVideo');

  rewind(ravi, sqlCourse.id, 'v1');
  const again = await watch(ravi, sqlCourse.id, 'v1', 20, 20); // the finished lesson, watched again
  assert.strictEqual(again.statusCode, 200, JSON.stringify(again.body));
  assert.strictEqual(again.body.enrollment.lessonProgress.v1.retestSeconds, undefined); // never sent to the browser
  assert.strictEqual((await start('SQL', ravi)).statusCode, 200); // try 3

  await age(8, ravi);
  const fourth = await start('SQL', ravi);
  assert.strictEqual(fourth.statusCode, 403);
  assert.strictEqual(fourth.body.state, 'learnMore');
});

test('a full video of another skill’s course (MySQL) does not unlock SQL', async () => {
  const meera = { id: 'tt0000000000000000000004', role: 'STUDENT' };
  await completeProfile(meera.id, 'Meera');
  const mysql = await prisma.course.create({
    data: { title: 'MySQL administration', description: 'Servers', isPublished: true, modules: [{ id: 'm1', title: 'Start', lessons: [{ id: 'w1', title: 'Install', videoKey: 'courses/w1.mp4' }] }] }
  });
  assert.strictEqual((await start('SQL', meera)).statusCode, 200);
  await age(8, meera);
  assert.strictEqual((await start('SQL', meera)).statusCode, 200);
  await age(8, meera);
  assert.strictEqual((await watch(meera, mysql.id, 'w1', 20, 20)).statusCode, 200);
  assert.strictEqual((await start('SQL', meera)).body.state, 'needsVideo');
});

test('a course whose lessons have no timeable video (YouTube only) counts as no course: learn.aligngrad.com', async () => {
  const dev = { id: 'tt0000000000000000000005', role: 'STUDENT' };
  await completeProfile(dev.id, 'Dev');
  await prisma.course.create({
    data: { title: 'Go basics', description: 'Goroutines', isPublished: true, modules: [{ id: 'm1', title: 'Start', lessons: [{ id: 'y1', title: 'Intro', videoUrl: 'https://www.youtube.com/watch?v=abcdefghijk' }] }] }
  });
  for (let i = 0; i < 10; i++) {
    await prisma.question.create({ data: { skillName: 'Go', subtopic: 'Basics', difficulty: 'Medium', question: `Go question ${i + 1}?`, options: ['a', 'b', 'c', 'd'], correctIndex: 0 } });
  }
  env.SKILL_TEST_RETAKE_DAYS = 0;
  try {
    assert.strictEqual((await start('Go', dev)).statusCode, 200);
    assert.strictEqual((await start('Go', dev)).statusCode, 200);
    const third = await start('Go', dev);
    assert.strictEqual(third.statusCode, 403);
    assert.strictEqual(third.body.state, 'learnMore');
  } finally {
    env.SKILL_TEST_RETAKE_DAYS = 7;
  }
});
