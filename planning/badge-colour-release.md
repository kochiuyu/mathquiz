# Colourful badge artwork

3 December 2026 · [My badges](../progress.html?year=6)

All 45 P1–P6 badges now use larger enamel-style illustrations, six bright colour themes and three medal outlines. Related topics have coordinated colour variations, so nearby badges are easier to distinguish. Earned badges have a gold rim, two coloured ribbons and a small sparkle. Upcoming badges retain full-colour pictures with a simpler rim; the existing Earned / To try text remains.

The collection cards have soft matching colour washes and larger central pictures. Earned cards have a warm gold edge and status label. The badge notification uses the same artwork. Colours are decorative: the existing words and ribbon shapes distinguish earned badges without relying on colour alone. No animation, external image service or font was added.

This changes artwork and presentation only. All badge IDs, bilingual descriptions, award conditions, saved dates, reset waivers, source progress and pupil slots are preserved. Badge storage, page behavior and native lesson code are byte-identical. The source outside the seal renderer is identical to the preceding release. Nine entry points update only badge-asset versions; one existing static fixture follows those version changes.

Both existing static suites passed **46 gates**. All **90 artwork states**—45 badges, each upcoming and earned—were parsed and checked for decorative semantics and state-specific ribbons. All six palettes and three medal outlines render. All 90 drawings fit their SVG bounds. Six selected existing browser cases cover bilingual phone pages, all 29 P5–P6 topic awards, native saving/notifications, the desktop collection, blocked storage and reset confirmation. One local navigation timeout passed its exact rerun. Results and live review details are in the [evidence](badge-colour-evidence.json).

The [artwork review page](../tests/badge-colour.html) compares upcoming and earned designs without writing learning records. Actual collection and notification layouts were checked separately. Pupil feedback, independent language/accessibility review, screen-reader listening and physical printing remain pending.

**Next: observe whether pupils recognise and enjoy the revised badges**, while still finding the next learning action easily.
