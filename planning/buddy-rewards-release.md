# Buddy stars and new looks

4 December 2026. Runtime commit: `228d9fcd266d0e22e47df8dcc292330228693098`.

## Pupil experience

The learning buddy now earns **one star for a completed guided set**. Try together, Easy, Normal and Difficult each count once per lesson, using the lesson's existing completion rule. A short message appears after saving. Repeating a completed set does not earn another star. Existing saved guided practice counts silently when the wallet first reads it.

**My buddy** on the home page opens an optional dress-up panel. The same panel is in lesson More controls and on My badges. Learning still follows Start/Continue → native lesson → Next; no reward dialog opens automatically. My badges remains available inside the panel.

Each Fox, Owl and Otter has separate stars and looks across P1–P6. The original Everyday look is free. Rainbow scarf and Bright glasses cost 2 stars each; Explorer hat and Star crown cost 3 each; Space buddy costs 5. Unlocking equips the look, and wearing an owned look is free. The small profile portrait updates too. English and Chinese use the same rules and pictures.

## Record contract

The new wallet is separate from native answers and badges. Completed-set credit IDs are validated against four sets in each of 468 lessons: 1,872 possible credits per buddy. Credits are retained if a native set is later reset or revisited. Purchases read the latest wallet before spending; insufficient balance and failed saving cannot create a purchased look or negative balance. Unreadable/future records remain on disk without replacement.

This is cosmetic browser-local currency, not a secure or transferable account balance. It has no real-money value. Standalone banks, review tasks and adult notes do not earn stars in this first version. Stars do not change marks, marking rules or mastery evidence.

The eighteen pupil-facing entry pages share four new files. The only existing runtime edits are an optional reward hook in badges-ui and avatar decoration in learner-graphics. Source comparison preserved all 322 other root scripts, existing styles and print rules, other public pages and 85 activity sheets. Existing profile numbers, native storage keys, questions, models and badge rules remain unchanged.

## Validation

- **80 static/source gates:** 27 wallet/graphics/integration checks, 11 original badge checks, 35 six-year badge checks, and 7 source-preservation gates.
- **18 distinct local browser scenarios:** real native set completion in P1–P6; purchases, exact spending, free reuse, reloads and profile isolation in both languages; widths 320/360/1024; blocked saving; explicit test opt-in; and five review/bank/badge surfaces.
- Native earning tests use actual forms and native saved completion. Wardrobe tests use an explicitly labelled twenty-star test fixture. Both local and session test data are restored, and normal records are checked unchanged.
- Original failures and exact reruns are retained in the evidence. Initial Escape-focus and missing badge-page-entry defects were fixed. Later page-readiness timeouts passed unchanged exact reruns; their cause was not proven.
- Two inherited static test fixtures also failed on the unchanged baseline: one pinned obsolete cache query strings, and one executed a DOM-only script in a headless data VM. Their fixtures now test script identity/order and exclude UI boot modules, while preserving the badge assertions.

The runtime Pages deployment succeeded. All **29 repository/public runtime files and eight exact versioned assets** matched the pushed source. All **18 public browser scenarios passed in one sweep**, with normal records unchanged and test records restored. The final documentation is deployed and checked separately. The live 360-pixel phone wardrobe was inspected with an explicit test fixture, and that fixture was restored afterwards.

## Remaining review

Pupil trials should check whether the buddy encourages returning to learning, whether earning and spending are understood, and whether the optional panel is easy to close. Independent language/accessibility review, full screen-reader listening and physical-device/print certification remain pending. No improvement in motivation has yet been measured.
