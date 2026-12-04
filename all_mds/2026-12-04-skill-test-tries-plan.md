# Skill Test Tries Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Each skill test can be taken twice, with the `.env` wait between tries. A third try opens
only after the candidate watches one full video from that skill's course after try 2. After that,
the candidate is sent to learn.aligngrad.com.

**Architecture:**
- **Rule:** one new backend module, `modules/students/testTries.js`, works out each skill's state
  (`open` / `wait` / `needsVideo` / `learnMore`) from existing data. Tries are the TestSession rows
  started since `SKILL_TEST_TRIES_FROM`. Courses are matched to a skill by name. Watching after
  try 2 is counted in `CourseEnrollment.lessonProgress[lessonId].retestSeconds`. There is no new
  table and no migration.
- **Server:** the student API enforces the rule when a test starts and reports it on the skills
  list. The course watch report adds to `retestSeconds`.
- **Pages:** the Skills & tests page, the test start screen and the Courses page only show the rule.

**Tech Stack:** Express (CommonJS) + Prisma on the main backend, tested with `node --test` on the
in-memory test store. React 19 + Tailwind frontend, which has no test suite: lint and build only.

**Spec:** `all_mds/2026-12-04-skill-test-tries-design.md`

## Global Constraints
- A try is a test **started** (`POST /student/tests/generate` succeeded). Tries count only from
  `SKILL_TEST_TRIES_FROM`.
- The wait is the existing `SKILL_TEST_RETAKE_DAYS` (`.env`, default 7, `0` = no wait). It applies
  before every retry, including the third, and still counts tests started before
  `SKILL_TEST_TRIES_FROM`.
- `MAX_TRIES = 3`, `FREE_TRIES = 2`, `FULL_VIDEO_SHARE = 0.95`,
  `LEARN_URL = 'https://learn.aligngrad.com'`.
- **The video:** a lesson of a **published** course that teaches the **same skill**, with at least
  95% of its length played **after try 2 started**. The server counts the time played. Only
  uploaded videos count; YouTube links can't be timed.
- Skill names are compared case-insensitively (`trim().toLowerCase()`).
- A skill at 2 tries with no course for it goes to `learnMore`.
- Copy: "Watch a <skill> video to unlock your last try" and "Learn more on learn.aligngrad.com".
  The link opens in a new tab.
- Repo rules:
  - Backend is CommonJS.
  - Frontend is JS + Tailwind only.
  - No fake data and no fallback data.
  - The server enforces the rule; the UI only shows it.
  - Every new Prisma call needs a mock method. All calls used here already have one:
    `testSession.findMany` (createdAt gte), `course.findMany` (isPublished) and
    `courseEnrollment.findMany` (userId).
  - Don't run tests that load the real DB, because `.env` points at production. Run only the
    files named below, which use the test store.
  - Commit and push only when the user asks.

## Review Focus
1. **Watching before try 2 must not count, and rewatching a finished lesson after try 2 must.**
   Lesson completion stops the player's reports today. Tested in Task 3.
2. **Skill case.** Starts saved as `python` and `Python` are the same skill's tries. Tested in
   Task 1.
3. **No wait (`SKILL_TEST_RETAKE_DAYS=0`).** Tries are still capped at 3, and try 3 still needs
   the video. Tested in Task 2.
4. **A course for a different skill doesn't count**, even if fully watched. For example a `MySQL`
   course doesn't count for `SQL`, and a `JavaScript` course doesn't count for `Java`. Tested in
   Tasks 1 and 3.
5. **The start screen opened for a locked skill** from Courses or Set career goal shows the
   video/learn message and buttons, not a generic error. Checked by hand in Task 4.

---

### Task 1: The tries rule (backend module, config)

**Files:**
- Modify: `main_website/backend/src/config/env.js` (next to `SKILL_TEST_RETAKE_DAYS`, ~line 82)
- Create: `main_website/backend/src/modules/courses/courseSkills.js`
- Create: `main_website/backend/src/modules/students/testTries.js`
- Modify: `main_website/backend/src/modules/students/student.controller.js:494-515`. Move
  `retakeAfter` and `retakeDates` out of the controller and import them back.
- Modify: `CLAUDE.md` ("skill tests (optional)" env line), to document `SKILL_TEST_TRIES_FROM`
  and the 2+1 rule.
- Test: `main_website/backend/tests/students/testTries.test.js` (new; test store)

**Interfaces:**
- Produces:
  - `env.SKILL_TEST_TRIES_FROM: Date`. It is read from `process.env.SKILL_TEST_TRIES_FROM` (any
    `Date`-parsable value). If it is missing, the default is `new Date('2026-12-05T00:00:00+05:30')`;
    **set this to the ship day**. If it is set but invalid, log
    `console.warn('[config] SKILL_TEST_TRIES_FROM is not a date; using <default ISO>')` and use the
    default. Tests may reassign it, like `SKILL_TEST_RETAKE_DAYS`.
  - `courseSkills.teachesSkill(course, skillName) -> boolean`: a copy of the frontend
    `learnData.teaches()`. It uses the same regex over `[title, category, ...tags].join(' | ')`,
    lower-cased.
  - `courseSkills.lessonIdsOf(course) -> string[]`.
  - `testTries` exports:
    - `MAX_TRIES`, `FREE_TRIES`, `FULL_VIDEO_SHARE`, `LEARN_URL`, `skillKey(name)`
    - `retakeAfter(startedAt, days = env.SKILL_TEST_RETAKE_DAYS) -> Date|null` (moved, unchanged)
    - `retakeDates(userId, days = env.SKILL_TEST_RETAKE_DAYS) -> Promise<Map<key, Date>>` (moved,
      unchanged)
    - `tryState({ triesUsed, retakeAt, hasCourse, videoWatched }) -> 'open'|'wait'|'needsVideo'|'learnMore'`
    - `fullVideoWatched(skillName, courses, enrollments) -> boolean`
    - `getTestTries(userId, skillNames) -> Promise<Map<key, { state, triesUsed, retakeAt }>>`
    - `skillsAwaitingVideo(userId, course) -> Promise<string[]>`: the skill keys at exactly
      `FREE_TRIES` tries that `course` teaches.

- [ ] **Step 1: Write the failing tests** in `tests/students/testTries.test.js`. Set
  `NODE_ENV=test` and `DATABASE_URL=''` before any require, as in `tests/students/careerGoals.test.js`.

```js
test('tryState: 3 tries or 2 with no course → learnMore; 2 without the video → needsVideo; a pending wait → wait', () => {
  const later = new Date(Date.now() + 86400000);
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
  const courses = [{ id: 'c1', title: 'SQL basics', tags: [], modules: [{ lessons: [{ id: 'l1' }] }] }];
  const enrolled = (retest, duration = 20) => [{ courseId: 'c1', lessonProgress: { l1: { durationSeconds: duration, retestSeconds: retest } } }];
  assert.ok(fullVideoWatched('sql', courses, enrolled({ sql: 19 })));
  assert.ok(!fullVideoWatched('SQL', courses, enrolled({ sql: 18 })));
  assert.ok(!fullVideoWatched('SQL', courses, enrolled({})));               // watched before try 2: no retestSeconds
  assert.ok(!fullVideoWatched('Python', courses, enrolled({ python: 20 }))); // course doesn't teach Python
  assert.ok(!fullVideoWatched('SQL', courses, [{ courseId: 'c1', lessonProgress: { gone: { durationSeconds: 20, retestSeconds: { sql: 20 } } } }]));
});

test('getTestTries counts starts since SKILL_TEST_TRIES_FROM, case-insensitively', async () => {
  // Create TestSessions for user U: 'python' 10 days before SKILL_TEST_TRIES_FROM, 'python' and 'Python' after it.
  // Use env.SKILL_TEST_RETAKE_DAYS = 0 so the wait doesn't affect the state.
  const tries = await getTestTries(U, ['Python']);
  assert.strictEqual(tries.get('python').triesUsed, 2);
  assert.strictEqual(tries.get('python').state, 'learnMore'); // no course for Python
});
```

- [ ] **Step 2: Run, expect failure.**
  Run `cd main_website/backend && node --test tests/students/testTries.test.js`.
  Expected: it fails with `Cannot find module '../../src/modules/students/testTries'`.

- [ ] **Step 3: Implement** `env.SKILL_TEST_TRIES_FROM`, `courseSkills.js` and `testTries.js` with
  the interfaces above. The details:
  - `getTestTries` loads `testSessionRepo.findStartedSince(userId, env.SKILL_TEST_TRIES_FROM)` and
    `retakeDates(userId)`.
  - It loads published courses (`prisma.course.findMany({ where: { isPublished: true } })`) and the
    user's enrollments (`prisma.courseEnrollment.findMany({ where: { userId } })`) **only** when
    some requested skill is at `FREE_TRIES`.
  - It returns an entry for every requested skill, including ones with 0 tries.
  - Replace the controller's two functions with
    `const { retakeAfter, retakeDates } = require('./testTries')`.

- [ ] **Step 4: Run, expect pass.**
  Run `node --test tests/students/testTries.test.js tests/students/skillTests.test.js`.
  Expected: all pass. `skillTests` must still pass at this point, because nothing enforces the
  tries yet.

- [ ] **Step 5: Update `CLAUDE.md`** with the env line: `SKILL_TEST_TRIES_FROM` (date tries are
  counted from; 2 tries, a 3rd after a full video of the skill's course watched after try 2, then
  learn.aligngrad.com).

### Task 2: Enforce and report the rule in the student API

**Files:**
- Modify: `main_website/backend/src/modules/students/student.controller.js`:
  - `getTechnicalSkills` (~517-565)
  - `generateSkillTest` (~632-640, the retake check)
- Modify: `main_website/backend/tests/students/skillTests.test.js`. Near the top, set
  `env.SKILL_TEST_TRIES_FROM = new Date(Date.now() + 365 * DAY)`. That file starts Python 3 times
  to test the wait only, so its starts must not count as tries.
- Test: `main_website/backend/tests/students/testTries.test.js` (append)

**Interfaces:**
- Consumes: `getTestTries`, `retakeAfter`, `LEARN_URL`, `MAX_TRIES` (Task 1).
- Produces:
  - Each `GET /student/tests/skills` item keeps `retakeAt` and `retakeDays`, and adds
    `tries: { state, used, max: 3 }` and `learnUrl: 'https://learn.aligngrad.com'`.
  - `POST /student/tests/generate` refusals:
    - `wait` → **429** `{ error: <existing "You took the X test recently…" text>, retakeAt }`
      (unchanged)
    - `needsVideo` → **403** `{ error: 'Watch a <skill> video to unlock your last try.', state: 'needsVideo', retakeAt }`
    - `learnMore` → **403** `{ error: 'You’ve used your <skill> tests. Learn more on learn.aligngrad.com.', state: 'learnMore', learnUrl }`

- [ ] **Step 1: Write the failing tests** (append to `testTries.test.js`).
  - **Setup:** a complete profile (copy the field values from `skillTests.test.js` setup) with
    skill `SQL`. Add 10 ACTIVE `SQL` questions. Set `env.SKILL_TEST_RETAKE_DAYS = 7` and
    `env.SKILL_TEST_TRIES_FROM = new Date(Date.now() - DAY)`.
  - A helper `start(skillName)` is
    `call(controller.generateSkillTest, { user, body: { skillName } })`.
  - A helper `age(days)` sets every SQL TestSession's `createdAt` back by `days` through
    `prisma.testSession.update`.

```js
test('try 1 starts; a second start waits', async () => {
  assert.strictEqual((await start('SQL')).statusCode, 200);
  assert.strictEqual((await start('SQL')).statusCode, 429);
});
test('try 2 starts after the wait; with no SQL course, try 3 goes to learn.aligngrad.com', async () => {
  await age(8);
  assert.strictEqual((await start('SQL')).statusCode, 200);
  await age(8);
  const res = await start('SQL');
  assert.strictEqual(res.statusCode, 403);
  assert.deepStrictEqual([res.body.state, res.body.learnUrl], ['learnMore', 'https://learn.aligngrad.com']);
});
test('with a published SQL course, try 3 needs its video, and the skills list says so', async () => {
  // prisma.course.create: title 'SQL basics', isPublished true, one module with lesson { id: 'v1', videoKey: 'courses/v1.mp4' }
  const res = await start('SQL');
  assert.strictEqual(res.statusCode, 403);
  assert.strictEqual(res.body.state, 'needsVideo');
  assert.match(res.body.error, /Watch a SQL video to unlock your last try/);
  const list = await call(controller.getTechnicalSkills, { user });
  assert.deepStrictEqual(list.body.technicalSkills.find((s) => s.name === 'SQL').tries, { state: 'needsVideo', used: 2, max: 3 });
});
test('with no wait (0 days) try 3 still needs the video', async () => {
  // env.SKILL_TEST_RETAKE_DAYS = 0 → start('SQL') is 403 needsVideo; restore 7 in finally
});
```

- [ ] **Step 2: Run, expect failure.**
  Run `node --test tests/students/testTries.test.js`.
  Expected: the new tests fail. The third start returns 200, or `tries` is undefined.

- [ ] **Step 3: Implement it in the controller.**
  - `generateSkillTest`: replace the `retakeDates` check with
    `(await getTestTries(req.user.id, [skillName])).get(skillKey(skillName))` and refuse as above.
  - `getTechnicalSkills`: call `getTestTries(userId, names)` once for all names, and fill in
    `tries` and `learnUrl`.

- [ ] **Step 4: Run, expect pass.**
  Run `node --test tests/students/testTries.test.js tests/students/skillTests.test.js`.
  Expected: all pass.

### Task 3: Count watching after try 2 (course watch report, course player)

**Files:**
- Modify: `main_website/backend/src/modules/courses/course.service.js`, `reportWatchTime` (~198-212)
- Modify: `main_website/frontend/src/features/Student/learn/CoursePlayer.jsx:181`. Drop
  `|| course.enrollment.completedLessonIds.includes(lessonId)` so finished lessons keep reporting
  play time. The % display already caps at 100.
- Test: `main_website/backend/tests/students/testTries.test.js` (append)

**Interfaces:**
- Consumes: `skillsAwaitingVideo(userId, course)` (Task 1). `findLesson` already returns `{ course, lesson }`.
- Produces:
  - The stored `lessonProgress[lessonId].retestSeconds: { [skillKey]: number }` grows by the same
    `credit` as `watchedSeconds`, for each key from `skillsAwaitingVideo`.
  - `publicEnrollment` is unchanged, so `retestSeconds` is never sent to the browser.

- [ ] **Step 1: Write the failing tests** (append). Use the course from Task 2 and
  `courseController.reportWatch` (see the `watch()` helper in `tests/courses/courses.test.js`).
  The course service reads CloudFront settings when it loads, so set the same throwaway
  `CLOUDFRONT_*` / `S3_BUCKET_NAME` test values as the top of `courses.test.js`, before any require.
  Start from a fresh user, so try counts don't carry over from Task 2.
  - Watch `v1` for 20 of 20 seconds at **1 try**.
  - Then age the try past the wait and start try 2 (200).
  - Then age it past the wait again. Start 3 must still be **403 `needsVideo`**, because watching
    before try 2 doesn't count.
  - To rewatch, move `lessonProgress.v1.lastReportAt` back 60 s in
    `mockDb.courseEnrollments` (the server limits credit by real time between reports). Watch `v1`
    for 20 of 20 seconds again. Start 3 is now **200**. `v1` was already complete, so this proves
    a rewatch counts.
  - A 4th start is **403 `learnMore`**.
  - Fully watching a course that teaches only `MySQL` leaves `SQL` at `needsVideo`. Set this up for
    a second user at 2 tries.

- [ ] **Step 2: Run, expect failure.**
  Run `node --test tests/students/testTries.test.js`.
  Expected: after the rewatch, start 3 is still 403.

- [ ] **Step 3: Implement it in `reportWatchTime`.** Call
  `const keys = await skillsAwaitingVideo(userId, course)` before `recordProgress`. In the `change`
  callback, return `retestSeconds` with `credit` added to each key, keeping other keys.
  `progressOf` already carries extra stored fields through.

- [ ] **Step 4: Run, expect pass.**
  Run
  `node --test tests/students/testTries.test.js tests/students/skillTests.test.js tests/courses/courses.test.js`.
  Expected: all pass. `courses.test.js` must stay green, since it checks the public
  `lessonProgress` shape.

- [ ] **Step 5: Lint the player.**
  Run `cd main_website/frontend && npx eslint src/features/Student/learn/CoursePlayer.jsx`.
  Expected: no output.

### Task 4: Show the rule on the pages

**Files:**
- Modify: `main_website/frontend/src/features/Student/tests/SkillsTestsPage.jsx`:
  - the job-gap card button (~111-113)
  - the skills list link (~182-184)
  - pass `tries` and `learnUrl` to `TestRunner` (~300-310)
- Modify: `main_website/frontend/src/features/Student/tests/TestRunner.jsx`:
  - the start-screen wait `Point` (~194)
  - the 403 handling in start (~93-104)
  - the message area (~197-199)
- Modify: `main_website/frontend/src/features/Student/pages/StudentLayout.jsx:463-465`. Make it
  `setLearnFocus({ skill: options.skill || '', unlock: Boolean(options.unlock) })`.
- Modify: `main_website/frontend/src/features/Student/learn/LearnPage.jsx`. When `focus?.unlock`,
  add one line above the course list: "Watch one full <skill> video to unlock your last <skill> test."
- Modify: `all_mds/MEMORY.md`. Add a new section on the tries rule: the files, `retestSeconds` and
  `SKILL_TEST_TRIES_FROM`.

**Interfaces:**
- Consumes:
  - `technicalSkills[].tries = { state, used, max }` and `technicalSkills[].learnUrl` (Task 2)
  - the generate 403 body `{ error, state, retakeAt?, learnUrl? }` (Task 2)
  - `goToTab('courses', { skill, unlock: true })`

- [ ] **Step 1: The Skills & tests buttons follow `tries.state`.**
  - `open`: "Take test" or "Retake", as today.
  - `wait`: "Retake on <date>", as today.
  - `needsVideo`: "Watch a <skill> video to unlock your last try". It calls
    `goToTab('courses', { skill, unlock: true })` instead of opening the test.
  - `learnMore`: an `<a href={learnUrl} target="_blank" rel="noopener noreferrer">` reading
    "Learn more on learn.aligngrad.com".
  - Use one small helper in `SkillsTestsPage.jsx` for both places.

- [ ] **Step 2: The test start screen.**
  - Replace the "One <skill> test every N days" point with: "2 tries, then 1 more after a full
    video". The note under it reads "<N> days between tries · pressing Start uses a try", and the
    days part is left out when N is 0.
  - On a 403 with `state`, show `body.error` with an action button:
    - `needsVideo`: "Go to Courses", which runs `goToTab('courses', { skill, unlock: true })`.
    - `learnMore`: the learn.aligngrad.com link.
  - The Start button is hidden while either of those shows.

- [ ] **Step 3: The Courses note and the layout focus** (files above).

- [ ] **Step 4: Verify.**
  Run
  `cd main_website/frontend && npx eslint src/features/Student/tests/ src/features/Student/learn/ src/features/Student/pages/StudentLayout.jsx && npx vite build`.
  Expected: the build ends with `✓ built`, and lint shows no more problems than the same command
  run before the change. The repo has pre-existing lint problems, so note that count first.

- [ ] **Step 5: Check by hand** with the dev server. This needs the user's go-ahead, because the
  local backend uses the production DB. Check:
  - A skill at each state shows the right button.
  - "Watch a video" opens Courses filtered to the skill, with the note.
  - The learn link opens learn.aligngrad.com in a new tab.

- [ ] **Step 6: Commit only when the user asks.** Then push fast-forward to `aligngrad_dev main`.
