# River study · P15 acceptance

Codex self-review on 2026-12-29 UTC. Runtime revision `f0f82bb`, production build `0.1.0-dbff9d9eb6ed`, schema 1, content 3.0.0 / WEB_BALANCE_V3. Scope is the rendering foundation on the existing [preview](https://dreagont.github.io/My-Farm-Market/preview/). The legacy demo still owns the root. No independent or owner approval of the new work is claimed.

## Reproduction

Fresh Chromium profiles on the production repository path. The 20×12 material study is deterministic, using integer coordinates and a presentation clock. Reduced motion pins its time to zero. No world seed, awards, gameplay collision or map state belong to this scene. The real profile tests use the P01 creation path with a fresh four-word random seed. The downloaded record carries that seed into replay. Corruption, balance display samples and forced writer faults are restricted to isolated test profiles.

1. Open the original root, refresh it, then open `/My-Farm-Market/preview/`. Check the footer, navy title panel and river. Interrupt the manifest and retry once.
2. Open display settings, walk, pan the bridge, change zoom, graphics, sky and bloom. Compare the two banks, deck, shadows and foreground crown.
3. Open New Farm from the keyboard. Type in the dialog, cycle focus both ways, dismiss with Escape and repeat with the mouse. Enter Đồi xanh, resize the window, Confirm and plant carrots.
4. Return to title. Lose and restore WebGL, reload and Continue. Compare the original save, complete the P01 harvest, shelf and sale flow and inspect export and import.
5. In a second tab confirm the disabled purchase reason before ownership transfer. In isolated copies damage the record and exercise recovery. Preserve all original bytes.
6. Delay the shop floor, choose pasture and then release the late response. Interrupt a garden download, retry and watch resource ownership during repeated swaps.

Local setup used Node 24.22.3, npm 11.19.1, Linux and Chromium 156.0.8078.79 with ANGLE SwiftShader. CI uses the repository pins. Run `npm ci`, `npm run lint`, `npm test`, `npm run test:content`, `npm run test:docs`, `npm run docs:check`, `node --test tools/qa/tag-completed-phases.test.mjs`, `npm run test:negative` and `npm run build` (includes typecheck and art verification). With local Chromium set PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH and run `P15_CAPTURE=1 npm run test:e2e`. The historical boot cases include mobile emulation. The P15 acceptance surface is desktop only.

## Review against the task contracts

| Probe | Expected rejection or invariant | Observed behavior |
|---|---|---|
| CF-P15.01 | Preserve original bytes, allow rearrangement and reject a missing original | Both supplied 1672×941 files opened and matched SHA-256. The absent-file fixture raised ENOENT naming the master. The new crossing changes the layout while retaining short figures, a gold brim, clustered tree lights and cool river marks. See [measurements](../design/VISUAL_TARGET.md). |
| CF-P15.02 | Reject a 32×48 avatar | Density validation named character.avatar. The 16×24 figure, 16×16 ground, 96 px bed and foot pivots follow the [native rules](../design/PIXEL_ART_RULES.md). The shop and depot in the source concepts measure about 6.6 and 5.8 worker heights. |
| CF-P15.03 | Reject a missing ready state, altered dimensions or stale approval before packing | Manifest negatives rejected the missing carrot state, invalid image dimensions and a frame edit after review. The explicit --release invocation returned exit 1 with 226 planned records outstanding. No production release is authorized by this study. |
| CF-P15.04 | Reject a concept substituted as runtime art | A reference source path was refused. The [native review](p15/art.md) covers 22 original sheets from editable stamps, including the revised back of the hat. Separate tree passes, water and walk frames also change independently at runtime. |
| CF-P15.05 | Keep identities, pixels and bundle memberships through a changed packing order | Byte comparison and reversed packing checked all frame pixels and extruded edges. Multi-entry pages changed UVs. Singleton pages keep their origin. Six 1024² RGBA pages use two pixels of extrusion, separated frames, nearest sampling and no mipmaps. |
| CF-P15.06 | Show a capability reason and a usable fallback | The pinned PixiJS 8.24.0 [WebGL path](../design/RENDERING_ARCHITECTURE.md) rendered through a native target. A missing fragment precision probe produced the explicit Low notice. A forced graphics initialization error left export available. Retry mounted one canvas. |
| CF-P15.07 | Post-processing must leave UI and canopy intact | Switching bloom off changed the lower lamp region. The upper 170 capture rows compared byte-for-byte equal and the DOM text and bounds stayed equal. Feet sort by Y, with a separate foreground crown that fades when the walker passes behind it. |
| CF-P15.08 | Reverse sun without moving hit targets or mutating the farm | Day and dusk reverse the skew of the alpha silhouettes and deck shadow while contact remains at the foot. Profile bounds, text and stored bytes matched. No shadow writes collision or input data. |
| CF-P15.09 | Keep the banks fixed through camera, zoom and preset changes | The bridge spans a blue central channel and two pale edges. Shader flow stays inside the channel, with separate static bank masks. Low retains four authored water frames, foam and glints. Advanced optical passes remain P19. |
| CF-P15.10 | Preserve English, Unicode and keyboard isolation | W and E typed into the field with identical reduced-motion canvas pixels. Tab wrapped and Escape restored focus. The disabled second-tab purchase described its actual writer conflict. Both browser preferences displayed 12,345 coins and preserved Đồi xanh through reload. |
| CF-P15.11 | Keep shared textures until final release and ignore obsolete loads | Unit leases survived the first release and evicted at zero. The late shop response could not displace pasture. A rejected garden request left the view usable until retry. WEBGL_lose_context paused presentation, allowed export and rebuilt one view with byte-identical stored data after planting. |
| CF-P15.12 | Reject blurred native pixels | The [nearest sample](p15/nearest.png) had zero broken test blocks. Forced [linear interpolation](p15/linear-reject.png) broke more than 40 and visibly softened the carrot taper, flower petals and stone joints. This override exists only in the isolated browser test. |

## English and save review

| Surface | Copy and interaction inventory |
|---|---|
| preview/index.html, main, bootstrap and BootScreen | Document language and title, load progress and retry, original demo links and accessible names, preview label and build, display controls, unavailable graphics and restoration messages. Decorative canvas is hidden from assistive technology. |
| TitleScreen, controls, SavePanel and queries | Farm profile region, New Farm, Farm name, Confirm, Back, Continue, keyboard dialog and return target, replacement warning, Import save, import preview, Confirm import, backup descriptions, export, writer transfer and retry, coin and plot counts, rank, dates and compact text. |
| Profile and play | Plant carrots, time to ready, harvest, protected/available/shelved/sold numbers, stocking, stall, purchase and price, Back to title, unavailable action reasons, read-only, saving, saved revision and clock warnings. |
| loadGame and saveTransfer | Invalid, oversized and future records, typed errors, recovery, Restore and Export damaged data. Unrecognized exceptions resolve to English fallback text. No file parsing exception becomes a label. |

COPY-EN-01 and the open portion of COPY-EN-02 used **en-US and vi-VN**. The profile browser suite and live smoke switched selectors together with the preview in `991eb0f`. English dates use explicit locale and exact coin integers retain grouping. Dynamic announcements use status or alert. The scene contains no text. The Unicode name is data. The current preview exposes only the starter crop, with no expanded catalog screens or numeric gameplay input. Full catalog, 29 screens and release coverage stay with P13/P14.

The P01 coordinator retains sole write authority over the global wallet and inventory. Projection reads only the committed crop state in play. Changing material never advances a stage. Only quality is stored separately as a device choice. Schema 1, the my-farm-market-preview namespace and separate release namespace, canonical IDs, balance, grants, RNG and legacy root remain intact. Regression covers the production UI loop, explicit transfer, reload, two tabs, handoff, quota/abort, corrupt current plus corrupt backup and no automatic replacement. No real power-loss or old public schema migration is claimed.

## Visual inspection

The original concepts and [native contact sheet](p15/native.png) were inspected before packing. No pixels from the references ship in the application. The study trades their broad panoramas for a single bed, the fork in the path, a figure at the crossing and two lanterns. The figure stays small against the environment. Boots, hat band and carrot tapers still separate at normal scale. The pixel density of the path joints matches that of the tree highlights.

- [Wide title](p15/wide.png) at 1920×1080 and [compact dialog](p15/compact.png) at 1024×768, DPR 1. The description wraps cleanly. The name has an unbroken cyan focus ring. Buttons remain separated. [Recovery](p15/recovery.png) keeps the explanation and export action visible in the narrow window. The ordinary entry uses responsive CSS sizing.
- [Day](p15/sun-Day.png) and [dusk](p15/sun-Dusk.png) show the lamp and trunk shadows switching sides. On [night](p15/night.png) the river still has two cyan margins and dark open water. Warm pools surround the two lamps without a broad halo over the interface. [Rain](p15/rain.png) cools the path and adds small water rings. [Low](p15/low.png) retains the crop silhouette, contact marks and foam. [Bridge](p15/bridge.png) shows uninterrupted banks up to the rail. These effects comparisons use a controlled 640×384 CSS host, including the 1280×720 desktop viewport with a 760 px full-page image.
- VIS-V3-16 used a 1366×768 viewport with the same host. The twenty dpr-* captures in this directory's p15 folder cover DPR 1, 1.25, 1.5 and 2 at zoom 0.5, 1, 2, 3 and 4. Eight one-pixel keyboard pan steps and the bridge framing exercise camera rounding. The [fractional DPR](p15/dpr-1.25-1.png) shows hard clusters with uneven physical pixel widths. [Overview](p15/dpr-2-0.5.png) deliberately drops fine detail and uses fewer crop sprites. [Bridge close-up](p15/dpr-2-4.png) keeps stepped shores aligned. No contrasting neighbor texels, gaps or one-pixel reversal seen in the samples. The canvas has an integer native camera. DOM text stays outside it.
- [Walk samples](p15/walk.png) run left to right then down. These are six real browser captures, with varying capture durations recorded in [sampling.json](p15/sampling.json). The stride, shadow, changing surface strokes and glints move while the bank and bridge remain fixed. For exact comparison the isolated test pins the presentation clock at 3375 ms. Compare the [clear crown](p15/canopy-clear.png) with the same occluded pose [with bloom](p15/canopy-on.png) and [without](p15/canopy-off.png). The hat remains legible through the leaves. A 60×48 physical pixel patch around the overlap matches across post settings, while the outer foliage changes opacity compared with the empty path.
- Run `node tools/qa/capture-motion.mjs` against `npm run preview` to sample motion and computed styles. The 56-character field stress case keeps focus through 1024 → 1366 → 1920 after removing the comparison fixture's fixed size. Repeated W, E and Space stayed inside the dialog. Button and input hit boxes reached 44 CSS px. Computed text ratios were 9.86 for the description, 11.10 for neutral action text and 9.67 for the primary action. Neutral and primary borders against the panel were 5.25 and 12.39. The focus ring on New Farm measured 9.96 against the panel. These checks use CSS colors and the nominal panel base, with a small variation possible from panel alpha. They do not establish full accessibility conformance.

## Defects found and corrections

A shader link mismatch on the first integration left the channel black. High precision now matches the vertex input, the program is probed before mounting and the visual checks include the actual channel. A north oak previously covered the corner of the planting bed. It moved ten native pixels east. The initial Medium study drew 25 crops and missed the 16-sprite limit. The corrected near and overview cases explicitly assert Medium 16/4 and Low 9/1. The first walk turned around below the canopy. Extending that cosmetic route to the crown made the occlusion check observable. None of these corrections changes wall time, game collision, inventory or economic rates. The initial isolated documentation test omitted files referenced by the new source notes. Its copy list now includes those files and keeps the original link checks.

## Timing and ownership · PERF-V3-10

Reproduce with the production preview at port 4173 and `node tools/qa/profile-render.mjs`. The [full run](p15/profile.json) started 2026-12-29T10:39:54.040Z on AMD EPYC 9V74 80-Core Processor, Linux 6.18.64, Chromium 156.0.8078.79, ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver), DPR 1. Power state and hardware counters were unavailable. The [separate Medium repeat](p15/repeat-1366.json) used `--repeat-1366` at 2026-12-29T10:44:49.986Z. Other local tools had generated contact sheets during the first interval. Both runs are retained.

Each 60 s pass used the same clock-driven walker, garden, 2× camera and one range input per second. Zoom and camera settings affect composition only. The columns give p50 / p95 / p99 in milliseconds except where marked. Draw count is WebGL calls per rendering callback. Input is synthetic slider dispatch to the following animation callback, including immediate camera submission. It excludes hardware and durable command latency.

| Window | Preset | Intervals / draws sampled | rAF | CPU submit | Draw calls | Input → frame | Long tasks |
|---|---|---|---|---|---|---|---|
| 1366×768 | Medium | 3441 / 1781 | 16.7 / 16.8 / 33.4 | 0.5 / 1.1 / 4.4 | 7 / 7 / 7 | 17.1 / 26.1 / 33.7 | 0 |
| 1366×768 | Low | 3579 / 480 | 16.7 / 16.8 / 16.8 | 0.4 / 1 / 6.6 | 3 / 3 / 3 | 16.7 / 21.6 / 22.2 | 0 |
| 1920×1080 | Medium | 2127 / 1627 | 33.3 / 50 / 66.7 | 0.6 / 2 / 4.6 | 7 / 7 / 7 | 34.8 / 50 / 60 | 0 |
| 1024×768 | Medium | 3588 / 1800 | 16.7 / 16.7 / 16.8 | 0.5 / 0.8 / 2.5 | 7 / 7 / 7 | 16.3 / 18.9 / 21.2 | 0 |
| 1366×768 | Medium repeat | 3499 / 1781 | 16.7 / 16.8 / 33.4 | 0.5 / 0.9 / 2.3 | 7 / 7 / 7 | 16.5 / 19.8 / 26.6 | 0 |

Browser callback intervals are distinct from new frames. Medium refreshes cosmetic animation at 30 Hz, Low at 8 Hz, with explicit redraw on interaction. The DOM is separate. The 16.7 ms desktop p95 target was exceeded in 4 of five windows. No hardware 60 FPS certification is inferred. The initial resource entries totaled 217602 encoded body bytes, excluding navigation, below the 8 MiB goal for this limited scene.

During Medium presentation the material changed between shop floor, pasture and garden at nominal 400 ms spacing. Selection to observed resource publication took 27 / 64.5 / 80 ms after ten warm-ups, with 0 of 100 above 400 ms. This includes fetch, decode and view replacement on localhost. It does not time interactivity in a gameplay map.

| Switch | Surface | Sprites | Views | Targets | Listeners | DOM nodes | Workers | Settled JS MiB |
|---|---|---|---|---|---|---|---|---|
| 10 | map.market | 391 | 1 | 2 | 56 | 399 | 0 | 6.24 |
| 60 | map.home | 407 | 1 | 2 | 56 | 399 | 0 | 6.38 |
| 110 | map.ranch | 391 | 1 | 2 | 56 | 399 | 0 | 6.39 |

Sampled JS heap ranged from 6.95 to 11.16 MiB across the timing passes. CDP garbage collection preceded each ownership snapshot. Heap dimensions are browser estimates and the three snapshots do not constitute a long-session leak proof.

Each snapshot has exactly one lease each for shared.core, content.crops, fx.river and one surface. Each RGBA8 1024² atlas accounts for 4 MiB. Four live sources total 16 MiB, with one extra 4 MiB surface during a normal transition. Two 320×192 RGBA8 scene targets cost 0.47 MiB combined. The native color buffer is another 0.23 MiB. Up to three 80×48 lighting masks add 0.044 MiB per Medium view. A 64×192 water filter region can occupy 0.063 MiB at 64×256. The controlled color resources are roughly 17 MiB settled, below both 64 and 96 MiB limits. This is an estimate. Driver allocations, filter-pool retention, browser back buffers, GPU completion, upload, layout and GC pause times were not isolated.

One outer animation scheduler handles the active scene. Disposal frees the old sprite tree, filter, lighting textures and leases, returning the native target to the bounded pool. No actor callback is owned outside its scene. These samples have one avatar, two lamps, five glints and up to four rain rings. There is no map-owned audio, particle engine, employee navigation or gameplay map simulation here. F53 and F55, three-map ledger parity, 30-minute play, advanced effects, hardware and cross-browser tests remain future work.

The 1366 repeat reproduced 16.8 ms, so screenshot processing does not explain the full difference. A separate [1920 diagnostic](p15/compositor-1920.json) used `--compositor-1920`, changing only Chromium composition with `--disable-gpu-compositing` and retaining the same WebGL2 SwiftShader renderer, camera route and seven calls. Its frame p95 was 16.8 ms and CPU submit p95 was 1 ms, with seven observed long tasks (50–108 ms). This points to compositor sensitivity in this software setup. It does not replace the default 50 ms result or justify modifying browser settings. No browser launch flags changed in the shipped application.

PERF-V3-10 is the P15 ownership check. Its counters remain bounded through the repeated selection stress. The representative gameplay frame target is still open under PERF-V3-06 and the hardware matrix. In particular, repeat at 1920×1080 with hardware acceleration before relying on these timings for the gameplay slice. No target, effect or simulation rule was relaxed.

## Acceptance record

[Development CI](https://github.com/Dreagont/My-Farm-Market/actions/runs/52503404502/job/162430763017) at `dcf4307` passed type and module checks, 56 runtime tests, the content and deterministic pack checks, 65 validator cases, one tag regression, the production build and all 26 browser cases. The prior parallel run timed out during Chromium context creation before a boot test. The replacement uses one worker without retries, timing or assertion changes. The runtime assets, code and build inputs are identical to the inspected `f0f82bb` revision. Subsequent changes only record evidence, synchronize status and add the optional profiler diagnostic.

The local browser matrix ran the 14 boot and profile cases plus 11 render cases before the cosmetic route correction. The local rerun on the accepted build covered all 12 render cases, the profile smoke, motion sampling and the traces above. CI repeated the complete suite on the corrected build. The local controlled negative suite exercised invalid boundaries and content. The expected refusal of a full-catalog release remains separate from these foundation checks.

Self-review accepts P15.01–P15.12 for the technical scene. P02.01 is eligible. No P02 implementation, Family gameplay slice, production art approval, frame-rate certification, or change to the publisher is included.

## Publication

The annotated v3-p15 tag resolves to `bceb2147202a2ba12668df3e82e5421b4b637775`. [Development CI](https://github.com/Dreagont/My-Farm-Market/actions/runs/52504388622) and [main CI](https://github.com/Dreagont/My-Farm-Market/actions/runs/52504437923) passed for that commit. Main reported 56 runtime, 65 validator, one tag and 26 Chromium cases.

The existing [Pages workflow](https://github.com/Dreagont/My-Farm-Market/actions/runs/52505181018) published the verified artifact. The [live browser job](https://github.com/Dreagont/My-Farm-Market/actions/runs/52505181018/job/162437072462) checked out that SHA and downloaded web artifact 18138840172. It reported Profile smoke PASS on 2026-12-29 at 10:54:54 UTC for `0.1.0-dbff9d9eb6ed`. In a clean vi-VN context the job checked the public metadata and original root, matched the [preview](https://dreagont.github.io/My-Farm-Market/preview/) footer, checked English language and buttons, created Đồi xanh and found the farm after reload. Recovery and injected faults stayed in isolated local and CI fixtures. No publisher settings changed.
