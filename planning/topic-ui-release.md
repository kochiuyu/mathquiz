# P1–P6 topic interiors

Published 2 December 2026. The update applies inside all 89 guided-learning topics across P1–P6.

## What pupils see

- Numbered lesson cards with the existing progress labels and Continue action. P1 opens with the actual topic title; detailed practice progress can be expanded.
- A current lesson count and **Choose lesson / 選擇課節** control, with the current lesson indicated. Escape closes it and returns focus. Links retain topic, pupil and language.
- Clearer Learn / Try together / Practise stages, teaching panels and question cards. The mathematical question has more prominence than the question number in P1.
- A stronger answer area and Check answer button, with optional notes quieter below it. Required reasoning and estimates remain available under the existing contracts.
- Phone and desktop layouts share the same structure. The new homepage, independent reviews, teacher tools and quiz builder retain their existing behavior.

Examples: [P1 grouping](../learn.html?path=groups), [P4 multiplication](../p4-learn.html?path=multiply), [P6 circle area](../p6-learn.html?path=circlearea).

## Boundaries

The new `topic-ui.js` and `topic-ui.css` files are included by seven learner entry points. They add presentation and navigation without replacing answer controls or their event handlers. Existing lesson data, stores, marking, diagrams, models and shared navigation are byte-identical. Native completion and saved-progress labels are retained; no attainment score or extra gate is inferred from a visit.

## Verification

**1,118 selected browser cases verified: 559 locally and 559 on the public site.** Each origin covers 89 topics × two languages × topic map/first teaching screen/first-lesson practice (534 cases), twelve guided-stage cases, twelve native answer-save/remount/reload cases and one circle-model/paper-record separation case.

The initial local model check read a detached element after the native renderer replaced it. The assertion now reads the current model; that exact case passed its rerun. Public map-navigation timeouts were rerun by exact case name. Original failures and successful reruns are retained in the [evidence](topic-ui-evidence.json); reruns are not extra cases. Public suite startup navigation also timed out, but readback showed the suite already running. It was allowed to finish without restarting.

Five source gates passed. All 1,498 inherited files outside the seven entry-point changes were identical before this handoff update; README is the only further inherited file changed. The runtime commit's eleven file hashes and eleven public files matched; all three exact versioned asset URLs matched. The runtime deployment succeeded. Final documentation publication/readback is recorded in the attached completion report.

Manual interaction checks used a narrow phone view for the Chinese lesson picker, navigation to a different circle-area lesson and native marking of 50.24 cm²; the result and selected pupil remained correct. A public desktop topic-map and phone practice view were also inspected. Local compatibility checks confirmed the new homepage, teacher tools and builder remain outside the topic presentation, while explicit P1 topic links receive it.

Normal learner storage was unchanged by the test suites. Temporary test records were restored after each run. Manual preview work used the test namespace.

## Handoff

This is an interface improvement, not a rewrite of the topic-specific mathematics models. Automated coverage samples the first lesson within every topic; it does not constitute manual examination of all 468 lessons. Pupil usability trials, independent language review, screen-reader listening and physical printing remain unobserved.

**Next: pupil trial of topic selection, Learn → Try together → Practise, answer checking and lesson switching.** Record the exact screen and action where pupils hesitate. Do not repeat historical implementation queues without new evidence.
