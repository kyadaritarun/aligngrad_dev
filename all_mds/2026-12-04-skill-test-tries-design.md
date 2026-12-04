# Skill test tries: 2 tries, a video for the 3rd, then learn.aligngrad.com (design, 2026-12-04)

## Why
Candidates can retake a skill test every 7 days with no end. The new rule: after two tries, a
candidate has to learn before a last try. After that, they're sent to learn.aligngrad.com.

## The rule, per skill
A "try" is a test **started**, meaning Start was pressed, as today. Only tests started on or after
launch day count as tries.

| Tries used | State | What the candidate sees |
|---|---|---|
| 0 | open | Take test |
| 1 | `wait` until `SKILL_TEST_RETAKE_DAYS` days after try 1 (`.env`, default 7; the admin sets any number), then open | "Retake on <date>", then "Retake" |
| 2 | `needsVideo`: locked until **one full video** lesson from a course for that skill has been watched **after try 2 started**, and the `SKILL_TEST_RETAKE_DAYS` wait since try 2 has passed | "Watch a <skill> video to unlock your last try", which opens Courses focused on the skill, plus the date |
| 2, and no course for the skill | `learnMore` | "Learn more on learn.aligngrad.com" |
| 3 or more | `learnMore`, no more tests for the skill | "Learn more on learn.aligngrad.com" |

## Decided by the user
- The wait between tries is `SKILL_TEST_RETAKE_DAYS` in `.env` (default 7), set by the admin. It applies before every retry, including the third (answered 2026-12-04).
- The third try needs a **full** video watched (corrected from half, 2026-12-04).
- The video must come from a course for the **same skill** as the test.
- Only watching done **after try 2** counts (approach B).
- A skill with no course goes straight to learn.aligngrad.com.
- Tries are counted from launch day; older tests don't use up tries.

## Approaches considered (video check)
- **A.** Any video for the skill, watched at any time. This uses existing records only, but a video
  watched before try 2 would also count. The user did not pick it.
- **B.** Only watching after try 2. **Picked.** A finished lesson must be able to count again, or a
  candidate whose skill course has one video they already watched would be stuck. So rewatching
  has to be counted too.

## My calls (correct any)
- **Course for a skill:** a published course whose title, category or tags name the skill. This is
  the same match as the Courses page's `teaches()`, ported to the server.
- **Full video:** at least 95% of the video's length actually played, counted by the server as
  today. The slack covers player rounding and end credits. Only uploaded videos count, because
  YouTube links can't be timed. Lesson completion on Courses keeps its own 50% rule.
- **Storage, no new table and no migration:** in the existing `CourseEnrollment.lessonProgress`
  JSON, each lesson gets `retestSeconds: { "<skill>": seconds }`. It is added to only while that
  skill is in `needsVideo`. The course player keeps reporting watch time on finished lessons, so
  a rewatch counts.
- **Launch day:** a config date, `SKILL_TEST_TRIES_FROM`, which `.env` can override. It is set to
  the day this ships. Older tests still count for the 7-day wait.
- **Enforcement:** the server enforces the rule in `POST /student/tests/generate`, which answers 403
  with the state and a plain reason. The pages only show the rule.
- The learn.aligngrad.com link opens in a new tab.

## Not part of this
- Admin settings for the limits.
- Changes to scoring or passing.
- A Learn page redesign. The only addition there is a one-line note when Courses is opened for a
  skill that is waiting on a video.
