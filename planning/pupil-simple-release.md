# A simpler pupil journey across P1–P6

Published 3 December 2026. [Open MathQuiz](../index.html) · [Evidence](pupil-simple-evidence.json) · [Repeatable journey checks](../tests/pupil-simple.html).

## What changed

The ordinary pupil route is **Start or Continue → work in the lesson → Next**. Pupils can follow it without choosing a year, topic, lesson, activity tab and question number every time.

| Before | Now |
| --- | --- |
| Six year buttons and a full topic list appeared before starting. | One large Start/Continue button opens a lesson directly. Topic choices are optional; year/language setup sits under Parents & teachers. |
| The home page also offered review, practice banks and teaching resources. | My badges remains easy to find; the other destinations are in the adult area. |
| Every topic exposed its full lesson grid. | The native Start/Continue action comes first. Choose a lesson opens the complete illustrated grid. |
| Lessons showed two return destinations and three activity tabs. | One contextual back link. The current activity is a short label; switching activity/difficulty is available inside More. |
| Question selection and Show all competed with the task. | Previous/Next is the ordinary route. Question jumping and whole-set view are optional inside More. |
| P2 teaching showed Next step and Try together at the same time. | The native Try together button appears at the last teaching card, or when an adult explicitly shows the whole set. |
| Returning home meant finding the same lesson again. | A separate local bookmark remembers the last lesson opened for each pupil and year. |

Existing topic/lesson pictures, answer controls, teaching models and native completion/marking rules remain. The new bookmark records a location, not an answer, award or mastery claim. It uses separate normal/test keys, validates saved destinations against the lesson catalogue, isolates all three pupils and six years, and falls back to Start when storage is unavailable or malformed.

A fresh bookmark starts at the first lesson of the selected year. Continue becomes available after opening a lesson in this release. Previously saved learning remains in its native store; the bookmark does not reinterpret older records as a new mastery decision. Parents/teachers can choose the year and open the desired topic/lesson once, after which returning is one tap.

## Review and validation

- **143 local journey cases passed:** all 89 English topic maps plus six Chinese maps, 12 home-page routes and 36 sampled lesson-stage routes. Checks cover one back route, folded alternatives, Start/Continue, every lesson remaining reachable, all three difficulty choices, required answers, narrow width, More/Escape and opening/restoring lesson lists for print. A repeated full sweep also passed; repeats are not added to this count.
- **Six native save/remount cases passed locally**, one per year. **Six passed publicly**, with P2's original navigation timeout and successful exact rerun retained. Public suites preserved all 24 existing normal-record keys and restored their test keys. The local test origin had no existing normal pupil records.
- **54 selected public journey cases passed** in both languages, plus **14 public review/inquiry compatibility cases**. The runtime deployment succeeded for its exact commit.
- **19 source gates and 11 bookmark checks passed.** All 320 protected root scripts, including questions, marking, native lesson stores and badge rules, are byte-identical to the baseline. All existing CSS files and their print rules remain identical. The 14 changed public HTML pages differ only in declared screen imports/asset references; the other public HTML, including all 85 activities, is unchanged.
- Manual phone review caught clipped decorative home artwork beside the larger Start button. The small-screen decoration was removed, the subtitle contrast corrected, and the revised phone view checked. Pupil avatars and topic/lesson illustrations remain.

The final source/public-file readback, final deployment and representative public phone screenshots are recorded in the completion handoff. No generated question content was rewritten. Specialist model choices and required estimates/reasons remain in their native task flow.

## Handoff and limits

Next unfinished step: a short pupil trial. After adult setup, observe whether each pupil can tap Start/Continue, find Next and return to their place without being told which menu to use. Also check whether optional topic/lesson choices are discoverable when wanted.

Full screen-reader listening, independent language/accessibility review, physical-device testing, physical printing and downloadable-PDF re-certification remain pending. There is no new assessment pass mark, progress gate or automatic claim of mastery.
