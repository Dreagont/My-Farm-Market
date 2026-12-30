# V3 phase status

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

139/268 VERIFIED hoặc DEPLOYED. Tiếp theo P17 (review và đóng phase)

| Phase | State | Verified tasks | Gate | Live |
|---|---|---|---|---|
| [P00](phases/P00/OVERVIEW.md) | DEPLOYED | 12/12 | [ACCEPTANCE](phases/P00/ACCEPTANCE.md) | https://dreagont.github.io/My-Farm-Market/preview/ |
| [P01](phases/P01/OVERVIEW.md) | DEPLOYED | 14/14 | [ACCEPTANCE](phases/P01/ACCEPTANCE.md) | https://dreagont.github.io/My-Farm-Market/preview/ |
| [P15](phases/P15/OVERVIEW.md) | DEPLOYED | 12/12 | [ACCEPTANCE](phases/P15/ACCEPTANCE.md) | https://dreagont.github.io/My-Farm-Market/preview/ |
| [P02](phases/P02/OVERVIEW.md) | DEPLOYED | 12/12 | [ACCEPTANCE](phases/P02/ACCEPTANCE.md) | https://dreagont.github.io/My-Farm-Market/preview/ |
| [P03](phases/P03/OVERVIEW.md) | DEPLOYED | 13/13 | [ACCEPTANCE](phases/P03/ACCEPTANCE.md) | https://dreagont.github.io/My-Farm-Market/preview/ |
| [P16](phases/P16/OVERVIEW.md) | DEPLOYED | 12/12 | [ACCEPTANCE](phases/P16/ACCEPTANCE.md) | https://dreagont.github.io/My-Farm-Market/ |
| [P04](phases/P04/OVERVIEW.md) | DEPLOYED | 12/12 | [ACCEPTANCE](phases/P04/ACCEPTANCE.md) | https://dreagont.github.io/My-Farm-Market/ |
| [P05](phases/P05/OVERVIEW.md) | DEPLOYED | 12/12 | [ACCEPTANCE](phases/P05/ACCEPTANCE.md) | https://dreagont.github.io/My-Farm-Market/ |
| [P06](phases/P06/OVERVIEW.md) | DEPLOYED | 12/12 | [ACCEPTANCE](phases/P06/ACCEPTANCE.md) | https://dreagont.github.io/My-Farm-Market/ |
| [P07](phases/P07/OVERVIEW.md) | DEPLOYED | 16/16 | [ACCEPTANCE](phases/P07/ACCEPTANCE.md) | https://dreagont.github.io/My-Farm-Market/ |
| [P17](phases/P17/OVERVIEW.md) | IN_REVIEW | 12/12 | [ACCEPTANCE](phases/P17/ACCEPTANCE.md) | Not verified live |
| [P08](phases/P08/OVERVIEW.md) | PLANNED | 0/16 | [ACCEPTANCE](phases/P08/ACCEPTANCE.md) | Not verified live |
| [P09](phases/P09/OVERVIEW.md) | PLANNED | 0/16 | [ACCEPTANCE](phases/P09/ACCEPTANCE.md) | Not verified live |
| [P18](phases/P18/OVERVIEW.md) | PLANNED | 0/12 | [ACCEPTANCE](phases/P18/ACCEPTANCE.md) | Not verified live |
| [P10](phases/P10/OVERVIEW.md) | PLANNED | 0/16 | [ACCEPTANCE](phases/P10/ACCEPTANCE.md) | Not verified live |
| [P11](phases/P11/OVERVIEW.md) | PLANNED | 0/15 | [ACCEPTANCE](phases/P11/ACCEPTANCE.md) | Not verified live |
| [P12](phases/P12/OVERVIEW.md) | PLANNED | 0/13 | [ACCEPTANCE](phases/P12/ACCEPTANCE.md) | Not verified live |
| [P19](phases/P19/OVERVIEW.md) | PLANNED | 0/12 | [ACCEPTANCE](phases/P19/ACCEPTANCE.md) | Not verified live |
| [P13](phases/P13/OVERVIEW.md) | PLANNED | 0/14 | [ACCEPTANCE](phases/P13/ACCEPTANCE.md) | Not verified live |
| [P14](phases/P14/OVERVIEW.md) | PLANNED | 0/15 | [ACCEPTANCE](phases/P14/ACCEPTANCE.md) | Not verified live |

## P00

- build — 0.1.0-e61820297646
- utc — 2026-12-29T08:40:31.615456Z
- review — self-review
- verdict — PASS
- files — docs/evidence/P00_IMPLEMENTATION.md · docs/evidence/P00_QA.md · docs/evidence/P00_TOOLING_REVIEW.md
- result — P00 preview published and verified on Pages.
- scope — Build, CI, boot preview, preserved demo and recovery.
- automated — CI 52483270101, nine browser scenarios, validator and tag tests.
- manual — Desktop and mobile captures reviewed by QA. Public footer matched metadata.
- save — No production save. Legacy demo cash stays isolated.
- balance — WEB_BALANCE_V3 unchanged.
- gaps — No V3 gameplay or real device performance certification.
- next — Resume P01.01 from main only after the owner starts a new session.
- smoke — Open and reload the legacy root. · Open and reload the preview. · Compare build metadata with the footer and check console and requests.
- url — https://dreagont.github.io/My-Farm-Market/preview/
- workflow — https://github.com/Dreagont/My-Farm-Market/actions/runs/52483500531
- liveBuild — 0.1.0-e61820297646

## P01

- build — 0.1.0-e51ad94b19e1
- utc — 2026-12-29T09:40:44.240Z
- review — self-review
- verdict — PASS
- files — docs/evidence/P01_FOUNDATION.md · docs/evidence/p01/title.png · docs/evidence/p01/sale.png · docs/evidence/p01/import.png · docs/evidence/p01/reader.png · docs/evidence/p01/quota.png · docs/evidence/p01/abort.png · docs/evidence/p01/recovery.png · docs/evidence/p01/damaged.png
- result — P01 accepted at 9a0d111 and published through Pages. Live build and reload verified.
- scope — Shared deterministic simulation, commands and ledger, JSON transfer, guarded IndexedDB and two-tab recovery.
- automated — Dev CI 52491876096 and main CI 52492612344 passed 55 Vitest, 60 documentation checks, tag regression, content, typecheck, lint, Vite and 14 Chromium cases. Browser and headless states matched.
- manual — Opened desktop and mobile captures from the production preview. Confirmed the mobile emblem correction, literal text, transfer choice and recovery controls.
- save — Preview IndexedDB schema 1. Atomic snapshots, separate device settings and release DB. No prior public profile schema.
- balance — WEB_BALANCE_V3 unchanged. No catalog or acceptance edits.
- gaps — Full F53 replay awaits P17/P18. No real device, power-cut or later-schema migration certification.
- next — P15.01 is eligible in a fresh phase thread. P15 has not started.
- smoke — Open the legacy root and fresh preview. · Create and export a starter profile. · Plant, harvest, stock, observe a sale and reload. · Cancel, reject and confirm imports with byte comparisons. · Transfer authority and buy the second plot. · Inject abort, quota and damaged snapshots and verify recovery.
- url — https://dreagont.github.io/My-Farm-Market/preview/
- workflow — https://github.com/Dreagont/My-Farm-Market/actions/runs/52493017203
- liveBuild — 0.1.0-e51ad94b19e1

## P15

- build — 0.1.0-dbff9d9eb6ed
- utc — 2026-12-29T10:55:27.884Z
- review — self-review
- verdict — PASS
- result — All twelve P15 contracts reviewed. Pages published the tagged artifact and a fresh browser confirmed the exact build and Unicode profile reload.
- scope — Original assets, packing, rendering, English desktop profile and lifecycle.
- automated — 56 runtime tests, 65 validator cases, tag regression, negative gates, 26 Chromium cases and isolated render traces.
- manual — Inspected both concepts, native sheets, all twenty zoom samples, motion, two sun directions, panel captures and resource snapshots.
- save — Schema 1 preview and canonical IDs preserved. Global wallet and inventory remain with P01. Verified explicit import, reload, handoff, quota, abort and recovery.
- balance — WEB_BALANCE_V3 3.0.0 unchanged. No new transaction path.
- gaps — P15 is a Low/Medium technical study. Headless SwiftShader p95 was 16.8 ms at 1366 and 50 ms at 1920. Retest on hardware in P16. No world, independent slice signoff, three-map economy, physical GPU matrix, long-session or full asset release claim.
- next — Stop at P15. P02.01 is next eligible in its own phase.
- smoke — Refresh legacy root and open production preview. · Open the river controls and exercise sky, quality, zoom and avatar motion. · Use keyboard and mouse to create Đồi xanh, resize, plant, reload and continue. · Harvest, stock, sell and compare explicit export/import. · Exercise second-tab handoff, recovery and context restore. · Delay and reject sample loads, retry and check leases after repeated swaps.
- files — docs/evidence/P15_FOUNDATION.md · docs/evidence/p15/art.md · docs/evidence/p15/wide.png · docs/evidence/p15/compact.png · docs/evidence/p15/profile.json · docs/evidence/p15/sampling.json · docs/evidence/p15/repeat-1366.json · docs/evidence/p15/compositor-1920.json
- url — https://dreagont.github.io/My-Farm-Market/preview/
- workflow — https://github.com/Dreagont/My-Farm-Market/actions/runs/52505181018/job/162437072462
- liveBuild — 0.1.0-dbff9d9eb6ed

## P02

- build — 0.1.0-cb3e94105857
- utc — 2026-12-29T12:18:15.067Z
- review — self-review
- verdict — PASS
- files — docs/evidence/P02_WORLD.md · docs/evidence/p02/start.png · docs/evidence/p02/family.png · docs/evidence/p02/compact.png · docs/evidence/p02/walk.png · docs/evidence/p02/modal.png · docs/evidence/p02/bridge.png · docs/evidence/p02/legacy.png · docs/evidence/p02/stall.png · docs/evidence/p02/awning.png · docs/evidence/p02/oak-back.png · docs/evidence/p02/oak-front.png · docs/evidence/p02/willow-fit.png · docs/evidence/p02/willow-detail.png · docs/evidence/p02/orchard-fit.png · docs/evidence/p02/orchard-detail.png · docs/evidence/p02/market.png · docs/evidence/p02/ranch.png · docs/evidence/p02/frames.json · docs/evidence/p02/mounts.json
- result — Published v3-p02 at dea32189d6ea2c7f4f2973fce9fc240ebaec5de7. Main CI 52517517912 and Pages 52518661315 confirmed the exact build, Unicode profile, world selection, one Plant receipt and reload.
- scope — Authoritative parcel registry, one mounted world, desktop controls, A* travel, interaction rechecks, camera, HUD and graphics lifetime.
- automated — Strict types, lint, boundary, 73 runtime, content and art checks, 79 tooling tests, phase tag regression, isolated negative gates, build and 34 Chromium cases. Twelve 60 s traces with elapsed-time parity.
- manual — Inspected the Family overview, compact UI, in-motion field approach, canopy sequence, stall, bridge, huge balance, both expanded plans at Fit and detail, market and ranch.
- save — Schema 1 preview only. Bound legacy layouts by seed, re-imported in-flight crops, checked IDB, quota, abort, tab handoff, recovery and permanent starter. Release storage separate.
- balance — WEB_BALANCE_V3 3.1.1 unchanged. All eleven additional Family plots bought at canonical prices through commands. Camera and navigation issue no rewards.
- gaps — Shared-CPU SwiftShader p95 exceeded 16.7 ms. Hardware and independent vertical slice approval remain open at P16. Expanded maps tested as geometry and render projections. Expansion transactions and multi-map operation still belong to P17–P19.
- next — Stop at P02. P03.01 is eligible in a separate session.
- smoke — Refresh the preserved demo and compare preview build and locale. · Create a Unicode farm and verify the single Family tab and two linked lots. · Fit, zoom around the field, drag, resize and reselect the same address. · Walk to the field, interact once, harvest, stock and replant. · Inspect a land choice, scroll, return focus and check the exact balance after purchase. · Cross the bridge, interrupt a route and restore graphics during a pan. · Export, reload, continue and compare ownership, cycle, selection and receipts.
- url — https://dreagont.github.io/My-Farm-Market/preview/
- workflow — https://github.com/Dreagont/My-Farm-Market/actions/runs/52518661315
- liveBuild — 0.1.0-cb3e94105857

## P03

- build — 0.1.0-199fe0742c63
- liveBuild — 0.1.0-199fe0742c63
- utc — 2026-12-29T13:11:46.217Z
- url — https://dreagont.github.io/My-Farm-Market/preview/
- workflow — https://github.com/Dreagont/My-Farm-Market/actions/runs/52527441238
- publicationScope — preview
- review — self-review
- verdict — PASS
- save — Preview schema 1, Family layout v2. Separate databases, channels and preferences. Prior paid cycles retained. Confirmed transfer backs up the old release farm.
- files — docs/evidence/P03_LOOP.md · docs/evidence/p03/ledger.json · docs/evidence/p03/motion.json · docs/evidence/p03/customers.json · docs/evidence/p03/production.json · docs/evidence/p03/live.json · docs/evidence/p03/checkout.png · docs/evidence/p03/confirm.png
- scope — First playable Carrot loop through committed checkout and the second plot goal. Preview only.
- result — 13/13 with a real F00 sale, retained profile and isolated staged promotion.
- automated — 85 runtime tests, 35 Chromium tests, typecheck, lint, catalog, assets, negative gates, docs and tags. CI 52526281508 and Pages 52527441238.
- manual — Self-review of real desktop screenshots, input trace and motion samples. Ordinary first payment observed at 26.431 seconds on Pages and 39.725 seconds with local capture overhead.
- balance — WEB_BALANCE_V3 3.1.1 orchard-1. Free replant. Four normal carrots, 15 seconds, one per five seconds at 40, 160 realized.
- gaps — Virtualized SwiftShader above hardware budget. Independent art review, actual hardware and later-phase district and automation integrations remain open.
- next — P16 per graph. Retain the legacy root pending P16.12.
- smoke — Open the original demo and preview under the repository base. · Create a new local farm and verify the permanent Carrot. · Plant by keyboard, decline cancellation and wait until ripe. · Harvest, focus the stall, resize Inventory and stock three. · Observe receipt, 40 coins, one free and two shelf. · Reload and compare wallet, farm ID and entitlement.

## P16

- build — 0.1.0-d471dc9cbe47
- liveBuild — 0.1.0-d471dc9cbe47
- utc — 2026-12-29T15:31:02.848Z
- url — https://dreagont.github.io/My-Farm-Market/
- workflow — https://github.com/Dreagont/My-Farm-Market/actions/runs/52551591714
- publicationScope — root
- review — independent
- reviewer — Coordinating Dot, independent AI reviewer
- reviewedBuild — 0.1.0-d471dc9cbe47
- reviewedCommit — f9a037f3f1dd164262c0dd501416990de921644d
- reviewScope — P16.12 public release identity, promotion, title and gameplay frames, database isolation, confirmed transfer, real checkout and sealed live publication. Separate P16.11 visual review.
- verdict — PASS
- save — Schema 1, Family layout v2. P03 preview resumed with the same ID, seed and cycle. Release had no farm until confirmation. Backup, independent writes and reload verified.
- files — docs/evidence/P16/ACCEPTED.md · docs/evidence/P16/CUTOVER.md · docs/evidence/P16/LIVE.md · docs/evidence/P16/0.1.0-d471dc9cbe47/candidate.png · docs/evidence/P16/0.1.0-d471dc9cbe47/confirm.png · docs/evidence/P16/0.1.0-d471dc9cbe47/live/wide.png · docs/evidence/P16/0.1.0-d471dc9cbe47/live/compact.png · docs/evidence/P16/0.1.0-d471dc9cbe47/live/compact-fit.png · docs/evidence/P16/0.1.0-d471dc9cbe47/live/loops.json · docs/evidence/P16/0.1.0-d471dc9cbe47/live/continuity.txt · docs/evidence/P16/0.1.0-d471dc9cbe47/live/root-frames.json
- scope — Small playable Family Farm from free planting through paid retail, native world, avatar, machine primitive, UI, lighting, device evidence and release promotion.
- result — 12/12 tasks accepted. Separate visual and release identity decisions recorded. Family Farm runs at the root with preview and demo retained.
- automated — Full CI 52549343604 including 90 runtime, 79 docs, eight QA and 39 browser cases. Full Pages 52551591714 verified the artifact, transfers, both worlds, checkout and reload.
- manual — Dot examined actual frames against both concepts on the approved slice and separately verified the root title, screenshots, smoke source and public logs. No human playtest.
- balance — WEB_BALANCE_V3 3.1.1 orchard-1. Permanent free Carrot. Four harvested, three stocked, one sale at 40, two on shelf and one stored on each route.
- gaps — Repeated meadow, straight channel, two customer costumes, scrolling tall machine states. Reviewed slice RTX gameplay p95 7.9 ms with 73.2 ms maximum under contention. No endgame art or full release performance claim.
- next — P04 is eligible for a separate session. Preserve release and preview isolation.
- smoke — Open root and preview in an isolated profile and check English build footers and preserved demo. · Resume a prior preview and confirm root has no automatic copy. · Export, cancel import, then confirm and check the previous release backup. · Plant the free carrot, wait for readiness, harvest four and stock three. · Verify retail:1 pays 40 once and reload both profiles to compare stock and coins. · Compare compact Follow and Fit with wide play and confirm the gold action remains visible.

## P04

- build — 0.1.0-742f6105f373
- utc — 2026-12-29T17:26:47.647Z
- review — self-review
- save — Schema 1 and layout v2, validated prior carrot work, retained IDs, orders, revision fences and independent release and preview saves.
- scope — Family land, placement, permanent seeds, earned chests, T2 and T3 retail, storage and supplies.
- result — All twelve Family tasks verified. CI 52571689493 and Pages 52573755546 passed. Both public profiles completed fresh checkout and reload. Root restored ten ordered results and the exported farm resumed independently in preview.
- verdict — PASS
- automated — 128 runtime and 42 Chromium tests, eight release-tool tests, build, lint, types, content, art and fault controls passed.
- manual — Lead and independent AI reviews of source, both references, 22 current captures, motion timing and transfer data. Independent route and economy probes repeated the key rejections.
- balance — 3.1.1 orchard-1. Three plain sales pay 120. Saving funds plot two at four, buying the singleton delays it to seven. Twelve further payments guarantee each missing eligible type.
- gaps — One RTX laptop and software rendering. No human playtest or listening test. Future expansion, production and automation systems retain their later gates.
- next — P05 is the next scheduled phase after verification of the annotated P04 tag.
- smoke — Check the root and preview build identifiers and profile separation. · Plant free carrots, harvest and stock three, then inspect the 120-coin choice. · Buy a single, replant at zero, buy plot two after sale seven and move the growing field. · Upgrade storage and retail, pin Apple and check a 160-coin payment. · Import a full farm, purchase ten and reload during the reveal. · Acknowledge, export, import into preview and check that a second purchase affects preview only.
- files — docs/evidence/p04/REVIEW.md · docs/evidence/p04/742f6105f373/overview.png · docs/evidence/p04/742f6105f373/rare.png · docs/evidence/p04/742f6105f373/hardware.json · docs/evidence/p04/742f6105f373/drag.json · docs/evidence/p04/742f6105f373/commerce.json · docs/evidence/p04/742f6105f373/timing.json · docs/evidence/p04/742f6105f373/transfer.json · docs/evidence/p04/742f6105f373/negative.json · docs/evidence/p04/742f6105f373/browser.txt · docs/evidence/p04/LIVE.md · docs/evidence/p04/742f6105f373/live.json · docs/evidence/p04/742f6105f373/public.txt · docs/evidence/p04/742f6105f373/keyboard.txt · docs/evidence/p04/742f6105f373/motion.txt · docs/evidence/p04/742f6105f373/browser-final.txt
- url — https://dreagont.github.io/My-Farm-Market/
- liveBuild — 0.1.0-742f6105f373
- publicationScope — root
- workflow — https://github.com/Dreagont/My-Farm-Market/actions/runs/52573755546

## P05

- build — 0.1.0-7debb02448f7
- utc — 2026-12-29T20:25:16.306Z
- review — self-review
- save — Schema 2 migrates schema 1 with backup. Separate profiles, lease recovery, durable timestamps, protected items and receipt replay checked.
- scope — Family Shopping Rush, real checkout reports, Mega Crop, crane, protected harvest and event coordination.
- result — All twelve P05 tasks verified. Full CI 52602352489 and Pages 52605460852 passed. Both profiles, checkout, transfer, real-time Rush, Mega choice and reload passed on the public build.
- verdict — PASS
- automated — 154 runtime tests, 47 Chromium cases, 79 validator tests, 8 QA tests, 6 rejection controls, types, lint, content, assets and production build passed.
- manual — Lead AI inspected fourteen desktop captures plus the hardware report and restored choice, focus transitions and 4.6 s animation timing. Domain workers cross-reviewed Rush and Mega.
- balance — WEB_BALANCE_V3. 30 s warning, 60 s active, 15 groups. Full tier 3 workload paid 200 receipts at 60. Basic growth reached 100 kg in 420 seconds without care.
- gaps — One RTX 5070 Ti Laptop host. No human playtest or listening test. Stage changes and competing truck focus used fixtures. Live expansions and truck scheduling remain future gates.
- next — P06.01 is next in the dependency graph. Read its task card and source contract before implementation.
- smoke — Verify both entry points and their independent saves. · Book the bus after a paid checkout. Run out, restock and compare potential with actual receipts. · Sow free on a farm with a sale and two plots. Preview a feed and compare price and gain. · Lift, replay, reload and recover the pending choice before the deferred Rush report. · Export, display in release and sell the same imported choice in preview. Check each wallet after reload.
- files — docs/evidence/p05/REVIEW.md · docs/evidence/p05/7debb02448f7/browser.txt · docs/evidence/p05/7debb02448f7/gates.txt · docs/evidence/p05/7debb02448f7/negative.json · docs/evidence/p05/7debb02448f7/events.json · docs/evidence/p05/7debb02448f7/full-rush-report.png · docs/evidence/p05/7debb02448f7/restored-choice.png · docs/evidence/p05/7debb02448f7/checkout.png · docs/evidence/p05/7debb02448f7/choice.png · docs/evidence/p05/7debb02448f7/priority.png · docs/evidence/p05/7debb02448f7/cloud-events.json · docs/evidence/p05/LIVE.md · docs/evidence/p05/7debb02448f7/live.json
- url — https://dreagont.github.io/My-Farm-Market/
- liveBuild — 0.1.0-7debb02448f7
- publicationScope — root
- workflow — https://github.com/Dreagont/My-Farm-Market/actions/runs/52605460852

## P06

- build — 0.1.0-f77878d7e92c
- utc — 2026-12-29T22:43:39.350Z
- review — self-review
- save — Schema 3 preserves prior claims and stacks. Checked atomic backup, aborted write, 30 replays, transfer and browser reload.
- verdict — PASS
- scope — Lucky, crop specimens, collection, Mystery Truck, shared Apple grant and feedback.
- result — All twelve P06 tasks verified on d1074c752097f86b61acb3e935a9b30515d4c725. Full CI 52626845996 passed 49 Chromium cases and tag history. Pages 52628935730 passed the public profiles, gameplay walkthrough and live file seal.
- automated — 162 runtime tests, 79 validator tests, 8 QA tests, six negative controls, typecheck, boundaries, content, economy, atlas and production build passed. Both P06 Chromium flows passed twice. Full hosted CI passed 49 Chromium cases. The public release smoke verified a new Golden, display, Apple reservation and reload.
- manual — One AI reviewer inspected wide and compact gameplay, animation events and transforms, focus, reload and the three vehicle silhouettes.
- balance — WEB_BALANCE_V3 unchanged. All 10,000 Lucky inputs checked. Exact 10% discounts use two feed for 9 coins and five fertilizer for 450.
- gaps — Cloud software rendering only. No human listening, hardware or independent playtest. Live Harvester, weather, exports and map switching retain their own gates. Farmer and planted carrot art remain open.
- next — P07.01 is the next dependency. Start it separately after handoff.
- smoke — Import a ripe two-plot save and harvest by keyboard. Check the Golden, source and weight. · Display it, remove it and explicitly confirm the protected sale. Check its historical record. · Compare vehicles and buy feed during the 90-second window. Reload and check stock. · Try both Apple grant orders and verify three reserved apples. · Turn off effects and reload the Journal. Compare field cursor, inventory and record.
- files — docs/evidence/p06/REVIEW.md · docs/evidence/p06/f77878d7e92c/apple.json · docs/evidence/p06/f77878d7e92c/apple.png · docs/evidence/p06/f77878d7e92c/desktop.txt · docs/evidence/p06/f77878d7e92c/gates.txt · docs/evidence/p06/f77878d7e92c/inspect.json · docs/evidence/p06/f77878d7e92c/inspect.png · docs/evidence/p06/f77878d7e92c/journal.json · docs/evidence/p06/f77878d7e92c/journal.png · docs/evidence/p06/f77878d7e92c/loopback.json · docs/evidence/p06/f77878d7e92c/negative.json · docs/evidence/p06/f77878d7e92c/parked.json · docs/evidence/p06/f77878d7e92c/parked.png · docs/evidence/p06/f77878d7e92c/reveal.json · docs/evidence/p06/f77878d7e92c/reveal.png · docs/evidence/p06/f77878d7e92c/sale.json · docs/evidence/p06/f77878d7e92c/sale.png · docs/evidence/p06/f77878d7e92c/showcase.json · docs/evidence/p06/f77878d7e92c/showcase.png · docs/evidence/p06/f77878d7e92c/truck.json · docs/evidence/p06/f77878d7e92c/truck.png · docs/evidence/p06/f77878d7e92c/wide-truck.json · docs/evidence/p06/f77878d7e92c/wide-truck.png · docs/evidence/p06/LIVE.md · docs/evidence/p06/f77878d7e92c/live.json · docs/evidence/p06/f77878d7e92c/hosted.json
- url — https://dreagont.github.io/My-Farm-Market/
- workflow — https://github.com/Dreagont/My-Farm-Market/actions/runs/52628935730
- liveBuild — 0.1.0-f77878d7e92c
- publicationScope — root

## P07

- build — 0.1.0-0b4f73330e69
- utc — 2026-12-30T00:02:24.842Z
- review — self-review
- save — Schema 4. Previous bytes backed up, retry after abort, exact reservation and output, public reload verified.
- verdict — PASS
- scope — Family production, tutorial orders, animal and factory batches, automation, tractor and throughput.
- result — All sixteen P07 comparisons verified on 5f2df9afbb56229b80ba75c60621e6bc522a667e. CI 52638713389 and Pages 52640874035 passed. The live seal matched the local manifest and previous tags.
- automated — 180 runtime tests, 79 validator cases, 8 QA checks, 51 Chromium cases, 6 negative controls, types, lint, content and two-entry build passed.
- manual — One AI reviewer inspected nine gameplay frames, motion transforms, desktop focus and resizing, the native artwork and the public receipt.
- balance — WEB_BALANCE_V3 unchanged. Three apples produced one paid juice. One feed produced two eggs. The long chain matched all state across split intervals in each mode.
- gaps — Later-tier producers tested with isolated predicates. Full F10 remains P09 work. Physical GPU, human listening and final art acceptance remain open. Software p95 is high.
- next — Stop at P07. Leave all later phases untouched.
- smoke — Give eight ordinary carrots and place the single coop kit. · Feed once and inspect the work indicator. · Place a Juicer and consume three reserved apples. · Wait for both completions. Stock juice and verify the paid receipt. · Reload and compare the counters, remaining supply and wallet. · Inspect waiting output, free space and turn the machine off.
- files — docs/evidence/p07/REVIEW.md · docs/evidence/p07/LIVE.md · docs/evidence/p07/art.md · docs/evidence/p07/native.png · docs/evidence/p07/0b4f73330e69/blocked.json · docs/evidence/p07/0b4f73330e69/blocked.png · docs/evidence/p07/0b4f73330e69/desktop.txt · docs/evidence/p07/0b4f73330e69/feed-motion.json · docs/evidence/p07/0b4f73330e69/feed-motion.png · docs/evidence/p07/0b4f73330e69/feed.json · docs/evidence/p07/0b4f73330e69/feed.png · docs/evidence/p07/0b4f73330e69/gates.txt · docs/evidence/p07/0b4f73330e69/hosted.json · docs/evidence/p07/0b4f73330e69/juicer.json · docs/evidence/p07/0b4f73330e69/juicer.png · docs/evidence/p07/0b4f73330e69/live.json · docs/evidence/p07/0b4f73330e69/loopback.json · docs/evidence/p07/0b4f73330e69/negative.json · docs/evidence/p07/0b4f73330e69/off.json · docs/evidence/p07/0b4f73330e69/off.png · docs/evidence/p07/0b4f73330e69/order.json · docs/evidence/p07/0b4f73330e69/order.png · docs/evidence/p07/0b4f73330e69/starved.json · docs/evidence/p07/0b4f73330e69/starved.png · docs/evidence/p07/0b4f73330e69/tools.json · docs/evidence/p07/0b4f73330e69/tools.png · docs/evidence/p07/0b4f73330e69/yard.json · docs/evidence/p07/0b4f73330e69/yard.png
- url — https://dreagont.github.io/My-Farm-Market/
- workflow — https://github.com/Dreagont/My-Farm-Market/actions/runs/52640874035
- liveBuild — 0.1.0-0b4f73330e69
- publicationScope — root
