# P1–P6 hints and feedback wording

2 December 2026. Shorter bilingual messages; no new mathematics tasks or assessment rules.

[P1](../learn.html) · [P2](../p2-learn.html) · [P3](../p3-learn.html) · [P4](../p4-learn.html) · [P5](../p5-learn.html) · [P6](../p6-learn.html) · [Evidence](learner-hints-evidence.json) · [Exact wording changes](learner-hints-changes.json)

## What changed

Repeated hints, response messages and record instructions now use shorter English and Traditional Chinese. There are 127 distinct quoted-string replacements across 19 source files, affecting 505 occurrences. Eleven bilingual task-hint pairs were shortened in seven topic-data files; the remaining changes are shared lesson and review messages. This is a targeted wording review, not a rewrite of every task.

Examples:

- “Practice finished.” / 「完成練習了。」
- “Correct. How do you know?” / 「答對了。你怎樣知道？」
- “Check the steps” / 「核對步驟」
- “Say or draw why.” / 「說說或畫出原因。」
- “Answer matches. Discuss your reasoning and practical work.” / 「答案符合；推理及實作仍須討論。」

P2 now uses the same short Hint label as the other years. Counting guidance says to point to each group and count on by equal amounts. Money hints retain the distinction between note value and appearance, adult-provided real notes or official pictures, and 100 cents per dollar. Factor hints keep pairing and stopping conditions. Equation hints retain substitution into the original equation and unit checks. Circumference hints still exclude shared internal edges.

## Learning and records

Question prompts, answers, units, diagrams and task-specific mathematical feedback are retained. Longer explanations that contain necessary calculation steps or conditions remain. Required reasoning, original estimates and oral-before-symbol records still use the same fields and submission gates.

Manual responses explicitly remain unmarked automatically. A matching answer still calls for discussion of reasoning and practical work. Unknown help still means independence is unconfirmed. Storage failures, reset confirmations, stale-record checks and unsaved-work warnings are unchanged.

All changes in existing JavaScript are whole quoted strings. Reversing the documented replacements exactly reconstructs the prior source. Every model and store is byte-identical to the baseline. The three animal profiles still identify different pupils; difficulty remains a separate choice. First responses, retries and original predictions retain the same record rules.

## Validation

The focused wording suite checks both languages, native correct and incorrect feedback, all eleven changed task-hint pairs, review feedback and required explanation gates. Existing P1–P3 and P4–P6 focused-view suites cover navigation, native submissions, retries, original estimates, pupil isolation and selected phone/tablet/desktop widths.

Development checks found that P2–P3 review items can use the default numeric input without a kind property. The fixture was corrected. The same review found an older P2 matching-feedback message and Chinese retry message, which were shortened. Four development fixture failures are retained separately and excluded from release totals.

Source checks prove the reversible text edits, JavaScript syntax, exact asset-reference-only HTML edits and unchanged protected files. They do not establish that pupils understand the wording more easily.

**Local checks:** 50 wording cases, 249 lower-grade focused-view cases and 408 upper-grade cases verified: 707 distinct cases. Navigation timeout failures and their exact named reruns are retained; reruns are not additional cases. Test records were restored and non-test records were unchanged.

Five wording/source gates and six existing focused-view static gates passed. All 1,452 protected inherited files remain byte-identical; 422 relative documentation links resolve. A 360-pixel phone inspection checked feedback, hints and required fields in both languages. **Published and verified:** the same 707 cases verified publicly, for **1,414 selected local/live cases** in total. Exact reruns and original timeout failures remain in the evidence. All suites restored test records; all 21 existing non-test public keys were unchanged.

All 41 runtime repository files, 41 public files and 20 exact versioned assets matched. The [runtime deployment](https://github.com/kochiuyu/mathquiz/actions/runs/46773883263) succeeded for commit `7e45a42ed6ae06a71fd077ef784434a224c23a61`. Public phone inspection confirmed revised English feedback and Chinese multipart/reason fields. Final documentation deployment and readbacks are recorded separately in the completion report.

## Next work

Review the first teaching screen and its initial action instructions across P1–P6, preserving necessary mathematics and practical steps. Use classroom feedback for further wording decisions. Pupil trials, independent language review, screen-reader listening and physical printing remain pending.
