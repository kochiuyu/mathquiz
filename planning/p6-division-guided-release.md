# P6 decimal division: guided release

30 November 2026. [Open the lessons](../p6-learn.html?path=division) · [Evidence](p6-division-guided-evidence.json) · [Independent mathematics and exposure audit](p6-division-independent-evidence.json).

## Released scope

Seven bilingual lessons support all five objectives in 6N1: **14 guided tasks, 63 practice tasks and 14 separate sample checks**. This establishes a separate P6 learning entry and one topic; the remaining fourteen P6 content units are still pending. Existing P1–P5 lessons, assessment data and pupil records are preserved. P6 practice-bank questions and marking remain unchanged.

| Lesson | Objective | Teaching and evidence |
| --- | --- | --- |
| Divide by 10, 100 and 1000 | 6N1.1 | Place-value changes, retained zeros, physical digit cards |
| Count tenths and smaller units | 6N1.2 | Equal-unit strips; small divisors, zero starting amount and undefined division by zero |
| Divide into whole-number groups | 6N1.3 | Decimal ÷ whole and whole ÷ whole with decimal quotients; exchanging remainders |
| Make the divisor whole | 6N1.3 | Whole ÷ decimal and decimal ÷ decimal; equal scaling and inverse checks |
| Check and round the quotient | 6N1.3 | Tenths/hundredths, halfway values, carrying, exact versus approximate notation |
| Choose the calculation order | 6N1.4 | Brackets and left-to-right ×/÷; at most four quantities; no hidden intermediate rounding |
| Whole items and leftovers | 6N1.5 | Estimate first, whole purchases, original-unit money remainder and affordability |

The source basis is the [EDB KS2 explanatory notes, PDF pages 50–51](https://www.edb.gov.hk/attachment/en/curriculum-development/kla/ma/curr/EN_KS2_e.pdf#page=50), read during implementation, and the [P6 plan](p6-guided-learning-plan.md). The learning sequence is a local design, not a prescribed timetable. Ordinary divisions stay within the source's post-scaling digit bounds; special power-of-ten scaling is exempt. The excluded examples 12.34÷5.6, 12.3÷5.67 and 123÷0.4 are not assigned. Applicable multiplication limits remain in mixed calculations.

## Learner and model design

English and Traditional Chinese use the shared year/pupil/language controls and Learn → Try together → Practise flow. Easy gives a short method cue; Normal asks for independent calculation; Difficult asks for corrections, a calculation order, a boundary explanation or an inverse check. Required reasoning remains visible and may be spoken/drawn with an adult recording it. Optional help/notes and adult interpretation open separately. Answer matching does not assess the reasoning itself.

Models use controllable examples and one-step reveal. The division table shows each current place, brought-down digit, quotient digit and remainder, including a zero in the ones place. Both quantities scale together. Each exact quotient has an inverse check. Nonterminating displayed expansions use an ellipsis; rounded results use ≈ and retain the requested written decimal places. Model controls retain keyboard focus after a change; the final step focuses the result. Models write no pupil progress by themselves.

Seven lesson-specific practical prompts link to the existing [6N1 activity](../activities/p6-decimals-iv.html). Actual observations require a valid date, task, pupil words/drawing and help (or none); the first observed record remains alongside the current one. Written working preserves the first version and one revision. Neither a screenshot nor a correct supplied calculation certifies physical performance.

The investigation asks when division changes size. The original question, prediction and plan are frozen before the pupil can save trials, explanations, a changed example and help. Model choices include a zero starting amount and an explicitly undefined zero divisor. Trial notes retain the latest revision; use dated paper to keep intermediate trials. No observation is prefilled and no inquiry points are awarded.

## Records and responses

- Explicit namespace: `mathquiz-p6-guided-v1-division-0` (also pupils 1 and 2). Test records insert `test-` after `guided-`. Earlier grade and practice-bank namespaces are untouched.
- First answer and one supported retry remain separate. Estimates and their reasons are stored before calculation for purchase tasks and harder mixed tasks; later answers cannot replace them.
- Exact BigInt ratios compare decimal values. Requested written precision is a separate condition; full-width digits are accepted. Scientific notation, fractions, units, signs, malformed syntax and out-of-range decimal inputs are rejected by this response format. Purchase count is an integer; money is a separate nonnegative decimal field.
- Reads and model navigation do not create ordinary P6 records. Continue is per pupil/topic. Shared navigation performs no storage writes. Bank navigation carries pupil/language context without converting a bank score into a lesson record.
- Stale writes and stale reset are refused. Malformed, future-version and oversized records remain protected until a deliberate checkbox reset. Blocked or quota-limited storage is labelled temporary. Reset affects only the current pupil's P6 topic.

## Separate check exposure

The fourteen check calculations differ from all 77 teaching/practice tasks. The exact operand/relation screen also compared 216 existing 6N1 bank tasks (including scaling, quotient rounding, mixed expressions and purchases). No exact operand/relation matches were found. The activity screen found no paired-number candidates; its supplied keys and model examples were also inspected. Future teacher-selected inputs can recreate a calculation, and this audit cannot establish what an individual pupil has seen.

| Check | Response | Decision |
| --- | --- | --- |
| p6-ddcheck-1 | 71.3 ÷ 1000 = ? → 0.0713 | Different calculation from teaching/practice and the screened bank. |
| p6-ddcheck-2 | 0.409 ÷ 10 = ? → 0.0409 | Different calculation from teaching/practice and the screened bank. |
| p6-ddcheck-3 | 0.057 ÷ 0.001 = ? → 57 | Different calculation from teaching/practice and the screened bank. |
| p6-ddcheck-4 | 3.09 ÷ 0.01 = ? → 309 | Different calculation from teaching/practice and the screened bank. |
| p6-ddcheck-5 | 9.36 ÷ 4 = ? → 2.34 | Different calculation from teaching/practice and the screened bank. |
| p6-ddcheck-6 | 23 ÷ 8 = ? → 2.875 | Different calculation from teaching/practice and the screened bank. |
| p6-ddcheck-7 | 7.14 ÷ 0.7 = ? → 10.2 | Different calculation from teaching/practice and the screened bank. |
| p6-ddcheck-8 | 8.1 ÷ 0.36 = ? → 22.5 | Different calculation from teaching/practice and the screened bank. |
| p6-ddcheck-9 | 17 ÷ 12 ≈ ? Write 2 decimal places. → 1.42 | Different calculation from teaching/practice and the screened bank. |
| p6-ddcheck-10 | 6.77 ÷ 8 ≈ ? Write 1 decimal place. → 0.8 | Different calculation from teaching/practice and the screened bank. |
| p6-ddcheck-11 | 5.6 ÷ 0.7 × 0.4 + 1.9 = ? → 5.1 | Different calculation from teaching/practice and the screened bank. |
| p6-ddcheck-12 | (7.8 − 1.8) ÷ 0.4 − 2.7 = ? → 12.3 | Different calculation from teaching/practice and the screened bank. |
| p6-ddcheck-13 | One card costs $8.2. You have $67. Buy as many whole cards as possible. How many cards and how much money is left? → 8,1.4 | Different calculation from teaching/practice and the screened bank. |
| p6-ddcheck-14 | One card costs $3.8. You have $29. Buy as many whole cards as possible. How many cards and how much money is left? → 7,2.4 | Different calculation from teaching/practice and the screened bank. |

## Verification

All **147 final local browser cases passed**: response/retry flows in both languages, required estimates/reasoning, 320/768 layouts, every model example, keyboard focus, written work, practical/inquiry originals, stale/malformed/blocked records, all three pupils, earlier lesson/review navigation and the P6 bank link. All test-owned keys were restored; non-owned keys stayed unchanged.

Earlier runs are retained in the evidence. The first harness concatenated a default pupil before the requested pupil; sixteen navigation assertions therefore tested the wrong route. Its replacement uses one parameter map. A later run had one navigation timeout and revealed P1's test-only active-pupil setting was missing from the fixture backup list. The final run backs up/restores that exact setting and passed all 147 cases. No real pupil record was changed.

Seventeen current static gates passed. An independent Python Fraction oracle checked all 91 authored calculations, digit bounds and 1,134 model rounding cases; the JavaScript checks verify column remainder conservation. The unchanged P6 core-bank suite passed 1,872 tasks and 24,282 malformed probes. These are static checks, not additional browser cases.

The Chinese phone scaling/column model was inspected at 360 pixels: no horizontal overflow, the three quotient steps and inverse check agree, and no ordinary P6 record was created. All **147 public browser cases passed**, with all test-owned keys restored and all 23 non-owned storage keys retaining their exact values. Together, **294 distinct local/public cases passed** on the final runtime. Runtime deployment succeeded; all **38 changed public files**, **nine exact versioned assets** and **three repository readbacks** matched. The final documentation deployment is recorded in the attached completion report. The public English phone purchase task was inspected at 360 pixels: estimate controls precede calculation and there is no horizontal overflow.

Classroom trials, physical printing, independent mathematics/Traditional Chinese review and screen-reader listening remain pending. Resource coverage and sampled answers do not establish mastery.

All 390 selected relative documentation links resolve. Of 1253 inherited files, 1230 remain byte-for-byte unchanged; 23 changed and 15 were added. None were removed. GitHub rendered seven lesson rows, fourteen check rows and all 43 P6 plan objective rows; both next-step anchors resolve.

## Next

P6 fraction–decimal conversion (6N2): the five-lesson route in the [P6 plan](p6-guided-learning-plan.md#6n2-fractions-and-decimals--分數與小數). Keep P6 content, coverage and application review ahead of broad P1–P3 revisions.
