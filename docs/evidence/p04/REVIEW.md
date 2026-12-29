# P04 Family Farm review

Windows, Node 24.22.1 and npm 11.19.1. The production Vite build **0.1.0-742f6105f373** follows 23a8245547800912b3328b70fbfd02039cf3c6d6 on main. Schema 1, layout v2, WEB_BALANCE_V3, content 3.1.1 orchard-1. Separate my-farm-market and my-farm-market-preview databases. Earlier visual files for 2b1db3a4473f and f3754aeea3dd remain as historical evidence. After normalizing line endings for checkout, all 41 distribution files matched the previous build when accounting for the build identifier and generated script names. All results below use the revised source unless explicitly marked as development probes.

## Walkthrough and decisions

The player chooses between an earlier second plot and progress toward faster future planting. Only paid checkout earns the cash and advances discovery. A quote can become stale. Recheck the writer, revision, target, funds and pool on a draft, persist backup and current together and display the order on transaction completion. Neither UI animation nor customer count can move goods or add money.

1. Use `tests/e2e/family.spec.ts` on the root with seed [8,2,3,4]. Plant a free carrot, harvest four and stock three. At three paid units the wallet reads 120 against 150 for land.
2. Inspect [the first choice](742f6105f373/first-choice.png) and [confirmation](742f6105f373/fresh-quote.png). The sole outcome is Carrot 100/100. The ten-pack is 960 short. Pay 120 and see [one fragment](742f6105f373/duplicate.png), no immediate speed change, then freely replant at zero. Receipt four still cannot fund land. Receipt seven can. The paired simulation buys at four by saving. Both paths leave ten coins after purchase.
3. Cancel a move, then confirm it. Compare cycle and ownership in IndexedDB. Build the orchard. With `tests/fixtures/p04.ts`, 60 historical sales and 400 units, expand storage, pack and replace the field, upgrade the stall and claim the Apple pack. Pin Apple, buy one supply, reach T3 and stock three. [Commerce trace](742f6105f373/commerce.json) records inputs and camera. Two sales at 160 took the wallet from 550 to 870 and left one displayed apple.
4. Import fullFarm with seed [92,7,13,2026], twelve occupied gardens and T3. Try an occupied move. Cancel, inspect all six [pin actions](742f6105f373/last-product.png) and open ten with the keyboard. The weights 100/100/100/60/30 cover 390 outcomes. The order spent 1,080 once, reached cursor 22 and ended with a Rare Apple. Compare the durable list on reload. Skip another order and use reduced motion for a third.
5. The separate `tools/qa/family-smoke.mjs` interrupts the first reveal during animation, resumes the same ten, acknowledges, downloads and parses the real export, imports it in the empty preview and buys a single there. [Local run](742f6105f373/transfer.json) preserved the release sequence at one while preview reached two. The synthetic farm uses the wall clock so previous checkout prices can differ across five-minute boundaries.

## Task evidence

### P04.01

Both authored variants reached 12 through explicit links. The store has its own lot. A thirteenth purchase was rejected in Family. Different legal Mixed targets had the same ordinal quote. MAP-BEDS-01 and §11.6 checked full occupancy and projected 36-bed routes. [Desktop capture](742f6105f373/overview.png) — Fit at 111% separates twelve beds, public paths, the store and river.

### P04.02

Sale seven funded the 150-coin purchase after a chest and left 10. A stale wallet and a repeated click could not buy another plot. CMD-02 and MAP-BEDS-01 preserved ownership and the connected frontier. [Desktop capture](742f6105f373/stocked.png) — The next plot costs 300 and the preview leaves 250 of 550 coins.

### P04.03

An active field moved to Garden 2 with the same cycle. Packing and replacing the empty field retained entity:1. Running and pending crops refused packing. A packed building must be reused before new construction of that type. BUILD-01/03 preserved the ID, level, RNG and wallet on reload. [Desktop capture](742f6105f373/placement.png) — A cyan six-by-six footprint identifies the south entrance and the 10-coin balance.

### P04.04

The preview rejected overlap and permitted the open bed. Obstructing the last approach invalidated the layout. Repeated preview and cancellation left placements, receipts and coins unchanged. BUILD-01 and MAP-BEDS-01 covered off-grid, footprint and path errors. [Desktop capture](742f6105f373/blocked.png) — The red entrance and explicit occupied message accompany a disabled confirmation and active Cancel.

### P04.05

Store identity, stock, policy and fractional service survived both upgrades. Even a funded Family farm cannot buy Tier 4. A full shelf retained every item after upgrade. INV-01 reconciled stock and integer payments. Tier changes require sales and funds. [Desktop capture](742f6105f373/tier-two.png) — The green canopy, two shelf fixtures and 30-unit action distinguish the wooden stall.

### P04.06

Apple fruit restarted once with new work after collection. A growing cycle kept its snapshot. Wheat remained ineligible without the restaurant. Replacing a tree required confirmation. FARM-01 and CHEST-03 checked real harvest mastery, exact pool intervals and fruit work. [Desktop capture](742f6105f373/orchard-preview.png) — The apple silhouette identifies the orchard and the free quote leaves 1,750.

### P04.07

The 120-coin chest guaranteed Carrot and earned 1/2 toward level two. A ten-pack cost 1,080 and produced ten ordered rows. Abort, quota, conflicts and stale writers preserved prior state. Replay after 513 commands, Skip and reload produced no new debit or grant. CMD-02, CHEST-02/03/04 and §11.6 covered discovery at twelve further paid units, expiry, exact RNG and presentation. [Desktop capture](742f6105f373/rare-compact.png) — All ten cards, green level jumps, patterned Rare Apple badge and Close focus fit at 1024×768.

### P04.08

Checkout at 295 s retained the 40-coin price while the next checkout at 300 s used the new card. Packing or unlocking mid-period did not reroll demand. Edited factors and conflicting current receipts were rejected. SHOP-02 and bulk versus fine settlement retained the prior price, revenue and inventory. [Desktop capture](742f6105f373/apple-sale.png) — The last sale isolates Apple, quality, demand and 160 paid from lifetime revenue.

### P04.09

Pin Apple survived reload. Three on shelf became one with two payments. Reserved and locked stock alone could not be displayed. INV-02 checked protected quantities, rotation and price priority in the enabled store. [Desktop capture](742f6105f373/restock.png) — The compact panel shows three free apples, 403/800 capacity and the focused quantity control.

### P04.10

An upgrade raised storage from 400 to 800 for 500 coins. With 400 already stored, four stayed pending until space returned and were collected once. INV-03 checked partial fruit transfers, invalid upgrade quotes and full storage. [Desktop capture](742f6105f373/full-storage.png) — The warning offers restocking and collection, with a 1,900-coin upgrade remainder.

### P04.11

The HUD and query updated after spending. The first purchase choice explicitly names the alternative. A 120-coin order reduced 160 to 40 and disabled the 150-coin plot purchase. UI-08 checked the recovery action and exact shortfalls. [Desktop capture](742f6105f373/store.png) — Tier 2 shows 7/8 paid units and a 190-coin shortfall.

### P04.12

The three-item P03 shelf yielded one payment and two remaining. Migration retained the prior backup and farm identity. Two pre-upgrade offline carrots paid 80 across a rotation. Corrupt claims, refunded spending and contradictory batch data were rejected. SAVE-06 and CHEST-01/02 covered prior formats, read-only ownership, export, import, writer loss and reload. [Desktop capture](742f6105f373/rare.png) — The saved ten-card result identifies the original payment and 12,650 remaining.

## Inspection and limits

Three read-only AI reviewers covered land, economy/save and visual quality. The lead replayed the release flows, opened both approved references and all 22 earlier captures, and sampled the corrected captures. The independent visual reviewer inspected all 22 final captures. Compared with ART_STYLE_MASTER and FARM_ENDGAME_REFERENCE, dark tree edges, warm lamps, striped roofs, crisp crop silhouettes and the turquoise river carry across. Family has wider grassy gaps and fewer buildings. The red T3 roof is wider than T2. [Stocked](742f6105f373/stocked.png) shows apples, queue and a low shelf. Both clear and occupied placement previews pair color with entrance text. Long lists scroll above Close. The [initial market](742f6105f373/market.png) shows fully loaded icons. Scrolling exposes all six actions.

Desktop PC, day, clear, Medium, DPR 1, keyboard and mouse, Chromium 161, 1024×768, 1366×768 and 1920×1080. See the adjacent JSON files and commerce trace for map, camera and dimensions. Fit settled at 111% in the wide overview. After resizing, the compact result settled at 76% with offset (18, 16). [Raising](742f6105f373/raising.png), [stagger](742f6105f373/stagger.png), [settled](742f6105f373/rare.png) and [timings](742f6105f373/timing.json) show the latch, lifted lid, five cards with a sixth fading in and ten final cards. The timeline spans 12,008–13,328 ms with one 360 ms crest and 12 motes. [Reduced motion](742f6105f373/reduced.png) is a different paid order. Restored history checks the original order. Sound toggling and the crest target guard were checked. No listening test, human playtest or continuous video review.

The independent development route probe reached 2,756 destinations once each across two variants and three tiers. Each variant had 517 reachable ownership sets and 1,888 frontier transitions. For 200 validations after 20 warmups, p95 was 0.6034 ms for Family and 1.2764 ms for the Mixed projection. These were CPU probes on the unchanged land module. A real 12-bed [SwiftShader drag](742f6105f373/drag.json) had 50.1 ms p95. On [headless Chrome 159 with RTX 5070 Ti D3D11](742f6105f373/hardware.json), eight 40-step drags and four occupied previews reached 7.1 ms p95 and 7.4 ms maximum over 386 intervals. Short samples cover this machine only.

Runtime regressions are in `tests/sim/land.test.ts`, `tests/sim/economy.test.ts` and `tests/integration/chest.test.ts`. The reviewers found edited demand, supply, spending, batch and migration histories. Rechecking the locked pool, fee floor, retained receipts and consecutive rolls rejects them. Legacy offline settlement precedes new discovery baselines. IndexedDB fault injection uses fake-indexeddb in integration and real Chromium for profile faults. [Negative gates](742f6105f373/negative.json) recorded eight positive controls and six intentional rejections.

Run npm run build, npm run lint, npm test, npm run test:content, npm run test:negative, npm run docs:check, npm run test:docs and node --test tools/qa/*.test.mjs. Use npm run test:e2e with FAMILY_EVIDENCE set to a new, pre-created folder name under docs/evidence/p04. The complete one-worker [browser log](742f6105f373/browser.txt) covers 42 tests. Run node --import tsx tools/qa/family-smoke.mjs with the built base URL. No later staff, automation, expansion, restaurant, event or export-business behavior is certified here. Use the full publication path for the root.
