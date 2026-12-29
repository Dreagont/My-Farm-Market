# P01 · Core foundation

Self-review of the application at 05fb305, build `0.1.0-e51ad94b19e1`, 2026-12-29 UTC. The subsequent workflow, tests, captures and progress edits do not enter Vite's build digest. First preview database and save schema 1, content 3.0.0, WEB_BALANCE_V3 unchanged, mfm-sfc32-v1. The legacy root and release storage remain separate. [The original checkpoint](P01_01_WIP.md) records the state before recovery. CI 52485583234 stopped at the document index. Regenerating from the updated checkpoint cleared that gate in 52488281906.

## Source and reproduction

Run `npm ci` with Node 24 and the pinned npm in CI. Local Node 24.22.3, npm 11.19.1, installed system Chromium, headless SwiftShader. Run `npm run typecheck`, `npm run lint`, `npm test`, `npm run test:content`, `npm run docs:check`, `npm run test:docs`, `node --test tools/qa/tag-completed-phases.test.mjs`, `npm run build` and `npm run test:e2e`. Set P01_CAPTURE=1 to capture synthetic Playwright profiles. The browser context contains no personal data.

1. Open the root under the repository base, reload it, then open preview with a fresh profile.
2. Create a farm with an HTML-like name, export, plant once, wait for maturity, harvest and stock the stand.
3. Observe the first sale, reload, continue, return to title and change the description preference.
4. Preview the first file, cancel with Escape, reject a future format, confirm the original and inspect before_import.
5. In a second context scenario use the explicit post-sale fixture and two tabs. Check read-only controls, transfer authority, buy and close the writer. Read the result after takeover.
6. Repeat with a transaction abort, quota exception, damaged current and damaged backups. Inspect the stored bytes independently of UI status.

## Counterfactuals and observed results

- CF-P01.01 · NUM-01. Wallet 10²⁴+1 retained the last digit through JSON and debit. A separate F21 stress profile at 10²⁴ with one unit spent returned exactly 999999999999999999999999 after full export/import.
- CF-P01.02 · F00_NEW. Only family home, r0c0 assigned to entity:1, T1 on its own lot, zero coins/RP, one initial grant, empty ledger, no workers. WEB-02 reload retained the sale and consumed grant.
- CF-P01.03 · SIM-02. At 14,999 ms harvest rejected. At 15,000 exactly one Ripe event. Repeating the timestamp or moving the clock back emitted nothing.
- CF-P01.04 · SIM-01. Eight reference draws matched. Forced rejection consumed two draws. One hundred extra cosmetic calls per action did not change the field cursor or result.
- CF-P01.05 · CMD-01/02. One 150-coin purchase consumed the fixture balance. Same ID replay returned the receipt. A competing purchase using revision 0 was stale. After 540 commands only 512 receipts remained, and the old harvest could not revive cycle:1.
- CF-P01.06 · INV-01. Starting with 100 free, 4 pending and 10 escrow, reserving 20 and locking 5 left 75 free and 100 warehouse units. Shelf rejected 11. Empty shelf through 60s earned zero. Moving four units earned zero. At 65s one sale paid 40, at 80s four paid 160, remaining stock plus sold was 114. This exercises foundation accounting. Recipes, dispatch and animal production require their own handlers and regressions in P07/P08/P18.
- CF-P01.07 · SAVE-03. Browser injection aborted after profiles.put success before complete. Current, prior backup, epoch and one-use grant remained unchanged. No purchase or receipt appeared.
- CF-P01.08 · SAVE-03. Immediate reopen after planting retained sequence 1. Same ID replay returned a durable receipt. In the injected clock test current was unchanged at 9,999 ms and advanced at 10,000 ms. The first browser sale was read from IDB before reload.
- CF-P01.09 · SAVE-01/02. At 15,001 ms a replacement writer won. The old token and a separate stale snapshot were rejected even without broadcast. Browser handoff reloaded the latest farm and after close the previous tab obtained a larger epoch.
- CF-P01.10 · SAVE-04/05, WEB-03. Truncation, negative decimal, unknown map, plot mismatch, 4,097 digits, 16 MiB+1 and future schema were rejected. Browser preview and cancellation kept bytes unchanged. Confirm restored the earlier zero-coin profile and retained the newer profile as before_import, with compact settings unchanged.
- CF-P01.11 · SAVE-07. Broken current remained untouched during backup preview. Confirmation in the storage test kept broken bytes for diagnostics. Both broken records produced recovery with data export, no automatic reset.
- CF-P01.12 · SAVE-08. Injected QuotaExceededError rolled back the draft, disabled planting and exposed retry and an export identical to the prior committed file. Retry and reload kept the initial grant.
- CF-P01.13 · SIM-02, SAVE-09. F40 is schema 1, the only published preview shape here. F41 fault locations are in integration/save and e2e/profile. A synthetic order, owned cargo, protected sample, wallet and stream state round-tripped together. Excess escrow rejected.
- CF-P01.14 · WEB-03/04. Reader could not import, reset or buy. After explicit handoff the 160-coin post-sale fixture spent 150 once. The next writer read 10 coins and two owned plots.

## Replay, observations and limits

With seed [1,2,3,4] at UTC 0, Plant at 0, Harvest and StockShelf(3) at 15s, a local Node run of 72,000 calls across the next 600s took 352 ms. Final state had 120 coins, four harvested, three sold, one remaining stack, 17 field draws, three receipts and 2,137 JSON characters. This single measurement describes headless execution. It does not establish a frame rate. Jittered 30/60/120 schedules matched deadline-only simulation. The browser test also passes the actual exported starting state and first-sale IDB bytes to an isolated headless replay. Only technical flush revisions are aligned.

SIM-MAP-01/02/03 foundation coverage uses simultaneous sources, reversed insertion, modelled view choices and the actual Pixi preview versus headless execution. Full F53 with three playable maps, 72 sources, NPCs and world rendering depends on later P17/P18 systems. Repeat there. F50 expansion fixtures, version changes and real historical migrations likewise belong to their implementing phases. No new map or historical schema is granted by import. Fault tests use deliberate exceptions, tab closure and transaction abort, without physical power loss, hardware quota exhaustion or a real phone.

The implementation reviewer opened all eight PNGs under [p01](p01/title.png). Desktop 1280×800 (reader 1280×720), mobile 360×800, DPR 1, default preview mark, no world camera or graphics preset. On desktop the primary action stands apart, the HTML-like name displays literally, a sale leaves three on the shelf and 40 coins, and preview separates the zero-coin candidate from the current balance. The reader has visible handoff controls and disabled purchases. An early mobile capture clipped the sprout border. Restoring the full host height fixed both edges. Warning text wraps above retry, disabled planting and export. The long Vietnamese backup name wraps above confirmation and Back. Both broken records show recovery and data export even while awaiting the prior lease. Vertical scrolling on small screens is expected. No visual slice, animation or hardware benchmark approval is claimed. The first handoff test mistakenly sought a second Continue button in a tab already playing. The corrected test checks the actual purchase, debit and reopen.

## Test locations

- `tests/unit/p01-numeric.test.ts` and `tests/sim/foundation.test.ts` exercise exact arithmetic, replay and stock.
- `tests/integration/save.test.ts` injects storage errors and tests the schema in fake-indexeddb.
- `tests/e2e/profile.spec.ts` uses real Chromium IDB and `tests/fixtures/replay.ts` replays the actual UI log.
- `npm run test:negative` returned PASS after introducing and correcting the controlled faults in a disposable copy.

## Publication evidence

The accepted application and evidence at 9a0d111b2392a0949d3f8d6cc321fe95e6c242b7 passed [development CI](https://github.com/Dreagont/My-Farm-Market/actions/runs/52491876096) and [main CI](https://github.com/Dreagont/My-Farm-Market/actions/runs/52492612344). Each reported 55 headless tests, 60 validator cases, one tag regression and 14 Chromium cases. The immutable annotated v3-p01 tag resolves to this commit.

[Pages smoke job](https://github.com/Dreagont/My-Farm-Market/actions/runs/52493017203/job/162395884394) reported PASS on 2026-12-29 UTC for build `0.1.0-e51ad94b19e1`. Its clean Chromium context checked the public metadata against the approved artifact, opened the legacy root, matched the [preview](https://dreagont.github.io/My-Farm-Market/preview/) footer, created a local farm and saw Continue after reload. The Cloud proxy refused direct Pages requests with HTTP 403. Live evidence comes from the existing site's Actions pipeline. No publisher or repository settings changed.
