# P04 Family Farm public acceptance

[Family Farm](https://dreagont.github.io/My-Farm-Market/) and [preview](https://dreagont.github.io/My-Farm-Market/preview/) served **0.1.0-742f6105f373** on 2026-12-29 UTC. The [review](REVIEW.md) covers the twelve tasks, balance, artwork, motion, performance and recovery limits.

## Publication

Commit `2b6d366c140f8e0019053f685cc9752ac92b2dc1` passed [CI 52571689493](https://github.com/Dreagont/My-Farm-Market/actions/runs/52571689493). The clean build passed 128 runtime and 42 Chromium tests, including both chest scenarios. [Pages 52573755546](https://github.com/Dreagont/My-Farm-Market/actions/runs/52573755546) downloaded web artifact `18165663981`, validated the preserved demo, transfers, checkout and reload, then verified all 40 served files. The unserved .nojekyll marker remains in the manifest. [Receipt and browser data](742f6105f373/live.json) record the exact artifact digest and seal. These identify the first successful P04 deployment. The subsequent ledger update also requires full CI and Pages because promotion covers the root.

## Public browser checks

In disposable Chromium 161 with the actual site and no local server, `tools/qa/loop-smoke.mjs` completed a fresh harvest, shelf transfer, first sale and reload on each entry with normal time and randomness. Willow at the root and Orchard in preview each earned 40 coins for a carrot. Both checked the save identity and Seed Book after reload. The promotion smoke confirmed the demo, transfer cancellation, confirmed import, backup, separate writes and reload.

Using `tools/qa/family-smoke.mjs`, import the full farm through the visible picker. The purchased ten cost 1,080 and moved 13,730 to 12,650. Reload during animation preserved order 1, all ten results, cursor 22 and the Rare Apple. Acknowledge and parse the downloaded save, import it into the empty preview, then check the history and buy one more. Preview reached order 2 and 12,530 coins. Release retained order 1. No browser errors were recorded.

The [three P04 walkthroughs](742f6105f373/public.txt) also ran against the public root with the repository Playwright settings, one worker, the server disabled and the base URL set to the live site. They covered the opening choice and purchase at sale seven, warehouse and Tier 3 commerce, keyboard checkout, Rare Apple, reload, Skip and reduced motion. The tests use controlled time and fixtures where documented in the review.

## Browser regression follow-up

The first CI attempt, 52566077009, pressed Enter while acknowledgement two was still settling. In the trace, the reopened order panel was inert and marked busy at 166,181.747 ms. It closed at 166,187.852 ms. The wallet still had 11,570 and there was no third charge. The keyboard test now waits for the panel to accept input, checks focus and requires the review dialog. [Three repetitions](742f6105f373/keyboard.txt) passed.

CI 52568939299 passed that case. Its single-chest run saw a gap of 4.18 seconds between captured frames. The reveal was still animated when the five-second assertion ended. The subsequent accessibility snapshot showed Close focused and no Skip button. Both tests now observe the actual CSS completion event, check the duration of the final effect (180 ms for the single card or 360 ms for the rare crest) and assert cleanup and focus. No timeout or gameplay changes. [Four repeated cases](742f6105f373/motion.txt) and the [full local rerun](742f6105f373/browser-final.txt) passed. Only the test file changed after the original release candidate. These results supplement the original capture run.
