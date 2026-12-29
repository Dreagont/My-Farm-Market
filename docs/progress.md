# My Farm Market · V3 checkpoint

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Editable data](progress.json) · [CLI](../tools/validation/README.md) · [Phase status](PHASE_STATUS.md)

**74/268 VERIFIED hoặc DEPLOYED. Tiếp theo P16.12**

Checkpoint P16 / [P16.12](phases/P16/TASKS.md#task-p16-12) · Family Farm release live from f9a037f3f1dd164262c0dd501416990de921644d. Independent P16.12 release review pending.

- Build — 0.1.0-d471dc9cbe47
- Content — 3.1.1 / WEB_BALANCE_V3 orchard-1
- Schema — Schema 1, layout v2, separate my-farm-market and my-farm-market-preview. Explicit transfer only.

## Next action

P16.12 only. Inspect docs/evidence/P16/LIVE.md and CUTOVER.md. Keep the task in review until the independent release decision.

Remaining — Obtain independent review of the exact live release 0.1.0-d471dc9cbe47 and cutover evidence, then verify the phase tag and full closure publication.

## Changed

- art/
- references/assets/
- public/assets/
- src/
- tests/
- tools/assets/
- tools/qa/
- docs/
- package.json

## Decisions

P16-A Keep the 16 px world and existing simulation. Native detail follows committed outcomes. · P16-B Only an isolated import supplies an installed machine and apples. Preserve zero-cost permanent Carrot. · P16-C Hold root, release promotion and further content until independent acceptance. · P16-D Revise the native surfaces, marker scale, real shelf projection and compact HUD. Retain parcel geometry, receipts and saves. · P16-E Preserve the historical demo in demo.html. Run the full deployment path for root and test both databases. · [Decision log](decisions.md)

## Observed results

- CF-P16.12 rejects missing or changed review evidence before build. Original demo preserved byte for byte.
- Root and preview both completed a 40-coin sale, reload and independent profile checks. Cancel, explicit transfer and pre-import backup passed.
- 90 runtime tests, eight QA tests, negative gates, module boundaries, atlas repack and production build passed.
- Full CI 52549343604 passed including 39 browser and 79 documentation cases. Full Pages 52551591714 and public receipt verification passed.
- The synthetic P03 farm resumed in preview. Release stayed empty until explicit confirmation. Harvest changed release alone. Both public checkout loops resumed with 40 coins.

## Defects and limits

- Seven gameplay intervals over 16.7 ms, maximum 73.2 ms. Repeating meadow and service patterns, straight channel and two customer costumes remain visible.

## Context

[AGENTS](../AGENTS.md) · [decisions](decisions.md) · [VISUAL_VERTICAL_SLICE](design/VISUAL_VERTICAL_SLICE.md) · [OVERVIEW](phases/P16/OVERVIEW.md) · [TEST_PLAN](phases/P16/TEST_PLAN.md) · [REVIEW](evidence/P16/REVIEW.md) · [release](release.md) · [REVISION](evidence/P16/REVISION.md) · [ACCEPTED](evidence/P16/ACCEPTED.md) · [CUTOVER](evidence/P16/CUTOVER.md) · [LIVE](evidence/P16/LIVE.md)

## Blocked

Không có blocker được ghi; trạng thái PLANNED không có nghĩa runtime đã kiểm.

## Verified task evidence

- [P00.01](phases/P00/TASKS.md#task-p00-01) — Baseline recorder detected changed HEAD, dirty and untracked files in disposable repository. · [P00_IMPLEMENTATION](evidence/P00_IMPLEMENTATION.md) · [p00-baseline-counterfactual.json](evidence/p00-baseline-counterfactual.json) · [baseline](baseline.md)
- [P00.02](phases/P00/TASKS.md#task-p00-02) — Original demo, GDD and master plan match baseline bytes; original commit and local baseline tag retained. · [P00_IMPLEMENTATION](evidence/P00_IMPLEMENTATION.md) · [p00-baseline-counterfactual.json](evidence/p00-baseline-counterfactual.json)
- [P00.03](phases/P00/TASKS.md#task-p00-03) — Clean npm ci and build reproduced the release without existing node_modules. · [P00_IMPLEMENTATION](evidence/P00_IMPLEMENTATION.md) · [P00_QA](evidence/P00_QA.md) · [P00_TOOLING_REVIEW](evidence/P00_TOOLING_REVIEW.md)
- [P00.04](phases/P00/TASKS.md#task-p00-04) — Headless imports work and forbidden cross-layer dependencies are rejected. · [P00_IMPLEMENTATION](evidence/P00_IMPLEMENTATION.md) · [P00_QA](evidence/P00_QA.md) · [P00_TOOLING_REVIEW](evidence/P00_TOOLING_REVIEW.md)
- [P00.05](phases/P00/TASKS.md#task-p00-05) — Compiler, bundler, boundary and content fault injections returned nonzero before restoration. · [P00_IMPLEMENTATION](evidence/P00_IMPLEMENTATION.md) · [P00_QA](evidence/P00_QA.md) · [P00_TOOLING_REVIEW](evidence/P00_TOOLING_REVIEW.md)
- [P00.06](phases/P00/TASKS.md#task-p00-06) — Root and preview survive refresh under repository base with one canvas each. · [P00_IMPLEMENTATION](evidence/P00_IMPLEMENTATION.md) · [P00_QA](evidence/P00_QA.md) · [P00_TOOLING_REVIEW](evidence/P00_TOOLING_REVIEW.md) · [desktop-ready.png](evidence/p00/desktop-ready.png) · [mobile-error.png](evidence/p00/mobile-error.png) · [P00_VISUAL_REVIEW](evidence/P00_VISUAL_REVIEW.md)
- [P00.07](phases/P00/TASKS.md#task-p00-07) — Delayed and invalid manifests exercise loading, error and Retry without duplicate canvas. · [P00_IMPLEMENTATION](evidence/P00_IMPLEMENTATION.md) · [P00_QA](evidence/P00_QA.md) · [P00_TOOLING_REVIEW](evidence/P00_TOOLING_REVIEW.md) · [desktop-ready.png](evidence/p00/desktop-ready.png) · [mobile-error.png](evidence/p00/mobile-error.png) · [P00_VISUAL_REVIEW](evidence/P00_VISUAL_REVIEW.md)
- [P00.08](phases/P00/TASKS.md#task-p00-08) — Invalid content fixtures identify the offending entity and field. · [P00_IMPLEMENTATION](evidence/P00_IMPLEMENTATION.md) · [P00_QA](evidence/P00_QA.md) · [P00_TOOLING_REVIEW](evidence/P00_TOOLING_REVIEW.md)
- [P00.09](phases/P00/TASKS.md#task-p00-09) — PR 1 rejected TS2307 without web artifact, then accepted the correction. · [P00_IMPLEMENTATION](evidence/P00_IMPLEMENTATION.md) · [P00_QA](evidence/P00_QA.md) · [P00_TOOLING_REVIEW](evidence/P00_TOOLING_REVIEW.md)
- [P00.10](phases/P00/TASKS.md#task-p00-10) — Only the successful main run produced the published site, matching the preview footer. · [P00_IMPLEMENTATION](evidence/P00_IMPLEMENTATION.md) · [P00_QA](evidence/P00_QA.md) · [P00_TOOLING_REVIEW](evidence/P00_TOOLING_REVIEW.md)
- [P00.11](phases/P00/TASKS.md#task-p00-11) — Removing asset origin/license rejected; planned required assets remain excluded from release. · [P00_TOOLING_REVIEW](evidence/P00_TOOLING_REVIEW.md) · [p00-asset-rights.json](evidence/p00-asset-rights.json) · [README](../art/source/README.md) · [README](../art/export/README.md) · [README](../tests/fixtures/README.md)
- [P00.12](phases/P00/TASKS.md#task-p00-12) — Clean build reproduced and older artifact restored locally with its own ID. · [P00_IMPLEMENTATION](evidence/P00_IMPLEMENTATION.md) · [P00_QA](evidence/P00_QA.md) · [P00_TOOLING_REVIEW](evidence/P00_TOOLING_REVIEW.md)
- [P01.01](phases/P01/TASKS.md#task-p01-01) — The exact wallet codec and full profile retained 10^24 minus one. · [P01_FOUNDATION](evidence/P01_FOUNDATION.md)
- [P01.02](phases/P01/TASKS.md#task-p01-02) — Reload retained one home plot, one grant, zero coins and the separate service lot. · [P01_FOUNDATION](evidence/P01_FOUNDATION.md)
- [P01.03](phases/P01/TASKS.md#task-p01-03) — Repeated maturity boundary emitted a single event, including split advances. · [P01_FOUNDATION](evidence/P01_FOUNDATION.md)
- [P01.04](phases/P01/TASKS.md#task-p01-04) — Reference vector and draw cursors matched with 100 extra cosmetic calls. · [P01_FOUNDATION](evidence/P01_FOUNDATION.md)
- [P01.05](phases/P01/TASKS.md#task-p01-05) — Receipt replay and stale competing plot purchases preserved the first debit. · [P01_FOUNDATION](evidence/P01_FOUNDATION.md)
- [P01.06](phases/P01/TASKS.md#task-p01-06) — Reserving 20 of 100 left 80 available and 100 in storage. No transfer revenue. · [P01_FOUNDATION](evidence/P01_FOUNDATION.md)
- [P01.07](phases/P01/TASKS.md#task-p01-07) — Aborting after a successful profile put preserved the original snapshot and backup. · [P01_FOUNDATION](evidence/P01_FOUNDATION.md)
- [P01.08](phases/P01/TASKS.md#task-p01-08) — The immediate grant receipt survived reopen before the 10s dirty flush. · [P01_FOUNDATION](evidence/P01_FOUNDATION.md)
- [P01.09](phases/P01/TASKS.md#task-p01-09) — Expired writer lost CAS. A second tab took over and loaded the newest purchase. · [P01_FOUNDATION](evidence/P01_FOUNDATION.md) · [title.png](evidence/p01/title.png) · [sale.png](evidence/p01/sale.png) · [import.png](evidence/p01/import.png) · [reader.png](evidence/p01/reader.png) · [quota.png](evidence/p01/quota.png) · [abort.png](evidence/p01/abort.png) · [recovery.png](evidence/p01/recovery.png) · [damaged.png](evidence/p01/damaged.png)
- [P01.10](phases/P01/TASKS.md#task-p01-10) — Schema 2 was refused with unchanged bytes. Confirmed schema 1 import retained before_import. · [P01_FOUNDATION](evidence/P01_FOUNDATION.md) · [title.png](evidence/p01/title.png) · [sale.png](evidence/p01/sale.png) · [import.png](evidence/p01/import.png) · [reader.png](evidence/p01/reader.png) · [quota.png](evidence/p01/quota.png) · [abort.png](evidence/p01/abort.png) · [recovery.png](evidence/p01/recovery.png) · [damaged.png](evidence/p01/damaged.png)
- [P01.11](phases/P01/TASKS.md#task-p01-11) — Two damaged records opened recovery and offered export without starting a new farm. · [P01_FOUNDATION](evidence/P01_FOUNDATION.md) · [title.png](evidence/p01/title.png) · [sale.png](evidence/p01/sale.png) · [import.png](evidence/p01/import.png) · [reader.png](evidence/p01/reader.png) · [quota.png](evidence/p01/quota.png) · [abort.png](evidence/p01/abort.png) · [recovery.png](evidence/p01/recovery.png) · [damaged.png](evidence/p01/damaged.png)
- [P01.12](phases/P01/TASKS.md#task-p01-12) — Injected quota exception prevented success and left retry and the committed export available. · [P01_FOUNDATION](evidence/P01_FOUNDATION.md) · [title.png](evidence/p01/title.png) · [sale.png](evidence/p01/sale.png) · [import.png](evidence/p01/import.png) · [reader.png](evidence/p01/reader.png) · [quota.png](evidence/p01/quota.png) · [abort.png](evidence/p01/abort.png) · [recovery.png](evidence/p01/recovery.png) · [damaged.png](evidence/p01/damaged.png)
- [P01.13](phases/P01/TASKS.md#task-p01-13) — Replays matched across clock jitter and the actual browser command timeline. · [P01_FOUNDATION](evidence/P01_FOUNDATION.md)
- [P01.14](phases/P01/TASKS.md#task-p01-14) — Read-only title prevented reset/import and disabled the purchase until handoff. · [P01_FOUNDATION](evidence/P01_FOUNDATION.md) · [title.png](evidence/p01/title.png) · [sale.png](evidence/p01/sale.png) · [import.png](evidence/p01/import.png) · [reader.png](evidence/p01/reader.png) · [quota.png](evidence/p01/quota.png) · [abort.png](evidence/p01/abort.png) · [recovery.png](evidence/p01/recovery.png) · [damaged.png](evidence/p01/damaged.png)
- [P02.01](phases/P02/TASKS.md#task-p02-01) — All nine tiers and both layouts have reachable approaches, stable capacities and graph-driven neighbors. · [P02_WORLD](evidence/P02_WORLD.md) · [family.png](evidence/p02/family.png) · [willow-fit.png](evidence/p02/willow-fit.png) · [orchard-fit.png](evidence/p02/orchard-fit.png) · [market.png](evidence/p02/market.png) · [ranch.png](evidence/p02/ranch.png)
- [P02.02](phases/P02/TASKS.md#task-p02-02) — The avatar changes draw order across the oak while the HUD remains outside the world pass. · [P02_WORLD](evidence/P02_WORLD.md) · [start.png](evidence/p02/start.png) · [oak-back.png](evidence/p02/oak-back.png) · [oak-front.png](evidence/p02/oak-front.png)
- [P02.03](phases/P02/TASKS.md#task-p02-03) — Two initial choices, eleven real purchases to capacity and exact re-import at each step. · [P02_WORLD](evidence/P02_WORLD.md) · [family.png](evidence/p02/family.png) · [start.png](evidence/p02/start.png) · [legacy.png](evidence/p02/legacy.png) · [willow-detail.png](evidence/p02/willow-detail.png) · [orchard-detail.png](evidence/p02/orchard-detail.png)
- [P02.04](phases/P02/TASKS.md#task-p02-04) — Five tiles per second, a real arrival at the field and identical authoritative state over 600 seconds. · [P02_WORLD](evidence/P02_WORLD.md) · [start.png](evidence/p02/start.png) · [walk.png](evidence/p02/walk.png) · [oak-front.png](evidence/p02/oak-front.png)
- [P02.05](phases/P02/TASKS.md#task-p02-05) — All entries reachable across both authored plans. The river accepts crossing only on the deck. · [P02_WORLD](evidence/P02_WORLD.md) · [family.png](evidence/p02/family.png) · [bridge.png](evidence/p02/bridge.png)
- [P02.06](phases/P02/TASKS.md#task-p02-06) — WASD, E, Escape, shortcut 1 and locked shortcut 2 work. Focus returns on dialog close. · [P02_WORLD](evidence/P02_WORLD.md) · [start.png](evidence/p02/start.png) · [modal.png](evidence/p02/modal.png)
- [P02.07](phases/P02/TASKS.md#task-p02-07) — Middle drag pans. A fresh press after cancellation selects the intended plot at all four DPRs. · [P02_WORLD](evidence/P02_WORLD.md) · [family.png](evidence/p02/family.png) · [compact.png](evidence/p02/compact.png)
- [P02.08](phases/P02/TASKS.md#task-p02-08) — Four DPRs, 0.5, 1, 2 and 4 times scale, Fit and resize all select the same saved plot. · [P02_WORLD](evidence/P02_WORLD.md) · [family.png](evidence/p02/family.png) · [compact.png](evidence/p02/compact.png) · [walk.png](evidence/p02/walk.png) · [frames.json](evidence/p02/frames.json)
- [P02.09](phases/P02/TASKS.md#task-p02-09) — One matching arrival commits once. The real field action creates one Plant receipt. · [P02_WORLD](evidence/P02_WORLD.md) · [walk.png](evidence/p02/walk.png) · [stall.png](evidence/p02/stall.png) · [start.png](evidence/p02/start.png)
- [P02.10](phases/P02/TASKS.md#task-p02-10) — Scrolled a real land dialog and restored focus. The alternate purchase costs exactly 150 from a 10^21 wallet. · [P02_WORLD](evidence/P02_WORLD.md) · [start.png](evidence/p02/start.png) · [modal.png](evidence/p02/modal.png) · [legacy.png](evidence/p02/legacy.png)
- [P02.11](phases/P02/TASKS.md#task-p02-11) — A covered player changes the mask to 45 percent and walking forward restores it. · [P02_WORLD](evidence/P02_WORLD.md) · [start.png](evidence/p02/start.png) · [oak-back.png](evidence/p02/oak-back.png) · [oak-front.png](evidence/p02/oak-front.png) · [awning.png](evidence/p02/awning.png) · [stall.png](evidence/p02/stall.png)
- [P02.12](phases/P02/TASKS.md#task-p02-12) — One active view through 100 scene switches and 20 play mounts. All twelve stress traces preserve the elapsed-time control. Hardware latency remains open. · [P02_WORLD](evidence/P02_WORLD.md) · [compact.png](evidence/p02/compact.png) · [family.png](evidence/p02/family.png) · [willow-detail.png](evidence/p02/willow-detail.png) · [orchard-detail.png](evidence/p02/orchard-detail.png) · [frames.json](evidence/p02/frames.json) · [mounts.json](evidence/p02/mounts.json)
- [P03.01](phases/P03/TASKS.md#task-p03-01) — Carrot and Vegetable Stand resolve by ID. Four units, 15 seconds, 40 base, 10 slots at 1/5 s. · [P03_LOOP](evidence/P03_LOOP.md)
- [P03.02](phases/P03/TASKS.md#task-p03-02) — Cancel discards work and advances no stream, XP or stock. · [P03_LOOP](evidence/P03_LOOP.md)
- [P03.03](phases/P03/TASKS.md#task-p03-03) — Level 2 remains 144000000 Q as duplicates reach 24. Free next sow uses 120000000 Q. · [P03_LOOP](evidence/P03_LOOP.md)
- [P03.04](phases/P03/TASKS.md#task-p03-04) — 30, 60 and 120 partitions reach stages 0 through 3 and one Ready transition. · [P03_LOOP](evidence/P03_LOOP.md)
- [P03.05](phases/P03/TASKS.md#task-p03-05) — One harvest, one stream and mastery delta. Collect after making space clears the source exactly once. · [P03_LOOP](evidence/P03_LOOP.md)
- [P03.06](phases/P03/TASKS.md#task-p03-06) — Moved three from four, with one free and zero coins before service. · [P03_LOOP](evidence/P03_LOOP.md) · [inventory-wide.png](evidence/p03/inventory-wide.png) · [inventory.png](evidence/p03/inventory.png)
- [P03.07](phases/P03/TASKS.md#task-p03-07) — After five empty minutes four base carrots pay at 305, 310, 315 and 320 seconds. Total 160. · [P03_LOOP](evidence/P03_LOOP.md)
- [P03.08](phases/P03/TASKS.md#task-p03-08) — Same complete state at 0, 8 and 16 customers with effects on or off. Basket and receipt matched Carrot. · [P03_LOOP](evidence/P03_LOOP.md) · [stock.png](evidence/p03/stock.png) · [checkout.png](evidence/p03/checkout.png) · [leaving.png](evidence/p03/leaving.png)
- [P03.09](phases/P03/TASKS.md#task-p03-09) — A real retail count changes the prompt to Plot 2 at 150 coins. The historical objective key is stable. · [P03_LOOP](evidence/P03_LOOP.md) · [starter.png](evidence/p03/starter.png) · [harvest.png](evidence/p03/harvest.png) · [stock.png](evidence/p03/stock.png) · [checkout.png](evidence/p03/checkout.png)
- [P03.10](phases/P03/TASKS.md#task-p03-10) — Confirmed discard and replant at zero, including a second free sow after harvest. Pending collection has a storage hint. · [P03_LOOP](evidence/P03_LOOP.md) · [starter.png](evidence/p03/starter.png) · [harvest.png](evidence/p03/harvest.png) · [inventory.png](evidence/p03/inventory.png)
- [P03.11](phases/P03/TASKS.md#task-p03-11) — Elapsed growth frames, ripe crop, till and receipt inspected. Goal and slots survive resize. · [P03_LOOP](evidence/P03_LOOP.md) · [sown.png](evidence/p03/sown.png) · [growing.png](evidence/p03/growing.png) · [ready.png](evidence/p03/ready.png) · [inventory.png](evidence/p03/inventory.png) · [checkout.png](evidence/p03/checkout.png)
- [P03.12](phases/P03/TASKS.md#task-p03-12) — Same farm and starter, three stocked before catch-up, work and each receipt reconcile with the shelf and wallet after resume. · [P03_LOOP](evidence/P03_LOOP.md) · [resumed.png](evidence/p03/resumed.png)
- [P03.13](phases/P03/TASKS.md#task-p03-13) — Exact artifact, legacy root, Unicode profile, map, first payment and reload verified in the Pages job. · [P03_LOOP](evidence/P03_LOOP.md) · [candidate.png](evidence/p03/candidate.png) · [confirm.png](evidence/p03/confirm.png)
- [P15.01](phases/P15/TASKS.md#task-p15-01) — Both original digests match. Measurements and the new layout are documented. · [P15_FOUNDATION](evidence/P15_FOUNDATION.md) · [wide.png](evidence/p15/wide.png)
- [P15.02](phases/P15/TASKS.md#task-p15-02) — 16 px terrain, 96 px bed, 16×24 avatar and explicit foot anchors. · [P15_FOUNDATION](evidence/P15_FOUNDATION.md) · [native.png](evidence/p15/native.png)
- [P15.03](phases/P15/TASKS.md#task-p15-03) — 22 native reviews and 226 planned entries. Full release remains gated. · [P15_FOUNDATION](evidence/P15_FOUNDATION.md) · [native.png](evidence/p15/native.png)
- [P15.04](phases/P15/TASKS.md#task-p15-04) — Native sheet review covers the first terrain, actor, effects and carrots. · [P15_FOUNDATION](evidence/P15_FOUNDATION.md) · [native.png](evidence/p15/native.png) · [walk.png](evidence/p15/walk.png)
- [P15.05](phases/P15/TASKS.md#task-p15-05) — Six nearest RGBA atlases, 2 px extrusion, no mips and deterministic outputs. · [P15_FOUNDATION](evidence/P15_FOUNDATION.md) · [dpr-2-4.png](evidence/p15/dpr-2-4.png)
- [P15.06](phases/P15/TASKS.md#task-p15-06) — WebGL2 rendered the packed scene and recovered once from a forced boot error. · [P15_FOUNDATION](evidence/P15_FOUNDATION.md) · [low.png](evidence/p15/low.png)
- [P15.07](phases/P15/TASKS.md#task-p15-07) — World post changes the lantern region and leaves controls alone. · [P15_FOUNDATION](evidence/P15_FOUNDATION.md) · [canopy-clear.png](evidence/p15/canopy-clear.png) · [canopy-on.png](evidence/p15/canopy-on.png) · [canopy-off.png](evidence/p15/canopy-off.png)
- [P15.08](phases/P15/TASKS.md#task-p15-08) — Directional cast masks reverse while contact stays anchored. · [P15_FOUNDATION](evidence/P15_FOUNDATION.md) · [sun-Day.png](evidence/p15/sun-Day.png) · [sun-Dusk.png](evidence/p15/sun-Dusk.png)
- [P15.09](phases/P15/TASKS.md#task-p15-09) — Medium flow, strips and ripples plus Low tile animation and foam. · [P15_FOUNDATION](evidence/P15_FOUNDATION.md) · [rain.png](evidence/p15/rain.png) · [bridge.png](evidence/p15/bridge.png)
- [P15.10](phases/P15/TASKS.md#task-p15-10) — English title, profile, recovery, save transfer and live selectors with explicit en-US. · [P15_FOUNDATION](evidence/P15_FOUNDATION.md) · [compact.png](evidence/p15/compact.png) · [recovery.png](evidence/p15/recovery.png) · [sampling.json](evidence/p15/sampling.json)
- [P15.11](phases/P15/TASKS.md#task-p15-11) — Lease counts, bounded pooled targets, generation guards and context recovery. · [P15_FOUNDATION](evidence/P15_FOUNDATION.md) · [wide.png](evidence/p15/wide.png) · [profile.json](evidence/p15/profile.json)
- [P15.12](phases/P15/TASKS.md#task-p15-12) — Twenty DPR and zoom samples, a walk sequence, trace and ownership review. · [P15_FOUNDATION](evidence/P15_FOUNDATION.md) · [nearest.png](evidence/p15/nearest.png) · [linear-reject.png](evidence/p15/linear-reject.png) · [walk.png](evidence/p15/walk.png) · [profile.json](evidence/p15/profile.json) · [sampling.json](evidence/p15/sampling.json)
- [P16.01](phases/P16/TASKS.md#task-p16-01) — Both layouts, a real fresh loop and separate legal machine fixture use one registry. · [REVISION](evidence/P16/REVISION.md) · [orchard-wide-fit.png](evidence/P16/0.1.0-e41d0595c09c/orchard-wide-fit.png) · [manifest.json](evidence/P16/0.1.0-e41d0595c09c/manifest.json) · [play.json](evidence/P16/0.1.0-e41d0595c09c/play.json) · [parity.json](evidence/P16/0.1.0-e41d0595c09c/parity.json)
- [P16.02](phases/P16/TASKS.md#task-p16-02) — Click, keyboard and endpoint interaction drove planting, watering, harvesting and carry. · [REVISION](evidence/P16/REVISION.md) · [steps.png](evidence/P16/0.1.0-e41d0595c09c/steps.png) · [manifest.json](evidence/P16/0.1.0-e41d0595c09c/manifest.json) · [play.json](evidence/P16/0.1.0-e41d0595c09c/play.json) · [parity.json](evidence/P16/0.1.0-e41d0595c09c/parity.json)
- [P16.03](phases/P16/TASKS.md#task-p16-03) — One unit left the shelf for 40 coins, with a visible departure. Four sales netted 160. · [REVISION](evidence/P16/REVISION.md) · [market-motion.png](evidence/P16/0.1.0-e41d0595c09c/market-motion.png) · [manifest.json](evidence/P16/0.1.0-e41d0595c09c/manifest.json) · [play.json](evidence/P16/0.1.0-e41d0595c09c/play.json) · [parity.json](evidence/P16/0.1.0-e41d0595c09c/parity.json)
- [P16.04](phases/P16/TASKS.md#task-p16-04) — Unwatered work completes at 15000 ms. Optional watering adds 10 percent once. Replant remains free. · [REVISION](evidence/P16/REVISION.md) · [field-cycle.png](evidence/P16/0.1.0-e41d0595c09c/field-cycle.png) · [manifest.json](evidence/P16/0.1.0-e41d0595c09c/manifest.json) · [play.json](evidence/P16/0.1.0-e41d0595c09c/play.json) · [parity.json](evidence/P16/0.1.0-e41d0595c09c/parity.json)
- [P16.05](phases/P16/TASKS.md#task-p16-05) — Real route to the opposite bank and unchanged oak occlusion test passed. · [REVISION](evidence/P16/REVISION.md) · [bridge-motion.png](evidence/P16/0.1.0-e41d0595c09c/bridge-motion.png) · [manifest.json](evidence/P16/0.1.0-e41d0595c09c/manifest.json) · [play.json](evidence/P16/0.1.0-e41d0595c09c/play.json) · [parity.json](evidence/P16/0.1.0-e41d0595c09c/parity.json)
- [P16.06](phases/P16/TASKS.md#task-p16-06) — Three reserved apples consumed once at start. Running state resumes. The frozen recipe gives one juice. · [REVISION](evidence/P16/REVISION.md) · [press-motion.png](evidence/P16/0.1.0-e41d0595c09c/press-motion.png) · [manifest.json](evidence/P16/0.1.0-e41d0595c09c/manifest.json) · [play.json](evidence/P16/0.1.0-e41d0595c09c/play.json) · [parity.json](evidence/P16/0.1.0-e41d0595c09c/parity.json)
- [P16.07](phases/P16/TASKS.md#task-p16-07) — Fit, E, inventory, stock, expansion, reload, resizing, error and keyboard cases passed. · [REVISION](evidence/P16/REVISION.md) · [compact.png](evidence/P16/0.1.0-e41d0595c09c/compact.png) · [manifest.json](evidence/P16/0.1.0-e41d0595c09c/manifest.json) · [play.json](evidence/P16/0.1.0-e41d0595c09c/play.json) · [parity.json](evidence/P16/0.1.0-e41d0595c09c/parity.json)
- [P16.08](phases/P16/TASKS.md#task-p16-08) — The same ripe cycle through four sales yielded 160 coins with and without feedback. · [REVISION](evidence/P16/REVISION.md) · [checkout.png](evidence/P16/0.1.0-e41d0595c09c/checkout.png) · [manifest.json](evidence/P16/0.1.0-e41d0595c09c/manifest.json) · [play.json](evidence/P16/0.1.0-e41d0595c09c/play.json) · [parity.json](evidence/P16/0.1.0-e41d0595c09c/parity.json)
- [P16.09](phases/P16/TASKS.md#task-p16-09) — WebGL used physical NVIDIA hardware. High and Ultra density scenes measured p95 7.2 and 7.1 ms. Medium gameplay measured 7.9 ms p95. · [REVISION](evidence/P16/REVISION.md) · [layer-final.png](evidence/P16/0.1.0-e41d0595c09c/device/layer-final.png) · [manifest.json](evidence/P16/0.1.0-e41d0595c09c/manifest.json) · [play.json](evidence/P16/0.1.0-e41d0595c09c/play.json) · [parity.json](evidence/P16/0.1.0-e41d0595c09c/parity.json)
- [P16.10](phases/P16/TASKS.md#task-p16-10) — Production IDB retained growth, sales, imports, backup identity and pending output. · [REVISION](evidence/P16/REVISION.md) · [blocked.png](evidence/P16/0.1.0-e41d0595c09c/blocked.png) · [manifest.json](evidence/P16/0.1.0-e41d0595c09c/manifest.json) · [play.json](evidence/P16/0.1.0-e41d0595c09c/play.json) · [parity.json](evidence/P16/0.1.0-e41d0595c09c/parity.json)
- [P16.11](phases/P16/TASKS.md#task-p16-11) — Dot accepted the revised Family Farm vertical slice after identifying the first submission deficiencies. · [ACCEPTED](evidence/P16/ACCEPTED.md) · [REVISION](evidence/P16/REVISION.md) · [manifest.json](evidence/P16/0.1.0-e41d0595c09c/manifest.json) · [review-a.png](evidence/P16/0.1.0-e41d0595c09c/review-a.png) · [review-b.png](evidence/P16/0.1.0-e41d0595c09c/review-b.png) · [starter.png](evidence/P16/0.1.0-e41d0595c09c/starter.png) · [checkout.png](evidence/P16/0.1.0-e41d0595c09c/checkout.png) · [orchard-wide-fit.png](evidence/P16/0.1.0-e41d0595c09c/orchard-wide-fit.png) · [willow-compact-fit.png](evidence/P16/0.1.0-e41d0595c09c/willow-compact-fit.png) · [night-play.png](evidence/P16/0.1.0-e41d0595c09c/night-play.png) · [play.json](evidence/P16/0.1.0-e41d0595c09c/play.json) · [device.json](evidence/P16/0.1.0-e41d0595c09c/device/device.json)
