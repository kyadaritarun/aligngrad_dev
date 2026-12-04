# Course skills: admins tag a course with the skills it teaches (design, 2026-12-04)

## Why
Candidates find a skill's videos on Courses, and the skill test tries rule needs "a course for the
skill" before a 3rd try can be unlocked. Both currently find a course only when its title, category
or tags name the skill. The admin form has no way to set tags, so a course like "Data Analytics
Bootcamp" never shows for SQL. Admins should be able to say which skills a course teaches.

## Decided by the user
- Skills are set on the **course**, not per lesson. Any lesson video in the course counts for its
  skills. (Approved 2026-12-04.)

## Design (my calls, approved as proposed)
- **Storage:** the existing `"Course"."tags"` text[] column. No migration. Both the Courses page
  filter (`learnData.teaches`) and the tries rule (`courseSkills.teachesSkill`) already match
  title, category **and tags**, so tagging a course is enough. The matching code doesn't change,
  and old courses keep matching by title and category.
- **Admin course form** (admin_ws Course management): a **Skills** field with one input per skill
  and Add/Remove buttons. Suggestions are the question bank's skill names, from the endpoint the
  Career roles page uses, so the names match the tests. Up to 10 skills; names are trimmed and
  de-duplicated case-insensitively.
- **Admin server:** it cleans `tags` the same way on create and update, so a bad request can't
  store blanks or duplicates. More than 10, or a name over 60 characters, is a 400.
- **Admin list and course page:** they show each course's skills.
- **Candidate Courses page:** each course card shows its skills as chips, and the search box also
  matches skills.

## Approaches considered
- **Course level, in `tags`. Picked.** No migration, and nothing else in the matching changes.
- **Lesson level.** More precise, but the Courses filter, the unlock rule and the player would all
  have to change. Not picked.
- **A new `Course.skills` column.** Separate from free-form tags, but needs a production migration,
  and `tags` is unused in the admin UI today anyway. Not picked.

## Not part of this
- Changing how courses are matched to skills.
- Lesson-level skills.
- Bulk-tagging existing courses. Admins edit each course.
