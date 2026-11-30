# P5 explore and draw circles guided release

30 November 2026. Implementation ready; local and public verification in progress.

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

Selected local and public checks are in progress. Independent Decimal calculations verify radius/diameter/opening values; geometry checks cover centre choices, equal distances, boundary endpoints, rotated diameters, longest joining segments and the generated compass paths. Conceptual language also receives author review; this is not independent teaching validation.

Initial corrections retained in evidence: full-width compass values needed normalization before storage-bound checks; hidden input values reflected into their defaults and did not trigger draft warnings; the blank centre option needed an explicit default to avoid a false warning. The reload fixture now distinguishes a blank new builder from saved drawing previews. Model notes were made specific to the selected example, including the two-diameter case. Initial diagnostic runs are excluded from the final distinct count.

Eight sample checks are screened against 44 lesson tasks and the existing 1,908-item bank. Two checks reuse generic wording with different diagrams; no exact lesson prompt-plus-figure pair duplicates. See the [exposure audit](p5-circles-exposure.json). Shared structures, repeated visits and accessible activity/model contexts prevent a claim of unseen pupil exposure.

## Limits and next step

Classroom trials, independent mathematics/Traditional Chinese review, screen-reader listening and physical printing remain pending. Computer construction and screen answer marks do not establish real compass control.

**Next: P5 inside and around solids (5S2), seven planned lessons.** Complete P5 and its separate application review before P6; broader earlier-year revisions remain deferred.
