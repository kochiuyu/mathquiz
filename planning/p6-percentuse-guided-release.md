# P6 percentage applications release

30 November 2026. Five bilingual lessons implement **6N4.1**, with ten guided examples, 45 practice tasks and ten sample checks. [Open lessons](../p6-learn.html?path=percentuse). P6 now has 22 lessons across four topics, supporting eleven of its 43 numbered objectives. These counts describe teaching resources, not pupil mastery.

## Scope and lessons

The [EDB notes, PDF page 54](https://www.edb.gov.hk/attachment/en/curriculum-development/kla/ma/curr/EN_KS2_e.pdf#page=54) require simple part/base, given-percentage amount and given-rate increase/decrease problems, with estimation. Discount, interest, complex percentage-relative-difference and finding a change rate are excluded. Finding an unknown original amount belongs to the next equations unit, 6A1.

| Lesson | Teaching and response |
| --- | --- |
| Find the percentage | Identify the reference whole; divide the compared amount by it and multiply by 100%. |
| Find a percentage amount | Multiply the stated whole by a given percentage, including manageable decimal percentages and values above 100%. |
| Increase by a percentage | Keep the original as 100%; enter the increase and new total separately. |
| Decrease by a percentage | Keep the original as 100%; enter the decrease and amount left separately, including a complete 100% decrease. |
| Estimate and name the base | Preserve an estimate before revealing the answer form; explain the whole and compare the estimate with the calculation. |

Every lesson has two guided tasks and three tasks at Easy, Normal and Difficult. Short English and Traditional Chinese prompts keep the question visible. Difficult tasks, checks and the estimate lesson require an explanation naming 100%. Optional notes remain collapsible. Answers are marked automatically; explanations and independence need human review.

## Models, practical work and inquiry

Four step-by-step models separate the reference whole, percentage calculation, change and new amount. Their equations use rational arithmetic. Bar widths alone use drawing approximations. The original bar remains 100% throughout; decreases show a dashed removed part, and increases distinguish the added segment. Zero-percent change and a 100% decrease are included.

The fifth lesson includes a blank percentage-bar builder. Pupils name the whole/unit, enter a positive original amount and percentage, select amount/increase/decrease, and record an estimate and reason before the calculated bar appears. It preserves the first plan and one revision, including each original estimate. The form accepts original amounts up to 10,000 and rates up to 200%, with decreases capped at 100%; both allow up to two decimal places. Saved calculations and drawn proportions remain consistent. These are exploration records, not attainment marks.

Five practical prompts use actual ribbons, water/clay amounts and paper bars, linked to the [existing activity packet](../activities/p6-percentages-ii.html). Adult observation records require a real date, actions, pupil words and help received; first and latest evidence stay separate. The integrated investigation compares the same given increase rate on two original amounts. Its original question, prediction and plan remain visible alongside trials and explanation. No percentage-change-rate or unknown-original problem is introduced.

## Records and compatibility

The new namespace is `mathquiz-p6-guided-v1-percentuse-{0|1|2}`, with matching test-only keys. No earlier record is migrated. Division, conversion and percentage-meaning data, stores and models are unchanged. First answers and one retry, estimates, first written method and one revision, observations and inquiry retain their existing separate roles. The two change fields accept decimal values independently, while earlier division's integer-count/money contract stays intact.

Bar records validate their scope, amounts, named whole and estimate. Full-width numbers are normalized before storage. Stale saves/resets cannot overwrite a newer tab. Malformed, future-version, oversized and invalid-bar records remain protected until an explicitly confirmed reset. Unavailable or quota-limited storage is reported as temporary. Reset only clears the selected topic/pupil; drafts remain visible when a write is refused.

## Validation

Fourteen new static gates passed, along with seventeen division, twelve conversion and fourteen percentage-meaning gates. An independent Python rational checker verified all 65 numerical tasks and 208 model cases. Ten checks were screened against fixed teaching/model operands and all 144 existing 6N4 bank tasks, including 36 legacy tasks; no exact operand/type match or activity operand candidate was found. The user-controlled builder can recreate values, so personal non-exposure and all paraphrases are not certified.

Browser suites cover both languages, all lessons and practice stages, required estimates and explanations, separate decimal change/total fields, blank builder, saved original/revision, stale/protected/blocked storage, drafts, scoped resets, observations, inquiry, older routes and phone/tablet widths. Fixture records are backed up and restored and non-owned storage is compared without exposing pupil work.

**986 selected local/public browser cases verified**: 117 application, 115 percentage-meaning, 114 conversion and 147 division cases per origin. One local inherited conversion case (expand-fraction Difficult) timed out while loading and passed its exact rerun; both results are retained. All final application cases passed. Public details and any exact reruns are retained in the evidence. Fixture records were restored and non-owned keys and values stayed unchanged.

The runtime [deployment succeeded](https://github.com/kochiuyu/mathquiz/actions/runs/46415042905). All 48 release files and eleven exact versioned assets matched local bytes, and three new runtime files matched repository readbacks. All 420 selected relative documentation links resolved; 1,257 inherited files were unchanged. Final documentation deployment/readbacks are recorded in the separate completion report. See [release evidence](p6-percentuse-guided-evidence.json) and [independent arithmetic evidence](p6-percentuse-independent-evidence.json).

## Limits and handoff

Classroom trials, independent mathematics/Traditional Chinese review, screen-reader listening and physical paper work remain pending. A numerical match cannot certify explanation, practical skill or independence.

**Next: P6 equations with fractions and decimals (6A1).** Follow the [delivery order](p6-guided-learning-plan.md#delivery-order) and [cross-year handoff](p4-p6-guided-sequence.md). Broad P1–P3 revisions stay deferred.
