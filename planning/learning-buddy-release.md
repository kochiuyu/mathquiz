# Learning buddy wording

3 December 2026. [Open MathQuiz](../index.html).

The pupil profile control is now **Learning buddy / 學習伙伴** on the home page, P1–P6 lessons and reviews, inquiry and badges. Native select accessibility names use the same wording. Fox, Owl and Otter keep their existing names and profile values.

The adult note says that each buddy keeps separate work and asks pupils to use the same buddy next time. Badge storage/reset copy uses the new term too. Selecting a different buddy still selects a different saved pupil profile; it is not a cosmetic mascot change or a difficulty choice.

Internal profile IDs, learner URL parameters, storage keys, bookmarks, saved answers, badge criteria and earned dates are unchanged. The implementation changes three shared UI builders and version references in 18 public pages. No question data or CSS changed.

Source comparison confirmed only the declared wording/accessibility edits. Thirteen local page/language combinations passed label and option-value checks, covering all six lesson years, home, sampled reviews, inquiry and both badge languages. Home selection of Otter retained profile value 2. The badge selection also navigated to profile 2; the browser helper reported a stale node after that navigation, so its URL was read before proceeding.

Public file, label and deployment checks are recorded in the completion handoff. A pupil trial is still needed to find out whether the friendlier term helps engagement; no improvement in motivation is claimed as an observed result.
