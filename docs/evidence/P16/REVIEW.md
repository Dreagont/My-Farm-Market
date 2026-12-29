# Family Farm • first candidate 0.1.0-6b46c3077d57

**Independent verdict on 02e205e · REVISE.** This page preserves the first submission. The reviewer identified the missing and restored planting action. See [the revision](REVISION.md) for the follow-up and current decision.

Single-writer self-review, 29 December 2026. The independent visual decision is **pending**. Keep P16.11 in review, P16.12 closed to publication and P04 closed. This is an automated PC playthrough of the built preview with manual inspection of the images. There was no human playtest or independent sign-off.

## Open first

[Style master](../../../references/approved/ART_STYLE_MASTER.png) • [Endgame reference](../../../references/approved/FARM_ENDGAME_REFERENCE.png) • [Native sheet](native-first.png) • [Source review](art.md) • [File identities and sequences](0.1.0-6b46c3077d57/manifest.json)

| View | Before | Candidate and observation |
| --- | --- | --- |
| New Farm | [P03](../p03/starter.png) | [Medium 1366×768](0.1.0-6b46c3077d57/starter.png). A striped awning, bright hat, amber soil and a single gold action lead to the first planting. The trees use clusters of yellow-green over deep emerald. The slate and red gables visible in Fit use timber ribs, lit windows and planted foundations. |
| Field | [P03](../p03/ready.png) • [First iteration](0.1.0-8fb5dd1a6cb6/ready.png) | [Same Willow seed and camera as first iteration](0.1.0-6b46c3077d57/comparison-ready.png). The first iteration ran a bright line through the farmer. Brackets and an entry ellipse underneath the player now leave the face and hands clear. Dry comparison bed versus [watered bed](0.1.0-6b46c3077d57/ready.png). |
| Wide | [Orchard, detail](0.1.0-6b46c3077d57/orchard-wide.png) • [Willow, detail](0.1.0-6b46c3077d57/willow-wide.png) | [Orchard Fit](0.1.0-6b46c3077d57/orchard-wide-fit.png) • [Willow Fit](0.1.0-6b46c3077d57/willow-wide-fit.png). At 1920×1080 the western pumpkin and southern shops frame two open courts. The bridge and stalls stay visible across the glade. Dimmed stakes and locks have clear space around them. |
| Compact | [Orchard Fit](0.1.0-6b46c3077d57/orchard-compact-fit.png) • [Willow Fit](0.1.0-6b46c3077d57/willow-compact-fit.png) | [1×](0.1.0-6b46c3077d57/willow-1x.png) • [2×](0.1.0-6b46c3077d57/orchard-2x.png) • [3×](0.1.0-6b46c3077d57/willow-3x.png). At 1024×768 the initial 2× frame includes the stall, player and field. Wheel zoom preserves the chunky hat and path edge. Resizing from a wide window retains the prior center and can move the stall offscreen. Compare [resized](0.1.0-6b46c3077d57/orchard-compact.png) and [inventory](0.1.0-6b46c3077d57/compact.png). |

The references have more irregular ground clusters, richer silhouettes and much more diversity across whole districts. The new lawn still reads as broad lime areas at Fit. The repeated potting benches, straight river width, short wheat strip, large coin above checkout and lightly animated up-facing work pose deserve scrutiny. The customer queue uses only two costumes. The press indicators are small and the panel gives the precise status. Judge the actual full frames before deciding on further art production.

For CF-P16.11 compare [capture A](0.1.0-6b46c3077d57/review-a.png) with [capture B](0.1.0-6b46c3077d57/review-b.png). Identify the broken first action and inspect the restored screen. One screenshot uses a temporary visibility change in an isolated browser. Neither production code nor inventory was changed for the challenge. The reviewer should also inspect both original references, the actual code and full captures. Record reviewer, scope, verdict and exact identity separately. Missing build or compact evidence is rejected by the index checks. No automated check supplies an independent signature.

## Normal play and state

[Frame states and raw intervals](0.1.0-6b46c3077d57/play.json) record Willow seed 3097573014, 1377432961, 1527090569, 2826106544. New Farm received permanent Carrot and zero coins. Fit, select Garden 1 and E sent the player to the endpoint. Water contributed one tenth of the frozen 15 seconds of work. Harvested four at zero coins. Stocked four, then receipt retail:1 paid 40 for one with three left. Reload restored 160 after all four sales. [Buying the next plot](0.1.0-6b46c3077d57/expansion.png) spent 150 and left 10. No paid chest, money injection or machine was involved. The timed run includes capture overhead and an initial delay while exercising the challenge. Elapsed times from launch were about 28.6 s at harvest, 36.0 s at first sale and 77.2 s at expansion. Durable records are the latest committed IndexedDB revision, so a growing record can coexist with a projected ready frame before the next write.

The following strips extract unscaled pixels for motion comparison. Full original frames and timestamps remain in the build folder.

- [Player](0.1.0-6b46c3077d57/steps.png) shows idle, walk down, turn right, approach, plant, water, harvest facing up and carry left. [Carrots](0.1.0-6b46c3077d57/field-cycle.png) show the seed mounds, darker watered soil, two greens, emerging roots, ready roots, harvest burst and empty plot. The number of rendered roots varies with zoom and quality. The ledger determines yield.
- [Stall](0.1.0-6b46c3077d57/market-motion.png) shows arrival, browsing, till, [receipt](0.1.0-6b46c3077d57/checkout.png) and the departing buyer with a purchase. Moving a stack creates no payment. The real checkout commit triggers the coin and the text receipt stays visible after it.
- [Crossing](0.1.0-6b46c3077d57/bridge-motion.png) shows the changing glints, turquoise channel, bank shadows and player entering the bridge, crossing east, then leaving. See [full screen](0.1.0-6b46c3077d57/crossing-next.png). The opposite bank is unreachable with a sealed bridge. An added oak at 4,13 overlapped a separate oak's front test. Removing it restored the original unmodified regression.
- [Machine](0.1.0-6b46c3077d57/press-motion.png) shows idle, held, two running frames, ready, starved and [blocked](0.1.0-6b46c3077d57/blocked.png). Only the separate imported test scenario assumes completed construction, the first service bay and a supply of three apples. The starved fixture supplies too few. Reservation moves three to held. Start consumes exactly those three once and snapshots the 30 s recipe. Moving the bay and rejecting a different recipe leave the batch intact. A full warehouse keeps one juice pending across two reopens. Freeing one place by stocking a carrot delivers it once. [Resume](0.1.0-6b46c3077d57/running-resumed.png) • [Finished](0.1.0-6b46c3077d57/juice.png).

## Disproof and regression

| Cases | Observed checks |
| --- | --- |
| CF-P16.01 and .05 | The headless fixture and new game build real entities and IDs without a canvas. Navigation and layout tests cover variant geometry, reachable endpoints, authored graph and ranch constraints in isolation. Blocking the bridge removed both routes to 62,28. Family remains the only playable district. |
| CF-P16.02, .03, .04 and .08 | [Three browser replays](0.1.0-6b46c3077d57/parity.json) imported the same ripe cycle, interrupted work with movement and checked carry, harvested four and recorded four 40-coin sales each. Low used mute, reduced motion, no effects and zero customers. Medium and Ultra used sound and motion, with eight and sixteen respectively. Every final save matched headless replay at its own transaction times. Unit cases compare whole states on identical timelines at 30/60/120 FPS. Waiting on empty shelves produces no receipts. Sound controls and state parity were tested. Acoustic balance was not independently auditioned. |
| CF-P16.06 and .10 | The import backup preserved the previous identity. The actual preview database retained the blocked batch through reloads. Fault injection in the integration adapter aborts the checkout transaction before commit, then reopens, retries and loses ownership after commit. A fresh reader sees the single sale. Browser coverage includes quota, recovery, multiple tabs, English import, legacy 3.0 content and free replant. No physical power cut. |
| CF-P16.07 | A 149-coin profile disables the 150-coin purchase. The same shortfall produces NOT_ENOUGH_MONEY without mutation. COPY-EN-01/02, UI focus, resize, huge amounts, repeat prevention, loading, recovery and pointer conversion ran in the [37 browser tests](0.1.0-6b46c3077d57/browser.txt). |
| CF-P16.09 | Low through Ultra recorded equality of the stepped simulation against one advance. The isolated renderer remounts lighting and water and compares High with and without culling. [Base](0.1.0-6b46c3077d57/device/layer-base.png) • [shadow](0.1.0-6b46c3077d57/device/layer-shadow.png) • [light](0.1.0-6b46c3077d57/device/layer-light.png) • [emission](0.1.0-6b46c3077d57/device/layer-bloom.png) • [final](0.1.0-6b46c3077d57/device/layer-final.png). First diagnostic incorrectly hid the clipping mask. Corrected captures show cool shadow shapes, three local pools around the starter and selective warm emitters. Mask-only captures are now checked for nonempty pixels. |

Local checks passed for typecheck, lint and boundaries, 90 unit/integration tests, 79 documentation/asset/economy tests, content and atlas repacking, disposable negative gates, production build and 37 Playwright tests including DPR 1/1.25/1.5/2. Functional Playwright coverage uses SwiftShader. It does not measure the physical card.

## Physical device

Chrome 159.0.8154.113 headless, Windows 10.0.26300, Core Ultra 7 255HX, ANGLE WebGL 2 via Direct3D 11 on NVIDIA GeForce RTX 5070 Ti Laptop GPU, driver 621.47, DPR 1. Browser adapter asserted in both hardware scripts. Frame intervals below are wall-clock milliseconds between animation callbacks. They include scheduling and CPU load. They are not direct GPU timer queries or a monitor presentation trace.

| Workload | Duration | p95 | p99 | Maximum |
| --- | ---: | ---: | ---: | ---: |
| Built UI, Medium, 1366×768 → 1024×768 → 1920×1080 | 60.50 s | 7.5 | 8.3 | 97.4 |
| Corrected High, Orchard 1366×768 | 60.00 s | 7.1 | 7.4 | 11.5 |
| Corrected Ultra, Willow 1920×1080 | 60.00 s | 7.3 | 8.0 | 35.5 |

The gameplay run counted 8,691 callbacks. Four exceeded 16.7 ms around harvest and resizing. There were zero reported browser long tasks. The longest interval remains unexplained. These runs meet the p95 target with occasional visible hitches. Software browser regression, capture, other profiling and validation overlapped portions of the runs. The [corrected scene traces](0.1.0-6b46c3077d57/device/device.json) include before/after system GPU utilization and memory samples, JS heap, frame submissions, draw counts, backing sizes, culling, adapter and resource leases. Peak draw count was eight. High and Ultra p95 submission measured 1.3 and 1.8 ms. [Diagnostic build metadata](0.1.0-6b46c3077d57/device/passes.json) identifies the separate pass-only rerun.

[Earlier matrix](device/device.json) ran each preset at all three resolutions for 60 s each, p95 7.1–7.2 ms, p99 7.2–7.9 ms. This earlier scene bundle predates the wheat detail, oak and marker fixes. The two confirmation traces above use the corrected renderer. All isolated density traces move between Fit, detail, bridge and walking with twelve ripe beds, twelve machine visuals and an empty shelf. They omit the DOM, extra warehouse pads and active shoppers. A parallel deterministic plant timeline checks simulation consistency. These visual stress projections grant no real inventory. P19/P14 still need their full-map, long-session and release benchmarks, including advanced reflections. High water here has animated surface distortion and highlights.

## Reproduce locally

Use the existing production build for this identity. Running the capture commands again replaces the corresponding evidence. Use a separate checkout for independent recapture.

```
npm run build
node --import tsx tools/qa/slice.mjs
node --import tsx tools/qa/slice-zoom.mjs
node --import tsx tools/qa/smoke-customers.mjs --slice
node tools/qa/slice-device.mjs --confirm
node tools/qa/slice-device.mjs --layers
node tools/qa/slice-index.mjs
```

The device script without flags runs the full matrix. The scripts use installed Chrome and isolated temporary profiles. For manual inspection run npm run preview and visit /My-Farm-Market/preview/ locally. Root remains the legacy demo. Any accepted cutover requires a fresh full runtime CI and Pages path and explicit release versus preview save and live smoke verification.
