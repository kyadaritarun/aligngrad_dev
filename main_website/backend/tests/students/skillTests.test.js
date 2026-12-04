// Skill tests are marked fairly: answer order is shuffled per test (so the right
// answer can't be guessed from its position), every question must be answered,
// the score is the number right, and the result names the subtopics to work on.
// Runs on the in-memory test store.
process.env.NODE_ENV = 'test';
process.env.DATABASE_URL = '';

const test = require('node:test');
const assert = require('node:assert');
const { prisma, isMock } = require('../../src/infrastructure/database');
const controller = require('../../src/modules/students/student.controller');
// This file starts Python more than twice to test the wait alone; the 2-tries rule
// (tests/students/testTries.test.js) is kept out by counting tries only from a year ahead.
require('../../src/config/env').SKILL_TEST_TRIES_FROM = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000);

function fakeRes() {
  return {
    statusCode: 200,
    body: undefined,
    status(code) { this.statusCode = code; return this; },
    json(payload) { this.body = payload; return this; }
  };
}
const call = async (handler, req) => {
  const res = fakeRes();
  await handler(req, res);
  return res;
};

const user = { id: 'fa0000000000000000000001', role: 'STUDENT' };
const TOPICS = ['Basic Syntax', 'Data Structures', 'File Input Output'];

test('runs against the mock database', () => {
  assert.strictEqual(isMock(), true);
});

test('shuffling keeps the right answer and spreads it over every position', () => {
  const options = ['right', 'wrong 1', 'wrong 2', 'wrong 3'];
  const seen = [0, 0, 0, 0];
  for (let i = 0; i < 4000; i++) {
    const out = controller._shuffleOptions(options, 0);
    assert.strictEqual(out.options[out.correctIndex], 'right');
    assert.deepStrictEqual([...out.options].sort(), [...options].sort());
    seen[out.correctIndex] += 1;
  }
  for (const count of seen) assert.ok(count > 800 && count < 1200, `uneven spread: ${seen}`);
});

test('"All of the above" keeps its place when options are shuffled', () => {
  const options = ['First reason', 'Second reason', 'Third reason', 'All of the above'];
  for (let i = 0; i < 200; i++) {
    const out = controller._shuffleOptions(options, 3);
    assert.strictEqual(out.options[3], 'All of the above');
    assert.strictEqual(out.correctIndex, 3);
  }
});

test('setup: a complete profile and a Python bank of 12 questions', async () => {
  await prisma.profile.create({
    data: { userId: user.id, name: 'Test', username: 't', bio: 'Bio text', gender: 'Female', email: 't@example.com', dob: '2004-01-01', phone: '+91 9876543210', introVideoUrl: 'https://cdn.example.com/v.mp4', skills: [{ name: 'Python', rating: 6, verifiedRating: 6 }] }
  });
  for (let i = 0; i < 12; i++) {
    await prisma.question.create({
      data: { skillName: 'Python', subtopic: TOPICS[i % 3], difficulty: ['Medium', 'Medium-Hard', 'Hard'][i % 3], question: `Question ${i + 1}?`, options: [`right ${i}`, `wrong ${i}a`, `wrong ${i}b`, `wrong ${i}c`], correctIndex: 0 }
    });
  }
});

let session;
let served;

test('a test serves 10 questions with no answer key', async () => {
  const res = await call(controller.generateSkillTest, { user, body: { skillName: 'Python' } });
  assert.strictEqual(res.statusCode, 200, JSON.stringify(res.body));
  served = res.body.questions;
  assert.strictEqual(served.length, 10);
  for (const q of served) assert.deepStrictEqual(Object.keys(q).sort(), ['id', 'options', 'question']);
  session = await prisma.testSession.findUnique({ where: { id: res.body.sessionId } });
  // The stored key points at each question's right answer in its served order.
  served.forEach((q, i) => assert.match(q.options[session.answerKey[i]], /^right /));
});

test('every question must be answered before the test is scored', async () => {
  const answers = session.answerKey.map((key) => key);
  answers[4] = null;
  const res = await call(controller.submitSkillTest, { user, body: { sessionId: session.id, answers } });
  assert.strictEqual(res.statusCode, 400);
  assert.match(res.body.error, /answer all 10 questions/);
});

test('the score is the number right, with a summary per subtopic', async () => {
  // Right on all but questions 2 and 7.
  const answers = session.answerKey.map((key, i) => (i === 2 || i === 7 ? (key + 1) % 4 : key));
  const res = await call(controller.submitSkillTest, { user, body: { sessionId: session.id, answers } });
  assert.strictEqual(res.statusCode, 200, JSON.stringify(res.body));
  assert.strictEqual(res.body.correct, 8);
  assert.strictEqual(res.body.rating, 8);
  assert.strictEqual(res.body.passed, true);
  assert.strictEqual(res.body.topics.reduce((sum, t) => sum + t.total, 0), 10);
  assert.strictEqual(res.body.topics.reduce((sum, t) => sum + t.correct, 0), 8);
  for (const topic of res.body.topics) assert.ok(TOPICS.includes(topic.name));

  const again = await call(controller.submitSkillTest, { user, body: { sessionId: session.id, answers } });
  assert.strictEqual(again.statusCode, 400, 'a used test can’t be scored twice');

  const skills = await call(controller.getTechnicalSkills, { user });
  const python = skills.body.technicalSkills.find((s) => s.name === 'Python');
  assert.strictEqual(python.rating, 8);
  assert.strictEqual(python.verifiedRating, 8);
  assert.ok(python.testedAt, 'the date of the last test is returned');
});

// One test per skill per SKILL_TEST_RETAKE_DAYS, counted from when a test was started.
const env = require('../../src/config/env');
const DAY = 24 * 60 * 60 * 1000;

test('setup: a JavaScript bank of 10 questions and a 7-day wait', async () => {
  env.SKILL_TEST_RETAKE_DAYS = 7;
  for (let i = 0; i < 10; i++) {
    await prisma.question.create({
      data: { skillName: 'JavaScript', subtopic: TOPICS[i % 3], difficulty: 'Medium', question: `JS question ${i + 1}?`, options: [`right ${i}`, `wrong ${i}a`, `wrong ${i}b`, `wrong ${i}c`], correctIndex: 0 }
    });
  }
});

test('the same skill can’t be started again until the wait is over', async () => {
  const res = await call(controller.generateSkillTest, { user, body: { skillName: 'python' } });
  assert.strictEqual(res.statusCode, 429, JSON.stringify(res.body));
  assert.strictEqual(new Date(res.body.retakeAt).getTime(), new Date(session.createdAt).getTime() + 7 * DAY);
  assert.match(res.body.error, /You can take it again on/);

  const skills = await call(controller.getTechnicalSkills, { user });
  const python = skills.body.technicalSkills.find((s) => s.name === 'Python');
  assert.strictEqual(new Date(python.retakeAt).getTime(), new Date(session.createdAt).getTime() + 7 * DAY);
  assert.strictEqual(python.retakeDays, 7);
});

test('another skill can still be started, and starting it starts its own wait', async () => {
  const res = await call(controller.generateSkillTest, { user, body: { skillName: 'JavaScript' } });
  assert.strictEqual(res.statusCode, 200, JSON.stringify(res.body));
  assert.ok(res.body.retakeAt, 'the start response says when the skill opens again');

  // Not submitted, but the questions were seen: the wait applies anyway.
  const again = await call(controller.generateSkillTest, { user, body: { skillName: 'JavaScript' } });
  assert.strictEqual(again.statusCode, 429);
});

test('the skill opens again once the wait has passed', async () => {
  await prisma.testSession.update({ where: { id: session.id }, data: { createdAt: new Date(Date.now() - 7 * DAY - 60000) } });
  const res = await call(controller.generateSkillTest, { user, body: { skillName: 'Python' } });
  assert.strictEqual(res.statusCode, 200, JSON.stringify(res.body));
});

test('a wait of 0 days turns the limit off', async () => {
  env.SKILL_TEST_RETAKE_DAYS = 0;
  try {
    const res = await call(controller.generateSkillTest, { user, body: { skillName: 'Python' } });
    assert.strictEqual(res.statusCode, 200, JSON.stringify(res.body));
    assert.strictEqual(res.body.retakeAt, null);
  } finally {
    env.SKILL_TEST_RETAKE_DAYS = 7;
  }
});
