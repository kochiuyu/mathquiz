# P6 fractions and decimals release

30 November 2026. Five bilingual guided lessons implement **6N2.1–2**. [Open the topic](../p6-learn.html?path=conversion). P6 now has twelve lessons across two topics. This is resource coverage, not a claim of pupil mastery.

## Scope and lesson map

The [EDB notes, PDF page 52](https://www.edb.gov.hk/attachment/en/curriculum-development/kla/ma/curr/EN_KS2_e.pdf#page=52) specify decimal/fraction conversion and comparison through decimal conversion. Decimal fractions start with denominators 10, 100 or 1000 and are reduced. Expansion and division are both taught. Tenths/hundredths rounding and estimation are included; recurring-decimal theory is not required.

| Lesson | Objective | Model and response |
| --- | --- | --- |
| Decimals as fractions | 6N2.1 | Decimal places, equal whole bars and reduction; proper, improper, mixed and zero responses. |
| Expand to 10, 100 or 1000 | 6N2.1 | Scale both terms together; preserve the represented amount. |
| Divide the numerator by the denominator | 6N2.1 | Whole-number part and successive remainder exchanges; exact quotient or continued digits. |
| Exact or rounded? | 6N2.1 | = versus ≈, half-up rounding, carries and required written precision. |
| Compare without false ties | 6N2.2 | Rounded displays followed by enough decimal digits; distinct quantities remain distinct. |

Each lesson has two guided tasks, three Easy, three Normal and three Difficult tasks. **10 guided examples, 45 practice tasks and 10 topic checks: 65 response tasks.** Easy includes a short method cue; Normal uses independent conversion; Difficult requires explanation/checking, rounding or comparison. Arithmetic answer matching does not certify reasoning; required explanations remain visible and need human review.

## Concise pupil flow and practical evidence

The shared Learn → Try together → Practise flow includes a searchable topic chooser. Short English and Traditional Chinese prompts place the immediate action first. Hints and optional notes open separately. Required estimates precede selected rounding answers. Required reasoning stays with its answer.

Five interactive models have example selectors and incremental steps. Full bars always represent one whole; decimal-column rows conserve remainders. Rounding uses exact integer arithmetic, so half-way values and carries do not depend on floating-point errors. Comparisons use exact fractions; visible decimal expansions explain the result. Model controls do not write pupil records.

Each lesson links to a practical task and the [existing activity packet](../activities/p6-decimals-v.html). The investigation asks pupils to predict and test whether different fractions can share a rounded display. Original question, prediction and plan stay separate from trials, explanation, change and help. Written methods retain the first version and one revision. Practical observations preserve the first observed record and the latest record; an observation needs an actual date, task, pupil words and help received. These are not automatic marks.

## Storage and compatibility

Conversion uses `mathquiz-p6-guided-v1-conversion-{0|1|2}` and the corresponding `guided-test` namespace. Division keeps its existing IDs, schema and `v1-division` keys. The topic router chooses an explicit known path, otherwise infers a topic from a valid lesson, otherwise opens division. Unknown/prototype-like paths are safe defaults. The division store now resolves its own registered data even when conversion is selected; all earlier division responses and data remain unchanged.

First answers and one supported retry are immutable. Required estimate/reason gates apply at the store API as well as the form. Equivalent unreduced fractions are recorded and explained, but do not satisfy a lowest-terms question. Mixed and improper lowest-term forms and full-width digits are accepted. Malformed, future-version and oversized records stay protected until explicit reset. Stale writes/resets cannot overwrite a newer tab. Quota/blocked storage is labelled temporary. Reset is scoped to the selected topic and pupil. No data migration is performed.

The catalogue now exposes two P6 topics and twelve lessons. Earlier-grade entry pages only refresh the catalogue URL. Other grades, banks, reviews and their saved work are preserved. The unfinished P6 application review is not linked.

## Check exposure and mathematical validation

All 65 authored calculations and 976 rounding cases were independently checked with Python rational arithmetic. Twelve conversion static gates and seventeen current division gates passed. Every one of the ten checks was screened against the 55 new teaching/practice tasks, model presets and 108 existing P6 6N2 bank tasks by exact rational conversion value or unordered comparison pair; no matches were found. The linked practical activity had no literal operand candidates. This screen cannot establish what an individual pupil has seen or detect every paraphrase.

## Browser and release validation

Local conversion and division suites cover every response stage in both languages, 320/768-pixel lesson layouts, all model choices, syntax, lowest terms, precision, required estimates/reasons, original work, practical and inquiry records, stale/protected/blocked storage, pupil navigation, earlier-grade lessons/reviews and preservation of all non-owned storage. Test fixtures back up and restore their exact keys; no real pupil answers are submitted. The current local results are recorded in [release evidence](p6-conversion-guided-evidence.json).

**522 local/public browser executions passed:** 114 conversion cases and 147 division-compatibility cases on each origin. No case reruns were needed. All 23 non-owned public storage keys remained unchanged and owned test fixtures were restored. The runtime Pages deployment succeeded; all 41 changed/added public files and ten exact versioned assets matched, with three exact repository readbacks. All 400 selected documentation links resolved; 1,240 inherited files were unchanged, 28 were modified, 13 added and none removed. The release table rendered five lessons; the plan rendered 43 objective rows and both next-step anchors. The first plan preview returned a transient GitHub Unicorn error page and timed out waiting for tables; its exact URL passed on retry. Final documentation deployment/readbacks are recorded separately in the completion report.

## Limits and next step

Classroom trials, independent mathematics/Traditional Chinese review, screen-reader listening and physical paper work remain pending. Screen responses do not certify independent practical performance. [P6 percentage meaning (6N3)](p6-guided-learning-plan.md#6n3-percent-means-out-of-100--百分數) is next; follow the [delivery queue](p6-guided-learning-plan.md#delivery-order) and [cross-year handoff](p4-p6-guided-sequence.md). General P1–P3 revision remains deferred.
