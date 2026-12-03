# Softer learning buddies

4 December 2026. Runtime commit: `dc253d124b57d90bafc24fd4947f15d47b4c145c`.

Fox, Owl and Otter now have rounder silhouettes, larger eyes with little highlights, rosy cheeks, gentle smiles and small paws or feet. The fox has a softer cream muzzle, the owl has a lavender body and cream face, and the otter has warm cinnamon colouring. Their identities and existing pupil slots are unchanged.

The artwork stays in the existing 96 × 96 SVG frame, with eyes, hats and neck accessories aligned to the current wardrobe. All twelve looks still work for all three buddies. The same illustrations appear in small pupil controls, the wardrobe and the badge portrait. No animation, text or navigation was added.

## Preserved behavior

Only the three animal drawing strings in learner-graphics.js changed. Its other illustrations, rendering functions and avatar decoration hook are identical. All 326 other root scripts, existing CSS and print rules, other public pages and 85 activity sheets remain unchanged. Twenty-seven public HTML entry pages receive the new graphics cache tag; four existing test pages update that tag too.

The outfit catalog, prices, earning rules, wallet, equipped looks, badges, questions, marking and saved work remain unchanged. No stored records need migration.

## Review and checks

- The before/after review covers all three buddies at large and 24-pixel profile sizes.
- All 36 buddy/look combinations were visually reviewed, and the browser parsed every SVG without an XML error.
- Seven source checks and 31 wallet/artwork/native-progress static gates passed.
- All 22 local browser scenarios passed in one sweep: native earning in all six years, purchasing and rewearing every outfit for all three buddies in both languages, reloads, profile isolation, narrow screens and review/badge entry points. Normal records were unchanged and test records were restored.

The runtime Pages deployment succeeded. All **22 public browser scenarios passed in one sweep**, with normal records unchanged and test records restored. All **33 runtime repository/public files and eight versioned assets** matched. The live before/after preview, including 24-pixel profile icons, was inspected. Final documentation is deployed and checked separately. The new appearance is a design change; pupil preference and motivation have not been measured. Pupil trials, independent accessibility review, screen-reader listening and physical-device testing remain pending.
