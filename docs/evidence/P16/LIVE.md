# P16.12 • Public release verification

[Family Farm](https://dreagont.github.io/My-Farm-Market/) • [Preview](https://dreagont.github.io/My-Farm-Market/preview/) • [Preserved demo](https://dreagont.github.io/My-Farm-Market/demo.html) • [Local gates and counterexamples](CUTOVER.md)

Build `0.1.0-d471dc9cbe47` went live from [f9a037f3f1dd164262c0dd501416990de921644d](https://github.com/Dreagont/My-Farm-Market/commit/f9a037f3f1dd164262c0dd501416990de921644d) on 29 December 2026. This is the writer’s evidence for independent review of the release entry, transfer, gameplay, build identity and publication. [The scoped P16.11 review](ACCEPTED.md) covers the preceding visual build.

## Independent release decision

**PASS for P16.12** on `0.1.0-d471dc9cbe47` from `f9a037f3f1dd164262c0dd501416990de921644d`. The coordinating Dot independently fetched main and checked evidence commit `60be998537fd6b2c5c96e8d13772df4f3a5fcb80`, CUTOVER.md, this live record, the promotion and checkout scripts, and actual CI and Pages jobs. Dot verified both world checks, separate stores, cancellation and confirmed import, backup, reload, the preserved demo, both 40-coin receipts, 30 verified live files and the seal below. The CF-P16.12 evidence includes rejection of missing compact frames and mismatched review data.

Dot inspected the [title](0.1.0-d471dc9cbe47/candidate.png) with its build footer, local save notice, explicit preview transfer and old demo link. The wide and compact frames retained the approved art and HUD, with field, player, gold action and balance visible. Compact Follow clips the stall roof and Fit restores it. Dot found no unacceptable regression. This independent AI decision covers the release identity. The owner did not perform a playtest as part of this review and the earlier device measurements remain scoped to P16.11.

## Full publication

[CI 52549343604](https://github.com/Dreagont/My-Farm-Market/actions/runs/52549343604) ran 90 runtime, 79 documentation, eight QA and 39 browser cases. [Pages 52551591714](https://github.com/Dreagont/My-Farm-Market/actions/runs/52551591714) took the full route. Its [live job](https://github.com/Dreagont/My-Farm-Market/actions/runs/52551591714/job/162595504251) checked both entries, the legacy demo, profile isolation, world interaction, checkout and reload, then verified the public files and sealed the receipt. No previous preview proof was reused.

| Record | Identity |
| --- | --- |
| Web artifact | 18155964377 • `sha256:668d35b1e30028efc70728afc990bc7c44b388a66cfc6a7b74fa6c132ac73a34` |
| Pages artifact | 18157447678 |
| Receipt | 18157956725 • `live-a1ddedf9904b5a3abaf400a99d661d7375fed19bedf94b315769cb53107401c0` |

The local read-only `node tools/qa/closure.mjs receipt` check returned the same source, build, runs, web digest and receipt, completed at 15:26:02 UTC. The final phase commit still requires full validation and publication.

## Player data and economy

[Before and after](0.1.0-d471dc9cbe47/live/continuity.txt) • [Isolated test](../../../tools/qa/continuity.mjs) • [Live checkout timelines](0.1.0-d471dc9cbe47/live/loops.json)

An isolated browser saved a synthetic farm on the old public preview `0.1.0-199fe0742c63`. On the new release, that browser had no Continue button or release profile. Preview resumed with the same ID, seed, free carrot, cycle and Plant receipt. Export and explicit confirmation installed the farm in release. Harvest added one receipt there and left the preview record byte-identical. The live Pages job also exercised cancellation, an existing destination farm, the pre-import backup and reload. Browser storage is excluded from this evidence.

The public Orchard release ran on `my-farm-market` and the public Willow preview ran on `my-farm-market-preview`. Each harvested four carrots and stocked three. The first sale paid 40 coins. Both resumed with one carrot in storage, two on the shelf, one sale, 40 coins and no reported errors. The attached JSON contains both synthetic loop results from the live job.

## Installed Chrome on the live root

[Wide](0.1.0-d471dc9cbe47/live/wide.png) • [Wide Fit](0.1.0-d471dc9cbe47/live/wide-fit.png) • [Compact Follow](0.1.0-d471dc9cbe47/live/compact.png) • [Compact Fit](0.1.0-d471dc9cbe47/live/compact-fit.png) • [Browser, seed and camera](0.1.0-d471dc9cbe47/live/root-frames.json)

On Willow, the empty bed, player, gold planting action and zero balance are visible together at 1920×1080 and 1024×768. Compact Follow clips the stall roof. Fit restores the district and bridge. Repeated meadow patches and the straight water channel remain visible. The prior device runs cover the reviewed slice only. Occasional frame spikes, two customer costumes, scrolling tall machine states and unfinished endgame density remain outside this release claim.
