# P5 fraction multiplication: guided release

29 November 2026. **Published and verified locally and publicly.** [Open lessons](../p5-learn.html?path=product) · [Evidence](p5-product-guided-evidence.json) · [P5 plan](p5-guided-learning-plan.md).

Five bilingual lessons add **10 guided tasks, 45 practice tasks and 10 sample checks** for 5N3.1–2. P5 now has 17 lessons across three topics. The other 33 P5 numbered objectives still await guided lessons; resource availability does not establish pupil mastery.

## Lesson sequence

| Lesson | Objective | Model and practical evidence |
| --- | --- | --- |
| Equal groups of fractions | 5N3.1 | Repeated addition, equal-length strips, whole and zero factors |
| A fraction of a fraction | 5N3.1 | Original-whole grid, hatched selection and X-marked overlap; actual folding |
| Convert and simplify | 5N3.1 | Mixed-to-improper conversion, full products and justified cross-simplification |
| Multiply three quantities | 5N3.1 | Two groupings, reduced answers, at most one mixed factor |
| Solve and check size | 5N3.2 | Length/capacity stories, original estimates, chosen calculations and units |

The [EDB notes, printed 27 / PDF 33](https://www.edb.gov.hk/attachment/en/curriculum-development/kla/ma/curr/EN_KS2_e.pdf#page=33) require multiplication of up to three quantities, including whole factors, and applications. Three-factor work has at most one mixed number. Reduced improper or mixed answers are accepted; estimation follows conceptual and procedural work. The unlike-fraction denominator limit is not applied here. Fraction division is left for 5N5. The [source audit](p5-fractions-iv.md) and [practical sheets](../activities/p5-fractions-iv.html) remain available.

## Learning and evidence

Instructions stay short in English and Traditional Chinese. Equal groups connect multiplication to repeated addition. The overlap grid retains one reference whole; hatching and X marks distinguish the selected fraction and its selected part without relying only on colour. Both phase-specific alternative text and explicit fraction labels accompany it. Model steps can be advanced; the final step button is disabled and labelled complete.

The simplification model divides a numerator and a denominator by the same common factor. A required-reason task rejects cancelling two numerators only. Two mixed numbers can occur in a two-factor product; three-factor examples contain at most one. A multiplier model treats positive starting amounts separately from zero: factors between zero and one shrink, one preserves, above one enlarges, and zero gives zero.

Story questions keep an estimate and reason before the exact-answer box opens. The answer, first estimate, original written method and one supported revision stay separate. The calculation/unit explanation remains visible and required; optional help notes are folded. Human review is needed for the quality of estimates, explanations and models. Practical observations preserve their first evidence; inquiry retains the original question/prediction/plan before later trials.

Records are isolated by topic and pupil under `mathquiz-p5-guided-v1-product-<pupil>` and separate test keys. The three pupils remain independent of Easy/Normal/Difficult levels. First answers and one supported retry cannot be overwritten. Equivalent unreduced fractions receive reduction feedback; lowest-term improper and mixed forms are accepted, including full-width digits. Malformed syntax, decimals, zero denominators and negatives are rejected. Damaged/future/oversized records and stale-tab writes/resets are protected. Unavailable/quota storage remains explicitly temporary.

## Corrections found during this release

The preliminary product suite passed 82 cases. Content review then found check 9 had reversed the factors of an earlier example. It was replaced before final verification, and a reduced factor-multiset gate now rejects repeats even after swapping factors. The initial grid alternative text also described X marks before they were revealed; the label now distinguishes both phases.

**A previously published unlike-fraction text defect was repaired.** A PowerShell-to-Python stdin encoding conversion had replaced the minus symbol and Chinese feedback in check `p5-ucheck-7`, and damaged one addition teaching line. The correct task remains **3 1/5 − 1 3/4 = 29/20**; its answer, ID and saved responses are unchanged. The repair uses a UTF-8 script file and a new asset URL. New gates require valid operation symbols, intact Chinese teaching/feedback, and no replacement question-mark sequences. The inherited browser suite checks the actual displayed minus sign. Earlier verification had checked mathematical answers without detecting this text loss; it did not establish correct rendering of the damaged characters.

## Verification and limits

Final selected suites exercise every new answer control in both languages, wrong answers and retries, estimates, rational notation, required reasons, grids, multiplication boundaries, original/revised notes, practical/inquiry records, 320/768-pixel layouts, storage failures and cross-topic/pupil isolation. Existing unlike-fraction and large-number suites are rerun against the shared entry, including earlier-grade navigation. All **289 distinct local cases are verified**: 82 multiplication, 92 unlike-fraction and 115 number-regression cases. The same **289 distinct public cases** are verified, giving **578 final local/public cases**. Exact outcomes and navigation-timeout reruns are retained in the evidence; preliminary runs and repeated reruns are not added to that count.

Static oracles use independent BigInt fractions for every authored product, three-factor constraints, all model products, both groupings, grid cell geometry, cancellation steps and positive/zero size boundaries. **62 static gates passed**, covering the new topic, existing P5 number/unlike contracts and badges; the fraction-multiplication practical-sheet suite also passed. Both runtime publication and its readbacks succeeded: **40 changed public files and 15 exact versioned assets** matched, as did five runtime repository readbacks. All **334 selected relative document links** resolved. Final documentation readbacks are retained in the completion artifact. Static checks supplement browser checks; none establishes classroom success.

The [exposure audit](p5-product-exposure.json) compares ten checks against 55 new guided/practice tasks, 1,908 existing P5 bank tasks, model factor sets and the activity key. Matching factors are compared after reduction and reordering for the new lesson/model set. Zero exact matches after repair does not guarantee individual unseen exposure or replace independent review; repeated visits reuse the same check.

Classroom trials, independent mathematics/translation review, screen-reader listening and physical printing remain pending. P5 badge aggregation is still deferred. No year-access or pass-score gate is added. P1–P4 lesson/store payloads and P5 number tasks remain unchanged; the unlike-fraction text repair is the stated exception to earlier lesson-text preservation.

**Next: P5 decimal multiplication (5N4), six planned lessons.** Complete P5 and its application review before implementing P6; broad P1–P3 revision remains deferred.
