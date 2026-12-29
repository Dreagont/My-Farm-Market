# P03 · First retail loop

One-writer self-review. WEB_BALANCE_V3 3.1.1 orchard-1, schema 1, Family layout v2. Baseline 0d8c2ab, P02 tag peeled to dea3218. No root cutover.

## P03.01 · Starter contract

Build 0.1.0-5bfd00745693, npm test 74 passed, production build including prebuild content validation passed. The strict catalog uses starting.starterChest and starting.storeTier. CF-P03.01 identified carrot/cycleSeconds at zero, a raw name for wood_crate and nonzero sowing cost. The crop and book both resolve to Carrot. CHEST-01 foundation tests replayed seed [1,2,3,4], retained zero coins across replant and kept the old paid cycle at 150000000 work quanta.

## P03.02–05 · Field and save invariants

The F00_NEW seed [1,2,3,4] starts at UTC 0. Tests in tests/sim/loop.test.ts passed alongside the foundation, import and ownership regressions (78 tests). Confirmation targets a live cycle. Cancelling at 5500 ms leaves the stream, book, inventory, XP and money alone. A stale confirmation cannot remove the next planting. Test duplicate increments simulate future unlock inputs only. A level 2 cycle keeps 14.4 s through reload, then level 6 uses 12 s. Mastery changes only on Harvest. The previous book shape infers the current level on read, previous paid cycles infer level 1.

The unmodified clock produced one ripe boundary at 15000 ms at all three frame partitions. A full 400-unit warehouse fixture refused collection until ten slots were freed by stocking. Retrying the harvest with a second command ID against that cycle did not advance the stream or XP. Pending output survived reload and repeated collection preserved conservation. This tests the shared command boundary. The actual Harvester remains due at P07.

## P03.06 · Inventory

At build 0.1.0-57690a943f34 the production preview recorded an unmodified F00 run with seed [1290550231,3592377784,2465063653,814590350]. Mouse creation, Enter to plant, Escape to keep growing, mouse harvest and quantity 3 by keyboard. At 21.102 s (1366×768) and 21.872 s (1024×768), the Inventory panel showed 4/400, 12 mastery XP, level 1 and zero coins. Quantity 11 disabled transfer. Both captures inspected at DPR 1, Medium, orchard, vi-VN. The cyan focus border was entirely visible. Stock at 22.739 s left one available. A first payment appeared at 27.024 s. The starting camera clipped the stall roof, so the sale projection needs a dedicated way to watch the stall. Runtime suite 79 passed, including CF-P03.06 and conservation with reserved, locked and escrow stacks.

## P03.07 · Base service

0.1.0-3b341dd7f968. Production build and 81 runtime tests passed. The online fixture at UTC 0 had four free, zero on shelf and no production. At 300 s all four were still free. StockShelf moved four, remainder zero. At 304999 ms, 49990000 Q carried over a reload. The first 40 came at 305000 ms. The next three receipts paid at 310000, 315000 and 320000 ms even in one advance. All 160 reconciled. SHOP-02 repeated with three stocked, two remaining. F41 aborted a successful put before transaction completion, compared all current and backup records, then changed writer, committed once, refreshed and repeated the identical timestamp. No extra unit or coin.

The base catalog has a single owner-run service rate. Demand and checkout coincide. The scheduler integrates by lot and reconstructs only the last 16 paid unit receipts from exact crossing times. The starter has one sellable SKU, so the sold counter is also the lifetime Carrot count. Older profiles retain their totals without fabricating historical receipts. Later throughput, SKU rotation, demand periods and checkout upgrades belong to the corresponding content phases.

## P03.08–12 · Checkout and recovery

Build 0.1.0-7ba1aa50393c. Production Vite artifact with Chromium 156.0.8078.79, Medium, DPR 1, vi-VN, 1366×768 then 1024×768. The final inventory images replace the earlier P03.06 pair from the same controls. Actual F00_NEW [2740469428,2975871687,2837723373,653840353], willow. Run P03_CAPTURE=docs/evidence/p03 node tools/qa/loop-smoke.mjs against npm run preview. The capture flag is optional. It overwrites the named images and traces.

1. New Farm, name Willow & Pine, confirm. Zero coins, permanent Carrot and an empty Vegetable Stand.
2. Focus Plant, Enter, open cancellation and Escape. Sprouts replace soil, then larger leaves, then distinct orange roots. Ready visible at 25.669 s from New Farm. Harvest unavailable until the full 15 seconds after planting.
3. Click Harvest. Four free, 12 mastery XP and unchanged seed level 1. Watch stall centers the striped roof and till. Inventory rejects 11, accepts 3. Resize. Cyan quantity focus, wallet, all ten slots and footer controls fit.
4. Wait for a real service window to see the whole approach. Enter to stock. At 34.422 s one free, three shelf, zero paid. Customers approach, browse, walk and wait. Only the first committed payment supplies a carrot to the departing shopper.
5. At 39.725 s one sold, two shelf, one free, 40 coins, receipt retail:1, next goal Plot 2 for 150. No forced seed, time or reward. The previous orchard run [509455933,1485984013,2090113453,3189273916] showed a legitimate 2× lot and 80 coins instead at 27.918 s.
6. Reload and Continue at 47.586 s. Same receipt, shelf and wallet visible under the read-only lease warning. The separate writer test waits for ownership and reconciles subsequent elapsed service.

Inspected all eleven images including checkout at native size. The till is clear after shifting the lamp. Queue sizes are pool ceilings, with at most four waiting and one departing shopper in the starter view. The customers reuse tinted walk and carry poses. This is interim P03 art. The movement trace in p03/motion.json records animation-frame browser time in ms, frame interval, stage, phase, receipt ID, basket SKU and visible count. The trace includes all seven phases from idle through leave. Frame p95 was 350 ms with captures on virtualized SwiftShader, well over the hardware target. No hardware or independent art acceptance implied. p03/ledger.json records durable snapshots and live stage separately. An autosave can still be Growing while the view is Ready. Harvest checks current simulation work before commit.

The 85-test runtime run, typecheck, lint and targeted Playwright loop.spec passed. SHOP-03/SIM-01 compares full states across 18 matched 21 s traces at 30/60/120 partitions, 0/8/16 pools and FX on/off, including basket IDs when visible. These are simulated render schedules, not hardware frame rates. Four ordinary carrots yield 160. LOG-04 no-stock and CF-P03.09 wait five minutes at zero. CHEST-01 skips hints, discards a crop, plants again for free, reloads, harvests and plants free again. The browser test suppresses motion and FX, cycles the pool and verifies pre-catch-up and post-catch-up after stocking three. An initial expectation of exactly one payment after acquiring a 15 s lease was wrong. The corrected test also verifies the pre-Continue saved inventory and computes all expected payments from work and preserved fraction. SHOP-02 still checks exactly one durable sale before reload in isolation.

MAP-03 uses the T4 registry, two district projections and the retail domain only. Switches one millisecond either side of 1/2/3/4 seconds match one advance through 4001 ms. Four payments of 40 and 10000 Q remain. P17 owns actual Stage 2 profiles and migration. Rush (P05), later Harvester, automation and logistics, discovery and paid chests are outside this slice. No sound or independent art pass is claimed.

## P03.13 · Promotion rehearsal

Build 0.1.0-199fe0742c63, same schema and content. Compared with 0.1.0-7ba1aa50393c the only runtime change is entry selection. Unmarked preview retains the same label, URL, database, channel and device keys. No changes to simulation, art, scene, save format, or controls. Earlier loop captures remain applicable. The old root is byte-preserved in the checkout.

Run npm run build, then node tools/qa/promotion.mjs to create a disposable directory with the repository base inside. Only this copy has a release-marked index and demo.html. Roll back by restoring dist/index.html to the copy's My-Farm-Market/index.html. The normal build and upload still contain the original index. Actual cutover requires P16.12.

Run node tools/qa/smoke-promotion.mjs to rehearse in a fresh copy with loopback HTTP and Chromium. CF-P03.13 passed with [3439947659,3105873191,4035240828,3447399245]. Creating and exporting Đồi xanh from preview left the release DB absent. The staged root had no Continue, even with an opposing query parameter. Created Candidate separately. Import preview and Back kept its bytes unchanged. Confirmation moved the exported farm into my-farm-market, preserved Candidate in before_import, and left my-farm-market-preview unchanged. Demo link and rollback both showed 1,250 and the original canvas. Inspected candidate.png and confirm.png at 1366×768, DPR 1, vi-VN. The English actions, Unicode names, replacement warning and build footer fit. The staged label reads V3.

Direct Pages access from the local runner returned HTTP 403 from the network proxy. The existing Pages job checks the artifact build and demo, profile and world in fresh browsers. An additional read-only live run of the same keyboard/mouse checkout harness follows those checks, without changing publication permissions or settings.

## Final artifact cross-checks

The production build, typecheck, module boundaries, lint, 85 runtime tests, catalog, nine deterministic economy scenarios, layouts, atlas check and repack, 79 validator tests, tag regression and local disposable-copy negative gates passed. Local Node 24.22.3 and npm 11.19.1. CI installs the pinned toolchain.

For SHOP-03 run node --import tsx tools/qa/smoke-customers.mjs against npm run preview. Three fresh Chromium contexts each imported the same legal early-store state built from F00_NEW [1,2,3,4] by Plant at 0 and Harvest at 15000 ms. Each used Watch stall, turned off effects and selected an actual pool cap of 0, 8 or 16 via Settings, then stocked four ordinary carrots. No test clock. All four payments settled at five-second intervals following each run's own remaining fraction. Each ended at 160 coins, no inventory and receipt IDs retail:1 through retail:4. Each full export matched a headless replay of its own stock timestamp and elapsed work after aligning technical save revisions. See p03/customers.json for observed counts and times. The matched-time comparison remains the separate 18-way test.

The full Playwright run on this production build passed 35/35 in 11.8 minutes. A targeted repeat passed UI-03 using the real quantity editor and the text fixture. Local smoke-profile.mjs checked legacy cash 1,250, Unicode name, preview reload and world-smoke.mjs including keyboard focus, camera selection and Plant. Running loop-smoke.mjs on the same artifact without image capture reached the first 40-coin payment at 27.427 s from New Farm and a consistent reload at 31.787 s. See p03/production.json. These are elapsed observations of separate fresh playthroughs, not a pacing median.

## Accepted preview

Main b6dae0624c7a832072f02ee13ef3fa70a4ba891e advanced from 0d8c2ab with the legacy index unchanged. [CI 52526281508](https://github.com/Dreagont/My-Farm-Market/actions/runs/52526281508) and [Pages 52527441238](https://github.com/Dreagont/My-Farm-Market/actions/runs/52527441238) passed. The [live smoke job](https://github.com/Dreagont/My-Farm-Market/actions/runs/52527441238/job/162512278639) verified the matching artifact, original root, preview, Unicode profile, world command, fresh checkout and reload.

The [published preview](https://dreagont.github.io/My-Farm-Market/preview/) returned 0.1.0-199fe0742c63. The decoded Chromium 161.0.8219.4 job trace is in p03/live.json. Seed [2509939742,781334973,2603189484,1447592460]. From New Farm, Ready at 16.436 s, Harvest at 16.507 s, three stocked at 21.044 s, first receipt at 26.431 s and reload at 29.326 s. One Carrot paid 40 with retail:1 showing the same basket, one free and two on shelf. No page or response errors. Hosted rAF p95 of 17 ms is one workflow observation, not a target-device measurement.

The historical walkthrough, final artifact and live captures are separate real runs. Review was by the single implementer. The P03.13 evidence update changes only documentation. The existing CI phase-tag job creates v3-p03 on the accepted main revision. P16 remains unstarted.
