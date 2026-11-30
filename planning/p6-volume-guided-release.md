# P6 volume and capacity guided release

Six bilingual lessons support 6M2.1–2. [Open the lessons](../p6-learn.html?path=volume) · [P6 delivery order](p6-guided-learning-plan.md#delivery-order) · [EDB notes, printed page 52](https://www.edb.gov.hk/attachment/en/curriculum-development/kla/ma/curr/EN_KS2_e.pdf#page=58).

## Lesson sequence

| Lesson | Main learning | Practical evidence |
| --- | --- | --- |
| [Cubic centimetres and millilitres](../p6-learn.html?path=volume&lesson=p6-cubicmillilitre&stage=learn) / 立方厘米與毫升 | 1 cm³ of water is 1 mL. Capacity is the space inside a container. | Compare a 1 cm³ cube with 1 mL of water. Use adult-supported apparatus. |
| [Litres and cubic units](../p6-learn.html?path=volume&lesson=p6-litrecube&stage=learn) / 升與立方單位 | 1000 cm³ = 1 L. 1 m³ = 1000 L. Use inside dimensions. | Measure a box inside. Compare its calculated capacity with measured water. |
| [Read before and after](../p6-learn.html?path=volume&lesson=p6-waterlevels&stage=learn) / 讀前後水位 | Read at eye level. Subtract before from after. | Record your estimate. Measure before and after fully immersing a safe solid. |
| [Use the rise in a tank](../p6-learn.html?path=volume&lesson=p6-tankrise&stage=learn) / 用水箱的上升水位 | Solid volume = inside base area × rise in water depth. | Measure a tank inside. Record both water depths and calculate the rise. |
| [Collect overflow water](../p6-learn.html?path=volume&lesson=p6-overflow&stage=learn) / 收集溢出的水 | Fill to the spout and wait. Then collect all the displaced water. | With an adult, collect all overflow from a ready vessel. Keep filling water separate. |
| [Choose a suitable solid](../p6-learn.html?path=volume&lesson=p6-suitablesolid&stage=learn) / 選擇合適的固體 | Use a sinking, insoluble solid. Immerse it fully; avoid trapped air and spills. | Compare a stone, cork and sugar cube without tasting them. Explain which direct measurement is suitable. |

Twelve guided examples, 54 practice tasks across Easy/Normal/Difficult and twelve sample checks: 78 authored tasks. The three pupil profiles remain separate from difficulty choices. Short questions, optional hints and separate adult notes follow the established learner design.

## Mathematics and practical boundaries

- Link 1 cm³ and 1 mL, 1000 cm³ and 1 L, and 1 m³ and 1000 L. Capacity and liquid volume may use these units. Capacity uses internal dimensions; external dimensions include the walls.
- Read paired measuring-cup scales, including unlabelled small divisions. Selected later tasks show a coarse scale before an estimate, then reveal the detailed scale; the original estimate cannot be replaced by a later answer.
- In a rectangular tank, use internal base area multiplied by the change in water depth. The final depth alone is not the rise.
- For overflow, prepare the vessel at the spout, wait for dripping to stop, then collect all water displaced by the suitable, fully immersed solid. Initial filling water is excluded.
- Direct displacement requires a fully immersed, sinking, insoluble, non-absorbing solid, with no trapped air or lost water. Keep unsuitable or unsuccessful trials as evidence without presenting their readings as the solid's volume.
- The blank measurement notebook keeps an original object/method/estimate/reason before accepting actual measurements. It supports cup, tank and overflow methods, retains the first readings and one repeated measurement, and keeps conditions, notes and help separately. Lower after-readings are retained without a volume claim. Zero differences trigger a resolution warning rather than certifying zero solid volume.
- Notebook limits: up to two decimal places; cup/overflow readings up to 10,000 mL; tank dimensions and depths up to 100 cm. These input bounds keep the classroom record manageable; they do not define the mathematical limits of displacement.
- Model examples never populate actual measurement records. The [existing practical activity](../activities/p6-volume-ii.html) provides adult-supported apparatus and paper recording. Actual observations still require a person to record the task, pupil words, help and date.
- Inquiry compares the same solid at different starting water levels. Original prediction and plan precede trials, failed examples, explanation and a changed condition.

## Compatibility and checking

New records use `mathquiz-p6-guided-v1-volume-{0|1|2}`; fixtures use the matching `test-v1-volume` namespace. No earlier record is migrated. Original answers and one supported retry remain separate; stale writes/resets, malformed/future/oversized records and unavailable storage keep their established protections. The new measurement fields use the same guarded write mechanism.

The route accepts explicit volume paths and infers its six lesson IDs; unknown paths retain the established fallback. Navigation now shows seven P6 topics and 41 lessons. A P6 application-review link is not shown before it exists.

**754 selected local/public browser cases verified**: 133 volume, 130 angle and 114 conversion cases on each origin. All 101 static gates, 78 task checks, 100 independent model calculations, 60 published files and 14 exact versioned asset URLs passed. Navigation timeouts and the one dropped HTTP connection passed exact reruns retained in the evidence. Fixture records were restored and non-owned storage was unchanged. The first local volume run exposed two estimate-scale failures; the final local suite passed and all public cases were verified after removing the premature detailed diagram. A tank test fixture was corrected to use depths within the notebook bounds. Falling after-readings remain recordable without claiming a negative solid volume. [Machine evidence](p6-volume-guided-evidence.json) records the exact scope and reruns. [Independent arithmetic](p6-volume-independent-evidence.json) reconstructs all numerical task results and 100 model calculations with Python rational arithmetic. Check signatures are compared with the new lesson tasks; this does not certify prior non-exposure to every earlier question or paraphrase.

Pupil trials, independent mathematics/Traditional Chinese review, screen-reader listening, physical printing and actual displacement observations remain pending. Resource coverage and a supplied subtraction do not establish physical measurement skill or mastery.

## Next

P6 circumference (6M3), followed by circle area. Follow the [P4–P6 sequence](p4-p6-guided-sequence.md); general P1–P3 revisions remain deferred.
