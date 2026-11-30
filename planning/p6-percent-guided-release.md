# P6 percentage meaning release

30 November 2026. Five bilingual lessons implement **6N3.1–3**, with 10 guided examples, 45 practice tasks and 10 topic checks. [Open the topic](../p6-learn.html?path=percent). P6 now has seventeen lessons across three topics, supporting ten of its 43 numbered objectives. This describes resources, not pupil mastery.

## Curriculum and lessons

The [EDB notes, PDF page 53](https://www.edb.gov.hk/attachment/en/curriculum-development/kla/ma/curr/EN_KS2_e.pdf#page=53) introduce percentage as a comparison of same-kind quantities, with 100% as the reference whole. Decimal and fraction conversions include percentages above 100 and non-integral percent numbers. Fraction answers are reduced. Percentage applications and changes remain in the next unit, 6N4.

| Lesson | Objective | Teaching and response |
| --- | --- | --- |
| Name the whole | 6N3.1 | Identify the reference, compare same-kind quantities, and separate 100% from 100 objects. |
| Build a hundred grid | 6N3.1 | Start blank, shade equal cells, name the whole and retain original/revised patterns. |
| Percent and decimal | 6N3.2 | Read percent as division by 100; convert both ways with short steps. |
| Percent and fraction | 6N3.3 | Use the percent number over 100, reduce and reverse the conversion. |
| Beyond 100% and below 1% | 6N3.2–3 | Keep the reference fixed; use multiple whole grids and clearly labelled partial-cell zooms. |

Every lesson has two guided tasks and three tasks at each difficulty. Easy adds a short method cue; Normal asks for independent responses; Difficult requires an explanation. The ten sample checks also require reasoning. Automatic marking checks the answer, while reasoning and independence require human review.

## Pupil flow and models

Short English and Traditional Chinese instructions follow Learn → Try together → Practise. Required explanations stay visible. Optional notes and adult interpretation remain collapsible. Percent responses show a visible instruction to enter the number before %. Existing decimal/fraction syntax and lowest-term feedback are reused.

Four step-by-step models teach the reference whole, both conversion directions and values above/below familiar boundaries. Their equations use exact rational arithmetic; floating-point values are only used for drawing widths. Each full displayed grid always represents the same whole. A zoomed small box is explicitly labelled as one 1% cell, preventing 0.5% from being shown as half the entire whole. Moving through examples does not save pupil work.

The separate hundred-grid builder starts blank. Its 100 buttons support mouse/touch, native Space/Enter and arrow-key movement with one grid tab stop. It shows the shaded count, percentage and decimal. Pupils must name what the whole represents before saving. The exact first pattern and its reference label stay separate from one revision; both have a saved-pattern viewer. Further exploration and Clear affect only the draft. Unsaved pattern changes trigger the ordinary leave-page protection.

## Practical and inquiry evidence

Five practical prompts connect to the [existing activity packet](../activities/p6-percentages-i.html). Pupils name a whole, build a paper grid, match representations and represent values beyond one whole or below one cell. Observation records need a real date, task, pupil words and help received. First and latest observed records remain separate.

The investigation asks whether the same percentage can represent different amounts when the whole changes. The original question, prediction and plan are retained alongside trials, explanation, change and help. Written methods retain the first version and one revision. These records are not automatic attainment marks.

## Storage and compatibility

The new topic uses `mathquiz-p6-guided-v1-percent-{0|1|2}` and matching test-only keys. Division and conversion keep their data, response contracts, IDs and namespaces. No migration is performed. The router exposes all three topics, including safe lesson inference and a division fallback for unknown paths. Earlier year pages only refresh the shared catalogue URL.

The percentage record adds validated 100-cell grids with a named reference. Pattern arrays are copied; caller mutation cannot change a saved original. First answers and one retry are immutable. Required explanations are enforced by the store and form. Malformed, future-version, oversized and invalid-pattern records are protected until an explicitly confirmed reset. Stale saves and resets cannot overwrite a newer tab. Blocked/quota storage is clearly temporary. Reset only clears this topic for the selected pupil.

The first local run found two failed draft-protection cases, one per language: an HTML hidden input reflected changes into its default value, so the dirty-state check could not see a changed pattern. It was replaced by a hidden textarea with distinct current/default values. A subsequent real keyboard check confirmed that two shaded cells trigger draft protection and clearing the draft removes it. The original failed result is retained; final suite results are recorded below.

## Validation

Fourteen percentage static gates, twelve conversion gates and seventeen division gates passed. An independent Python rational-arithmetic check verified **52 numerical tasks and 808 model conversions**; the 13 meaning tasks were reviewed for their reference/choice contracts. Ten checks were screened against 55 teaching/practice tasks, fixed model presets and 108 existing P6 6N3 bank tasks, with no exact fixed-source match. The activity had no literal conversion-operand candidates. The blank builder can generate any whole-number percentage from 0 to 100, so this does not establish personal non-exposure or detect every paraphrase.

Browser suites cover both languages, all response stages and model choices, 320/768-pixel layouts, keyboard grids, original/revised patterns, named-whole requirements, draft warnings, reset/reload/language behavior, syntax and reduction, stale/protected/blocked storage, observations, inquiry, pupil navigation and earlier lessons/reviews. All fixture keys are backed up and restored; non-owned storage is compared without exposing pupil answers.

**752 selected local/public cases verified**: 115 percentage, 114 conversion and 147 division cases on each origin. Two local inherited cases timed out while loading a page (conversion: expand-fraction Difficult; division: small-units Together); each passed its exact rerun. The original failures and reruns are retained. The final full percentage suite passed after the draft-protection fix. Public result details, including any exact reruns, are retained in [release evidence](p6-percent-guided-evidence.json). All fixture keys were restored and non-owned storage kept the same keys and values.

The runtime [deployment succeeded](https://github.com/kochiuyu/mathquiz/actions/runs/46404708817). All 44 release files and ten exact versioned assets matched the local source, and the three new runtime files matched repository readbacks. All 409 selected relative documentation links resolved; 1,249 inherited files were unchanged. Final documentation deployment/readbacks are recorded separately in the attached completion report.

## Limits and handoff

Classroom trials, independent mathematics/Traditional Chinese review, screen-reader listening and physical paper work remain pending. Screen answers cannot certify practical skill or independence.

**Next: percentage applications (6N4).** Follow the [P6 queue](p6-guided-learning-plan.md#delivery-order) and [cross-year handoff](p4-p6-guided-sequence.md). General P1–P3 revision remains deferred.
