# Performance Verification V3

## Targets and evidence status

These are required implementation benchmarks, **not measured results**. The targets are defined in [PERFORMANCE_BUDGET](../design/PERFORMANCE_BUDGET.md), with the four preset limits in [GRAPHICS_PRESETS](../design/GRAPHICS_PRESETS.md) and lifecycle ownership in [RENDERING_ARCHITECTURE](../design/RENDERING_ARCHITECTURE.md). Only the active map has a Pixi scene, cosmetic navigation, active audio and GPU view resources; all owned maps continue the same authoritative simulation.

Measure desktop p95 frame intervals against 16.7 ms, on explicitly recorded hardware and preset. Target 60 FPS and ≤100 ms ordinary local input acknowledgement. Record 1366×768 and 1920×1080 separately, then resize to 1024×768 and repeat the route. Warm map switching targets 200–400 ms from selection to interactive view; cold network loading is reported separately. These targets may require tuning during implementation and are never claims about the current demo.

## Common measurement protocol

Use F50, F51, F52 and F53 from [the fixture table](V3_TEST_CASES.md) as their stages become available. Keep seed, camera route, keyboard/mouse actions and authoritative starting state identical across desktop sizes. Record English label lengths and the exact large number used in panel tests.

Use a release build with a fixed versioned fixture, deterministic command log and repeatable 60-second camera/input route. Record commit, date/time with timezone, browser/engine version, OS, CPU/GPU where available, actual device or emulation, viewport, DPR, preset, battery/power state where relevant, fixture version and seed. Preserve raw frame intervals and report sample count, p50, p95 and p99 rather than average FPS alone.

Separate simulation time, render submission, GPU time when available, DOM/layout, uploads, garbage collection and input latency. Record active views, actors, particles, listeners, tickers, workers, DOM nodes, atlas references, render targets, estimated GPU bytes, peak/settled heap and resource ownership. A missing browser API is a stated measurement limitation, never a value of zero. PNG download size does not estimate GPU residency.

Warm the scene, measure a stable window, run the stress action, return to the same baseline and let scheduled cleanup finish. Compare baseline and settled counters. Use heap snapshots when supported; do not call a retained intentional cache a leak, and do not excuse monotonically growing detached views as cache. Record thermal throttling and desktop hardware limits and the difference between emulation and hardware measurements.

## Required cases

| ID | Setup / action | Expected result | Gate |
|---|---|---|---|
| `PERF-V3-01` | Simulate 36 crop cells and 36 animal cells across three maps with production, retail, processing and export at high levels; render each active map in turn. | Every map advances with the same exact ledger results regardless of view; frame and simulation timings are measured separately; only one rendered map exists; aggregate quantities do not create proportional sprites or work per item. | P18 |
| `PERF-V3-02` | Run Tier 9 retail and Shopping Rush with maximum economic demand; record actors, queue tokens, checkout effects and frame traces in all presets. | Customer actors stay within 8/16/32/48 preset caps; employees within 4/8/12/16; economic sales remain identical; customer pooling and queue display stay bounded without omitting authoritative sales. | P13 |
| `PERF-V3-03` | Fill the ranch with 36 pens and exercise every animal animation, habitat, feed and collection indicator. | Animal actors stay within 12/24/48/72 preset caps; invisible actors do not keep individual tickers; product output is independent of displayed population; p95 and animation cost are recorded. | P18 |
| `PERF-V3-04` | Enable planting, feeding, collection, transport and retail automation across all maps; switch active views and compare the same command log. | Render, camera and pathfinding do not change simulation results; receipt coalescing remains bounded; automation is profiled without skipping economy work or precision; list virtualization handles large job histories. | P13 |
| `PERF-V3-05` | Combine night lighting, water, heavy rain, rush, mutations and concurrent rewards; compare Low through Ultra and reduced motion. | Particle, light, render-target and texture limits match each preset; selective bloom and water costs are individually visible in traces; no per-frame allocation growth; complete fallback visuals remain available. | P19 |
| `PERF-V3-06` | Traverse the densest farm and Tier 9 market for 60 seconds, repeatedly opening warehouse, research and export panels with very large quantities. | Desktop p95 ≤16.7 ms and local input acknowledgment ≤100 ms are evaluated on recorded hardware; virtual lists have bounded DOM; large-number formatting stays exact; culling does not hide actionable objects. | P13 |
| `PERF-V3-07` | Run a 30-minute session with repeated harvest, shopping rush, deliveries, panels, weather and preset changes; return to the baseline view. | Settled resource counts plateau after warm-up; no accumulating listeners, detached scenes, audio voices or timers; temperature-related degradation is reported; no unbounded journal-to-toast replay occurs. | P14 |
| `PERF-V3-08` | Switch among the three maps 100 times, including rapid repeated clicks, slow asset loads, load failure, cancel and reverse navigation. | Latest request alone mounts; stale completions release their leases; warm-switch latency is measured; shared atlas ownership remains valid; scene count returns to one and repeated-switch memory plateaus. | P18 |
| `PERF-V3-09` | Record heap and the allocation ledger before loading, at peak and after switching/cleanup for all presets; resize repeatedly and open large UI lists. | Estimated GPU residency respects 64/96/160/256 MiB target budgets or has a documented measured exception; pooled render targets are byte-bounded; CPU caches are accounted separately; absent GPU APIs are disclosed. | P19 |
| `PERF-V3-10` | Leave each map while its characters, particles, audio, loading promises and pooled targets are active; inspect ownership after disposal. | Inactive view owns no scene, input listener, ticker, active sound, pathfinding or unleased GPU target; shared textures are not destroyed while another consumer owns them; simulation of the unloaded map continues. | P15 |
| `PERF-V3-11` | Induce WebGL context loss/restoration in development, background/resume, device resize and renderer initialization failure; test fallback and retry. | Authoritative state survives; a clear recoverable UI appears; resources rebuild once from the asset registry; no doubled listeners or rewards; shader capability failure selects the declared complete fallback. | P19 |

## Offline and numeric stress

Run the architectural offline-equivalence cases at 1, 7, 30 days and a longer duration, without imposing a maximum absence duration. Measure total catch-up time, longest main-thread block, chunk count, peak memory, checkpoint recovery and progress UI. Processing beyond one second must report progress and remain recoverable. Advancing a background map is not an offline mode switch. The architectural ledger comparison is the correctness gate; this document adds responsiveness evidence.

Repeat suitable stress fixtures with unit values near and beyond ordinary Number precision. The number of sprites remains bounded when one thousand units becomes a vastly larger exact quantity. Opening detail, selecting an amount and Buy Max must preserve the authoritative type and rounding policy. Do not convert exact integers to floating point merely to improve a benchmark.

## Reporting and remediation

Store reports under `docs/performance/<commit>/<case>/` with traces, scenario script, hardware, metric definitions, comparison, diagnosis and limitations. If a target fails, profile the responsible layer, change a concrete mechanism such as batching, culling, pooling, update cadence or target resolution, then repeat the same trace and visual/ledger checks. Do not reduce simulated maps, silently cap absence, alter sale throughput, discard inventory or falsify screenshots to meet performance goals.

A report records the measured result and whether the target passed. An unresolved miss needs an explicit owner and release decision. P14 reruns the relevant release candidate cases; passing a metadata validator or the legacy Canvas demo is not a substitute for these measurements.
