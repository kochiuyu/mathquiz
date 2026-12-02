# Student illustrations and visual cues

Published 2 December 2026. The update adds a consistent illustrated style to the learner homepage and all 89 P1–P6 topic interiors.

## What pupils see

- Twenty-six reusable topic pictures identify numbers, fractions, measures, shapes and data. Pictures accompany the topic names on the homepage and reappear in the topic and lesson headings.
- A maths illustration welcomes pupils on both phone and desktop. Topic cards use gentle subject colours, with readable labels and visible focus outlines.
- Fox, Owl and Otter now have small profile illustrations matching the selected pupil. These remain three separate pupils, not difficulty settings.
- Book, paired learners and pencil pictures accompany Learn → Try together → Practise. The active stage still has its existing text and selection state.
- Larger topic introductions give way to smaller heading pictures inside lessons, leaving the mathematical models and questions prominent. The simpler Topics / All lessons navigation remains.

Examples: [P1 topics](../index.html?year=1), [P4 fractions](../p4-learn.html?path=fractions), [P6 circle area](../p6-learn.html?path=circlearea).

## Design boundaries

The illustrations are local vector drawings, kept sharp at different screen sizes. They add about 17 KB of uncompressed shared JavaScript and CSS; no image service, external fonts or animation is needed. Pictures are decorative, excluded from assistive-technology names, non-focusable and unable to intercept pointer input. Text labels remain complete. Colour is a secondary subject cue and never indicates attainment or difficulty.

No lesson, mathematical diagram, answer control, marking logic, native store or completion rule was rewritten. Seven entry points load the new art, and two existing presentation scripts place it. Reviews, teacher resources and quiz builders keep their existing presentation. Print rules hide the new decorative graphics.

## Verification

**480 distinct selected local/live cases verified: 240 per origin.** Each origin includes 227 graphics checks: all 89 topic maps in both languages, twelve illustrated homepages, thirty-six sampled learning stages and the illustration catalogue. Thirteen existing cases additionally check native answer saving/remounting/reloading in both languages for every year, plus the circle-model/paper-record separation.

The initial manual check found the profile image was targeting a header element replaced by the existing focus layout. It now attaches beside the actual pupil selector. An initial local profile-image assertion passed its exact rerun. Homepage profile changes were then separated from parallel topic checks to avoid shared-store interference. The isolated-home run had one navigation timeout; that exact case passed. Original results and any public reruns are retained in the [evidence](student-graphics-evidence.json); repeated runs are not extra cases.

Six source gates passed. All 1,506 inherited files outside the nine presentation/entry-point changes were identical before documentation. The handoff additionally changes README and repairs damaged punctuation/Chinese labels in two earlier navigation documents. Native learning data, marking, models and stores remain byte-identical.

Phone and desktop screens were visually inspected. The suite verifies SVG semantics, full text labels, correct topic/profile pictures, search filtering, stage selection, simple return routes, required fields and horizontal fit. Normal records remain unchanged; test records are restored after each suite. Exact publication readbacks and deployment results appear in the completion report.

## Handoff

Pupil usability trials, independent language/accessibility review, screen-reader listening and physical printing remain unobserved. Coverage is a navigation/presentation sample, not a manual inspection of every question in all 468 lessons.

**Next: pupil trial of recognising topic pictures, finding a lesson and using the three learning stages.** Keep only graphics that help pupils find or understand an action; collect specific examples of distraction or hesitation.
