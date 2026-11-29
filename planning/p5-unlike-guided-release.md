# P5 unlike fractions: guided release

29 November 2026. **Published and verified locally and publicly.** [Open lessons](../p5-learn.html?path=unlike) · [Evidence](p5-unlike-guided-evidence.json) · [P5 plan](p5-guided-learning-plan.md).

Six bilingual lessons add **12 guided tasks, 54 practice tasks and 12 sample checks**. P5 now has 12 guided lessons across two topics. The four 5N2 objectives are resourced; the other 35 P5 numbered objectives still await guided lessons. This is resource coverage, not pupil achievement.

## Sequence and source boundaries

| Lesson | Objective | Model and practical evidence |
| --- | --- | --- |
| Make equal-sized parts | 5N2.1 | Equal-whole strips, alternative common denominators, actual folded strips |
| Compare and order | 5N2.1 | Up to three quantities, ties, mixed numbers and whole-number boundaries |
| Add unlike fractions | 5N2.2 | Rename parts, add numerators, reduce; preserve two written methods |
| Regroup to subtract | 5N2.2 | Exchange a whole, subtract, verify by inverse addition on paper |
| Use three quantities | 5N2.2–3 | Addition, successive subtraction and mixed operations; pairwise renaming |
| Solve and estimate | 5N2.4 | Length/capacity stories, original estimates, chosen calculation and unit |

The [EDB KS2 notes, printed 25–26 / PDF 31–32](https://www.edb.gov.hk/attachment/en/curriculum-development/kla/ma/curr/EN_KS2_e.pdf#page=31) require unlike comparison and addition/subtraction, including whole numbers. Three-quantity tasks use given denominators no greater than 12. Any common multiple can be used; a formal three-number LCM algorithm is unnecessary. Reduced improper and mixed results are accepted. Estimates support reasonableness checks. The denominator-72 cap belongs only to this strip model; it is not a curriculum limit.

The [existing source audit](p5-fractions-iii.md) and [practical sheets](../activities/p5-fractions-iii.html) remain unchanged. Practical prompts require equal wholes, multiple valid renamings, regrouping evidence and an independently selected story calculation. Oral/physical performance needs observation.

## Learner behaviour and records

Short English/Traditional Chinese instructions follow the shared Learn → Try together → Practise layout. The topic chooser has two P5 routes. All three pupils have separate records; Easy/Normal/Difficult remain difficulty levels within a lesson. No pass score, prerequisite lock or automatic P5 badge has been added.

Fraction entries accept whole numbers, reduced improper fractions and mixed numbers, including full-width digits and slash. Malformed syntax, zero denominators, decimals and negatives are rejected. Equivalent but unreduced answers remain recorded as first attempts and receive reduction feedback. An optional supported retry is stored separately. Screen answers do not establish independent reasoning.

Each story first asks for an estimate and reason; the exact-answer box appears after these are kept. The original estimate cannot be replaced by the answer or retry. Calculation/unit explanations remain required and visible, while assistance notes are optional. Their quality needs human review. A written-work notebook retains the first method and one revision. Actual observations retain their first record; inquiry keeps the original question/prediction/plan and later trials separately.

Unlike-fraction records use `mathquiz-p5-guided-v1-unlike-<pupil>` and isolated test equivalents. Existing number IDs, schema and keys are preserved. Damaged, oversized and future-version records are protected; stale writes and resets cannot replace another tab's work. Blocked/quota storage shows a temporary-work warning. Reset is explicit and limited to one pupil/topic.

## Verification and limits

Selected browser suites cover all 78 new task answer controls in both languages, wrong answers and retries, estimate gates, reduced and mixed notation, keyboard-compatible forms, models, 320/768-pixel layouts, practical/inquiry notes, conflicts, reset scope, blocked storage and cross-topic preservation. The full existing 115-case P5 number suite also checks earlier navigation and saved work.

The initial new suite completed 92 cases with eight failures: its escaping selector also matched the legitimate bold “Original estimate” label. The test was narrowed to the user-controlled feedback notes. Escaping itself was unchanged. The corrected preliminary suite passed 92/92. Check 7 was then changed because it repeated a model example. On the final data, 91/92 cases passed in the full local run; the one navigation timeout passed an exact rerun. The number regression suite passed 115/115, and its updated blocked fixture passed an additional exact rerun. All 207 distinct local cases are verified. A browser wait timed out while the suite continued; its completed result was subsequently read. Original outcomes are retained in the evidence, not counted as final passes.

Static checks independently reconstruct all authored arithmetic with BigInt fractions, validate ordering choices and denominator scope, and compare model arithmetic over thousands of small rational combinations. Additional suites preserve P5 numbers and badge behaviour and check the inherited practical sheet. **44 static gates passed**, plus the inherited fraction-activity suite. The public browser run verified the same **207 distinct cases**, bringing the final local/public total to **414**. Public run details and any exact reruns are recorded in the evidence. Runtime deployment succeeded; all **34 changed public files and 12 versioned assets** matched, and four runtime repository readbacks matched. All **318 selected relative document links** resolved. Final documentation readbacks are retained in the completion artifact.

The [exposure screen](p5-unlike-exposure.json) compares the 12 checks with 66 new guided/practice tasks, 1,908 existing P5 bank tasks and the practical activity. Exact prompt/expression matches are reported there. The interactive demonstrations were also reviewed. This is an implementer's review, not proof that a pupil has never seen a similar question. Repeating the check repeats the same tasks.

Classroom trials, independent mathematics/translation review, screen-reader listening and physical printing remain pending. Writing is escaped and retained, but no automated mark assesses the quality of a drawing, estimate or explanation. Earlier P1–P4 teaching and P5 number payloads are unchanged. P5 badge aggregation remains deferred.

**Next: P5 fraction multiplication (5N3), five planned lessons.** Finish P5 and its application review, then P6; defer general P1–P3 revision.

## Later text repair

The [P5 multiplication release](p5-product-guided-release.md#corrections-found-during-this-release) repairs a lost minus symbol and Chinese feedback in check `p5-ucheck-7`, plus one addition teaching line. The cause was Unicode loss while piping a maintenance script through PowerShell. The answer remains 29/20; IDs, records and scoring are unchanged. New character/operator assertions and a visible-symbol browser check accompany the repair. The original release evidence above is historical and did not catch this display defect.
