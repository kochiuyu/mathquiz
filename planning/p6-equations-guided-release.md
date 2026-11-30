# P6 equations with fractions and decimals release

30 November 2026. Seven bilingual lessons implement **6A1.1–2**, with fourteen guided examples, 63 practice tasks and fourteen sample checks. [Open lessons](../p6-learn.html?path=equations). P6 now has 29 lessons across five topics, supporting thirteen of its 43 numbered objectives. These are resource counts, not evidence of pupil mastery.

## Scope and lessons

The [EDB notes, PDF page 55](https://www.edb.gov.hk/attachment/en/curriculum-development/kla/ma/curr/EN_KS2_e.pdf#page=55) specify six linear equation forms with non-integral values, direct contextual equations and checking by substitution. This release includes all six: ax+b=c, ax−b=c, a(x+b)=c, a(x−b)=c, dx+ex=c and dx−ex=c. The last two use nonzero whole-number coefficients, with d≠e in subtraction. Like terms remain on one side. Variables in denominators, nonlinear equations and unknowns on both sides are outside teaching scope.

| Lesson | Teaching |
| --- | --- |
| Keep both sides equal | Do the same operation on both sides. Keep the equality. |
| Fraction and decimal coefficients | Undo the added amount first. Then divide both sides by the coefficient. |
| Solve a bracketed group | Divide both sides by the number outside the brackets first. |
| Combine like terms | Combine the x terms on one side. Then divide both sides. |
| Find an original amount | Let x be the original amount. Write the given relationship. |
| Solve a shape problem | Name the unknown length x. Use the perimeter or area rule. |
| Substitute and interpret | Put your answer into the original equation. Check both sides and the unit. |

Each lesson has two guided examples and three tasks at each selectable difficulty. First four lessons develop solving; the next three connect original amounts, rectangle/triangle/trapezium dimensions and contextual substitution. Difficult tasks and checks require written steps; all tasks in the final lesson require a substitution explanation. Numeric matching does not assess the explanation or independence.

## Models and response contract

Twenty-one preset models retain the original equation and each subsequent transformation. The equality lesson contrasts the same change on both sides with a change to only one side. Models undo brackets, combine like terms, or recover an original amount/length, then substitute in the original equation. A blank candidate field tests a pupil-selected value. It starts empty, is exploration only, and writes no record. A separate notebook retains a pupil's original equation, steps and check plus one revision.

Story tasks have two labelled fields: the direct equation and the value of x with its unit. An equation is compared by its corresponding left and right expressions, permitting reversed sides and equivalent forms. A solved expression such as x=18/0.4 or a differently scaled equation is not accepted as the original story relationship. The solution accepts equivalent whole numbers, decimals or fractions; reduction is not the assessed skill here. Models and marking use exact rational arithmetic.

The existing bounded `algebra6.js` parser is reused unchanged. There is no arbitrary code evaluation. It rejects variable divisors, nonlinear products, unknown identifiers and malformed syntax. Constants support fractions, decimals and percentages; mixed coefficients can be written as (1+1/2). An equation is limited to 120 characters; numeric answers use the existing six-digit fraction and six-decimal-place bounds. Plain text is escaped when displayed. Pupil prompts use short English and Traditional Chinese; optional notes stay collapsed.

## Practical evidence and inquiry

Seven short practical prompts link to the [existing equation activity](../activities/p6-simple-equations-ii.html). Pupils use actual balances, paper cards, ribbons or drawings, retain each transformation and check a result in context. Adult records require an actual date, task, pupil words and help received. First observations remain separate from later observations.

Inquiry asks which changes keep an equation's solution. Pupils first record a question, prediction and plan, then test equal changes and a one-sided change. Trials, unsuccessful examples, reasoning and a revised question remain alongside the original prediction. None of these records are prefilled or inferred from a score.

## Saved work and compatibility

New records use `mathquiz-p6-guided-v1-equations-{0|1|2}`, with separate test keys. No earlier work is migrated. All four earlier P6 topics' data, stores and models and the P6 practice bank remain byte-identical. The shared page adds equation-aware field guidance; older field contracts stay intact. First answers, one retry, notebook versions, observations and inquiry are stored separately. Stale saves and resets refuse to overwrite a newer tab. Damaged/future/oversized records require explicit reset. Blocked or full storage is visibly temporary. A reset affects only this topic and pupil.

## Validation

**1,276 selected local/public browser cases verified**: 145 equation, 117 application, 115 percentage, 114 conversion and 147 division cases per origin. Exact timeout reruns and focused reruns after content corrections are retained. All 71 current static gates passed. See [software evidence](p6-equations-guided-evidence.json) and [independent arithmetic evidence](p6-equations-independent-evidence.json). The independent checker uses Python Fraction arithmetic and a separate bounded expression tree, verifies all 91 task calculations and 135 model cases, and reconstructs shape quantities. Fourteen sample checks have no matching corresponding linear sides among this release's teaching tasks or all 144 equations from the existing 6A1 bank, 21 preset models and nine exposed activity equations. One activity overlap was corrected before release; all paraphrases are not certified by this screen. User-generated work can repeat any values, so personal non-exposure is not established.

Browser checks cover both languages, every lesson/stage, direct-relation grading, substitution, keyboard focus, 320/768 layouts, original/revised notes, required reasons, malformed/protected/stale/blocked storage, reset isolation, older P6 topics and earlier-year navigation. Test-owned records are backed up and restored; other storage is compared without recording pupil answers.

The first local run exposed model listeners being bound on practice pages without those controls. The controls were guarded and the model asset URL refreshed. Blocked-storage fixtures were also missing the new topic scripts and were repaired. The inherited shared-catalog version fixture was updated. Initial failures and subsequent results are retained; no failed execution is counted as a pass. An area-unit encoding defect in the replacement check was repaired, refreshed and reread in English and Traditional Chinese. A readback started with the previous manifest, so nine newly changed files were rechecked against the completed manifest; all then matched.

The corrected runtime [deployment succeeded](https://github.com/kochiuyu/mathquiz/actions/runs/46421020651). All 52 release files and thirteen exact versioned assets matched local bytes; three current runtime files matched repository readbacks. All 430 selected relative documentation links resolve and 1,265 inherited files remain unchanged. Final documentation deployment and readbacks are recorded in the completion report.

## Limits and handoff

Classroom trials, independent mathematics/Traditional Chinese review, screen-reader listening and physical balance/paper work remain pending. A numerical answer match cannot certify reasoning, practical skill or independence.

**Next: P6 angle measurement (6M1).** Follow the [delivery order](p6-guided-learning-plan.md#delivery-order) and [cross-year handoff](p4-p6-guided-sequence.md). Broad P1–P3 revisions stay deferred.
