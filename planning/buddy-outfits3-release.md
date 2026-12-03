# Six more buddy outfits: butterfly to painter

4 December 2026. Runtime commit: `ba8df62010a62f20cacb77cfe0dae64e07abdd04`.

The optional My buddy wardrobe now has twenty-four looks: a free original and twenty-three unlockable looks. Six additions work for Fox, Owl and Otter:

| Look | 中文 | Stars |
| --- | --- | --- |
| Butterfly buddy | 蝴蝶伙伴 | 4 |
| Cosy pyjamas | 舒適睡衣 | 3 |
| Robot buddy | 機械伙伴 | 5 |
| Strawberry buddy | 士多啤梨伙伴 | 4 |
| Snow buddy | 冬日伙伴 | 4 |
| Little painter | 小畫家 | 3 |

All eighteen previous catalog objects are preserved, including IDs, order, artwork and prices. The clearer Fox/Otter faces and Owl are unchanged. Existing stars, ownership, equipped looks and pupil profiles need no migration. One completed guided set still earns one star once; rewearing an owned look remains free.

## Interface and records

The existing panel displays the additions in the same grid. Its sticky Close button remains available while scrolling. No new menus, filters, tabs or required steps were added.

Only the catalog changes in production JavaScript. Eighteen entry pages receive a new catalog cache tag. Wallet and wardrobe logic, animal drawings, native questions and marks, badges, all 326 other root scripts, existing styles, other public pages and 85 activity sheets are preserved.

## Validation

- 33 wallet/artwork/native-progress static gates and six source checks passed.
- An existing eighteen-look wardrobe retained its seven-star balance and equipped sailor before purchasing a new outfit; earlier saved-wardrobe compatibility checks also passed.
- All sixteen selected local wardrobe/surface scenarios were verified. Fourteen passed initially; two page-readiness timeouts on P2 inquiry and My badges passed exact reruns without code changes. Their underlying cause is unproven. Normal records stayed unchanged and test records were restored in both runs.
- The six purchase cases buy and rewear every outfit for every buddy in both languages, then check reloads and pupil isolation. Other cases cover widths 320/360/1024, unavailable saving, test opt-in and review/badge access.
- All eighteen new buddy/outfit combinations were visually reviewed. All 72 SVG combinations parsed without XML errors. The previous 54 combinations retain identical animal and outfit artwork.
- Purchasing checks use test-only credit fixtures. Art previews read no pupil or wallet records.

The runtime Pages deployment succeeded. All **sixteen selected public scenarios were verified**: fourteen passed initially, and two page-readiness cases passed exact unchanged-code reruns. The initial Fox case received an incomplete homepage before the buddy modules; P2 inquiry did not bind its opener in time. Their underlying causes are unproven. Normal records were unchanged and test records were restored in the initial run and rerun. All **21 runtime repository/public files and eight versioned assets** matched. The live preview showed all eighteen new combinations; all 72 SVGs parsed without XML errors. Final documentation is deployed and checked separately. Pupil trials, independent language/accessibility review, screen-reader listening and physical-device/print certification remain pending. Motivation has not been measured.
