# My badges across P1–P6

3 December 2026. [Open My badges](../progress.html?year=6).

## What changed

My badges now reads guided learning from all six years. The collection contains **45 badges**: the original sixteen and one new badge for each of the twelve P5 and seventeen P6 topics. Existing saved practice is recognised; pupils do not need to repeat it to receive the new badges.

The page has P1–P6 year filters and an All view, a picture of the selected pupil, a clearer earned collection and topic pictures on the new badges. The chosen year's topic badges appear first. Practice-set counts and a separate topic-check note make the next action visible. Longer requirements open under “How to earn it.” Saved-work information and reset controls remain available below the collection.

The My badges link from a lesson keeps that lesson's year, pupil and language. General practice-badge links also open the selected year. P5 and P6 lessons now trigger the same badge notification used by earlier years after saved practice.

## Rules and preservation

Each new topic badge requires recorded first attempts for every question at Easy, Normal and Difficult in every lesson, plus every question in its topic check. Trying an answer is sufficient for the topic souvenir; it does not certify correct answers, independent work or physical practical skills. Supported retries remain separate. Existing general checking badges retain their original scoring rules and use the native markers when available.

The badge storage key and original sixteen IDs are retained, along with original earned dates, notification history and separate pupil slots. Existing badge-reset waivers still prevent immediate re-awarding from the same saved work. No guided question bank, native lesson store, mathematical model or saved-answer format was changed. Badge collection reads source progress and writes only the existing badge record.

All artwork is local vector code. Decorative pictures stay out of accessible control names. Text labels, keyboard focus, complete requirements and storage warnings remain available. There are no new network services or accounts.

## Validation

The [evidence](badges-six-evidence.json) records results and exact reruns. Two static suites passed **46 gates**, including all 29 real P5–P6 banks and markers, completion boundaries, original badge rules, pupil isolation, preserved dates, blocked/unreadable storage and reset waivers.

The browser suite checks all six years in English and Traditional Chinese, the complete new collection against seeded native records, P5/P6 answer saving and notifications, phone/desktop layouts, blocked storage and reset confirmation. Selected existing P1–P4 answer-save checks additionally exercise the earlier lesson flows. Test fixtures use dedicated test keys and restore their snapshots; normal pupil records are compared without modifying them.

Initial local fixture assertions used an incorrect 159-lesson total instead of the actual 162 P5–P6 lessons, omitted the lesson identity from two graphic checks and compared object serialisation order during pupil isolation. These fixtures were corrected and the exact cases rerun. One P2 badge-page navigation timed out locally and publicly; both exact reruns passed. A separate local P2 answer-reload timeout passed its exact rerun. The public frame-based P2 answer-reload case timed out on three attempts; direct top-level saving and an independent reload then confirmed the saved answer was correctly marked, with the lesson picture and year-aware badge link preserved. Original failures are retained in the evidence.

Both origins passed all sixteen badge cases. Four earlier-year native answer-save cases passed locally; three passed publicly and P2 was verified directly as described above. Forty selected local/public behaviors were verified using those automated and direct checks, rather than treating repeated runs as extra cases.

Pupil trials, screen-reader listening, physical printing and independent language/accessibility review remain pending. The checks cover badge rules and selected learner flows; they do not review every lesson question manually.

**Next: try My badges with pupils**, observing year selection, recognising the next topic badge and returning to learning without extra explanation.
