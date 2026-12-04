# Buddy stars are cumulative; outfit unlocks are permanent

4 December 2026. Runtime commit: `df0b7d66c7ced008e336ba7a73e6e5f33f2ddc63`.

Stars now show the total earned by the current pupil. Unlocking or wearing an outfit never deducts stars. Each outfit's existing 2–5 star number is the required total, not a price; reaching five stars makes all 48 current looks eligible. Pupils can unlock and wear any eligible look, and keep previously unlocked looks.

Existing stored credits, owned outfits and the equipped outfit are retained. Previously spent stars are included in the displayed total again. No new stars are invented: the total comes from the existing earned credit IDs. Practice still grants one star per completed native set, once per set, and resetting native practice does not remove earned stars or unlocks.

The short English/Traditional Chinese rule says “Finish a set: +1 ★. Stars stay.” Locked cards show their unlock requirement; owned cards say “Unlocked”. The learning route and outfit grid remain unchanged.

## Saved records

The same browser key accepts legacy format 1 and new format 2. Loading an old record leaves its raw bytes unchanged; the next successful write uses format 2. Old cached spending clients reject format 2 rather than dropping newer unlocks whose combined former prices exceed the star total. Unsupported/corrupt data is preserved, and blocked/failed saving remains explicit. Pupil slots stay separate. Native lessons, questions, answers, marking, badges and progress records are unchanged.

## Validation

- 39 store/integration gates and six source guards passed. Eight historical wardrobe fixtures, in both formats, retain full earned totals, ownership and equipped outfits. Five stars can unlock all current looks and survive reloads and a native-progress reset. Failed saving, stale instances, isolation, corrupted records and repeated completion are covered. An initial new test assumed a fixed unlock order; it was corrected to compare the retained IDs without depending on order. The original assertion is retained in the evidence.
- 25 local and 25 public browser cases cover native P1–P6 earning, all looks for each buddy in both languages, crossing the four-to-five-star threshold, historical totals, reloads, widths 320/360/1024, Close/Escape, test opt-in, blocked saving and five entry surfaces. The first public sweep had readiness failures for native P1 and P2; both exact retries passed on unchanged runtime. Their cause is not established. Originals and retries are retained. Normal records remain unchanged and local/session test records are restored.
- All 48 outfit objects and 325 other root scripts are unchanged. All styles, other public pages and 85 activity sheets are identical. Eighteen entry pages only refresh the store/interface cache tags.
- Runtime Pages deployment succeeded. All 23 runtime repository/public files and eight versioned assets matched, with repository metadata pinned to the commit. Final documents are deployed and checked separately.

The local preview uses opt-in test records: five stars remain five after unlocking scarf and panda. Preview test records were restored. The same runtime passed the public checks above. Pupil trials, independent language/accessibility review, screen-reader listening and physical-device/print certification remain pending.
