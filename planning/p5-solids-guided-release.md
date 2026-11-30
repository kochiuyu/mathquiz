# P5 inside and around solids guided release

30 November 2026. Published runtime; selected local and public verification completed.

[Open lessons](../p5-learn.html?path=solids) · [Evidence](p5-solids-guided-evidence.json) · [P5 plan](p5-guided-learning-plan.md#5s2-inside-and-around-solids--立體圖形內外)

## Teaching scope

Seven English/Traditional Chinese lessons provide 14 guided tasks, 63 practice tasks and 14 sample checks: 91 authored tasks. P5 now has 64 lessons across eleven topics, supporting 40 of 43 numbered objectives. These are teaching resources, not pupil attainment evidence.

| Lesson | Main idea | Objective |
| --- | --- | --- |
| Slice prisms and cylinders / 切開柱體及圓柱體 | Compare interior sections parallel to a base: same shape and size. | 5S2.1 |
| Slice pyramids and cones / 切開錐體及圓錐體 | Same base shape; smaller towards the tip. | 5S2.2 |
| Vertices and edges / 頂點及棱 | Count vertices and straight edges, including hidden ones. | 5S2.3 |
| Build cube and cuboid frames / 砌正方體及長方體框架 | Join cube/cuboid vertices, compare lengths and build physical frameworks. | 5S2.4 |
| Make cube and cuboid nets / 製作正方體及長方體展開圖 | Arrange square/rectangular faces; check matching lengths and folding. | 5S2.4 |
| Wrap a cylinder / 包圓柱體 | Match two equal circular ends and a rectangle using measured wrap length/height. | 5S2.5 |
| Explore spheres / 探索球體 | Equal centre-to-surface distances; interior plane sections are circles. | 5S2.6 |

Fresh source read: [EDB KS2 explanatory notes, PDF46–47 / printed40–41](https://www.edb.gov.hk/attachment/en/curriculum-development/kla/ma/curr/EN_KS2_e.pdf#page=46). The [existing unit audit](p5-3d-shapes-iii.md) provides earlier resource evidence. A fresh focused supplement request timed out, so it is not counted as a fresh unit read.

The unit does not introduce Euler's relation, greatest-sectional-circle terminology or π formulae. Cylinder work uses measured wrap lengths. Sphere cuts lie strictly inside the sphere; tangent/empty cuts are outside this lesson. A projected circular cut is shown beside its true flat circular face to avoid treating the drawn ellipse as the section's shape.

## Models and construction records

Section controls change examples and cut positions; pyramid/cone sections shrink towards the tip while prism/cylinder sections remain congruent to the base. Sphere controls change plane direction and position. Centre-to-surface segments remain radii; section radius follows the geometry of the selected plane. Notes follow the selected example and reveal controls stop at their final step.

The framework builder starts with eight labelled vertices and no rods. Pupils select two vertices and add rods, undo or restart. Targets are a 2×2×2 cube and a 4×3×2 cuboid. Twelve distinct rods form a recordable construction; a complete incorrect arrangement can be kept for later comparison. Correctness compares all twelve actual edges, not just the rod count.

The net builder starts with a blank numbered 20×20 grid. Pupils choose a face, position and orientation, then add it. Cube faces are 2×2; cuboid faces use 4×3, 4×2 and 3×2 dimensions. Six faces form a recordable construction. The folding checker rejects overlapping or disconnected arrangements, mismatched full edges, conflicting folds, duplicate face directions, incorrect corner closure and wrong final dimensions. It checks the face arrangement geometrically; it is not a physical folding animation. Display units are scaled model units, not calibrated ruler centimetres.

Both builders retain an immutable original and one separate revision, with reloadable previews and help received. Changing target starts a new draft; undo/restart and explicit unsaved-work warnings make that transition visible. Incomplete constructions cannot be recorded. Saving a construction does not mark a lesson complete.

First answers, supported retries, notebook work, original inquiry predictions and later observations remain separate. The [physical activity](../activities/p5-3d-shapes-iii.html) asks pupils to make and inspect frameworks/nets. Physical cutting, joining, wrapping and folding still need observation. No mastery threshold or year lock is introduced.

## Preservation

Solids records use mathquiz-p5-guided-v1-solids-0/1/2 and an independent test namespace. Construction validation rejects malformed kinds, duplicate/invalid edges and out-of-grid or non-integer faces. Stale writes/resets cannot overwrite newer work. Malformed, future and oversized records remain protected; blocked/quota storage retains temporary work with a warning.

Earlier topic data, stores and models, marking.js, algebra5.js and the P5 practice bank remain pinned unchanged. The shared number store gains only the solids dispatcher. Shared presentation adds topic eleven and safely dispatches figures by topic. Existing test expectations and blocked-storage fixtures now include the new topic.

## Verification

**418 distinct selected browser cases verified: 209 local and 209 public.** Exact retries count once; original failures remain in [evidence](p5-solids-guided-evidence.json).

| Suite | Local cases verified | Public cases verified |
| --- | --- | --- |
| solids | 132 | 132 |
| circles | 77 | 77 |

All suite-owned test records were restored. Local suites preserved zero non-owned keys; public suites preserved 24 non-owned keys and their exact values. The solids suite covers both languages, all stages, phone/tablet layouts, every question diagram, blank frame/net builders for cube and cuboid, original/revision/reload, incomplete constructions, draft warnings, three pupils, stale writes/resets, damaged/blocked storage, observations, inquiry and notebook revisions. It also checks ten earlier-topic dispatches; the circle suite exercises the shared renderer and prior construction controls. This is a selected regression scope, not a full browser rerun of every earlier topic.

**204 static gates passed, including 19 solids gates.** Independent Python calculation/structure rules recompute all 91 answers. Geometry checks classify all 35 free hexominoes, finding exactly eleven cube nets; noncube cuboid side lengths, folding closure and corner/face consistency are checked too. Tests cover the twelve actual framework edges, section sizes and sphere cut geometry. Conceptual rule assertions do not replace independent human semantic review.

Inherited measures/activity checks passed: 108 answers, 192 bilingual SVGs, 120 mutation traps, 3,009 pinned predecessor payloads and 648 production HTML parses, plus 24 activity groups and 18 blank objective records. Existing shape/data checks passed: 138 cases, 18 net decisions, 288 bilingual chart geometries, 48 rejected mutations and 828 production HTML parses. These do not establish observed pupil performance.

Runtime deployment succeeded. Five repository readbacks, all 69 changed public files and 40 exact versioned assets matched. Final documentation publication/readbacks are recorded in the attached completion report. Selected English/Chinese phone models and the eleven-topic map were inspected. Blank builders begin clean; construction changes trigger the draft warning; restart clears the draft. Selected layouts have no horizontal overflow. No normal learner construction, answer or completion was saved during visual inspection.

Initial diagnostic runs exposed false dirty-state warnings from implicit select defaults and incorrect shared figure dispatch. Both were fixed; explicit defaults and per-question diagram checks now cover them. The internal draft field is hidden while retaining its separate default. Model notes follow the selected example; net coordinates are labelled and the enlarged net canvas fills the phone layout. Diagnostic and superseded runs are excluded from final counts. 1 local and 1 public page-load timeouts passed exact reruns.

Fourteen sample checks were screened against 77 lesson tasks and 1,908 bank tasks. Nine reuse generic wording; no exact lesson prompt-plus-figure duplicate was found. Shared mathematical structures and repeated access prevent a claim of unseen pupil exposure. See the [exposure audit](p5-solids-exposure.json).

## Limits and next step

Classroom trials, independent mathematics/Traditional Chinese review, screen-reader listening, physical printing and physical framework/net construction remain pending. A correct screen construction does not establish physical construction skill.

**Next: P5 compound bar charts (5D1), five planned lessons.** Complete P5 and its separate application review before P6; broader earlier-year revisions remain deferred.
