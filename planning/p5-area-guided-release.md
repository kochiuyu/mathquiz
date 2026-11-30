# P5 area from cutting and rearranging guided release

30 November 2026. Published runtime; selected local and public verification completed.

[Open lessons](../p5-learn.html?path=area) · [Evidence](p5-area-guided-evidence.json) · [P5 plan](p5-guided-learning-plan.md#5m1-area-from-cutting-and-rearranging--剪拼求面積)

## Teaching scope

Six English/Traditional Chinese lessons add 12 guided tasks, 54 practice tasks and 12 sample checks. P5 now has 46 lessons across eight topics, supporting 26 of 43 numbered objectives. Resource availability does not establish pupil attainment.

| Lesson | Main idea | Objective |
| --- | --- | --- |
| Choose a base and its height / 選底和對應的高 | Choose a side and opposite corner; construct a perpendicular to the base or its extension. | 5M1.1 |
| Rearrange a parallelogram / 剪拼平行四邊形 | Move a cut triangle to form a rectangle of the same area. | 5M1.2 |
| Pair triangles / 拼合兩個三角形 | Two equal triangles form a parallelogram; divide its area by two. | 5M1.2 |
| Pair trapeziums / 拼合兩個梯形 | Two equal trapeziums form a parallelogram with base equal to the sum of parallel sides. | 5M1.2 |
| Split a polygon / 分割多邊形 | Add non-overlapping pieces, or complete a shape and subtract the missing part. | 5M1.3 |
| Compare two area methods / 比較兩種求面積方法 | Compare vertical/horizontal splits and completion; record both methods. | 5M1.3 |

Source: [EDB supplement PDF87 / printed84](https://www.edb.gov.hk/attachment/en/curriculum-development/kla/ma/curr/pmc2017_e.pdf#page=87), read for this release, and the [existing unit audit](p5-area-ii.md). The supporting [KS2 notes PDF41](https://www.edb.gov.hk/attachment/en/curriculum-development/kla/ma/curr/EN_KS2_e.pdf#page=41) timed out on this fresh fetch and were not newly reverified.

Corresponding heights include external heights and rotated figures. A general convex quadrilateral permits either opposite corner; different corners may give different heights. No universal base-times-height rule is asserted for a general quadrilateral. P6 inverse side/height questions are not required. Polygon working may use more than five numbers. Required dimensions and square units stay visible; calculations include manageable fractional and decimal areas.

## Models and pupil responses

The SVG diagrams use uniform scaling and actual piece coordinates. A parallelogram's cut triangle slides to the opposite end. Rotated equal copies of a triangle or trapezium form a parallelogram; the original area is half the pair's area. L-shapes support two splits and completion/subtraction, and a roof shape combines a rectangle and triangle. Reveal controls stop after the final useful step. All authored tasks have a diagram; height choices P/Q/R are distinct from vertex names A/B/C/D.

Area answers accept equivalent whole, decimal (up to two places), improper-fraction and mixed-number values, including full-width input. Exact rational comparison is scoped to the new area type; earlier fraction and equation grading is unchanged. Enter the numerical value in the stated square unit; units, malformed expressions and negative values are refused.

Notebook records keep first estimates/sketch notes and one revision, with help recorded separately. Six practical prompts link to the existing [activity sheets](../activities/p5-area-ii.html); actual dated observations remain separate from marks. Inquiry keeps a prediction and plan before moving a triangle's vertex with fixed base and height, then records trials and a changed condition. Required reasons remain visible; optional explanations and adult notes are folded. No new mastery threshold or year-access lock is introduced.

## Preservation and scope of edits

New area records use mathquiz-p5-guided-v1-area-0/1/2, with a separate test namespace. First attempts, one supported retry, original inquiry predictions and first practical observations stay separate. Stale tabs cannot overwrite newer work; malformed, future and oversized records require confirmed recovery. Blocked/quota storage shows a temporary-work notice.

The shared number store only gains an area dispatch branch. Earlier topic data, stores, models, marking.js, algebra5.js and the P5 bank remain pinned to the baseline. Shared presentation adds area input and diagrams, prerequisites and the eighth topic. Catalog consumers and blocked-storage fixtures receive current asset URLs. Browser suites restore their owned records and compare other keys and values unchanged.

## Verification

**1,582 distinct selected browser cases verified: 791 local and 791 public.** Exact retries count once; original failures remain in [evidence](p5-area-guided-evidence.json).

| Suite | Local cases verified | Public cases verified |
| --- | --- | --- |
| area | 104 | 104 |
| equations | 104 | 104 |
| letters | 76 | 76 |
| quotient | 120 | 120 |
| decimalproduct | 98 | 98 |
| product | 82 | 82 |
| unlike | 92 | 92 |
| numbers | 115 | 115 |

All suite-owned test records were restored. Local suites preserved zero non-owned keys; public suites preserved all 24 non-owned keys and exact values. The new suite covers both languages, all task stages, 320/768 px layouts, every model, all base/corner choices, rotations and external heights, fixed-base/height triangle movement, three L-shape methods, fractional/decimal input, stale writes/resets, damaged and blocked storage, learner isolation, practical observations, inquiry and notebook revisions.

**149 static gates passed**, including a final 17-gate area rerun after the position labels and independent method-choice arithmetic check were refined. Independent Fraction/shoelace calculations verify all 78 authored tasks, including 13 height tasks, plus 135 conserved model scenes. Polygon clipping checks that paired pieces do not overlap. SVG-area ratios check display transformations. Both arithmetic expressions in each method-choice answer are independently parsed and compared with the target area.

Inherited measures/activity checks passed: 108 independent coordinate/lattice/unit answers, 192 bilingual SVGs, 120 mutation traps, 3,009 pinned predecessor payloads and 648 actual production HTML parses. These cover the existing bank's area and volume resources; they do not mean guided volume lessons are implemented.

The runtime deployment succeeded. Five repository readbacks, all 57 changed public files and 31 exact versioned asset URLs matched. Final documentation publication/readbacks are recorded in the attached completion report. Local English/Chinese phone diagrams and the public Chinese trapezium model were inspected, including external height, completed rectangle, paired pieces and labelled question lines. The eight-topic live map was checked.

Corrections retained in evidence: the novelty fixture initially compared generic wording alone; it now checks prompt plus diagram. Three sample-check prompts repeat generic instructions with different figures, as shown in the [exposure audit](p5-area-exposure.json). Numeric triangle-position labels were replaced with inside/outside wording. One static runner invocation used the wrong working directory and was corrected. 6 local and 0 public page-load timeouts passed exact reruns. The initial area browser run before the label refinement is excluded from the distinct count.

Twelve sample checks were screened against 66 lesson tasks and 1,908 bank tasks. No exact lesson prompt-plus-figure duplicate was found. Shared mathematical structures, repeat visits and accessible models/activities prevent a claim of unseen pupil exposure.

## Limits and next step

These selected software checks and author inspection are not pupil attainment evidence or independent mathematical/Chinese review. Classroom trials, independent reviews, screen-reader listening and physical printing remain pending. Repeated visits reuse tasks; model/activity contexts are already accessible. No claim of unseen pupil exposure is made.

**Next: P5 build and measure volume (5M2), seven planned lessons.** Complete P5 and its separate application review before P6; broader earlier-year UI revision remains deferred.
