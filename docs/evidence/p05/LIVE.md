# P05 Shopping Rush and Mega Crop public acceptance

[Family Farm](https://dreagont.github.io/My-Farm-Market/) and the [isolated preview](https://dreagont.github.io/My-Farm-Market/preview/) served **0.1.0-7debb02448f7** on 29 December 2026 UTC. The [phase review](REVIEW.md) covers the original work, desktop evidence, counterfactuals, recovery and browser corrections.

## First accepted publication

Commit `754633faa9a6158cf4513a8578d6f1b41b722ed9` passed [full CI 52602352489](https://github.com/Dreagont/My-Farm-Market/actions/runs/52602352489). All 154 runtime tests, 79 validator tests, eight QA regressions and 47 Chromium cases passed. Chromium 161 exercised the late restock, receipt totals, report dismissal, crane playback, reload, two skips, reduced motion, care and competing panels under the repository base. The six separate local negative controls also passed.

[Pages 52605460852](https://github.com/Dreagont/My-Farm-Market/actions/runs/52605460852) published web artifact `18179278628`. The [live job](https://github.com/Dreagont/My-Farm-Market/actions/runs/52605460852/job/162782382321) fetched and compared 40 public files. The Cloud reviewer recomputed the same receipt name from the CI artifact digest, local Linux manifest including .nojekyll, run IDs and the seven prior annotated tag objects and targets. The [saved job observations](7debb02448f7/live.json) contain the exact identity and browser records. This acceptance covers the root, so the ledger commit also requires a complete build and publication.

## Browser results

1. The public demo, profile, world, backup, transfer cancellation, confirmed transfer and independent reloads passed in the Pages job. The Cloud instance could not open the public hostname directly (HTTP 403). These public observations came from the hosted Chromium run.
2. Each fresh Orchard farm used the keyboard and mouse to plant, harvest and stock carrots. Each database recorded retail:1 at 40 coins, retained the profile after reload and reported no browser errors.
3. The event run imported a valid tier-three fixture through the player interface at 1366×768, Medium, DPR 1. Normal time, two restocks and all 15 groups yielded 200 distinct checkouts, 12,000 coins and zero empty milliseconds. The report matched the receipt sum. Customer count peaked at ten out of sixteen.
4. The crane locked a 131.388 kg harvest at 2,627 coins. Reload recovered the pending choice. Release displayed it. Preview imported the exported copy, sold it once and retained the sale after reload. Both wallet deltas reconciled with intervening ordinary receipts. Neither browser nor HTTP errors were observed.

The hosted software renderer recorded a 450 ms p95 interval. The [Windows measurement](REVIEW.md#hardware-run) is separate. Family-stage expansion projections and competing camera requests remain fixtures, and human playtesting and listening remain unverified.

## Phase tag and publication history

After the first accepted publication, [ledger CI 52606727692](https://github.com/Dreagont/My-Farm-Market/actions/runs/52606727692) stopped on CHEST-04 before creating a tag. The [test correction](REVIEW.md#linux-browser-regressions) passed [checks 162803381173](https://github.com/Dreagont/My-Farm-Market/actions/runs/52611717491/job/162803381173) on `866178f4a9990dd10b75c9c0e87e8bffce3e8c39` with 154 runtime, 79 validator, eight QA and 47 Chromium passes. Web artifact `18185110454` was uploaded. The [tag job](https://github.com/Dreagont/My-Farm-Market/actions/runs/52611717491/job/162812569470) then failed because the previous ledger already listed P05 as deployed and its tag was absent. This run did not publish.

With that exact main checked out, the operator verified the 12 completed tasks, unchanged build inputs, seven prior annotated tags and matching original publication seal. The repository's tag-completed-phases procedure created only `v3-p05`, annotated object `b87072bdaf3b2cf080ab5b076dceb57190c4c4e6` at the checked commit above. All eight remote objects, targets, build records and ancestries then passed verifyTags. A tag-only retry cannot prove ancestry at the earlier ledger commit or supply a new checks job on the same attempt. This record therefore takes the full CI and publication route.
