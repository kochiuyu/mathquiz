# P6 circumference guided release

Six bilingual lessons support 6M3.1–2. [Open lessons](../p6-learn.html?path=circumference) · [P6 delivery order](p6-guided-learning-plan.md#delivery-order) · [EDB notes, printed page 53](https://www.edb.gov.hk/attachment/en/curriculum-development/kla/ma/curr/EN_KS2_e.pdf#page=59).

## Lesson sequence

| Lesson | Main learning | Practical evidence |
| --- | --- | --- |
| [Measure around a circle](../p6-learn.html?path=circumference&lesson=p6-circlemeasure&stage=learn) / 量度圓周 | Measure once around the edge. Measure the diameter through the centre. | Measure three safe circular objects with string or one roll. Keep your own readings. |
| [Compare circumference and diameter](../p6-learn.html?path=circumference&lesson=p6-piratio&stage=learn) / 比較圓周與直徑 | Circumference ÷ diameter is π. 3.14 and 22/7 are approximations. Real measurements may vary. | Compare your three circumference ÷ diameter results. Explain any differences. |
| [Use pi to find circumference](../p6-learn.html?path=circumference&lesson=p6-circumference&stage=learn) / 用圓周率求圓周 | Circumference = π × diameter = 2 × π × radius. | Estimate a circular lid’s circumference. Calculate, then check with string. |
| [Find a radius or diameter](../p6-learn.html?path=circumference&lesson=p6-inversecircle&stage=learn) / 求半徑或直徑 | Diameter = circumference ÷ π. Radius is half the diameter. | Measure a circle’s circumference. Find its diameter, then check across the centre. |
| [Trace part-circle boundaries](../p6-learn.html?path=circumference&lesson=p6-partcircle&stage=learn) / 描出部分圓的邊界 | Trace every outside edge. A half-circle boundary includes its diameter. | Trace a paper semicircle and quarter-circle with string. Include the straight sides. |
| [Combine curved and straight edges](../p6-learn.html?path=circumference&lesson=p6-circleboundary&stage=learn) / 合併曲邊與直邊 | Add only exposed edges. Shared inside edges are not part of the perimeter. | Join paper shapes. Trace only the outside boundary and explain each piece. |

Twelve guided examples, 54 practice tasks across Easy/Normal/Difficult and twelve sample checks: 78 authored tasks. Three pupil profiles remain separate from difficulty. Questions use short bilingual instructions, optional hints and separate adult notes.

## Mathematics and practical boundaries

- Relate circumference to diameter by measuring circles. The ideal ratio is π; 3.14 and 22/7 are approximations. Each calculation states the approximation to use. Measured ratios may differ and are not exact values of π.
- Use C = πd = 2πr, and recover radius or diameter from circumference. Calculations stay manageable without imposing unrelated decimal-digit limits.
- Distinguish a curved edge from a whole boundary. A semicircle perimeter includes its diameter; a quarter-circle perimeter includes two radii. Colour highlights the requested edges, and text describes them for non-visual access.
- Combine two semicircles and a rectangle, or one semicircle and a rectangle. Shared joins are dashed inside and are excluded. Each upright straight side is labelled. Schematics explicitly say they are not to scale.
- Use circle halves and quarters; do not introduce arbitrary-angle arc formulae or circle-area calculations in this topic.
- The measurement notebook begins with a blank prediction and reason. It supports three objects, string or rolling methods, an original reading and one repeated reading per object. Real object names, diameter, circumference, notes and help remain separate. Imperfect measurements are retained, without a score pretending they establish π.
- Notebook readings use positive centimetres, up to 10,000 cm and three decimal places. Measured ratios display three decimal places. These software bounds keep records manageable; they do not define the mathematical limits of circles. Model examples never populate actual records.
- Changing the selected object requires keeping or clearing an unfinished reading draft first. A stale write or reset preserves the draft. Original predictions, readings and written methods survive later repeats and language changes.
- The [existing practical activity](../activities/p6-perimeter-ii.html) supplies safe physical tasks and adult observation prompts. Inquiry asks whether different circles have the same ratio, keeping original predictions, imperfect trials, explanations and changed conditions.

## Compatibility and checking

New records use `mathquiz-p6-guided-v1-circumference-{0|1|2}`; fixtures use the corresponding `test-v1-circumference` namespace. Earlier data and stores are unchanged. Original answers and one supported retry remain separate, with the established estimate/reason gates, malformed/future/oversized record protection, scoped resets and explicit temporary storage when browser storage is unavailable.

Explicit topic paths and inferred lesson IDs select circumference; unknown paths retain the existing fallback. P6 now has eight topics and 47 lessons. A P6 application-review link remains absent until that review exists.

**792 selected local/public browser cases verified**: 133 circumference, 133 volume and 130 angle cases on each origin. All 116 static gates, 78 task checks, 75 independent model calculations, 64 published files and 15 exact versioned asset URLs passed. Navigation timeouts, if any, are retained with their exact reruns in the evidence. Fixture records were restored and non-owned storage was unchanged. Full-width measurement readings are normalized to standard digits before saving, preserving their values and allowing the ratio to render after reload. Static, local affected-record and final public checks cover this correction. Composite cap diagrams were corrected to use equal horizontal and vertical radii, so their ends are true semicircles; geometry assertions and phone inspection cover the correction. The semicircle radius label was also moved clear of both its dotted radius and curved edge; both languages were rechecked locally and publicly after this display-only change. [Machine evidence](p6-circumference-guided-evidence.json) records the scope and reruns. [Independent arithmetic](p6-circumference-independent-evidence.json) reconstructs circle fractions plus exposed straight edges, inverse calculations and rounded measurement ratios using Python fractions. Check signatures differ from these new lesson tasks; this does not certify non-exposure to all earlier tasks or paraphrases.

Classroom trials, independent mathematics/Traditional Chinese review, screen-reader listening, physical printing and actual string/rolling measurements remain pending. Software checks and supplied numbers do not establish physical measuring skill or mastery.

## Next

P6 circle area (6M5), following the [P4–P6 sequence](p4-p6-guided-sequence.md). General P1–P3 revisions remain deferred.
