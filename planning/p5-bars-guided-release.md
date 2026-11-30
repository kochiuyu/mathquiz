# P5 compound bar charts guided release

30 November 2026. Published runtime; selected local and public verification completed.

[Open lessons](../p5-learn.html?path=bars) · [Evidence](p5-bars-guided-evidence.json) · [P5 plan](p5-guided-learning-plan.md#5d1-compare-two-groups-in-bar-charts--複合棒形圖)

## Teaching scope

Five English/Traditional Chinese lessons provide ten guided tasks, 45 practice tasks and ten sample checks: 65 authored tasks. P5 now has 69 lessons across twelve topics, with guided resources for all 43 numbered objectives. Resource availability does not demonstrate pupil readiness.

| Lesson | Main idea | Objective |
| --- | --- | --- |
| Why two series? / 為何分兩組？ | A combined total hides the split; paired bars keep two groups separate. | 5D1.1 |
| Read paired bars / 讀成對棒形 | Read the key, category, zero and scale in both orientations. | 5D1.2 |
| Compare two groups / 比較兩組資料 | Differences, totals and comparisons within/across categories. | 5D1.2 |
| Choose a large scale / 選擇大數刻度 | Scales of 1:1000, 1:10000 and 1:100000; retain exact counts when rounding. | 5D1.3 |
| Make a compound chart / 製作複合棒形圖 | Construct both orientations using a labelled table, scale and six pupil-entered bar lengths. | 5D1.3 |

Fresh source: [EDB KS2 explanatory notes, PDF48 / printed42](https://www.edb.gov.hk/attachment/en/curriculum-development/kla/ma/curr/EN_KS2_e.pdf#page=48). See the [existing unit audit](p5-bar-charts-iii.md) and [physical activity](../activities/p5-bar-charts-iii.html).

Only the three required large-number scale representations are introduced. The lessons include clear large-number forms such as 2.5 million. Demonstration data is fictional and labelled as examples. A total-only display illustrates why the two original series must be kept to answer group-specific questions.

## Models and blank chart construction

Models preserve the dataset when changing orientation or scale. The scale model retains its exact table while showing rounded bars, including halfway rounding upwards. A scale that cannot fit the data produces a visible message rather than clipping the bars. Vertical and horizontal plots use the same zero and interval scale. Solid A and striped B bars, letter markers, a key and category labels provide distinctions beyond colour. Accessible chart descriptions include the represented counts.

The builder has three short stages: labels/source, counts/scale, then bars. It starts without counts or bars. An optional example button fills only labels and exact counts; the pupil must still choose a scale, enter plotted counts and set each of six bar lengths. Blank bars are distinct from chosen zero-length bars. The pupil can choose horizontal or vertical, ten or thirty intervals, and exact counts or rounding to the nearest 1,000, 10,000 or 100,000. These grid choices are tool bounds, not the only mathematically valid scales or layouts.

Real data needs a source and valid date. Titles, counted units, two distinct series, three distinct categories, six exact counts, six plotted counts and six bar lengths are required. Counts are bounded to 3,000,000; each chosen length must lie inside its grid. Example data stays explicitly labelled as fictional. No live dataset was fetched or presented as real.

For each orientation the store keeps one original chart and one separate revision, including exact counts, plotted counts, bar lengths, labels, scale, source, date and help. Complete incorrect charts may be retained for comparison; feedback distinguishes rounding from bar/table agreement. A later revision does not rewrite the original source counts. The preview shows the lengths entered, including mistakes; it does not silently draw correct bars. Saving a chart does not mark a lesson complete or establish physical chart-drawing skill.

Unsaved changes use the ordinary draft warning. Moving between the three stages keeps all fields. Restart clears only the current draft. First answers, supported retries, notebook work, original inquiry predictions and later practical observations remain separate. There are no pass-score gates or year locks. Inquiry compares scales while holding the exact table fixed; a second dataset tests the conclusion.

## Preservation

New records use mathquiz-p5-guided-v1-bars-0/1/2 and a separate test namespace. Validation checks source/date, distinct labels, integer bounds, grid sizes and orientation keys. Stale saves/resets cannot erase newer charts; malformed, future and oversized records stay protected. Blocked/quota storage keeps temporary work with a notice.

Earlier topic teaching data, stores and models, marking.js, algebra5.js and the P5 practice bank remain unchanged. The shared number store gains only the bars dispatcher. Presentation adds the twelfth topic and bar figures; earlier test catalog expectations and blocked-storage fixtures follow the current entry.

## Verification

**486 distinct selected browser cases verified: 243 local and 243 public.** Exact retries count once; original failures remain in [evidence](p5-bars-guided-evidence.json).

| Suite | Local cases verified | Public cases verified |
| --- | --- | --- |
| bars | 111 | 111 |
| solids | 132 | 132 |

All suite-owned records were restored. Local suites preserved zero non-owned keys; public suites preserved 24 non-owned keys and their exact values. The bars suite covers both languages, all stages, phone/tablet layouts, all question figures, models, every required scale in both builder orientations, original/revision/reload, incomplete data, real source/date, full-width counts, draft preservation, stale writes, blocked storage, observations, inquiry and notes. Eleven earlier-topic dispatches and the full selected solids suite exercise shared presentation. This is not a full browser rerun of every earlier topic.

**223 static gates passed, including 19 chart gates.** Independent Python arithmetic/structure rules recompute all 65 answers. Independent bar-coordinate checks cover both orientations, every represented value and a shared zero; halfway rounding is checked at all required steps. Blank bars differ from selected zero bars. Records retain incorrect complete charts without overwriting exact counts. Conceptual rule assertions do not replace independent human semantic review.

Existing shape/data checks passed: 138 cases, 18 net decisions, 288 bilingual chart geometries, 48 mutation traps, 828 production HTML parses and 3,009 pinned predecessor payloads/marking. These do not establish observed pupil performance.

Runtime deployment succeeded. Five repository readbacks, all 73 changed public files and 43 exact versioned assets matched. The public status API was rate-limited; the GitHub Actions page showed Success and the exact runtime commit. A transient connector read failure recovered before publication. Final documentation publication/readbacks are recorded in the attached completion report.

Selected English/Chinese phone models, blank chart controls and the twelve-topic map were inspected. Builders start clean, six entered lengths create six bars, changing stages retains exact/plotted counts, and restart clears the draft. Selected layouts have no horizontal overflow. No normal learner chart, answer, observation or completion was saved during visual inspection.

An initial static check detected a repeated sample prompt-plus-figure; its dataset and affected answers were replaced and rechecked. Phone inspection led to wider figures, larger text and angled ticks. Rounded model examples are labelled, save buttons distinguish originals/revisions, third saves are disabled and stage buttons focus the next input. Accessible descriptions now distinguish total-only charts from compound charts. Diagnostic/superseded runs are excluded. 1 local and 1 public page-load timeouts passed exact reruns.

Ten sample checks were screened against 55 lesson tasks and 1,908 bank tasks. Eight reuse generic wording; no exact lesson prompt-plus-figure duplicate was found. Shared mathematical structures and repeated access prevent an unseen-exposure claim. See the [exposure audit](p5-bars-exposure.json).

## Limits and next step

Classroom trials, independent mathematics/Traditional Chinese review, screen-reader listening and physical printing/drawing remain pending. The builder constrains a chart to three categories and two series; the linked practical tasks support broader real datasets.

**Next: whole-P5 coverage, inquiry and readiness review, followed by a separate application review before P6.** Broad P1–P3 revisions remain deferred.
