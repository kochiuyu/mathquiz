# P5 decimal multiplication: guided release

29 November 2026. **Published and verified locally and publicly.** [Open lessons](../p5-learn.html?path=decimalproduct) · [Evidence](p5-decimalproduct-guided-evidence.json) · [Exposure audit](p5-decimalproduct-exposure.json).

Six bilingual lessons provide **12 guided tasks, 54 practice tasks and 12 sample checks** for 5N4.1-4. P5 now has **23 lessons across four topics**. The other 29 numbered objectives await guided lessons; resources and screen responses do not establish pupil mastery.

| Lesson | Objective | Models and practical evidence |
| --- | --- | --- |
| Multiply by 10, 100 and 1000 | 5N4.1 | Digit cards with old/new place values; integer-place zeros retained |
| Multiply by 0.1, 0.01 and 0.001 | 5N4.2 | Smaller place values, leading fractional zeros and actual card work |
| Decimals and whole numbers | 5N4.3 | Integer partial products, hundredths scaling and equal groups |
| Multiply two decimals | 5N4.3 | Original-whole hundredth grid, partial products and fraction scaling |
| Exact and rounded answers | 5N4.3 | Exact product before rounding; nearest values, ties, carry and ≈ |
| Solve and estimate | 5N4.4 | Original estimates, calculation/unit explanations and size comparisons |

The [EDB notes, printed 28-29 / PDF 34-35](https://www.edb.gov.hk/attachment/en/curriculum-development/kla/ma/curr/EN_KS2_e.pdf#page=34) distinguish scaling from ordinary two-factor multiplication. Ordinary decimal operands have one or two decimal places and no greater than three-by-two-digit integer multiplication burden. Scaling is exempt from those limits. Rounding to tenths/hundredths, the approximately-equal sign and estimation are included. Decimal division and general three-factor decimal multiplication are left for later work. The [earlier unit audit](p5-decimals-iii.md) and [practical sheets](../activities/p5-decimals-iii.html) remain available.

## Learner design and records

Short English/Traditional Chinese instructions show one action at a time. Models reveal steps on request; the final button is disabled and says all steps are shown. The decimal point stays between ones and tenths while digit values change. Integer-place zeros are preserved. A 100-cell grid uses hatching and X marks, with phase-specific alternative text, to show 0.6 × 0.4 = 24/100 = 0.24. Partial products are connected back to tenths/hundredths using exact fractions.

Rounding retains the exact product first. Halfway values round up; carry and small-value examples include 0.325 → 0.33, 0.995 → 1.00 and 0.049 → 0.0. A rounded-value answer accepts equivalent trailing-zero forms. Written precision is enforced only where the prompt explicitly requires two decimal places; an equal value in the wrong form is acknowledged separately.

Stories keep an estimate and reason before revealing the exact-answer control. Calculation and unit explanations remain visible and required. First answers, one supported retry, first written method and one revision are separate. Practical observations retain the first observed task; inquiry retains the original question, prediction and plan. Adult/optional help remains folded. Estimates and explanation quality require human review.

Records use `mathquiz-p5-guided-v1-decimalproduct-<pupil>` and separate test keys. The three pupils remain separate from Easy/Normal/Difficult levels. Old topic stores are unchanged. Stale writes/resets, damaged/future/oversized records and quota/unavailable storage retain their existing protections. Decimal responses use bounded exact integer fractions, accept full-width digits, and reject units, expressions, exponent notation, negatives, malformed decimals and values outside the stated cap. P5 badge aggregation remains deferred; no pass or year-access gate is introduced.

## Saved-work comparison refinement

The first public large-number run flagged its final saved-work check. That inherited check compared JSON property enumeration order as well as content. It now requires identical key sets and exact values independently of order, and reports order changes separately. Full local and public large-number suites were repeated, confirming all non-owned keys and values stayed unchanged during those runs. Original failing snapshots were not exposed; the original result and new diagnostic runs remain in the evidence. A controlled live probe reproduced the false-alarm mechanism: adding and removing only 64 new temporary test keys reordered the pre-existing keys while their key set and exact values stayed unchanged. All temporary keys were removed. Repeated runs and the diagnostic probe are excluded from the case total.

## Verification and limits

All **387 distinct selected local browser cases are verified**: 98 decimal-multiplication, 82 fraction-multiplication, 92 unlike-fraction and 115 large-number cases. The same **387 selected public cases are verified**, giving **774 local/public cases**. Original failures and exact reruns are retained in the evidence; reruns and preliminary executions do not inflate the total. Selected cases cover all answer controls in both languages, wrong/blank answers and retries, explicit precision, equivalent values, original estimates, required reasoning, all model types, 320/768-pixel layouts, isolated pupils/topics, records and blocked storage. The three earlier P5 topic suites are selected against the shared entry.

**81 static gates passed**, plus the inherited decimal-multiplication practical-sheet suite. Independent rational arithmetic reconstructs every answer and nearest rounding choice; additional cases check 10,201 products, rounding boundaries, partial products, digit positions and grid geometry. The original failed cache expectation and blocked-fixture corrections are documented in the evidence. Two local browser cases initially treated 0 as wrong for the rounded answer 0.0. The application correctly accepted the equal value; the fixture was corrected and both cases passed exact reruns. Runtime deployment succeeded. All **42 changed public files, 18 exact versioned assets and five runtime repository readbacks** match. All **334 selected relative document links** resolve. Final documentation readbacks are retained in the completion artifact. These are code checks, not classroom validation.

The exposure audit screens 12 checks against 66 new guided/practice tasks, 1,908 bank tasks, models and the activity key. New lesson/model factor pairs are normalized and reordered before comparison. No matching exact prompt/expression or new lesson/model factor pair remains. This screening does not guarantee an individual pupil has not seen a question; repeat visits reuse the same sample.

Classroom trials, independent mathematics/translation review, screen-reader listening and physical printing remain pending. Earlier lesson/store payloads and practice-bank content remain unchanged; shared entry, catalogue, selected fixtures and handoff documents are updated.

**Next: P5 fraction division and mixed applications (5N5), seven planned lessons.** Complete P5 and its application review before P6. Broad earlier-year revision remains deferred.
