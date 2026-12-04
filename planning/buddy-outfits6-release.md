# Six more buddy outfits: dragon to train conductor

4 December 2026. Runtime commit: `c320d0a65b15f264469324a4d0fa2d31caaa9432`.

The My buddy wardrobe now has forty-two looks: a free original and forty-one unlockable looks. Six additions fit Fox, Owl and Otter:

| Look | 中文 | Stars |
| --- | --- | --- |
| Little dragon | 小飛龍 | 5 |
| Sea sparkle | 海洋精靈 | 5 |
| Ice-cream swirl | 雪糕旋風 | 4 |
| Kind knight | 小小騎士 | 4 |
| Acorn friend | 橡果朋友 | 3 |
| Train conductor | 小車長 | 4 |

All thirty-six previous catalog objects retain their IDs, order, prices and artwork. Stars, ownership, equipped looks, pupil profiles and saved work are preserved without migration. Earning stays at one star per completed guided set, once per set; owned looks remain free to rewear. The existing optional grid and visible Close button display the additions with no new navigation.

## Validation

- 36 wallet/artwork/native-progress static gates and six source checks passed. An existing fully purchased thirty-six-look wardrobe retained its six-star balance and sunflower outfit; buying acorn for three stars left three.
- Nine focused local and nine public wardrobe/width cases passed on their first sweeps: buying and rewearing every look for all three buddies in both languages, exact spending, reloads, pupil isolation and widths 320/360/1024. Normal records remained unchanged and local/session test records were restored.
- All eighteen new buddy/outfit combinations were visually reviewed. All 126 SVG combinations parsed without XML errors locally and publicly. Existing animal and outfit artwork is identical.
- Only the catalog changes in production JavaScript. Eighteen entry pages update its cache tag. Wallet and panel logic, existing styles, all 326 other root scripts, questions, marking, badges, other public pages and 85 activity sheets are preserved.
- Runtime Pages deployment succeeded. All 21 runtime repository/public files and eight versioned assets matched, with repository hashes read through GitHub MCP at the exact commit. Final documents are deployed and checked separately.

Tests use test-only credits and opt-in test wallets. Browser checks focus on wardrobe behavior and layout; source comparison and static integration gates protect unchanged learning logic. The art preview reads no pupil or wallet records.

Pupil trials, independent language/accessibility review, screen-reader listening and physical-device/print certification remain pending. Motivation has not been measured.
