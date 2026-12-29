# P05 · Shopping Rush and Mega Crop

The root and isolated preview share build **0.1.0-7debb02448f7**. Save schema 2, layout 2, content 3.1.1, WEB_BALANCE_V3 and mfm-sfc32-v1. Runtime scope is Family Farm on PC. Work began at the peeled P04 commit `3289f4c`. Three implementation workers owned the Rush domain, Mega domain and presentation respectively. The lead integrated the app, scheduler, commands, save and release. The two domain workers cross-reviewed their implementations and tests. The lead reviewed the integration and inspected the visual evidence. This is AI review, with no human playtest or listening verdict.

## Reproduce the decisions

1. Import the test farm through the file picker. The Rush control needs an actual prior checkout. Exhaust its last item before booking and try again after stocking. Enter confirms the booking.
2. Watch the warning, leave the shelf empty until the second half, then restock directly from the panel. Compare sold units, unused capacity and elapsed empty time. Dismiss and reopen the report.
3. On a farm with a sale and two plots, sow the free seed and water once. Enter an excessive donation, then preview and confirm four ordinary carrots.
4. Find a mature plant on the map. Call the crane, wait for completion, replay, reload during the lift, skip twice and display the specimen. Check its frozen record and unchanged wallet.
5. With the harvest unresolved and a Rush still active, dismiss the lift and reopen the stock panel. Let the report become due. Resolve the crop first and check the queued report.
6. For the real-time run, complete two restocks at tier 3. Reload during the crane, export the pending choice and display it. Import those bytes into the independent preview, sell and reload. Compare the two ledgers, including ordinary checkouts after Rush.

## Domain, counterfactuals and regressions

The tests use deterministic seed `[92,7,13,2026]`. Rush (`tests/sim/rush.test.ts`) constructs F02 from 60 prior paid carrots and 400 on hand, then pays 200 and 800 for the two tiers. Mega (`tests/sim/mega.test.ts`) constructs F03 from the same historical inputs, buying plot two at 150 and sowing at 900,000 UTC ms. The browser fixture (`tests/fixtures/p05.ts`) uses elapsed time relative to import. Test builders are isolated from shipped commands.

| Task | Input changed and observed consequence | Regression |
|---|---|---|
| P05.01 | The last checkout won the race against confirmation. No schedule was committed and the unused ticket remained available through save and reload. | SHOP-01 |
| P05.02 | Ten minutes without a sale yielded no ticket. After confirmation the last shelf item could sell during the 30 s warning. The subsequent real 60 s still ran, with 120 opportunities, zero income and 60 s empty. | SHOP-01, LOG-04 |
| P05.03 | With one item at tier 3, customer limits 0, 8 and 16 produced identical state, one paid unit, 40 coins and 59.7 s empty. Fifteen groups are a presentation schedule. | SHOP-01/03 |
| P05.04 | Adding three only halfway through the active interval produced 3/200, 120 coins and 59,100 ms empty. Earlier unserved capacity stayed spent. | UI-08 |
| P05.05 | Two lots of 100 and one 120-coin chest produced 8,000 gross, a 7,880 wallet increase and combo 50. Report reopening, repeated dismissal and later sales preserved the original report. | SHOP-01/02 |
| P05.06 | A 12-plot fixture retained the same pedestal and growing or pending cycle across Family, Mixed and Crop home-kind projections with 12/36/36 production capacity. No slot was occupied or granted by sowing. | MEGA-01 |
| P05.07 | Without care the plant weighed 99,999 g at 419,999 ms and 100,000 g at 420,000 ms. It remained liftable at 200 kg. Offline 600 s produced 420 s of work. | SIM-02 |
| P05.08 | Locked, reserved, shelf, escrow and sample stock could not be fed. A 400-carrot donation at 90 s reached 102,214 g with 330 s still required. Water added 15 s with a 60 s cooldown. Five paid fertilizer doses raised Clear Golden from 100 to 1,100 bps. A sixth was retained. | MEGA-03 |
| P05.09 | Each 1/10/100/1,000/10,000 kg threshold was checked, including the preceding ms for thresholds above 1. At 10,100 kg the display scale was still one. | Master §11.11 |
| P05.10 | The pending record and roll froze before the crane. Sell used the 2,000-coin standard 100 kg snapshot exactly once. Retry, competing Display and reusing the command ID for a changed choice were checked. A later sale consumed the exact showcased specimen. | MEGA-01/02 |
| P05.11 | Completion, replay, reload and two skips led to one displayed specimen, no new money and a reusable pedestal. A subsequent seed was paid from rotating supplies. | UI-07, MEGA-02 |
| P05.12 | At the same tick, work reached liftability, the third apple checked out and the Rush ended before the manual lift. A truck focus request, another event and a second confirmation did not displace the pending choice. Resolving released the report. | SIM-03 |

The 70% offline Rush retained its UTC end and offered 140 tier-three services. MAP-05 coverage compares full state against five-second customer-view resets with a reload at 45 s. Mixed and Crop layouts are projection fixtures. Live district switches, business transactions and scheduled truck visits remain future integration checks. SIM-03 injects a competing focus request into a real camera controller. It does not implement an order or Mystery Truck system.

## Ownership and failure recovery

Integration (`tests/integration/events.test.ts`) imports schema 1, backs up the exact previous bytes, verifies schema 2 rejects downgrading an in-flight event, aborts an IndexedDB write after put success and transfers the writer lease. The next writer recovered the same pending snapshot. Identical retries replayed, changed intent conflicted, stale revision and new competing choice were rejected. The integration fault uses fake-indexeddb. Browser reloads and transfer use real IndexedDB. Validation reconciles cumulative donations, consumed supplies, protected ownership, recognized revenue and retained receipt identities. An unrelated Mega sale during empty Rush earned no Rush revenue. [Decisions](../../decisions.md) describe the timestamp and migration policy.

The independent domain review identified a possible miscount if a Mega sale and a long Rush shared a lifetime revenue baseline. Report validation now subtracts Mega proceeds. The reciprocal review tightened single-sale and retained receipt checks. The lead aligned fractional service credit in the simultaneous-event fixture, preserving the exact checkout timestamp.

## Hardware run

[Raw frame intervals and save observations](7debb02448f7/events.json) come from `node --import tsx tools/qa/events-smoke.mjs http://127.0.0.1:4173/My-Farm-Market/ --device` against the built root. Chrome 159, Windows 10.0.26300, Core Ultra 7 255HX, RTX 5070 Ti Laptop GPU via ANGLE D3D11, Medium, 1366×768, DPR 1. The harness used normal browser time, read checkout IDs from durable snapshots and restocked through buttons twice.

The [report](7debb02448f7/full-rush-report.png) shows 200 of 200 checkouts, 12,000 coins at 60 each, 0.000 s empty and all 15 groups. A maximum of ten customers was visible from a pool of 16, with up to three simultaneous coin flights. The 8,640 requestAnimationFrame intervals over 59.999 s had p95 7.0 ms. No Long Task entries were observed. This measures browser scheduling on one host, not distinct Pixi draws or endgame performance. The [restored decision](7debb02448f7/restored-choice.png) shows a centered orange root under the hook, 130.781 kg, the prior 0.000 kg and 2,615-coin offer. The root displayed this sample. Preview sold the exported copy and kept that result through reload. No page or HTTP errors were recorded.

## Visual and motion review

All fourteen browser case (`tests/e2e/p05.spec.ts`) captures have matching JSON files with the current build, viewport, focus and world state. These use the Medium preset at DPR 1. Reproduce by setting `P05_EVIDENCE` to an empty output directory and running `npm run test:e2e`. Browser time advances in steps for the late stock case. Hardware observations above use real time.

- At 1920×1080 the [warning](7debb02448f7/warning.png) pairs a teal bus and 30-second countdown with the empty shelf, available stock and direct restock button. The same bus in [arrivals](7debb02448f7/arrivals.png) leads to a queue beside the path. The timer changes to an amber restock alert. The player can keep moving.
- At 1024×768 [restock](7debb02448f7/restock.png) separates zero paid sales from 97 opportunities. [Checkout](7debb02448f7/checkout.png) shows carrots on the counter, a coin above the register, a ten-person queue and receipt #62 for 120. The shelf hint retains the standing cumulative revenue counter. Use the event panel for the event subtotal. The [report](7debb02448f7/report.png) shows 10/120 and 55.108 seconds empty. The already-paid explanation and Done fit without covering the numbers.
- At 1920×1080 [Find pedestal](7debb02448f7/giant.png) keeps the entire 80-native-pixel-wide carrot visible at the left map boundary. The leaves sit in front of the fence. [Crane ready](7debb02448f7/liftable.png) highlights three earned steps out of five and offers continued growth. At 1024×768 [feed](7debb02448f7/feed.png) outlines the typed four and discloses the 160-coin opportunity cost. [Care](7debb02448f7/care.png) records four units and distinguishes growth time from extra weight.
- The [gantry](7debb02448f7/hook.png) starts above the carrot with Skip focused. CSS animationstart and animationend for crane-carry measured 0 and 4.6 seconds. The [result](7debb02448f7/choice.png) leaves the carrot suspended above the empty platform, removes debris and Skip, and focuses Close. The [showcase](7debb02448f7/display.png) retains one protected 100.768 kg sample at 2,015 coins.
- At 1024×768 [reduced motion](7debb02448f7/still.png) presents weight, prior best, Sell and Display immediately. At 1280×720 [priority](7debb02448f7/priority.png) shows a due report on the dimmed HUD and only one active choice. Its buttons fit above the bottom command strip.

Review corrections enlarged the crane crop, moved leaves in front of the fence, framed the pedestal at the map edge, removed a normal-speed hint during Rush and deferred the summary when the stock panel was already open. The focused tests wait for actual animation events, focus and cleanup.

## Local gates

154 runtime tests, 47 Chromium cases, 79 validator tests, 8 QA tests, 6 rejection controls, types, lint, content, assets and production build passed. See the [build and test record](7debb02448f7/gates.txt), [browser run](7debb02448f7/browser.txt) and [isolated fault controls](7debb02448f7/negative.json). Node 24.22.1 and npm 11.19.1 ran on the Windows checkout. The additional browser overlap fixture and assertion received a separate type and lint check before the full Chromium run. They do not enter the production build.

After the review was added, CI 52582827172 caught relative Markdown links to tests omitted from the isolated validator copy. The references now give repository paths as code. The original tests and validator remain unchanged.

## Hosted browser correction

CI 52583319613 completed 44 of 47 browser cases on fccd1ad. The lead opened the failure screenshots and inspected the three Playwright traces from GitHub artifact 18172945676 (job 162705631732).

- Both purchases committed. The commerce trace moved from 1,900 to 1,750 coins and Family from 160 to 10. Each final screenshot showed two plots and the 300-coin third plot. The traces recorded their next DOM snapshots 6.9 and 11.1 seconds after the clicks, beyond the original five-second assertion windows. Plot count changes rebuild the district. The tests now await the newly attached scene's Free seed badge, check its durable PurchasePlot receipt and keep the original plot count and wallet checks.
- The first wide pan in the Rush trace showed a 37.5-second gap between screencast frames, followed by a read-only snapshot and subsequent reacquisition. That gap exceeds the 15-second writer lease. A disabled control cannot take focus. The simulated clock now pauses during the initial camera and keyboard handoff and resumes before Enter. This keeps the online booking case separate from lease-loss recovery. It explicitly requires both an enabled and a focused control. No lease duration, wait timeout, animation duration or game code changed. The real-time hardware case never pauses.
- All three targeted cases [passed together](7debb02448f7/browser-correction.txt) with CI settings after the correction. TypeScript and scoped ESLint also passed. The same runtime build produced the earlier screenshots.

## Cloud handoff and release checks

[CI 52587049925](https://github.com/Dreagont/My-Farm-Market/actions/runs/52587049925/job/162718535160) passed 46 of 47 Chromium cases. After the first focus correction, a later render stall still let the writer lease expire before the 1024×768 restock click. The trace in the handoff recorded a 26-second stall. The cloud reviewer checked the failed job log and the exact one-file checkpoint `1a85ae0` against `663bfe6`. The test now steps the online clock through the durable Warning, Active, checkout and Summary states. Restocking still requires the enabled button after an empty first half. Reopening the report must preserve the wallet and original counters. The first check on Linux Chromium 156 with SwiftShader, one worker, CI enabled and zero retries passed within the existing 90-second test limit.

The installed Linux tools matched Node 24.24.0 and npm 11.21.3. The locked build retained 0.1.0-7debb02448f7. Types, lint, 154 runtime tests, content, asset repack, documentation checks, 79 validator tests, eight QA tests and all six disposable rejection controls passed. The cloud reviewer rechecked the saved capture set and metadata. The empty shelf and potential sales are distinguishable in the narrow restock panel, the report identifies the proceeds as already paid, and the pending harvest remains in front of the due report. The earlier Windows device measurement still applies to the unchanged runtime. Cloud used software rendering and supplied no physical-device measurement.

The explicit-URL checkout smoke now also runs the existing real-time event walkthrough in a fresh browser before publication is sealed. The first Linux pass reached the 200-sale report but only collected 171 distinct IDs. The durable profile keeps 16 recent sales, and the observer stopped reading while awaiting restock clicks. On software renderers it now continues read-only sampling during those clicks. Another run captured all 200 but accumulated 17 ordinary sales across the lift and preview transfer, one beyond that same retained window. The check now reconciles successive durable snapshots through resume, export, import, payment and reload. It still requires every receipt, the full wallet delta and exactly one frozen sale price in preview. The device run retains its original timing and sampling during Rush. No clock, timeout, game, lease, balance, renderer or save format changed in these release checks.

The [Linux real-time rerun](7debb02448f7/cloud-events.json) observed 15 groups and two refills. All 200 distinct checkouts reconciled to 12,000 coins, with zero empty time. Reload restored the 131.988 kg harvest. Root displayed it, preview sold its exported copy for 2,639 coins and retained the sale on reload. Software rendering was slow (983.3 ms p95 browser interval). This run verifies accounting under stalls. The RTX measurement above remains the device result.

### Linux browser regressions

[CI 52592517898](https://github.com/Dreagont/My-Farm-Market/actions/runs/52592517898/job/162737389907) passed the original late restock and 44 other cases. Commerce failed at the Tier 3 poll and the overlapping report failed after Display. The hosted logs were available, but Cloud returned HTTP 403 for transferring the diagnostic archive. Both failures reproduced locally with the unchanged build, Linux Chromium 156, SwiftShader, CI settings, one worker and zero retries. The observations below come from opening the local traces.

- Commerce line 128 polled for five seconds. The first IndexedDB read actually returned tier 3 after 7.413 s. The screenshot showed Small Grocery Store, 550 coins and two plots. A separate plot rebuild showed a writer warning and a committed pack while the prior panel remained open. Both store upgrades now check the new shelf label and the last UpgradeStore receipt in addition to the durable tier.
- Overlap line 266 waited for Done. The local trace showed a 32.6 s interval around opening Shopping Rush, then an error reading the farm when resolving the harvest. The overlap starts with a verified Active Rush, steps through the deferred Summary and resumes normal time after Display. The test still requires Done to own focus and checks the exact protected specimen.
- Online fixture tests share read-only IndexedDB snapshots and explicit clock steps. During a submitted panel action the harness gives pending writes and frames time to settle. Only online test scenarios use this clock. Real-time smoke, actual lease loss and transfer tests, CSS duration, command costs, gameplay and test time limits are unchanged.
- The crane test observes the harvest dialog before checking Skip focus, verifies the durable pending choice, then reloads from a 1920×1080 lift into a 1024×768 desktop. It skips once by mouse and once by keyboard. The Showcase must identify the exact cycle. The original wide display capture above remains evidence for the same production build.

The seven affected cases passed across Linux runs. The combined run passed commerce (57.7 s), late restock (49.5 s), lift and skips (1.1 min), reduced motion (8.2 s) and overlap (37.1 s). The Family test hit a browser context setup timeout before the test body and passed separately (1.8 min). A slow water panel still showed its old button, so sow, water and feed now use the same command settlement helper. That rerun passed in 19.0 s. Types and lint passed. Only hosted full CI can establish the complete locked Chromium result.
