# P5 explore and draw circles guided release

30 November 2026. Published runtime; selected local and public verification completed.

[Open lessons](../p5-learn.html?path=circles) · [Evidence](p5-circles-guided-evidence.json) · [P5 plan](p5-guided-learning-plan.md#5s1-circles--圓)

## Teaching scope

Four English/Traditional Chinese lessons provide eight guided tasks, 36 practice tasks and eight sample checks: 52 authored tasks. P5 now has 57 lessons across ten topics, supporting 34 of 43 numbered objectives. These are available resources, not pupil attainment evidence.

| Lesson | Main idea | Objective |
| --- | --- | --- |
| Find the centre / 找圓心 | Recognise a circle, match paper-circle halves and locate the meeting point of different folds. | 5S1.1 |
| Radius, diameter and boundary / 半徑、直徑及圓周 | Distinguish parts, including non-central joining segments; diameter is twice radius. | 5S1.1 |
| Compare distances / 比較距離 | Equal centre-to-circle distances within one circle; diameters are longest joining segments. | 5S1.1 |
| Draw a circle / 畫圓 | Choose a centre and compass opening, complete a turn, retain original and revised drawings; also use real compasses. | 5S1.2 |

Sources read for this release: [EDB supplement PDF89–90 / printed86–87](https://www.edb.gov.hk/attachment/en/curriculum-development/kla/ma/curr/pmc2017_e.pdf#page=89) and [KS2 explanatory notes PDF45 / printed39](https://www.edb.gov.hk/attachment/en/curriculum-development/kla/ma/curr/EN_KS2_e.pdf#page=45). See the [existing unit audit](p5-circles.md).

The scope covers the centre, radius, diameter and circumference as a boundary. Radius/diameter lengths include simple decimal examples, using exact decimal values in the independent checks. No pupil-facing π, circumference-length or circle-area formula is introduced. Circle concepts precede the forthcoming sphere work.

## Models and construction records

Circle models show different centre candidates, rotated radii and diameters, other joining segments, boundary highlights and equal radii in different directions. A joining segment can move through or away from the centre; the centred case is a diameter and its description changes accordingly. Comparing two differently sized circles does not imply that their radii must agree.

The compass builder starts blank. Pupils choose centre A, B or C, enter an opening and trace four quarter-turns. The three targets are radius 3 cm at A, diameter 9 cm at B, and a free pattern. The displayed lengths are scaled model units, not calibrated physical centimetres. The opening is bounded to 0.5–6 cm to keep every model within the sheet. Changing the centre or opening restarts the trace; a partial trace cannot be recorded.

Original drawing parameters and one revision remain separate and reload as drawings. Incorrect complete constructions can be retained and compared with the target rather than being silently replaced. Saving a screen drawing does not mark a lesson complete or prove independent physical compass control. The screen uses discrete computer-generated arcs; the linked practical task separately asks for real compass drawings from both a radius and a diameter, their centres, first work, corrections and help received.

Unsaved construction state participates in the ordinary draft warning. First answers, one retry, notes, original inquiry predictions and dated practical observations remain separate. Four physical prompts link to the [existing activity sheets](../activities/p5-circles.html). Inquiry changes a centre while holding the opening fixed, then changes the opening and creates a circle pattern. There are no mastery thresholds or year locks.

## Preservation

Circle records use mathquiz-p5-guided-v1-circles-0/1/2, with an independent test namespace. Their drawing schema validates centre, opening, completed turn and immutable first/revision records. Stale writes/resets cannot overwrite newer work; malformed, future and oversized data remain protected. Blocked/quota storage retains temporary work with a warning.

Earlier topic teaching data, stores/models, marking.js, algebra5.js and the P5 practice bank remain pinned unchanged. The shared number store gains only a circles dispatcher. Shared presentation adds the tenth topic, the circle figures and length-answer guidance. Older plan totals and delivery-order wording have been reconciled with the actual area/volume/circles releases.

## Verification

**1,972 distinct selected browser cases verified: 986 local and 986 public.** Exact retries count once; original failures remain in [evidence](p5-circles-guided-evidence.json).

| Suite | Local cases verified | Public cases verified |
| --- | --- | --- |
| circles | 77 | 77 |
| volume | 118 | 118 |
| area | 104 | 104 |
| equations | 104 | 104 |
| letters | 76 | 76 |
| quotient | 120 | 120 |
| decimalproduct | 98 | 98 |
| product | 82 | 82 |
| unlike | 92 | 92 |
| numbers | 115 | 115 |

All suite-owned test records were restored. Local suites preserved zero non-owned keys; public suites preserved 24 non-owned keys and their exact values. The new suite covers both languages, all stages, phone/tablet layouts, every model, drawing original/revision/reload, incomplete constructions, draft warnings, full-width decimal answers, three pupils, stale writes/resets, damaged/blocked storage, practical records, inquiry and notebook revisions.

**185 static gates passed, including 19 new circle gates.** Independent Python Decimal calculations verify 19 radius/diameter/opening tasks. Geometric calculations verify 21 choice tasks. The remaining 12 conceptual tasks received author review, not an independent semantic oracle. Geometric checks cover rotated diameters and boundary endpoints, equal radii, centred and non-centred joining segments, and blank/partial/complete compass paths.

Inherited measures/activity checks passed: 108 independent coordinate/lattice/unit answers, 192 bilingual SVGs, 120 mutation traps, 3,009 pinned predecessor payloads and 648 production HTML parses, plus 24 activity groups and 18 blank objective records. These do not establish observed pupil performance.

The runtime deployment succeeded. Five repository readbacks, all 65 changed public files and 37 exact versioned assets matched. The public API was rate limited; the GitHub Actions run page showed Success and the exact runtime commit. Final documentation publication/readbacks are recorded in the attached completion report. Selected English/Chinese phone models and the ten-topic map were inspected; the compass starts blank, a construction triggers the draft warning, restart clears that draft and reveal controls stop. Selected layouts have no horizontal overflow.

Corrections retained in evidence: full-width compass openings are normalized before bounds validation; the construction-state input keeps its default separate so unsaved work triggers the draft warning; the blank centre option has an explicit default. A reload fixture was narrowed to the new builder because saved previews are correctly nonblank. Model notes now match the selected example, including two centred diameters; long pencil labels align inward. Both 77-case diagnostic runs are excluded. 4 local and 2 public page-load timeouts passed exact reruns.

Eight sample checks were screened against 44 lesson tasks and 1,908 bank tasks. Two checks repeat generic prompts with different figures; no exact prompt-plus-figure duplicate was found. Shared structures, repeat visits and accessible models/activities prevent a claim of unseen exposure. See the [exposure audit](p5-circles-exposure.json).

## Limits and next step

Classroom trials, independent mathematics/Traditional Chinese review, screen-reader listening and physical printing remain pending. Computer construction and screen answer marks do not establish real compass control.

**Next: P5 inside and around solids (5S2), seven planned lessons.** Complete P5 and its separate application review before P6; broader earlier-year revisions remain deferred.
