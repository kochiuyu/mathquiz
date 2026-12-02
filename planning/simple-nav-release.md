# Simpler topic and lesson navigation

Published 2 December 2026. This update simplifies navigation inside all 89 P1?P6 guided topics and the shared year menu.

## What pupils see

The route is **year?s topics ? topic?s lessons ? lesson**. On a topic map, **P4 topics / ????** returns directly to that year?s overview. Within a lesson, **All lessons / ????** returns directly to the current topic map. The current topic and lesson count remain visible. Learn ? Try together ? Practise stays unchanged.

The overlapping Change topic and Choose lesson dropdowns and duplicate back/year controls have been removed from topic pages. Continue now names its native destination. Choosing a year from the shared menu opens that year?s overview instead of guessing its first topic. Links carry pupil, language and test context.

Examples: [P1 topics](../index.html?year=1), [P4 multiplication](../p4-learn.html?path=multiply), [P6 circle area](../p6-learn.html?path=circlearea).

## Boundaries

Three presentation files and asset references in seventeen entry points changed. Native lesson data, answer controls, marking, stores, mathematical models, completion gates and draft guards remain unchanged. The navigation links use the existing routing behavior; this update does not override browser history or write learner records. The recent topic cards, teaching panels and answer areas remain.

## Verification

**776 distinct selected browser cases verified: 388 locally and 388 publicly**, with exact reruns retained in the [evidence](simple-nav-evidence.json). Per origin: 89 topics ? two languages ? map/middle-lesson screens (356 cases), twelve complete year/topic/lesson/practice/return journeys, and twenty year-menu checks across reviews, practice banks and inquiry.

The first local journey harness tried browser Back/Forward concurrently in iframes, which share session history. Those checks were moved to a separate top-level tab and full journeys were serialized. P1 also changes stages synchronously without reloading; the harness now accepts that route change instead of waiting for a nonexistent load event. Original failures and reruns remain recorded, without counting reruns as new cases.

Six source gates passed. Before the documentation update, 1,491 protected inherited files were byte-identical; README is the only further inherited change. Native curriculum, saved-record and marking files are unchanged. Exact repository and public asset verification and successful deployments are recorded in the completion report.

Manual checks cover P1 stage Back/Forward and P6 map/lesson Back/Forward. Phone and desktop navigation are checked in both languages. The browser suites restore test records and verify normal storage remains unchanged. These navigation checks do not repeat the previous release?s native marking test coverage.

## Handoff

This establishes one consistent navigation hierarchy. It is not evidence of pupil usability or a manual review of all 468 lessons. Pupil trials, independent language/accessibility review, screen-reader listening and physical printing remain pending.

**Next: pupil trial of finding a topic, selecting a lesson, returning to all lessons and resuming work.** Record the exact screen and action where pupils hesitate.
