# Six more buddy outfits

4 December 2026. Runtime commit: `7fb12f4511374c63489928c321cae31a2d364394`.

The optional My buddy wardrobe now has twelve looks: the free Everyday look and eleven unlockable looks. Six additions work for all three buddies:

| Look | 中文 | Stars |
| --- | --- | --- |
| Sunny raincoat | 晴天雨衣 | 3 |
| Little chef | 小廚師 | 3 |
| Clever detective | 小偵探 | 4 |
| Treasure captain | 尋寶船長 | 4 |
| Star wizard | 星光魔法師 | 5 |
| Rainbow hero | 彩虹小英雄 | 4 |

All original IDs, artwork, prices and catalog order remain intact. Existing owned looks, equipped outfits and balances are preserved without migration. The earning rule remains one star per completed guided set, once per set. Rewearing an owned look remains free. Each Fox, Owl and Otter keeps separate saved work and its own wardrobe.

## Implementation and checks

Only the reward catalog changes in production JavaScript. Eighteen pupil entry pages receive a new catalog cache tag. Wallet logic, wardrobe behavior, native questions, markers, badges, saved records and existing styles are unchanged. The shared panel keeps the same optional entry and sticky Close button; no extra navigation was added.

- 31 wallet, artwork and native-progress static gates passed, including an old fully purchased wallet, exact total spending for every outfit and free rewearing.
- Six source checks passed. All 326 other root scripts, existing CSS, other public pages and 85 activity sheets were preserved. Original catalog objects are identical.
- 22 local browser scenarios passed in one sweep. They include native star earning in P1–P6, buying every look for every buddy in both languages, reloads, profile isolation, widths 320/360/1024, blocked saving, test opt-in and review/badge access. Normal records stayed unchanged and test records were restored.
- All 36 buddy/look combinations were visually reviewed. The six new looks are illustrated in the attached art preview, without reading or writing pupil records.

The runtime Pages deployment succeeded. All **22 public browser scenarios passed in one sweep**, with normal records unchanged and test records restored. All **23 runtime repository/public files and eight exact versioned assets** matched. The live art preview was inspected after deployment. Final documentation is deployed and checked separately. Pupil trials and independent language/accessibility review remain pending; the new outfits have not been evaluated for motivation.
