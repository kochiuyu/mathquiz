# P5 balance and simple equations guided release

30 November 2026. Published runtime; selected local and public verification completed.

[Open lessons](../p5-learn.html?path=equations) · [Evidence](p5-equations-guided-evidence.json) · [P5 plan](p5-guided-learning-plan.md#5a2-balance-and-equations--平衡與方程)

## Teaching scope

Six concise English/Traditional Chinese lessons add 12 guided tasks, 54 practice tasks and 12 sample checks. P5 now has 40 lessons across seven topics, supporting 23 of 43 numbered objectives. Resource availability does not establish pupil attainment.

| Lesson | Main idea | Objective |
| --- | --- | --- |
| Both sides are equal / 兩邊相等 | Equality compares values, rather than announcing an answer. | 5A2.1 |
| Undo addition or subtraction / 撤銷加減 | Apply the same inverse operation on both sides. | 5A2.2 |
| Undo multiplication or division / 撤銷乘除 | Equal groups, nonzero divisors, zero and fractional solutions. | 5A2.2 |
| Solve two-step equations / 解兩步方程 | Undo the outer operation, then scale both sides. | 5A2.2 |
| Write an equation from a story / 按故事列方程 | Define the letter; construct the stated relation and solve. | 5A2.3 |
| Substitute and check / 代入檢查 | Compare both values in the original equation; keep the written check. | 5A2.2–3 |

Source: [EDB supplement PDF85–86 / printed82–83](https://www.edb.gov.hk/attachment/en/curriculum-development/kla/ma/curr/pmc2017_e.pdf#page=85), verified for this release. The linked [KS2 notes PDF39–40](https://www.edb.gov.hk/attachment/en/curriculum-development/kla/ma/curr/EN_KS2_e.pdf#page=39) and [earlier unit audit](p5-simple-equations-i.md) remain supporting references.

The eight forms are x+b=c, x−b=c, ax=b, x/a=b, ax+b=c, ax−b=c, x/a+b=c and x/a−b=c. Coefficients and constants are whole numbers, with a nonzero coefficient/divisor. Manageable fractional solutions are included; whole-number solutions are not presented as a curriculum restriction. No required unknown on both sides, variable divisors, nonlinear expressions or P6 non-integral coefficients/constants are introduced.

## Models and pupil responses

Selectable balance examples show the same operation on both sides and substitution into the original equation. Adding to only one side tilts the model toward the greater amount. Symbolic pan labels are supported by accessible descriptions and values; physical work uses bags, counters and paper lengths. Every solving form has a model. Reveal controls stop at the final useful step; substitution controls directly compare a correct and an incorrect trial.

Stories keep a single defined unknown and units visible. Equation construction is graded separately from its solved value: 3x+2=17 and 17=2+3x describe the stated relation; x=5 alone does not. The unchanged algebra parser compares exact rational linear forms, not coincidence at a single trial value. Full-width notation is normalized. Solving accepts whole numbers, reduced improper fractions and mixed numbers; the answer control tells pupils to enter the value, without x=.

Required explanations stay visible. Optional reasons/help, practical observations and notebook entries are separate from automatic marks. Original working and one revision are retained. Inquiry records the prediction and plan before trials, including unsuccessful changes. Six practical prompts link to the existing [activity sheets](../activities/p5-simple-equations-i.html). No new mastery threshold, badge or year-access gate is introduced.

## Preservation and scope of edits

New records use mathquiz-p5-guided-v1-equations-0/1/2, with a separate test namespace. First attempts, one retry, original inquiry predictions and the first actual observation remain separate. Stale tabs cannot overwrite newer records; malformed, future and oversized data remain protected until confirmed recovery. Blocked/quota storage uses a visible temporary-work notice.

The shared number store only gains the equations dispatch branch. Earlier lesson data, stores, models, marking.js, algebra5.js and the P5 practice bank are pinned unchanged against the baseline. Shared controller changes add equation input, model selection, prerequisites and the seventh topic. Catalog consumers and test fixtures receive current asset URLs. Test-owned records are restored after each browser suite, and other keys/values are compared unchanged.

## Verification

**1,374 distinct selected browser cases verified: 687 local and 687 public.** Exact reruns are counted once; original failures remain in [evidence](p5-equations-guided-evidence.json).

| Suite | Local cases verified | Public cases verified |
| --- | --- | --- |
| equations | 104 | 104 |
| letters | 76 | 76 |
| quotient | 120 | 120 |
| decimalproduct | 98 | 98 |
| product | 82 | 82 |
| unlike | 92 | 92 |
| numbers | 115 | 115 |

All suite-owned test records were restored. Local suites preserved zero non-owned keys; public suites preserved all 24 non-owned keys and their exact values. The new suite covers both languages, all task stages, 320/768 px layouts, every balance example, construction/solving distinctions, fractional and zero solutions, stale writes/resets, damaged records, blocked storage, learner isolation, original observations, inquiry and notebook revisions.

**132 static gates passed.** Independent Python AST/Fraction calculations check the 78 authored tasks and all eight equation forms. Inherited checks verify 96 algebra answers, 576 production HTML parses, 3,009 predecessor payloads and 24 bilingual teacher model paragraphs. Actual balance directions, current phone controls and the seven-topic map were also inspected publicly.

The runtime deployment succeeded. Five repository readbacks, all 52 initial changed public files and 28 exact versioned asset URLs matched. The final documentation adds the exposure audit; final publication/readbacks are recorded in the attached completion report.

Corrections retained in evidence: wrong-way balance tilt fixed during author review; a bare-numeral wrong-answer fixture corrected to a valid wrong equation; stale navigation-version expectation and local badge-suite path corrected; redundant model reveal steps removed and the corresponding fixture updated. Five local and one public page-load timeouts passed exact reruns. Initial diagnostic runs are excluded from the distinct count.

[Exposure audit](p5-equations-exposure.json): 12 checks screened against 66 lesson tasks and 1,908 bank tasks, with no exact full-prompt overlap. Shared equation forms and reused model/activity contexts remain; this is not a claim of unseen pupil exposure.

## Limits and next step

These are selected software checks and author review, not independent mathematical/translation review or pupil attainment evidence. Classroom trials, independent review, screen-reader listening and physical printing remain pending. Repeated visits reuse the same tasks; no claim of unseen pupil exposure is made.

**Next: P5 area from cutting and rearranging (5M1), six planned lessons.** Complete the remaining P5 topics and separate application review before P6. Broad earlier-year UI revisions remain deferred.
