# P6 time conversions and intervals

Five bilingual lessons support **6M4.1–2 only**. [Open lessons](../p6-learn.html?path=time) · [Delivery order](p6-guided-learning-plan.md#delivery-order) · [EDB notes, printed page 54](https://www.edb.gov.hk/attachment/en/curriculum-development/kla/ma/curr/EN_KS2_e.pdf#page=60).

## Lesson sequence

| Lesson | Main learning | Practical evidence |
| --- | --- | --- |
| [Change hours and minutes](../p6-learn.html?path=time&lesson=p6-hourminute&stage=learn) / 換算小時和分鐘 | 1 hour = 60 minutes. Multiply or divide by 60. | Make cards showing the same time in hours and minutes. Explain a pair. |
| [Change minutes and seconds](../p6-learn.html?path=time&lesson=p6-minutesecond&stage=learn) / 換算分鐘和秒 | 1 minute = 60 seconds. Multiply or divide by 60. | Use a timer record. Express the same duration in minutes and seconds. |
| [Find the time taken](../p6-learn.html?path=time&lesson=p6-elapsedtime&stage=learn) / 求經過時間 | Count forward from the start to the finish. | Record the start and finish of a real activity. Check the time taken. |
| [Find the finish time](../p6-learn.html?path=time&lesson=p6-finishtime&stage=learn) / 求結束時刻 | Add the time taken to the start. | Choose a start and a duration. Predict the finish, then check with a clock. |
| [Find the start time](../p6-learn.html?path=time&lesson=p6-starttime&stage=learn) / 求開始時刻 | Count back from the finish. | Use a real finish and duration. Find the start and check forward. |

Ten guided examples, 45 practice tasks and ten sample checks: 65 authored tasks. Twenty-six single-unit conversions accept equivalent exact whole numbers, fractions, mixed numbers or decimals. Thirteen elapsed-time responses use separate whole-hour/minute fields; 26 start/finish responses use 24-hour notation on an explicitly named example day. Three pupil profiles remain separate from difficulty. Short instructions and optional hints retain required explanations.

## Models and scope

- A sixty-part strip shows hour/minute or minute/second equivalence. Controllable steps connect the unit relationship to multiplication/division by 60. Equivalent decimals and fractions are accepted without a gratuitous lowest-term requirement; denominators must be nonzero.
- A controllable time line permits forward/backward jumps of 1, 5, 10, 15, 30 or 60 minutes, with undo and a method reveal. Start, finish and elapsed time use the same relationship in different directions. Model exploration writes no saved evidence.
- Days are explicit at midnight. Clock answers use HH:MM on the named answer day, from 00:00 to 23:59; 24:00 is rejected here to avoid silently changing the named day. Full-width digits and colon are accepted. Zero intervals and exact midnight are covered in model/boundary checks.
- Elapsed answers use whole hours and 0–59 minutes. Hours are bounded to 48 in this interface; all authored intervals are short. These are input constraints, not curriculum limits. Single-unit conversion does not mix hours/minutes/seconds in one calculation. No hour↔second conversion, speed-unit conversion or chasing problem is introduced.
- Blank actual-activity records retain the first and one later set of times, source/activity and check. Screen examples never populate actual records. Adult observations preserve the first record; inquiry retains the original prediction apart from later trials.
- The [existing activity](../activities/p6-speed.html) includes time-conversion and interval tasks; its later speed tasks remain linked resources, not new guided coverage from this release.

## Compatibility and validation

Records use `mathquiz-p6-guided-v1-time-{0|1|2}`; fixtures use the corresponding `test-v1-time` namespace. Earlier topic data and stores remain unchanged. Malformed/future/oversized records are protected; stale writes/resets are refused; pupils/topics/test records stay isolated. Unavailable storage is explicitly temporary.

P6 now has **67 lessons across twelve topic routes**, supporting **30 of 43 numbered objectives**. Eleven content units are complete in guided resource coverage; **6M4 is partial (2 of 9 objectives)**. Its seven speed objectives and three other content units remain pending: thirteen numbered objectives altogether. No P6 application review is exposed yet.

**704 selected local/public browser cases verified**: 117 time, 116 line-graph and 119 averages cases per origin. All 172 static gates, 65 independent task calculations, 15 model calculations, nine jump paths, 79 published files and 20 exact versioned asset URLs passed. Initial failures and exact reruns, if any, are retained in the evidence. Fixtures were restored; other saved work stayed unchanged. Phone diagrams and native keyboard first/later note saving were inspected. [Machine evidence](p6-time-guided-evidence.json) retains results and reruns. [Independent calculations](p6-time-independent-evidence.json) check 65 task answers, 15 model answers and nine jump paths using exact fractions and date/time arithmetic. Sample-check signatures differ from this topic’s teaching/practice/model examples. A bounded audit also found no repeated tasks among the 24 existing time-conversion/interval bank rows and the time tasks in the linked activity. This is not a whole-site repetition audit.

Classroom trials, independent mathematics/Traditional Chinese review, screen-reader listening, physical printing and actual timed activities remain pending. Software fixtures do not certify pupil mastery. General P1–P3 revisions stay deferred.

## Next

P6 speed comparisons and units (6M4.3–7), then travel graphs/problems (6M4.8–9). See the [cross-year handoff](p4-p6-guided-sequence.md).
