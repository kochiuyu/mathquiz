# P6 separate application review

1 December 2026. Implementation of the [whole-P6 contract](p6-coverage-review.md#separate-application-review-contract). [Open review](../p6-review.html).

## What is available

Twenty-four bilingual tasks in twelve freely chosen two-task sessions, ten practical stations, and an inquiry record. This samples ideas across P4–P6 connections; it is not a test of every objective. There is no pass mark, automatic mastery percentage or access gate. Saved earlier work is not imported as fresh attempts.

Each screen response includes visible required reasoning. Oral or drawn reasoning may be transcribed with the actual help noted. Answer matching does not judge reasoning. First answers and one supported retry stay separate. Two estimate tasks keep the original estimate before calculation. Adult interpretation is collapsed; all required answers and conditions stay visible.

Practical stations map all 43 objectives, with a separate dated observation for each objective. A station note never fills those statuses. Each begins unobserved and can record actual independent, prompted or not-yet evidence. First observations and latest updates remain separate; intermediate work can be referenced on dated paper. Real apparatus, drawings and performance are not inferred from screen answers.

Inquiry keeps original question, purpose, constraints, assumptions, source/material plan, prediction and plan before trials. Actual trials, failure, source/date/units, reasoning, revision, changed-condition result, communication or no response, roles/help and a bounded claim remain separate. The first observed evidence is preserved alongside the latest update. A second complete cycle is optional.

## Scope and familiarity

[Prompt exposure screen](p6-review-novelty.json) covers 1,209 P6 guided/practice/check items, 6,156 P4–P6 bank items and 94 model/activity/seed files. Both-language prompts have no exact match. [Demand screen](p6-review-demand-screen.json) exercises the actual P6 question renderer in both languages, including pre/post-estimate states, figures and response controls; operand candidates retain source references and payload hashes. Exact prompt checks do not establish freshness by themselves.

All 24 complete task demands and custom figures were compared with candidate lessons, bank prompts, model presets and exposed activity/answer material. The table records the retained distinctions and revisions. Common taught concepts deliberately recur. Model inputs and teacher-selected examples can reproduce quantities; the review does not claim that a particular pupil has never encountered an equivalent task. A second visit repeats these tasks. The audit is reproducible retrieval plus author review, not an independent semantic certification.

| Item | Related prior demand | Final distinction / revision |
| --- | --- | --- |
| a1 | division leftovers | Reserve constraint before grouping, then report ALL ribbon left, including the reserve. Not a direct division renaming. |
| a2 | equal sharing; P5 equation context | Four-quantity sequence, subtraction from each group, then reconstruct the total; repeated removals matter. |
| b1 | decimal-to-fraction conversion; 0.65 percent preset | Sharing first changes the amount; give two exact representations with a litre as the whole. |
| b2 | conversion rounded ties | Revised from bare order/minimum precision. Stay at hundredth rounding, determine exact difference as well as order; no four-place rounding demand. |
| c1 | percent conversion | Repair the misplaced decimal multiplier, then use it on the explicitly named whole; below 1%. |
| c2 | given percentage increase | Original percentage increase followed by an absolute subtraction; change and final total differ. |
| d1 | original-amount equations | Revised from a one-step original strip. Percentage use followed by an absolute cut; construct the direct final-piece relation and substitute. |
| d2 | rectangle unknown-length equation | Both sides depend on x, in different ways; collect like terms and verify both lengths and perimeter. |
| e1 | rotated/reflex protractor | Revised to require two complementary openings AND challenge a whole-page rotation claim; this is not a new angle value alone. |
| e2 | vertex recognition | Revised to two valid repairs: redraw rays or rename the retained drawing. A scale change cannot repair either relation. |
| f1 | single solid tank rise; 12 by 8 preset | Revised to successive immersion with a shared initial reading; first volume and combined litres require different rises. |
| f2 | floating/dissolving suitability | Revised from choosing a suitable object to a known-sinker repair and subtraction; explain why that repair still cannot handle dissolution. |
| g1 | semicircle and composite boundaries | New notched rectangle plus semicircle: notch adds two depths; shared diameter is internal. All exposed segments checked. |
| g2 | circle cutout area | Two non-overlapping holes plus an area-versus-packing claim. The numerical area alone does not establish label fit. |
| h1 | day-boundary intervals | Warning time is offset before a later endpoint; separate date rollover from the end time. |
| h2 | equal-time/distance speed comparison | Different observed times and distances require rate comparison and a pupil-proposed equal-time retest. |
| i1 | return and stop travel plots | Two separated stops plus partial return: combine stopped time and distance travelled back, not final distance from start. |
| i2 | journey speed including stops | Compare two denominator choices for the SAME trip: total and moving time; retain units and explain the distinction. |
| j1 | false equal-area axis and parallelogram presets | Revised to compare equal-area P and R with different proposed lines; explain a vertex mismatch, not rely on shape name or area. |
| j2 | point reflection templates | New six-cell stepped outline, horizontal pairing of six rows; select the complete reflected cells and explain a pair. Unlike the supplied two-point polygon templates. |
| k1 | missing datum and valid zeros | Recover missing count from mean, then correct a different zero and update the mean with unchanged group count. |
| k2 | two-series readings | New irregularly spaced times, tied maximum gap across two times; compare both series at every recorded time. |
| l1 | pie comparison and possible-total model | Pupil constructs TWO admissible missing totals with opposite count conclusions. Model previously supplied 100/1000 scenarios; no automatic grading of the constructed examples. |
| l2 | chart choice and misleading bars | Retain raw irregular-day observations; accept TWO valid repairs and reject a multiplicative claim caused by a truncated baseline. |

Decimal general divisions remain within scaled three-digit dividend/two-digit divisor limits. Mixed expressions use no more than four given quantities. Conversion uses exact values and hundredth rounding; no recurring-decimal notation or theory is required. Percentages use stated bases and given changes, without discounts, interest or finding percentage rates of change. Equations use the P6 rational parser and require the direct contextual relation, not just x = solution. Circle π is supplied; no arbitrary sectors/arcs or radius from area. Travel uses simple unit conversion, no chasing or m/s–km/h conversion. Pies use supplied percentages; no paper-pie construction requirement. Valid alternative chart choices are accepted. Example records are labelled and never passed off as actual observations.

## Records and compatibility

New namespace: `mathquiz-p6-review-v1-0/1/2`, with separate test variants. No guided, bank, Smart, badge or earlier-review store is migrated. A stale write or reset refuses to overwrite a newer tab. Malformed, future or oversized records remain protected until explicit scoped reset. Blocked/quota-limited storage shows a temporary-work warning. Required fields reject blank evidence; blank response help means unknown independence. All rendered saved text is escaped. The whole record has a bounded size and refuses overflow while preserving the last save.

P6 lesson maps, shared navigation and the P6 bank link to the new review with pupil/language/test context. Prior grade review navigation is included in the browser checks. Only these navigation/handoff surfaces and new review files change; teaching content and existing store contracts are unchanged.

## Validation

**452 distinct selected browser cases verified: 226 local and 226 public.** Each origin covers 202 base response, record, storage and navigation cases, followed by 24 targeted feedback-link cases after the lesson-specific link refinement. That refinement also corrected c1/e2 objective tags and two percentage labels; response, store, controller and model code stayed unchanged. Reruns and earlier development runs are not counted twice.

The final local base run had one navigation timeout, and the public base run had three. The public 24-case link run had one navigation timeout. Every failed case passed its exact named rerun; originals and reruns remain in [the evidence](p6-review-evidence.json). An earlier development run found two missing bank-link cases, which were fixed; an intermediate run's one timeout and successful rerun are also retained. Test records were restored after each run, and non-test storage remained byte-for-byte unchanged (24 existing public normal keys; no pupil performance interpreted).

Twelve source-check gates pass, covering independent mathematics, bilingual inventory, all 43 objective mappings, alternate/malformed responses, records, storage and figure geometry. All 114 exposure-source hashes match. The audit development sandbox needed URLSearchParams; this was a test setup fix. Documentation validation resolves 742 relative links. Against the prior whole-P6 release, 1,450 of 1,459 inherited files are unchanged; nine navigation/handoff files change, sixteen review files are added, and no files are removed. Existing teaching data, models and store files remain identical.

The runtime and lesson-link refinement deployed successfully. Exact repository readbacks matched all 25 initial files and all five refined files. The refined public package matched all 25 files and ten versioned asset URLs; one interrupted TLS read passed an exact secure retry with certificate validation retained. The final documentation deployment and readbacks are recorded separately in the completion report to avoid self-referential publication claims.

Manual phone inspection checked Traditional Chinese boundary and two-stone tasks at 360 × 800, with no horizontal overflow. The public water diagram shows both stones and all three readings; answer fields and required reasoning are visible. Physical apparatus, print use, classroom/pupil trials, independent mathematical/Traditional Chinese review and screen-reader listening remain unobserved.

## Next unfinished work

Return to broader learner revisions informed by the pupil feedback: review reading load and navigation across P1–P6, starting with the P1–P3 pupil journey. Keep the completed curriculum sequence and all records. Pupil trials and independent reviews remain separate human evidence; TSA-style consolidation is optional.
