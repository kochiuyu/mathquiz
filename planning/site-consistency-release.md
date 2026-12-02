# Whole-site UI consistency review

Published 3 December 2026. [Open MathQuiz](../index.html) · [Detailed evidence](site-consistency-evidence.json) · [Repeatable browser review](../tests/site-consistency.html).

## Scope and result

Reviewed all **112 public HTML entry points**: 27 main pages and 85 printable activities. The review also covers representative states reached through the main page: teacher hub, resource library, quiz builder, quiz play, pupil paper and worked answers. English and Traditional Chinese, all six years, topic maps, teaching/together/practice stages, review/inquiry, badges and legacy skill banks are represented.

The shared screen layer brings the older pages into the learner visual system. Topic and lesson artwork remains; mathematical models retain their specialist controls. This is a common navigation and presentation pass, not a claim that every diagram or question layout should look identical.

## Findings and fixes

| Finding | Published change |
| --- | --- |
| Legacy banks/resources used a serif brand, different heading fonts and beige screen styling. | One system-font identity, dark teal text, soft background, rounded headers and consistent form/view controls. |
| Older headers exposed a long series of destinations. | Linked MathQuiz brand, compact native More menu, clear return to the current year's topics. Existing language handlers and controls are retained. |
| Reviews repeated year/topic controls above the question. | Keep the pupil control and More menu, move the topic chooser into More, remove duplicate generic map links from screen view. Lesson-specific revisit links remain. |
| Bank forms and paper links dropped explicit pupil context. | All eight bank route builders carry the valid pupil and test context through native navigation. |
| Quiz return links opened the general resource library. | A named practice-skill return opens the relevant year/unit/level chooser. |
| Homepage badges did not follow a newly selected year. | Badge destination uses the current year. |
| Late resource rendering could miss the shared layer in iframe checks. | End-of-body boot starts immediately and restores its body marker if native rendering replaces it. Final assets have refreshed URLs. |

Menus close with Escape. The shared screen controls have visible keyboard focus and suitable touch targets; tiny specialist model controls are not globally resized. The 85 activity sheets keep their native teacher-key toggle and Print action.

## Verification and honest limits

- **437 source gates passed.** All 112 original HTML bodies/question/print markup match after reversing the declared imports and script-version changes. All 311 protected root scripts and every existing CSS file match the previous release. Bank script changes reverse exactly to the previous source; homepage and presentation changes are limited to the two declared navigation fixes.
- **182 distinct local route cases verified**, retaining original failures and exact reruns. The broad sweep passed 181 cases and timed out on the English resource-library iframe. The final-asset selection passed the English case and 18 other cases, while the Chinese resource iframe timed out under parallel loading; its exact single-route rerun passed. Earlier timeout results remain in the evidence. Do not add overlapping reruns to the distinct case count.
- **Six native local save/remount checks passed**, one per year. First answers and original records survived navigation. Normal records were unchanged; test records were restored. The local test origin had zero existing normal pupil records, so preservation is supported by source comparison and isolated native saving checks, not an experiment on a populated pupil profile.
- **46 selected public route cases and six public native save/remount cases verified.** The parallel public sweep passed 42 of 44 cases; both examples pages timed out in embedded frames and passed the same shared-layout/menu/context predicates as direct top-level pages. Both coverage languages were also confirmed directly. P2's native saving check timed out once and passed its exact rerun. All 24 existing normal-record keys were unchanged during the native public suites, and test keys were restored. Local broad coverage plus exact public source readbacks supports the remaining activity entries; every generated question combination was not rerun live.
- Runtime deployment succeeded. All **127 runtime repository/public files** and all **12 exact versioned changed assets** matched the reviewed source. Final documentation readback is recorded in the completion handoff.

This pass checks phone layouts at 360 pixels, additional narrow manual views, selected desktop layouts, shared navigation, language/pupil/year context, menu closure, teacher-key toggles, lesson saving and native bank form navigation. Existing print CSS is byte-identical; new screen styling stays inside screen media rules and new navigation is hidden for print.

Full screen-reader listening, independent language/accessibility review, physical devices, physical printing and downloadable-PDF re-certification remain pending. Pupils still need to try the revised routes: observe whether they recognise their year/topic/lesson and find the next action with less assistance.

## Handoff

Next unfinished step: pupil usability feedback on the consistent interface, illustrated lessons and revised badges. Retain separate pupil profiles and Easy/Normal/Difficult choices within each skill. Questions, marking rules, native stores, badge criteria and earned dates are preserved.
