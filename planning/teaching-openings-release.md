# P1–P6 first teaching-screen instructions

2 December 2026. Shorter opening instructions and clearer next-action labels.

[P1](../learn.html) · [P2](../p2-learn.html) · [P3](../p3-learn.html) · [P4](../p4-learn.html) · [P5](../p5-learn.html) · [P6](../p6-learn.html) · [Evidence](teaching-openings-evidence.json) · [Exact changes](teaching-openings-changes.json)

## Scope

Reviewed the first teaching statement of **468 lessons**: 45 P1, 90 P2, 78 P3, 93 P4, 69 P5 and 93 P6. This is a source inventory, not 468 observed pupil sessions.

Shortened **36 bilingual openings**: twelve longer openings in each of P1, P2 and P3. Their numerical examples, mathematical definitions and necessary practical conditions remain. P4–P6 opening statements were already brief, so they are retained. P2–P6 now share **Try together / 一起試** as the next action, matching the P1 wording.

There are 82 exact quoted-string changes in 29 JavaScript source files: 72 opening strings and ten next-action labels. Nine HTML entry pages load the revised scripts with fresh asset versions. No new activities or questions were added.

Examples include counting paired counters, comparing coin values, reading clocks, measuring lengths, estimating before measuring, naming solids, equal fractions, drawing parallel lines and recording data. Instructions now lead directly with the action or use shorter sentences.

## Preserved teaching and records

- All later teaching steps, illustrations, models and practice/review questions are unchanged.
- Real rulers, clocks, coins and adult support remain where required. The real-compass instruction still says that needle colours vary.
- Unit choices, the difference between length and distance, equal-sized fraction wholes, all factor/solid names and the starting-at-zero timing condition remain explicit.
- Estimation still follows experience with exact methods, precedes the exact task or measurement and keeps its original record. The secret whole-minute timing interval remains at most 60 minutes.
- Data collection still uses non-overlapping categories, records each observation once, avoids names and retains raw responses. Tallies still group in fives, including the five strokes of 正.
- No teaching step is hidden, removed or automatically completed by this wording change. P1 next/back controls and P2 teaching-step navigation retain their native behavior. Upper-grade interactive models remain whole.
- Pupil profiles, difficulty, first responses, retries, original estimates, required explanations, storage warnings and reset rules retain their existing behavior.

Reversing only the exact listed text changes reconstructs every modified JavaScript file from the baseline. Models and stores remain byte-identical. This proof establishes implementation scope, not pupil comprehension.

## Validation

The new browser suite checks all 36 revised openings in both languages, P1 next/back steps, unchanged completion behavior, phone width and all ten bilingual Try together actions. Existing lower- and upper-grade suites exercise topic routes, stages, review sets, native answers, retries, original estimates, pupil separation and selected phone/tablet/desktop widths.

A development assertion failed because an unchanged Chinese P1 second step begins with a space which rendered text trims. The fixture now trims the expected text. Native navigation and the displayed teaching text were correct. The initial failure and diagnostic rerun are retained separately, outside final release counts.

An unusually long wait was followed by a browser idle unload, so the final result of one upper-grade run was unavailable. A fresh full run verified all 408 cases. The interrupted run is retained separately and is not counted again.

**Local results:** 82 opening/action cases, 249 lower-grade cases and 408 upper-grade cases verified: 739 distinct cases. Any navigation failures and exact named reruns are retained separately; reruns are not additional cases. Test records were restored and non-test keys were unchanged.

Five wording/source gates and six existing focused-view static gates passed. All 1,453 protected inherited files remain byte-identical; 430 relative documentation links resolve. Selected phone teaching screens were inspected in both languages. **Published and verified:** the same 739 cases verified publicly, for **1,478 selected local/live cases**. Original failures and exact reruns, if any, remain in the evidence. All suites restored test records; all 21 existing non-test public keys were unchanged.

All 46 runtime repository files, 46 public files and 30 exact versioned assets matched. Three runtime file-connection failures passed exact URL retries, with original failures retained. The [runtime deployment](https://github.com/kochiuyu/mathquiz/actions/runs/46818641530) succeeded for commit `e2c6f5669528425538d7ac581b65eb2dbb772b3e`. Selected public phone screens confirmed revised text and working next actions. Final documentation deployment/readbacks are recorded in the completion report.

## Next step

The planned technical passes for compact navigation, hints/feedback and first teaching-screen wording are complete. The next useful step is a pupil trial of the revised flow: observe where pupils pause, ask for help or miss an instruction, then revise those specific screens. Independent language review, screen-reader listening and physical printing also remain pending. Historical README next-step entries are superseded; they are not a new implementation queue.
