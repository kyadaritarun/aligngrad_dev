# Course Skills Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Admins can set the skills a course teaches on the Course management form. Candidates then
find the course under those skills on Courses, and its videos count for those skills' last test try.

**Architecture:** Skills are stored in the existing `"Course"."tags"` text[] column. The matching
code (main frontend `learnData.teaches`, main backend `courseSkills.teachesSkill`) already reads
tags and does not change.
- **Admin backend:** cleans and limits `tags` on create and update.
- **Admin frontend:** adds a Skills field to the course form, with question-bank suggestions, and
  shows skills in the list and on the course page.
- **Candidate Courses page:** shows the skills on each card and searches them.

**Tech Stack:**
- admin_ws backend: Express (CommonJS) with raw `pg`; tests are `node:test` with a fake `getDB`.
- admin_ws frontend: React + Tailwind; `node:test` for its pure helpers.
- main_website frontend: React + Tailwind; no test runner, so lint and build only.

**Spec:** `all_mds/2026-12-04-course-skills-design.md`

## Global Constraints
- **Limits:** at most **10** skills per course, each 1–60 characters after trimming. Duplicates are
  compared case-insensitively. Zero skills is allowed.
- **Storage:** `tags` only. No migration and no change to any matching code.
- **Suggestions** come from `adminApi.getCareerSkillNames()`
  (`GET /api/career-roles/skill-names`, the distinct ACTIVE question skill names). If they fail to
  load, the field still works without them and the error goes to the console.
- **Repo rules:** admin_ws stays decoupled from main_website, with no cross imports. JS and
  Tailwind only. CommonJS backends. No fake data. Commit and push only when the user asks.

## Review Focus
1. **Old courses** with `tags` null, or holding legacy words, open in the edit form without
   crashing. Saving without touching Skills keeps their tags as they were. Tested in Task 2.
2. **A course with no skills** still saves, and old title matching keeps working. Tested in Tasks 1
   and 2.
3. **Case duplicates** ("SQL" and "sql") are refused in the form and collapsed on the server.
   Tested in Tasks 1 and 2.
4. **Suggestions failing to load** (P2037-style DB errors) don't block saving a course. Checked by
   hand in Task 2.
5. **Many skills** don't break the candidate card layout: it shows 3, then "+N". Checked by hand in
   Task 3.

---

### Task 1: Admin server cleans course skills

**Files:**
- Modify: `admin_ws/backend/src/modules/courses/course.controller.js:24-28`. Replace `toTagArray`
  with `cleanSkillTags`, used in `createCourse` (~173-191) and `updateCourse` (~227).
- Test: `admin_ws/backend/src/modules/courses/courseTags.test.js` (new, fake `getDB` like
  `careerRoles/careerRole.test.js`)

**Interfaces:**
- Produces:
  - `cleanSkillTags(tags) -> { value: string[] } | { error: string }`, exported on the controller as
    `exports._cleanSkillTags`.
  - Strings are trimmed, blanks dropped, and case-insensitive duplicates removed (the first spelling
    is kept). `null` or `undefined` gives `[]`, and a single string is wrapped.
  - It gives `{ error: 'Use up to 10 skills.' }` above 10, and
    `{ error: 'Keep each skill under 60 characters.' }` for a name over 60.
- Create and update answer **400** `{ success: false, error }` on an error. Update only touches
  `tags` when the body has it, as today.

- [ ] **Step 1: Write the failing tests.**

```js
test('cleanSkillTags trims, drops blanks and case duplicates, keeps the first spelling', () => {
  assert.deepEqual(_cleanSkillTags([' SQL ', '', 'sql', 'Power BI']).value, ['SQL', 'Power BI']);
  assert.deepEqual(_cleanSkillTags(undefined).value, []);
  assert.deepEqual(_cleanSkillTags('Excel').value, ['Excel']);
  assert.match(_cleanSkillTags(Array.from({ length: 11 }, (_, i) => `S${i}`)).error, /up to 10/);
  assert.match(_cleanSkillTags(['x'.repeat(61)]).error, /60 characters/);
});
test('creating a course stores the cleaned skills; too many is a 400 and nothing is written', async () => {
  // fake getDB records calls; createCourse({ body: { title, description, tags: ['SQL','sql'] } }) → params[7] deepEqual ['SQL']
  // tags of 11 names → 400 and calls.length === 0
});
test('updating a course without tags leaves them alone; with tags it stores the cleaned list', async () => {
  // updateCourse({ params:{id}, body:{ title:'X' } }) → SQL has no "tags" assignment
  // body { tags: [' Excel '] } → params include ['Excel'] and SQL has '"tags" = $1::text[]'
});
```

- [ ] **Step 2: Run, expect failure.**
  Run `cd admin_ws && npm test --prefix backend`.
  Expected: courseTags tests fail (`_cleanSkillTags is not a function`).

- [ ] **Step 3: Implement** `cleanSkillTags` and use it in both handlers.

- [ ] **Step 4: Run, expect pass.**
  Run `npm test --prefix backend`.
  Expected: all pass (55 earlier + the new ones).

### Task 2: Skills field on the admin course form

**Files:**
- Create: `admin_ws/frontend/src/components/ui/SkillNamesField.jsx`. Move the skill rows (inputs +
  datalist + Add/Remove) out of `features/careerRoles/CareerRolesPage.jsx:128-152` into it, and
  use it there unchanged in behavior.
- Modify: `admin_ws/frontend/src/features/courses/courseModel.js`
  - `emptyCourseForm` and `courseToForm` gain `tags`.
  - Add `courseSkillsFromForm`.
- Modify: `admin_ws/frontend/src/features/courses/CourseFormModal.jsx`
  - Add the Skills field after the Category/Instructor row.
  - Load suggestions on open.
  - On submit, send `tags` from `courseSkillsFromForm`.
- Modify: `admin_ws/frontend/src/features/courses/CoursesPage.jsx:115`. Show the skills, joined
  with ", ", on the line under the course title.
- Modify: `admin_ws/frontend/src/features/courses/CourseCurriculum.jsx:115`. Add a `Pill` per skill
  beside the category pill.
- Test: `admin_ws/frontend/src/features/courses/courseModel.test.js` (append)

**Interfaces:**
- Consumes: `adminApi.getCareerSkillNames() -> { skills: string[] }` (rejects on error).
- Produces:
  - `SkillNamesField({ names, onChange(names), suggestions, max, legend, required })`. `names` is
    a `string[]` of rows, with at least one row shown.
  - `courseToForm(course).tags`: `course.tags?.length ? [...course.tags] : ['']`.
  - `emptyCourseForm().tags`: `['']`.
  - `courseSkillsFromForm(rows) -> { value: string[] } | { error }`. It follows the same rules as
    Task 1, but a case duplicate is an **error** (`“sql” is listed twice.`), and an empty list is
    allowed.

- [ ] **Step 1: Write the failing tests** (append to courseModel.test.js).

```js
test('a course form carries its skills, with one empty row when there are none', () => {
  assert.deepEqual(emptyCourseForm().tags, ['']);
  assert.deepEqual(courseToForm({ title: 'A', tags: ['SQL', 'Excel'] }).tags, ['SQL', 'Excel']);
  assert.deepEqual(courseToForm({ title: 'A', tags: null }).tags, ['']);
});
test('courseSkillsFromForm allows none, refuses case duplicates and more than 10', () => {
  assert.deepEqual(courseSkillsFromForm(['', ' ']).value, []);
  assert.deepEqual(courseSkillsFromForm([' SQL ', 'Power BI']).value, ['SQL', 'Power BI']);
  assert.match(courseSkillsFromForm(['SQL', 'sql']).error, /listed twice/);
  assert.match(courseSkillsFromForm(Array.from({ length: 11 }, (_, i) => `S${i}`)).error, /up to 10/);
});
```

- [ ] **Step 2: Run, expect failure.**
  Run `npm test --prefix frontend`.
  Expected: the new tests fail (`tags` undefined, `courseSkillsFromForm` not exported).

- [ ] **Step 3: Implement** the model functions, the `SkillNamesField` extraction, the form field,
  and the list and course-page display. If suggestions fail, keep the field and log
  `console.error('[courses] skill suggestions failed:', err)`.

- [ ] **Step 4: Run, expect pass.**
  Run `cd admin_ws/frontend && npm test && npx vite build`.
  Expected: all tests pass (152 earlier + new) and the build ends with `✓ built`.

- [ ] **Step 5: Check by hand** in the local admin (port 5174). This needs the user's go-ahead,
  because the local admin backend uses the production DB.
  - Edit a course, add `SQL`, save, and reopen: the skill is still there.
  - Career roles still adds and removes skills as before.

### Task 3: Candidate Courses page shows and searches course skills

**Files:**
- Modify: `main_website/frontend/src/features/Student/learn/LearnPage.jsx`
  - The search filter (~63) also matches `course.tags`.
  - The card body (~179-183) shows up to 3 skill chips, then "+N".
- Modify: `all_mds/MEMORY.md`. Add a short section: course skills are stored in `tags`, set on the
  admin course form, and read by both matchers.

**Interfaces:**
- Consumes: `GET /courses` items already include `tags` (`course.service.js` spreads the row).

- [ ] **Step 1: Implement.** Chips use the existing Courses page chip look
  (`rounded-full bg-[#E8EEFF] px-2.5 py-0.5 text-[12.5px] font-semibold text-[#0B3FA8]`). The list
  has `aria-label="Skills"`.

- [ ] **Step 2: Verify.**
  Run
  `cd main_website/frontend && npx eslint src/features/Student/learn/LearnPage.jsx && npx vite build`.
  Expected: no lint output and `✓ built`.

- [ ] **Step 3: Commit only when the user asks.** Then fast-forward push to `aligngrad_dev main`.
