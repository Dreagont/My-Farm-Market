# Family Farm • second submission • 0.1.0-e41d0595c09c

**Review outcome added after submission.** The [independent reviewer accepted this slice](ACCEPTED.md). The independent reviewer returned REVISE on [the first submission](REVIEW.md), commit 02e205e27e31c99ad204902bc4649660860ab86b. They inspected both originals and identified the absent gold planting action in A and its return in B. They requested a smaller HUD, more natural terrain, varied service lots and clearer stock, coin and press cues. This is the single writer's response on 29 December 2026. The following record describes the preview before cutover.

## Full frames for review

[Style master](../../../references/approved/ART_STYLE_MASTER.png) • [Endgame reference](../../../references/approved/FARM_ENDGAME_REFERENCE.png) • [Original sheet](native-first.png) • [Revised sheet](native.png) • [Art notes](art.md) • [Indexed captures](0.1.0-e41d0595c09c/manifest.json)

| View | Matched camera mode and desktop | What to inspect |
| --- | --- | --- |
| Willow starter | [before](0.1.0-6b46c3077d57/comparison.png) → [revised](0.1.0-e41d0595c09c/comparison.png) | Same seed, Medium 1366×768, 2×, origin (0, −34). Compare the warm sign, path arrow, stone apron, meadow edges and small plot coin against the references' quiet paths and bright leaf clusters. |
| Ripe Willow | [before](0.1.0-6b46c3077d57/comparison-ready.png) → [revised](0.1.0-e41d0595c09c/comparison-ready.png) | Same 2× camera at (0, −396). Warm wood and dark soil separate the player and crop from the lawn. The [watered bed](0.1.0-e41d0595c09c/ready.png) and [playable night](0.1.0-e41d0595c09c/night-play.png) show different light and watering states. |
| Real new save | [before](0.1.0-6b46c3077d57/starter.png) → [revised](0.1.0-e41d0595c09c/starter.png) | Both Willow at 2×, independently generated seeds. A stone and brass journal keeps money, clock, current goal and the next action together. [Hide HUD](0.1.0-e41d0595c09c/willow-folded.png) leaves the labeled controls available. |
| Register | [before](0.1.0-6b46c3077d57/checkout.png) → [revised](0.1.0-e41d0595c09c/checkout.png) | 1024×768, Medium, Watch stall at 2×. Four on display before payment, then three, one receipt and 40 coins. Camera x shifts from −154 to −160. The gold marker and flying number remain separate. |
| Orchard | 1920×1080 detail [before](0.1.0-6b46c3077d57/orchard-wide.png) → [revised](0.1.0-e41d0595c09c/orchard-wide.png) • Fit [before](0.1.0-6b46c3077d57/orchard-wide-fit.png) → [revised](0.1.0-e41d0595c09c/orchard-wide-fit.png) | The display alternates stacked wood, planters and potting stands. All twelve bays keep their authored positions. |
| Willow | 1920×1080 detail [before](0.1.0-6b46c3077d57/willow-wide.png) → [revised](0.1.0-e41d0595c09c/willow-wide.png) • Fit [before](0.1.0-6b46c3077d57/willow-wide-fit.png) → [revised](0.1.0-e41d0595c09c/willow-wide-fit.png) | The river edge has ripples, stone steps, reeds and glints. The deck stays on its existing route. |
| Compact Fit | Orchard [before](0.1.0-6b46c3077d57/orchard-compact-fit.png) → [revised](0.1.0-e41d0595c09c/orchard-compact-fit.png) • Willow [before](0.1.0-6b46c3077d57/willow-compact-fit.png) → [revised](0.1.0-e41d0595c09c/willow-compact-fit.png) | Native Fit now yields 75.9% at 1024×768, previously 68.2%. The header moved off the top service row after a draft obscured it. Wide Fit remains 110.7%. |
| Compact detail | [Orchard](0.1.0-e41d0595c09c/orchard-compact.png) • [Willow](0.1.0-e41d0595c09c/willow-compact.png) • [1×](0.1.0-e41d0595c09c/willow-1x.png) • [2×](0.1.0-e41d0595c09c/orchard-2x.png) • [3×](0.1.0-e41d0595c09c/willow-3x.png) | The first two retain the resized camera. The last three start directly in a compact desktop. [Inventory](0.1.0-e41d0595c09c/compact.png) shows four available and the real transfer action. |
| Lighting | High Orchard [before](0.1.0-6b46c3077d57/device/layer-final.png) → [revised](0.1.0-e41d0595c09c/device/layer-final.png) • night [before](0.1.0-6b46c3077d57/device/Night.png) → [revised](0.1.0-e41d0595c09c/device/Night.png) | Identical isolated density workload. Local pools around the arrow, stall and pumpkin frontage anchor the scene. These two views use the renderer fixture. |

The originals have more varied silhouettes, organic shoreline shapes and more diverse ground cover. The channel axis and walks remain straight. At Fit, the 256 px meadow repeat and the two rows of three repeating prop types remain discernible. The acreage is deliberately open. The two shopper costumes and subtle up-facing work poses remain. At the east boundary the camera stops at the edge of the map, leaving a dark margin below the journal. Long names, large balances and full machine status can require scrolling inside it.

Compare [A](0.1.0-e41d0595c09c/review-a.png) and [B](0.1.0-e41d0595c09c/review-b.png) for CF-P16.11. The injected browser fault never changes a save. The identity and compact-capture omission checks in the index cover the evidence portion of CF-P16.12 only. No root switch, release import, live smoke, tag or publication occurred.

## Actual play and regression

[Gameplay](0.1.0-e41d0595c09c/play.json) has 49 full frames with camera, preset, lighting, receipt, inventory, raw intervals and timestamps. Fresh Willow seed 4201982642, 2122848638, 2590195970, 2540200548. After free planting and watering, [harvest](0.1.0-e41d0595c09c/harvest.png) gave four carrots at zero coins. Only the checkout commit paid the farm. [Reload](0.1.0-e41d0595c09c/resumed.png) retained 160 and [the next plot](0.1.0-e41d0595c09c/expansion.png) left 10. The earlier five-carrot development capture used a different fresh seed. No reward, rate, collision, map ID, save schema or seed right changed in this revision.

- [Movement](0.1.0-e41d0595c09c/steps.png) • [growth](0.1.0-e41d0595c09c/field-cycle.png) • [shopping](0.1.0-e41d0595c09c/market-motion.png) • [crossing](0.1.0-e41d0595c09c/bridge-motion.png) • [Juicer](0.1.0-e41d0595c09c/press-motion.png). These are 1:1 extracts from the full frames. The strip coordinates now follow the camera. The press meter, jar and warning change with the actual batch. The separate test import supplied a press and three apples. [Blocked](0.1.0-e41d0595c09c/blocked.png) retains the pending juice. [Finished](0.1.0-e41d0595c09c/juice.png) shows one.
- [Parity](0.1.0-e41d0595c09c/parity.json) checked the fixed four-carrot replay at Low, Medium and Ultra with 0, 8 and 16 visible customers allowed. Low used mute, no effects and reduced motion. All three matched the full headless state at their transaction times through four sales for 160. [Zoom checks](0.1.0-e41d0595c09c/zoom.json) cover both compact variants, square pixels, aligned edges, header placement, toolbar width, folding and unchanged player position.

## Hardware measurement

Installed Chrome 159.0.8154.113 headless on Windows 10.0.26300, Intel Core Ultra 7 255HX. Both capture programs asserted the physical ANGLE NVIDIA GeForce RTX 5070 Ti Laptop GPU via Direct3D 11. Driver 621.47, DPR 1, WebGL 2. The table measures elapsed milliseconds between animation callbacks, including CPU scheduling. It cannot establish monitor presentation or GPU execution time.

| Workload | Seconds | Samples | p95 | p99 | Maximum | Above 16.7 ms |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Production Medium with HUD, 1366×768 → 1024×768 → 1920×1080 | 60.50 | 8,695 | 7.9 | 9.2 | 73.2 | 7 |
| Isolated High Orchard 1366×768 | 60.00 | 8,635 | 7.2 | 8.1 | 31.4 | 3 |
| Isolated Ultra Willow 1920×1080 | 60.00 | 8,638 | 7.1 | 7.8 | 22.9 | 1 |

The longest gameplay interval ended about 17.95 s into the trace near harvest. No browser long tasks were recorded, and the cause remains unresolved. All three runs meet the p95 target on this machine. The gameplay, graphics, screenshots, parity and software browser tests overlapped for parts of this measurement. The earlier 97.4 ms hitch belongs to the previous candidate.

[Scene traces](0.1.0-e41d0595c09c/device/device.json) include the separately built harness identity, adapter, before and after GPU samples and workload. High and Ultra both reached eight draw calls, with p95 submission at 1.6 and 1.7 ms respectively. Twelve ripe beds and twelve press visuals exercised Fit, detail, bridge and walking. These runs omit active shopping, extra warehouse pads and DOM. Each checked a parallel deterministic timeline. High also checked culling equality and nonempty [base](0.1.0-e41d0595c09c/device/layer-base.png), [shadow](0.1.0-e41d0595c09c/device/layer-shadow.png), [light](0.1.0-e41d0595c09c/device/layer-light.png) and [emission](0.1.0-e41d0595c09c/device/layer-bloom.png) passes. The earlier all-preset matrix was not repeated or credited here. Long-session, full warehouse density, other devices, listening tests and live deployment remain outside this measurement.

## Reproduce

Use `npm run preview` on this build and open `/My-Farm-Market/preview/`. See [the first submission](REVIEW.md) for the capture commands. Use the two-trace `--confirm` run, which includes the lighting passes. Running captures in the same checkout replaces evidence, so use a separate local copy for recapture.

## Verification record

The production build and typecheck, lint and module boundaries, 90 runtime tests, content and atlas repack, disposable negative gates, 79 documentation checks and [37 browser tests](0.1.0-e41d0595c09c/browser.txt) passed. Functional coverage used SwiftShader and included DPR 1, 1.25, 1.5 and 2. The intermediate suite overlapped a rebuild because a log guard matched the words “failed manifest” in a passing test name. Its English recovery reload timed out waiting for Recover farm. That mixed run is excluded. The final suite started after the build completed, retained the same files throughout, and covered recovery in both locales. A local preview server took over the same port when the earlier process ended. No browser assertion or timeout was relaxed.
