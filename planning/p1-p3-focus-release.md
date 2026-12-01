# P1–P3 reading load and navigation

2 December 2026. Follow-up to the [shorter pupil wording](learner-wording.md), using the feedback that pupils found descriptions long and tedious compared with the questions.

## Changes available to pupils

- A compact header keeps the current year and pupil visible. **More / 更多** opens the year, language, review, practice and badge links. **All lessons / 全部課節** and the searchable **Topics / 主題** chooser remain nearby.
- Learn → Try together → Practise stays visible. The current difficulty is shown; its panel opens the separate Easy, Normal and Difficult choices. The three pupils still have separate saved work.
- P1–P3 lesson questions and application-review questions open one at a time. Previous, next and a numbered chooser allow free movement. **Show all / 顯示全部** displays the whole set. These controls do not submit answers, certify completion or save a new learning record.
- P2 teaching sections can be read one step at a time. P1 retains its native step controls. P3 interactive models, workshops, inquiry and practical records keep their existing structure.
- Batch checks appear at the final question or in Show all. A native batch submission, including keyboard submission, first reveals the complete set so validation and feedback stay visible. P1/P2 still apply their original whole-set rules; P3 retains separate first answers and supported retries.
- P2/P3 review set links open in a compact chooser. Escape closes the More and Topics panels. Choosing a question moves keyboard focus to its heading. Print styles reveal every question even when the screen shows one.

The complete question, figures, units, required conditions, original estimates and required reasoning remain together. No question is shortened by deleting conditions. Optional notes keep their existing disclosure panels. Native input elements are moved or shown/hidden, never cloned; their answer handlers and saved-work contracts remain intact. Reload starts the presentation at the first question, with the existing saved answers available; this change does not add a persistent question-position record.

## Scope and compatibility

Eight entry pages load a separate, scoped presentation layer: the P1 home and lesson pages, P2/P3 lessons, P1/P2/P3 application reviews, and P2 inquiry navigation. Teacher entry is excluded. Practice banks and P4–P6 do not load the new layer. The existing shared interface, grade controllers, questions, models, stores and badges are unchanged. Without the enhancement, the native full-set layout remains usable.

Question selection has no scoring meaning. Finishing or skipping through the visible cards does not mark a lesson done. All native validation, unsaved-draft warnings, storage notices, reset confirmations, pupil isolation, language links and existing progression rules still apply. This release does not alter the P1 prerequisite gates or the content of the practical tasks.

## Observations and validation

On a representative 360 × 800 P3 number practice page, the previous first answer began at about 794 CSS pixels from the top. The compact layout places that answer at about 556 CSS pixels, with the complete question, answer and check button in the first screen. This is a layout observation, not evidence that pupils understand more or need less help.

**498 distinct focused browser cases verified: 249 local and 249 public.** Each final run had one page-load timeout, and each passed an exact named rerun. Originals and reruns are retained in the release evidence. Six static gates passed; all 1,466 protected inherited files match the prior release. The release evidence records focused browser cases, source preservation, exact reruns and publication readbacks. The runtime deployment succeeded; all seventeen repository/public files and three versioned asset URLs matched. All 402 relative documentation links resolve. Final documentation publication is verified separately in the completion report. Tests cover both languages, all 45 P1–P3 topic routes, native answer submission, redraws, sibling drafts, first/retry separation, original-estimate gates, learner switching, review sessions, batch checks, mobile widths and out-of-scope pages.

Normal storage stayed unchanged (21 existing non-test keys on the public origin), and test records were restored after each run. Public Traditional Chinese phone inspection confirmed the pupil selector, one visible question, previous/next controls and no horizontal overflow. A real Enter-key check on P1 confirmed that native batch validation reveals the whole set and focuses the next unanswered field.

The initial 241-case local run passed 240 cases. The remaining pupil-switch fixture attempted to leave an unsaved P3 draft and encountered the existing warning. The fixture now saves the answer before switching; its exact rerun passed. This was not a change to the warning or the pupil-switch contract.

Actual pupil usability, physical/print trials, assistive-technology listening and independent language review remain pending. Print coverage is checked in the source; a physical print trial is not claimed. The next pupil trial should observe whether children find the answer, move between questions, recognize their pupil and difficulty, and recover the full set without adult prompting.

## Next unfinished work

Review P4–P6 navigation and reading load using the same principles, while retaining their required multi-part reasoning and original-evidence fields. Use actual pupil feedback to revise this P1–P3 layout when available. No new curriculum topic or automatic readiness rule is introduced here.
