# P4–P6 focused learner view

2 December 2026. Presentation revision; no new mathematics tasks or assessment rules.

[P4 lessons](../p4-learn.html) · [P5 lessons](../p5-learn.html) · [P6 lessons](../p6-learn.html) · [P4 review](../p4-review.html) · [P5 review](../p5-review.html) · [P6 review](../p6-review.html) · [Evidence](p4-p6-focus-evidence.json)

## What pupils see

- The same compact navigation as P1–P3: current year and pupil stay visible; More contains language, year, activity and badge links.
- Searchable Topics and All lessons remain available. Learn → Try together → Practise stays visible; difficulty has its own disclosure.
- Guided tasks, practice and topic checks show one complete question at a time. Previous, next, the question selector and Show all allow free movement.
- Application reviews use the same question navigation and a compact set chooser.
- All parts of a question stay together: diagrams, units, conditions, equation and solution fields, quotient and remainder, required reasons and original predictions.

The revision reduces competing navigation and the number of questions displayed at once. It does not shorten mathematical questions or claim that pupils find them easier to understand.

## Records and boundaries

The shared presentation script moves existing navigation elements and hides whole question containers. It never clones answer controls, writes records, changes scoring, or creates completion evidence. Native controllers and every question, model and store are byte-identical to the previous release.

Original estimates and review predictions still precede exact answers where required. First responses and supported retries stay separate. A redraw returns to the selected question and keeps native sibling drafts. The three animal profiles remain separate pupils, with Easy, Normal and Difficult selected independently.

Interactive teaching models, drawings, notebooks, practical stations and inquiry forms are not split into pages. Required explanations remain visible; existing optional notes keep their disclosure behavior. Storage warnings, stale-record protection, explicit resets and unsaved-work warnings are unchanged. Printing reveals all full questions. Without the enhancement, the original full-set view remains usable.

Question selection is kept only in memory. Reloading starts at the first card while native saved answers remain. Navigation alone does not mark anything complete.

## Validation

- Upper-grade suite: 408 selected local cases. One page-load timeout passed its exact named rerun.
- Existing focused-view regression suite: 249 selected local cases. One page-load timeout passed its exact named rerun.
- All 657 selected local cases verified; reruns are not additional cases.
- Both languages; all 44 upper-grade topic routes, teaching entry points and topic checks; all review sets; 320, 768 and 1280 pixel layouts; native submissions, retries, originals and pupil isolation.
- Native examples include quotient/remainder, multiple shape names, fractions, required reasons, equation/solution pairs, percentage amounts and hours/minutes.
- Baseline hashes protect inherited mathematics, model and persistence code. Source checks also verify script order, six year labels, syntax and the print rule.

Development checks caught an omitted Chinese label for the three upper years, which was corrected before the final run. Test fixtures were also corrected to use fresh test records and task metadata for required reasons and estimates. Those development results are excluded from the final passing count. Original failures and exact reruns are retained in the evidence.

At a 360×800 phone viewport, the first P6 decimal-division answer moved from about 846px to 575px from the page top. The question moved from about 693px to 419px. This is a layout measurement, not pupil usability evidence. Native next/Show all controls were clicked; navigation left the native dirty flag false. The Chinese equation example kept both its equation and answer fields visible with no horizontal overflow.

**Published and verified:** 408 upper-grade and 249 regression cases also verified publicly, for **1,314 selected local/public cases** in total. Original page-load failures and exact named reruns remain in the evidence; reruns are not additional cases. Both suites restored test records, and all 21 existing non-test public keys remained unchanged.

Seven source-validation gates and six existing focused-view static gates passed. All 1,462 protected inherited files match the baseline; 413 relative documentation links resolve. The 25 runtime repository files, 25 public files and four exact versioned assets matched.

The runtime deployment succeeded for commit `4a1db7a01c12fed174f6f0e6be1dc8842c6e151d` ([GitHub Actions](https://github.com/kochiuyu/mathquiz/actions/runs/46767700064)). The first publish request returned a connection error. The branch was checked and still pointed to the baseline before the successful retry. Final documentation publication is checked separately in the completion report.

## Remaining work

Actual pupil trials, independent language review, screen-reader listening and physical printing remain unobserved. No attainment or readiness claim follows from these automated checks.

Next: review P1–P6 hints and feedback for repeated or adult-facing wording, preserving mathematical conditions, required reasoning and saved-work notices. Further pupil-driven changes should use actual classroom feedback.
