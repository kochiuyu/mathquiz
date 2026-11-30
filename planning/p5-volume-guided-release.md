# P5 build and measure volume guided release

30 November 2026. Published runtime; selected local and public verification completed.

[Open lessons](../p5-learn.html?path=volume) · [Evidence](p5-volume-guided-evidence.json) · [P5 plan](p5-guided-learning-plan.md#5m2-build-and-measure-volume--砌出和量度體積)

## Teaching scope

Seven English/Traditional Chinese lessons provide 14 guided tasks, 63 practice tasks and 14 sample checks: 91 authored tasks. P5 now has 53 lessons across nine topics, supporting 32 of 43 objectives. Available resources are not pupil attainment evidence.

| Lesson | Main idea | Objective |
| --- | --- | --- |
| Space occupied / 佔據的空間 | Distinguish occupied space from a face's area, weight and capacity; conserve volume when rearranging. | 5M2.1 |
| Compare volumes / 比較體積 | Compare filled solids with equal unit cubes and the same drawing scale; height alone is insufficient. | 5M2.2 |
| Build cubic centimetres / 砌出立方厘米 | Recognise the 1 cm edge cube and measure examples with no gaps. | 5M2.3–4 |
| Count hidden cubes and layers / 數隱藏方塊及分層 | Count every layer; keep an estimate after measurement experience and before calculation. | 5M2.4 |
| Picture a cubic metre / 認識一立方米 | A 1 m edge cube marks a cubic metre; a frame's rods do not fill that space. | 5M2.5 |
| Cube and cuboid volume / 正方體及長方體體積 | Recognise the two solids first, then derive volume from a layer and the number of layers. | 5M2.6 |
| Combine simple solids / 拼合簡單立體 | Add non-overlapping filled blocks, or remove a specified corner. | 5M2.6 |

Sources: [EDB supplement PDF87–88 / printed84–85](https://www.edb.gov.hk/attachment/en/curriculum-development/kla/ma/curr/pmc2017_e.pdf#page=87), read for this release, and the [unit audit](p5-volume-i.md). The previously audited [KS2 notes PDF43](https://www.edb.gov.hk/attachment/en/curriculum-development/kla/ma/curr/EN_KS2_e.pdf#page=43) remain supporting context, not a newly verified fetch here.

The sequence includes actual measurement before estimation. The practical prompts ask pupils to measure real 1 cm cube examples, keep those results, then estimate a new solid before dismantling and counting it. Two screen tasks preserve a first estimate using measured 8 cm³ and 12 cm³ references. Supplied screen examples do not establish that a pupil performed physical measurement.

The formula lesson begins with a short cube/cuboid recognition bridge because the complete P5 solids route comes later. Cube examples and non-cube cuboids are separate. Full nets and 5S2 completion are not claimed. No cm³–m³ conversion, cube-edge recovery from volume, capacity conversion or required displacement method is introduced. Simple composites can involve more than five numbers.

## Models and records

Isometric pictures are generated from explicit occupied unit-cube coordinates. Hidden cubes remain in the geometry; external faces are drawn, and each layer can be inspected as a top view. Each square in that layer view stands for one unit cube, not a square-centimetre answer. Comparison diagrams share a common scale. Composite parts meet without overlap. The 1 m reference frame has twelve edges and clearly distinguishes marked space from the volume of its thin rods.

Models offer three examples per lesson, a whole/layer view where applicable, and bounded reveal steps. Every numerical task has a dimensioned figure; optional layer views make hidden cubes unambiguous. Numerical answers use whole numbers in the stated cubic unit, with full-width digits accepted. These scoped rules do not change earlier fraction, decimal, algebra or area grading.

First attempts, one retry, original estimates, notebook entries and one revision stay separate. Inquiry predicts what remains unchanged when 24 equal cubes form different filled cuboids, then records trials, unsuccessful examples and a changed condition. Seven practical prompts link to the existing [activity sheets](../activities/p5-volume-i.html). Actual dated observations, pupil words/drawings and adult help remain separate from automatic marks. Required estimates/reasons are visible; optional notes and adult interpretation are folded. There is no mastery threshold or year-access lock.

## Preservation

Volume records use mathquiz-p5-guided-v1-volume-0/1/2 and a separate test namespace. Stale writes/resets cannot replace newer records; malformed, future and oversized records require confirmed recovery. Blocked/quota storage gives a temporary-work notice. Earlier teaching data, topic stores/models, marking.js, algebra5.js and the P5 bank are pinned unchanged. The shared number store gains only a volume dispatcher. Shared presentation gains figures and unit guidance, the ninth catalog topic and current asset links.

## Verification

**1,818 distinct selected browser cases verified: 909 local and 909 public.** Exact retries count once; original failures remain in [evidence](p5-volume-guided-evidence.json).

| Suite | Local cases verified | Public cases verified |
| --- | --- | --- |
| volume | 118 | 118 |
| area | 104 | 104 |
| equations | 104 | 104 |
| letters | 76 | 76 |
| quotient | 120 | 120 |
| decimalproduct | 98 | 98 |
| product | 82 | 82 |
| unlike | 92 | 92 |
| numbers | 115 | 115 |

All suite-owned test records were restored. Local suites preserved zero non-owned keys; public suites preserved 24 non-owned keys and their exact values. The new suite covers both languages, all stages, 320/768 px layouts, every model, hidden layers and comparison scale, cubic units, immutable first estimates, answer/retry separation, three pupils, stale writes/resets, damaged/blocked storage, practical records, inquiry and notebook revisions.

**166 static gates passed.** Independent integer-coordinate enumeration checks 54 numerical tasks, 13 comparison choices, 7 cubic-unit choices and 27 model solids. It verifies occupied cubes, each layer and exposed faces; comparison SVG unit-face areas agree at a common drawing scale. Other conceptual prompts received author review. No claim is made that arithmetic checks alone validate every question's language or pedagogy.

Inherited measures/activity checks passed: 108 independent coordinate/lattice/unit answers, 192 bilingual SVGs, 120 mutation traps, 3,009 pinned predecessor payloads and 648 production HTML parses, plus 24 activity groups and 18 blank objective records. These cover the existing bank/activity resources and do not establish observed pupil performance.

The runtime deployment succeeded. Five repository readbacks, all 61 changed public files and 34 exact versioned assets matched. Final documentation publication/readbacks are recorded in the attached completion report. Selected English/Chinese phone whole-cube, layer, composite and metre-frame diagrams were inspected; the live map shows nine topics and seven volume lessons. Reveal controls stop at the final step and selected layouts have no horizontal overflow.

Corrections retained in evidence: copied static helpers were supplied; the long shape/formula introduction was split; the figure renderer invocation was corrected during source review. A fixture rename changed textarea into textvolume, so draft protection blocked navigation; that diagnostic run was excluded and the suite rerun. Another fixture tried an invalid numeric value in a choice select; the exact case passed with a valid option and confirmed that the other draft stayed unsubmitted. Repeated frame wording was shortened. The standalone count-report helper's browser globals and UTF-8 input were corrected. The static oracle uses the configured Python interpreter, matching the existing test runners; its 17 gates passed again. 5 local and 0 public page-load timeouts passed exact reruns.

Fourteen sample checks were screened against 77 lesson tasks and 1,908 bank tasks. Eight checks repeat generic prompts with different figures, as shown in the [exposure audit](p5-volume-exposure.json); no exact prompt-plus-figure duplicate was found. Shared structures, repeat visits and accessible models/activities prevent a claim of unseen exposure.

## Limits and next step

Classroom trials, independent mathematics/Traditional Chinese review, screen-reader listening and physical printing remain pending. Repeated visits reuse tasks. Exact prompt/diagram comparisons do not prove unseen exposure; activity/model contexts remain accessible.

**Next: P5 circles (5S1), four planned lessons.** Complete P5 and its separate application review before P6; broader earlier-year revisions remain deferred.
