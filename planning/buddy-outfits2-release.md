# Six more outfits for the softer buddies

4 December 2026. Runtime commit: `ea1c3af4034c552e2a3772f3bb453297b6a7dac7`.

The optional My buddy wardrobe now has eighteen looks: a free original and seventeen unlockable looks. Six additions work for Fox, Owl and Otter:

| Look | 中文 | Stars |
| --- | --- | --- |
| Flower gardener | 花園小園丁 | 3 |
| Bumblebee | 小蜜蜂 | 4 |
| Little dinosaur | 小恐龍 | 5 |
| Party star | 派對小明星 | 3 |
| Music buddy | 音樂伙伴 | 4 |
| Ocean sailor | 海洋小水手 | 4 |

The softer faces and all twelve previous catalog objects are preserved, including their IDs, order, prices and artwork. Existing balances, owned outfits and equipped looks need no migration. Earning remains one star per completed guided set, once per set. Rewearing an owned outfit remains free.

## Interface and records

The same optional panel displays the new looks. Its Close button stays visible while scrolling, including on narrow screens. No filters, tabs, required steps or other navigation were added.

Only the catalog changes in production JavaScript. Eighteen pupil entry pages receive a new catalog cache tag. The wallet, wardrobe behavior, existing styles, cute animal drawings, all 326 other root scripts, native questions, marks, badges, saved records, other public pages and 85 activity sheets are preserved.

## Checks

- 32 static wallet/artwork/native-progress gates and six source checks passed.
- Compatibility checks load a previously purchased twelve-look wardrobe: all owned looks, its six-star balance and equipped hero remain intact before buying a new outfit.
- All 22 local browser scenarios passed in one sweep: actual native earning in P1–P6; buying and rewearing every outfit for all three buddies in both languages; reloads; profile isolation; widths 320/360/1024; unavailable saving; test opt-in; and review/badge access. Normal records stayed unchanged and test records were restored.
- The eighteen new buddy/outfit combinations were visually reviewed. All 54 combinations parsed without an SVG XML error. The original 36 combinations use identical animal and outfit artwork.
- Purchasing checks use an explicit test-only credit fixture, separate from the real native-earning checks. Artwork previews read no pupil or wallet records.

The runtime Pages deployment succeeded. All **22 public browser scenarios passed in one sweep**, with normal records unchanged and test records restored. All **21 runtime repository/public files and eight versioned assets** matched. The live preview showed all eighteen new buddy/outfit combinations; all 54 SVGs parsed without error. Final documentation is deployed and checked separately. Pupil trials, independent accessibility/language review, screen-reader listening and physical-device testing remain pending. Motivation has not been measured.
