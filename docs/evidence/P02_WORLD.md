# P02 · Playable world

Solo implementation and self-review. Original main 2ca9d9e, WEB_BALANCE_V3 3.1.1, schema 1, parcels v2. No stage, speed, price, starter grant or unlock changes.

## Registry checkpoint

P02.01 • Build 0.1.0-f639fc40392e. npm ci, check, npm test (62), lint, typecheck and production build. See tests/unit/world.test.ts and src/content/world.ts. F57 even/odd words 0 and 1 followed by 2,3,4. Family denies market, growing denies ranch. Full occupied grid flood reached every service, fixture and approach on both variants, all stages and all nine tiers. Preserved the first twelve names as well as logical addresses after finding numbering changed with east district insertion. Corrupt bounds, reserved service overlap, glade intrusion, removed last pen link and bridge obstruction detected. One in-flight Carrot persisted identically through layout 1 binding, re-export and reload. Invalid layout versions and unknown variants refused. Prior strict 3.0.0 content reader and schema rejection tests retained. This checkpoint changes data only. Runtime imagery, A* and device input are evaluated separately below.

## Integration plan

P02.02–05 project committed field and lot identities, order by feet and route a 5 tile/s avatar over the validated grid. Remove one edge, compare walking with idle, cross the bridge and replace a live target. P02.06–10 route focused input through the actual snapped camera, re-read entity, cycle and quantity on arrival and leave command authority with the profile host. Cancel capture, remove a target, scroll a dialog and compare IDs after resize. P02.11–12 fade only the occluder, preserve hit boxes and exercise loss during pan. Count leases, submissions and frame intervals with the scene active. No fixture grants in the shipping entry.

## Runtime and fixture boundary

The production preview at `/My-Farm-Market/preview/` uses build `0.1.0-cb3e94105857` (runtime checkpoint `79ceeeb`). A new profile and Continue enter the actual Family scene. The P15 study remains on the title screen. The old demo still owns the root. The manifest, P15 sheets, balance tables and Pages workflow are unchanged.

- The stage registry reads the versioned origins, footprint, service bays, glades, size, variant replacements and independent links in [world-layout.v3.json](../design/world-layout.v3.json). Both directional choices come from a single undirected frontier shared by the scene, list, codec and PurchasePlot. The Family graph is identical for both variants. At expansion the even variant links 0:3 to 0:4, the odd variant picks its own edge. Position 3:0 starts at y46 or y48. No coordinates come from parsing an address.
- The preview only accepts implemented Family save state. A version-one layout binds the first seed word once, then persists layout 2 and its variant at the next write. The strict old content reader still handles 3.0.0. The field, cycle, starter right, inventory, ownership order and wallet remain in the same preview database. Device-local camera preferences include save ID and map ID. A view cannot change the release slot.
- Unit fixtures use F00_NEW seed [1,2,3,4] and the two parity seeds in the registry checkpoint. F21_HUGE_NUMBERS buys eleven plots via prepare, re-importing the entire authoritative state after every step. Eleven receipts, exactly the sum of canonical prices for ordinals 2–12, empty frontier. A skipped neighbor and an eastern plot are both refused before spending. This fixture funds the test via the existing gift ledger. No such grant is in the app.
- F57 uses real registry, collision, path and render code. 12/36/72 are capacities. All twelve starting positions survive expansion. Ranch ownership projections exercise 0/1/36 pen placements and independent row-major grants. F50–55 are covered here only for corresponding geometry, occupancy and view lifetime risks. Future transactions, migrated notifications and running facilities on inactive maps still need end-to-end tests when those stages exist. SIM-MAP-03/08/09 remain with those integrations. No unlock or economic simulation is invented for screenshots.

## F57 render observations and trace

Run `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium node tools/qa/profile-world.mjs`. This builds a separate optimized Vite entry for test projections only. It is absent from the published artifact. The [raw trace](p02/frames.json) records the browser, CPU, chunk identities, intervals, submissions, bounds, textures and swap samples. The capture used the scene of checkpoint 4070fa0, entry districts-BXnTgkLk.js. The later renderer correction for Pixi backing rounding multiplies coordinates by 1 at the integral dimensions and DPR 1 used here. Settled wheel scale, pointer handling and save typing changes are outside this fixture. The production browser checks below exercise those changes on the final build.

Opened all six Medium, Day, 1366×768, DPR 1 captures. [Willow Fit](p02/willow-fit.png) and [Orchard Fit](p02/orchard-fit.png) preserve the paired northern gardens, broad green, southern terraces and three columns across the eastern bridge. The southern and eastern offsets vary. [Willow detail](p02/willow-detail.png) and [Orchard detail](p02/orchard-detail.png) show the stagger and clear stone entrances with full carrot coverage. Both detail images matched the same frame with culling off byte for byte. [Ranch](p02/ranch.png) separates pasture pads from the service bank and pond. [Market](p02/market.png) shows the large T9 floor, fixture rows, service strip and road. These two are geometry checks. Service buildings reuse shared trim and reserved lots. Final retail and animal art and content remain due.

Each run draws continuously for at least 60 seconds at full home occupancy. Four consecutive 15 s sections alternate Fit, west detail, Fit, east detail. An A* agent changes destination at section boundaries. A real planted starter state advanced alongside each run equals the independently advanced control at 60 s, including RNG, quantities, receipts and remainders. The synthetic full beds only drive rendering. Browser and response error list empty.

| Desktop | Preset | Willow p95 ms | Orchard p95 ms | Max GL submissions |
|---|---|---:|---:|---:|
| 1024×768 | Low | 416.1 | 535.6 | 5 |
| 1024×768 | Medium | 543.0 | 688.6 | 8 |
| 1366×768 | Low | 1202.9 | 743.8 | 5 |
| 1366×768 | Medium | 1083.5 | 1313.1 | 8 |
| 1920×1080 | Low | 886.2 | 903.4 | 5 |
| 1920×1080 | Medium | 3170.4 | 2861.9 | 8 |

The 16.7 ms budget remains **open**. Chromium 156.0.8078.79, headless SwiftShader, four shared CPU cores with concurrent build and browser work. The slowest traces only sampled 47–50 frames. These timings make no prediction of device FPS. P16 needs isolated hardware runs, compositing, interaction latency and independent visual review. Production skips unchanged off-river frames. The stress harness requests every draw. No simulation tick is suppressed by the renderer.

At 1024 Medium, willow Fit had 8,701 live and 432 skipped tracked sprites versus west detail 2,972 and 6,161. Counts include crop density changes. Mode snapshots record 16,777,216 atlas bytes, 87,040 material bytes, 1,474,560 estimated light bytes, 327,680 water bytes and 3,145,728 RGBA backing bytes. These are resource estimates, excluding driver overhead. Across 100 swaps each scene had one mounted view and one lease per required bundle. CDP post-GC samples stayed at 53 nodes and 23 listeners, JS heap 16.3–23.5 MB depending on map. The fixture has no production HUD.
## Production visual review and counterfactuals

Self-review, one writer. Playwright Chromium on the actual optimized preview 0.1.0-cb3e94105857, Medium, desktop, DPR 1 unless specified. Browser saves have fresh IDs and seeds, farm name Đồi xanh · WE. Both layouts intentionally share the same first twelve coordinates and edges. Captures were opened and checked against the running tests, DOM state and exported receipts.

| Contracts | Intervention and observation |
|---|---|
| CF-P02.01, MAP-BEDS-01 | Denied inaccessible stages and damaged shapes, disconnected last paddock, broken bridge and glade intrusion. The separate two-tile static flood and actual avatar grid both reached the approaches. |
| CF-P02.02 and .11 | [Behind](p02/oak-back.png) at (3,8) the hat is visible through the crown. [In front](p02/oak-front.png) at (3,11) the tree is opaque and behind the player. Draw order crosses y172. The [awning](p02/awning.png) above the [selected stall](p02/stall.png) fades while the outline and southern ring remain solid. Unit hit (144,65) returns store at both 45% and 100%. The DOM stays clear of post-processing. |
| CF-P02.03 | [Start](p02/start.png) at 1366×768 shows the hat above the north court and bare first field. [Fit](p02/family.png) at 69% separates two golden options from nine muted locks. The center green stays open. Removing only one edge changes that bed to locked and deletes its trail. |
| CF-P02.04, SIM-01 and SIM-MAP-02 | [Compact](p02/compact.png) and [walk](p02/walk.png) at 1024×768 show the moving follow camera. The follow camera tracks the avatar along the east side of the field. The cyan gate remains south. The browser sampled walking, arrival and a subsequent leftward foot change. A half-step takes 100 ms. At 30/60/120 Hz with jitter over 600 s walking and idle states match exactly. |
| CF-P02.05 | Redirected a crossing from (63,27) to (62,28). The [bridge](p02/bridge.png) endpoint is at world (1000,456) on the east bank inside the rail. No receipts. Unit route replay checks only deck cells through water, all cardinal edges and one callback after replacement. |
| CF-P02.07 and .08, UI-01/02, MAP-08 and MAP-ZOOM-01 | DPR 1/1.25/1.5/2, 1366×768 → 1024×768 → 1920×1080. Detail 2× → Fit → starter → 4× → 1× → 0.5× → Fit → Detail restores 1×. Re-selected the same ID and exported zero receipts. Cancelled drags via blur, threshold return, capture loss and resize. Separate per-map snapshots restored at fractional DPR, stable selection hit after clamping and resize. Eight 15 ms wheel steps stayed within half a backing pixel before clamping. |
| CF-P02.09, CMD-02 | Removal, identity change, empty shelf quantity and stale cycle each cancelled the pending interaction. Unchanged target committed once. With the real host, E took the player to the garden and produced exactly one Plant receipt. The existing revision, replay and single-writer tests remain active. |
| CF-P02.10, UI-04/06 and COPY-EN-02 | [Scrolled menu](p02/modal.png) shows readable service names, Close focus and the farm dimmed behind it. Wheel stayed in the list. Escape returned focus. [Legacy import](p02/legacy.png) at 1024×768 wraps the long Unicode name and prints 1,000,000,000,000,000,000,000 coins. Garden 5 shows Garden 1 and 150 coins. Purchase selected 1:0 exactly. Harvest and replant gave cycle:2 without another debit. Missing English seed-kiosk key breaks the exact service-name check. Both en-US and vi-VN browser preferences preserve English controls. |
| CF-P02.12, VIEW-01 | Lost actual WebGL context mid-pan. The status changed to Graphics paused. Restore retained one canvas, selected store, identical translation, scale, save ID and receipt list. Preview animation and input release their listeners and pending paths on exit. The simulation host and writer lock are separate. |

### Corrections during review

- [Development CI 52514201951](https://github.com/Dreagont/My-Farm-Market/actions/runs/52514201951) exposed a DPR-dependent test input. Physical CDP deltas delivered fractional CSS deltas. The test now observes and asserts the DOM event before checking the exact transfer function. The app compensates for Pixi backing rounding in the rendered transform. Detail remembers the last settled interaction zoom. Intermediate animation samples no longer change it.
- A redundant click-follow switch could move a free view away from a distant destination. A free pan now stays in place until Follow or an explicit interaction.
- A root reload under local Vite triggered a browser request for /favicon.ico outside the repository prefix. The built legacy entry now links the existing coin sprite. The original index.html is byte-identical to 2ca9d9e. The initial preview review used 0.1.0-d702e44bdf18. Rebuilt and repeated the production captures, profile and world smoke on 0.1.0-cb3e94105857 after both fixes. The F57 fixture compatibility analysis above is unchanged.

- [Development CI 52515440008](https://github.com/Dreagont/My-Farm-Market/actions/runs/52515440008) caught repeated Space being suppressed even in an editor. Limited repeat suppression to button activation. CF-P02.06 and UI-03 use native text and number fields inserted in the real Inventory dialog by the test, because the starter profile has no quantity editor yet. The corrected build preserved both spaces and repeated W and E. No movement or command leaked, and focus returned to Inventory. This change has no effect on the screenshots or rendered world.

## Lifetime and regression results

MAP-09 runs `node tools/qa/world-smoke.mjs` against the production preview on port 4173 in an isolated vi-VN Chromium profile. The [mount log](p02/mounts.json) shows one document, one view, two pooled targets and one reference to each of four bundles. Across 20 gameplay mounts and five rounds of Inventory or Settings per mount, focus returned after each Escape. Post-GC nodes were 463 then 477 at samples 5, 10, 15 and 19. Listeners stayed at 85. Heap rose from 11.4 to 13.3 MB over this short run. Keep the long soak open. Fit selection, one real Plant command, export, reload and Continue retained layout 2, selection and Unicode name. One receipt and zero errors.

Local checks used Node 24.22.3, npm 11.19.1 and Chromium 156.0.8078.79. CI uses the repository-pinned tools. Commands run from the project root:

- `npm ci`, `npm run typecheck`, `npm run lint`, `npm test` (73), `npm run test:content` including economy, template and atlas/repacking checks. No edits to balance values or historical assertions.
- `npm run docs:check`, `npm run test:docs` (79), `node --test tools/qa/tag-completed-phases.test.mjs` (1) and `npm run test:negative` (isolated import, type, boundary and catalog faults rejected, restored controls passed).
- `npm run build`, `npm run preview`, `P02_CAPTURE=1 npm run test:e2e` (33 cases before the extra editor test), then the corrected editor case and final world suite. Set PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH to the installed Chromium where needed. Browser checks include the previous boot, title, save and render gates. P00 mobile regressions are historical only.
- `node tools/qa/smoke-profile.mjs http://127.0.0.1:4173/My-Farm-Market/` exercises the same profile and one-mount world smoke used by the existing publisher. Only the test harness gained an additional live check. No workflow, permission or publishing configuration changes.

The self-review used the task cards, acceptance, test plan, review checklist and source contracts. Reviewed the graph at the codec and command boundaries, cancelled stale targets, screen inverse, room for the HUD, visual bounds, context loss and asset ownership. Re-run on hardware at P16 and with each expansion. This is a desktop preview assessment, with no release cutover or independent sign-off.

[Runtime branch CI 52516464326](https://github.com/Dreagont/My-Farm-Market/actions/runs/52516464326) on 79ceeeb passed all 34 browser cases, 73 runtime tests and 79 tooling tests. The final local run of the eight world cases passed. Added an earlier screenshot during the stall approach, repeated that case and inspected both the occluded and selected frames. Local profile and world smoke confirmed 0.1.0-cb3e94105857, one receipt and no errors. All non-P02 task and phase records were compared to the original main and remain unchanged.

## Published artifact

Accepted main and annotated tag [v3-p02](https://github.com/Dreagont/My-Farm-Market/tree/v3-p02) point to [dea32189d6ea2c7f4f2973fce9fc240ebaec5de7](https://github.com/Dreagont/My-Farm-Market/commit/dea32189d6ea2c7f4f2973fce9fc240ebaec5de7). [Main CI 52517517912](https://github.com/Dreagont/My-Farm-Market/actions/runs/52517517912) passed. The existing [Pages workflow and fresh browser checks 52518661315](https://github.com/Dreagont/My-Farm-Market/actions/runs/52518661315) published that exact verified web artifact. The automated tag was read back from the remote. Earlier tags remain in place.

The cloud workspace received 403 on direct access to the public host. The publisher’s Chromium job accessed the live [desktop preview](https://dreagont.github.io/My-Farm-Market/preview/) and verified metadata and footer 0.1.0-cb3e94105857, original demo cash, English controls, a new Đồi xanh profile and Continue after reload. A second isolated context selected the first garden from Fit, planted once, exported one receipt, restored the same selection after reload and reported an empty error list. Only these isolated browser profiles were used.

The deployment record is a documentation-only follow-up to the tagged artifact. P02 adds 12 tasks for a total of 50/268. Stop here. P03.01 is next eligible in a new session.
