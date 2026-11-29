# P5 large numbers and estimation — guided release

29 November 2026. **Six lessons published and verified locally and live.** [Open the P5 route](../p5-learn.html?path=numbers). This starts guided P5; its other 39 numbered objectives remain in the queue. The existing practice bank and activities remain available.

## Teaching and scope

The [P5 plan](p5-guided-learning-plan.md#delivery-order), [5N1 audit](p5-multi-digit-numbers.md) and [EDB KS2 explanatory notes, printed page 24 / PDF page 30](https://www.edb.gov.hk/attachment/en/curriculum-development/kla/ma/curr/EN_KS2_e.pdf#page=30) define the scope. The six lessons are an authoring sequence, not a claim about classroom hours or attainment.

| Lesson | Main action | Objectives |
| --- | --- | --- |
| Build the next place | Exchange ten units for one; inspect all nine place values | 5N1.1 |
| Read and write zeros | Write named numbers; distinguish English and Chinese grouping | 5N1.1 |
| Count and compare | Count forward/backward, compare highest differing place, explain parity | 5N1.1–2 |
| Round large numbers | Use neighbours, midpoint and distances at six requested places | 5N1.3 |
| Estimate a collection | Select samples, record a method and original estimate | 5N1.4 |
| Compare estimation methods | Discuss sample bias, variation, checking limits and measured differences | 5N1.4 |

There are **12 guided tasks, 54 practice tasks and 12 separate sample checks**. Easy, Normal and Difficult remain separate from the three pupil profiles. Required explanations remain visible. Optional notes and adult interpretation are collapsed. Spoken reading and explanations are observed by a person, not graded as exact text strings.

Models include a nine-place chart, four ten-for-one exchanges, forward/backward counting, six rounding scales and twelve fictional trays with differing counts. Rounding accepts the tenth-digit result 1,000,000,000; the place-building input cap of 999,999,999 is an interface choice, not an official curriculum ceiling. Numeric responses accept full-width digits and correctly grouped commas, reject malformed grouping, scientific notation, signs and decimals, and stay within exact safe integer arithmetic.

The tray model requires at least two opened samples, an estimate and a method before the full count is revealed. Its actual count is 1,168. The original sample selection and estimate cannot be overwritten. A second model method is explicitly labelled a revision after seeing the total. Real collection work uses separate empty fields for selection, actual samples, method, estimate/range, later checking and limitations. A partial count is not a full total. A difference between estimates is not measured error; a sample range is not a guaranteed population bound.

## Saved work and integration

New guided records use `mathquiz-p5-guided-v1-numbers-<pupil>`; browser tests use a separate test namespace. First responses and one supported retry, original inquiry predictions, original collection data and first later checks are retained. Observations keep their first evidence as well as the latest update. Each pupil has a separate Continue position. No bank score implies lesson completion.

Invalid, oversized and future-version records are protected. Stale writes and stale resets are refused; unavailable/quota storage is labelled temporary. Reset requires the explicit checkbox and affects only this pupil's P5 topic. Rendered notes are escaped, and other unsaved form drafts survive saves.

The shared year menu now links to P5. It shows Lessons and More practice; it does not link to an unimplemented P5 review. Existing P1–P4 lesson/bank/model/store bytes are preserved. Earlier review data and badges are unchanged. P5 badge aggregation is not added by this release; P5 learning records remain available within the route. Older shared navigation pages receive new asset versions.

## Exposure and verification

[Exposure evidence](p5-numbers-exposure.json) screens all twelve check prompts against 66 new guided/practice tasks, 1,908 existing P5 bank tasks and the 5N1 practical activity. No exact normalized bilingual prompt matches were found. Thirteen broad numeric candidates were reviewed as different complete demands; common place-value numbers and metadata can trigger these candidates. The qualitative visitor-sampling task changes the setting and sampling dimension. This is implementer review, not independent review or a guarantee that a particular pupil has never met a task.

Seventeen focused static gates and eleven unchanged badge gates passed: independent integer arithmetic; all rounding places and tie boundaries; numeral fixtures; numeric input syntax; original/retry immutability; sampling/collection records; actual observations; stale reset/write protection; pupil isolation; malformed/future/oversized state; blocked/quota storage; prompt separation; script syntax and bounded navigation.

**115 final local browser cases passed with no failed cases.** An earlier 114-case run had one navigation timeout that passed an exact rerun. A subsequent code review found that a tab opened on an invalid record could reset work repaired by another tab. The store now retains the raw read token even on validation failure and compares it before reset; the controller shows the conflict. The new static and browser regression cases pass. Only the complete final 115-case run is counted. They exercise every new question in both languages, wrong first answers and correct retries, required reasoning, all six model layouts at 320/768 pixels, exchange/count/rounding boundaries, original samples and later counts, practical and inquiry records, malformed records, blocked storage, draft preservation, learner Continue/reset and P1–P4 navigation. Test records were restored and all non-P5 saved data was unchanged. [Evidence](p5-numbers-guided-evidence.json).

All 309 selected relative documentation links resolve. Of 1,102 inherited files, 1,083 remain byte-identical; 19 inherited files change and 13 are added, with none deleted. **115 final public browser cases passed**, giving **230 distinct final local/public cases**. Both full final runs restored test records and left all non-P5 saved data unchanged. The initial and repair deployments succeeded; the repaired runtime commit is `be0573c3f6560c23f529dbb38cd691c7e33c73d5`. All 32 published files and nine exact versioned asset URLs matched, with selected GitHub connector readbacks also matching. A preliminary hash mismatch was traced to local Windows CRLF versus published LF line endings, alongside the in-progress local repair; it is excluded from final proof. Final comparisons use identical LF bytes. Final documentation deployment is checked in the completion handoff. Human classroom trials, independent translation/mathematical review, screen-reader listening and actual physical measurement/printing remain pending. Screen matches do not establish mastery.

## Handoff

**Next: P5 unlike fractions (5N2), six planned lessons.** Then follow the P5 and P6 queues before further general P1–P3 revisions. [Cross-year sequence](p4-p6-guided-sequence.md).
