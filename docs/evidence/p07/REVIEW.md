# P07 · Five gardens and a Juicer

One AI agent reviewed the Cloud checkout, starting at clean main and annotated v3-p06 on 5cff21ae8b7a3384a99a4fb8b80b7cf993abc1c3. Commits 67ba321, 6b943d9 and 3d9872d implement the simulation, [original sheets](art.md), desktop play and checks. Build **0.1.0-0b4f73330e69** uses WEB_BALANCE_V3, layout 2 and save schema 4. There are no changes to the balance data or earlier release tags.

## How to reproduce

The F01 adapter in `tests/fixtures/p07.ts` starts with seed [92, 7, 13, 2026], 1,200 paid carrots, 12 ordinary carrots and 48,000 coins before land and store upgrades. It uses normal commands to reach five plots and Tier 3 and claims the existing three-Apple pack. The fifth plot is for the coop. Two fields, two orchards and the coop use the five production plots. The Juicer uses a service bay. The fixtures and gated contract inputs live outside the shipped code.

1. From Build & land, open Production. Give eight carrots. Four remain and the single kit includes 20 basic feed.
2. Place the kit on Garden 5, feed once and inspect the map. One basic feed supports two eggs after 45 seconds.
3. In Factory, place a Juicer in Bay 1. Start a batch. All three reserved apples leave inventory at start. After 30 seconds the single juice can be stocked.
4. Use Inventory to move one juice to the shelf. Wait for the sale, then reload. Compare the paid receipt, wallet, feed, stacks and machine counters.
5. With a full warehouse select the waiting-output warning. Locate Bay 1, move one carrot to the shelf and inspect the Juicer again. It has delivered its one juice and now needs input. Turn it off.
6. In Automation, buy the Sprinkler and enable watering for one garden. For the self-running case see the two split comparisons below.

## Counterfactuals and regression

The executable comparisons are in `tests/sim/p07.test.ts`, `tests/integration/p07.test.ts` and `tests/e2e/p07.spec.ts`. F22 and F56 protections also run in the existing regression suites. The [gate transcript](0b4f73330e69/gates.txt) and [desktop run](0b4f73330e69/desktop.txt) identify the local checks.

| Case | Intervention and result |
| --- | --- |
| CF-P07.01 | Seven carrots stayed in tutorial escrow. The last carrot unlocked Wheat discovery, one kit and feed. Replaying the command preserved the same result and created no export. Cancellation while full retained the return until space opened. |
| CF-P07.02 | Twenty manual cycles made 40 eggs. The next feed request could not start. A day offline left 20 completions. A habitat change left the current snapshot intact. Premium gave 15 eggs for six batches and no extra whole egg for a single level-one batch. |
| CF-P07.03 | The Animal Shop replaced two basic feed for ten coins from the existing wallet. The kit did not recur. |
| CF-P07.04 | An incompatible bread request during juicing was rejected. Level 10 allows six batches. All-or-nothing refused three apples. Partial consumed nine of 13 apples with four kept. Changing the next limit to one still delivered three. |
| CF-P07.05 | Two machines contested the same three apples. Only one started. A separate priority case preserved the physical owner of the reserved stack. |
| CF-P07.06 | Moved an active machine, completed into a full warehouse, reimported twice and moved the waiting output. One open slot received one juice. Packing a busy machine was refused. |
| CF-P07.07 | Enabling the Sprinkler five seconds into growth did not revise work or yield. The next crop received 10 percent work at planting through the water command's operation. |
| CF-P07.08 | At zero coins the Planter waited for Wheat and never bought a seed or changed the chest cursor. Selecting the permanent Carrot right started a free crop. The long run earned Wheat through discovery. Secret and Truck gate tests remain in the suite. |
| CF-P07.09 | A manual harvest at automatic maturity could not repeat the cycle. One Golden used the existing field stream. When all storage was locked, an empty shelf alone did not advance the crop cursor. |
| CF-P07.10 | LOG-01 ledger fixture retained 20 reserved, 10 in escrow and 90 on the shelf, plus a separate locked specimen. A three-Apple machine reservation never reached an empty shelf. Full cross-map LOG-01 remains later work. |
| CF-P07.11 | Two pens at a minimum of 18 took just one of 19 feed in priority order. The second waited for a week. A separate two-hour budget run matched 80 shorter intervals with the same five-coin hourly spending limit. |
| CF-P07.12 | One ripe and one growing field returned Harvested and Not ready. Repeating that selection left statistics unchanged. |
| CF-P07.13 | The waiting-output link went to the correct producer. Locate selected its bay. Clearing one slot exposed missing input. Turning it off produced a separate state. The same commands handle panel and map actions. |
| CF-P07.14 | Selling the starter fruit and reloading did not restore a grant. An orchard with the permanent right supplied replacement apples. The free grant left one paid type, selling egg and juice took that count to three. |
| CF-P07.15 | Locking all available fruit reduced actual output to zero without changing potential. Two eggs in a complete minute predicted 11,730 seconds from the remaining 391 slots. Rates use elapsed simulation minutes from the first production command. |
| CF-P07.16 | A full shelf pointed to checkout capacity. A subsequent target change during cooldown did not display another suggestion. Pending output retained a direct repair action. |

The unattended five-plot comparison integrates 900,000 ms once and in 100 calls of 9,000 ms. Both online and offline runs independently matched the entire authoritative state, including RNG, protected finds, field work, ledger, paid SKUs, hint timing, money and lot counters. Both produced and sold eggs and juice repeatedly. Offline work retains its 70 percent efficiency. F10, broader logistics, later stages and export activation remain open.

The gated contract fixture sets the later tier, export and Wheat prerequisites in memory only. Cow used three basic feed for three milk in 90 seconds. Bee needed one flower feed for two honey in 120 seconds. Bakery used two Wheat for one bread in 45 seconds. Cheese Maker used two milk for one cheese in 60 seconds. The Family UI keeps those buildings gated. No breeding or animal mortality. Feed budgets use the actual supply ledger and fixed UTC hours. Schema 4 preserves the previous save bytes before migration. An IndexedDB abort during start retained the apples. A new writer retried, read three spent inputs once and reloaded exactly one finished juice. Corrupted input, output and start counts were rejected.

## Desktop inspection

Opened all nine captures and their matching projection data. Chromium 156 on Cloud used SwiftShader, with software compositing for the capture pass and Playwright tracing off for these local images. The full hosted gate retains its own trace, render settings and assertions. Earlier captures on the default Cloud compositor stalled during screenshots. The game now skips producer-only redraws off screen or behind a modal. No CSS duration was shortened.

- At 1440×900 Medium, [Production](0b4f73330e69/order.png) shows the 12 available carrots, delivery action and complete reward. The rate row has distinct production, potential, input, retail, capacity, export and net cells. The [coop](0b4f73330e69/feed.png) and [second pose](0b4f73330e69/feed-motion.png) show 19 remaining feed, two expected eggs, the premium rounding warning and elapsed work. The measured transform moved from −4.30 to −2.79 CSS pixels on the vertical axis. Enter submitted the order and Close retained visible focus. [Locate](0b4f73330e69/yard.png) selected Garden 5, with a fenced coop, two hens and a Running prompt.
- After resizing to 1024×768 Medium, the [Juicer](0b4f73330e69/juicer.png) retains the countdown and both next-cycle controls. [Automation](0b4f73330e69/tools.png) fits all six tools, their costs or requirements and the keyboard focus ring. The Sprinkler toggled on for one garden. Escape dismissed the dialog.
- At 1024×768 Low, [waiting output](0b4f73330e69/blocked.png) shows the held quantity and Free space, [missing input](0b4f73330e69/starved.png) says which item to grow, and [Off](0b4f73330e69/off.png) retains the production count and offers Turn on. These states differ in wording and available actions.

The original directional farmer silhouette and exposed planted carrot roots still need art review. Wheat and Strawberry use planted foliage and separate product icons. This is a single-agent self-review. Human listening, independent art sign-off and physical GPU performance remain unverified. Prior device results cover only their original scenes.

## Real-time verification

The separate [local walkthrough](0b4f73330e69/loopback.json) ran in a fresh 1024×768 Chromium context with a native clock. The durable retail:1201 receipt paid 600 coins for the juice. The reload retained 44,350 coins, four ordinary carrots, 19 basic feed, two eggs and no apples or juice. There were zero page or HTTP errors. This run measured 486 frame intervals with p95 1249.9 ms on heavily loaded Cloud software rendering. That is slow and leaves real-device frame budget acceptance open. The dashboard rates measure economic work, independent of rendering speed.

The old manifest test expected exactly the P06 total. After verifying all 51 previous IDs against the original tag, the updated assertion separately pins those 51 and the 11 reviewed P07 IDs, leaving 192 planned. The targeted 48 asset validator tests passed, including missing-source, missing-review and invalid-frame controls. The assertion update does not affect build identity.
