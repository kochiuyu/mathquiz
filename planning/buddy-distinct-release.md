# Clearer Fox and Otter identities

4 December 2026. Runtime commit: `330d022f3ed8cbb498bc60e1614e081f2178cc22`.

The brown buddy has always been labelled **Otter / 水獺**, but its previous face looked dog-like and too similar to Fox. Two drawings now have more distinct silhouettes and facial features:

| Buddy | Revised features |
| --- | --- |
| Fox / 狐狸 | Pointed ears, orange fur, fluffy white cheek tufts and a smaller triangular nose |
| Otter / 水獺 | Small round ears, darker brown fur, a broad muzzle, a wider nose, three clear whiskers on each side and brown paws |

The shiny eyes, small smiles and soft overall style remain. Owl is unchanged. The differences stay visible around existing hats and costumes and at the 24-pixel profile size.

## Preserved behavior

Only the Fox and Otter drawing strings in learner-graphics.js changed. All other illustrations and graphics functions, including the avatar-decoration hook, are identical. All 326 other root scripts, outfit artwork and prices, wallets, questions, marking, badges, profiles, saved work, existing CSS and print rules are preserved. No stored records need migration.

Twenty-seven public entry pages and five existing graphics review pages update the shared graphics cache tag. A new before/after review page reads no pupil or wallet records. The learning route and wardrobe controls stay the same.

## Validation

- Seven source checks and 32 wallet/artwork/native-progress static gates passed.
- All 54 buddy/look combinations were visually reviewed and parsed without an SVG XML error. The 36 changed Fox/Otter combinations fit the existing eighteen looks; Owl's eighteen combinations remain unchanged.
- Sixteen selected local wardrobe/surface browser scenarios passed in one sweep: buying and rewearing every look for all three buddies in both languages, reloads, profile isolation, widths 320/360/1024, unavailable saving, test opt-in and review/badge access. Normal records stayed unchanged and test records were restored.
- The comparison page initially had a faulty SVG replacement expression. This review-only defect was fixed with string slicing; an exact rerun rendered two comparison cards, four large SVGs and two small SVGs without XML errors. It was fixed before publication and did not affect production artwork or learning records.

The runtime Pages deployment succeeded. All **sixteen selected public browser scenarios were verified**: fifteen passed initially, and an exact rerun passed the remaining home-page load case without code changes. That initial document was incomplete before the buddy modules; its underlying cause is unproven. Normal records were unchanged and test records were restored in both runs. All **34 runtime repository/public files and eight versioned assets**, including the complete homepage, matched. The live before/after comparison and all 54 SVG combinations were checked. Final documentation is deployed and checked separately. The drawings are designed to be easier to distinguish, but pupil recognition has not been tested. Pupil feedback, independent accessibility review, screen-reader listening and physical-device testing remain pending.
