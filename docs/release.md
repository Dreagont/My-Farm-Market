# Build, publication and recovery

## Current publication prerequisite

P00's runtime build and CI are implemented. On 29 December 2026, CI run `52480649048`, job `162354084792`, read the actual Pages settings and returned `build_type: legacy`, status `built`, URL `https://dreagont.github.io/My-Farm-Market/`. At that time, the existing branch publisher was in use.

The requested V3 runner explicitly prohibits silently changing Pages settings. The owner subsequently authorized changing **Settings → Pages → Build and deployment → Source → GitHub Actions** in this implementation session. Main applied that single change in the signed-in GitHub UI on 29 December 2026; the page displayed “GitHub Pages source saved” and “Source GitHub Actions”, with the original public URL preserved. This authorization removes the earlier settings blocker. Actual artifact publication and live smoke remain separate acceptance checks.

The artifact publication job still checks the existing mode and refuses to deploy unless it is `workflow`. It does not call a settings update API or silently alter future settings.

## Reproduce and inspect

Use the Node/npm versions in `.nvmrc` and `package.json`, then follow the commands in [README](../README.md). Build the release, preview and historical demo with `npm run build`; serve them with `npm run preview` at the `/My-Farm-Market/` base. Inspect Family Farm at the root, the separate preview, demo.html, `build-meta.json`, asset requests, reload and recoverable loading errors. Never serve the unbuilt TypeScript source as a production app.

At P16.12 the approved [visual slice](evidence/P16/ACCEPTED.md) permits the [root cutover](evidence/P16/CUTOVER.md). The original source now lives byte-for-byte at demo.html. Prebuild checks the accepted build, reviewed commit, independent decision, pinned evidence manifest, image dimensions and original demo digest. Keep all original artifacts.

Use a full CI, browser acceptance and Pages deployment for root changes and for recording P16.12 acceptance. The optimized receipt path remains preview-only. The existing workflow step names are retained so the receipt verifier continues to require them. The profile step now covers both entries, transfer, backup and world smoke. The checkout step exercises both independent databases.

For [WEB 3.1.0](decisions.md#scope-310), keep the accepted P01 smoke in place until P15.10 translates the preview. Update both browser and live checks with the labels in that change. Run [COPY-EN-01](testing/V3_TEST_CASES.md) against the corresponding preview and repeat on the promoted game at cutover. Use isolated browser data for recovery. No publication settings change is needed.

## Full automated artifact path

1. CI checks out one commit and installs from the lockfile.
2. Typecheck, lint/module boundaries, unit, content, specification/validator tests and production build must succeed.
3. Real browser tests run against that built artifact under the repository base.
4. Only successful checks upload `web-<commit SHA>`. Error diagnostics have a separate name and cannot be selected by the publisher.
5. A successful CI **push** run on `main` triggers the publication workflow. It verifies that commit remains main and downloads the exact artifact from that exact CI run.
6. The publication job reads Pages settings and requires workflow mode, uploads the prepared directory to the Pages artifact service and deploys it. It never changes Pages settings.
7. Main must inspect Actions results and load the public root, preview, preserved demo, metadata and assets. The footer's build ID must match `build-meta.json` and the tested build. A successful workflow alone is not live smoke evidence.

New code is not accepted for main while required build/tests fail. QA fault commits live only on the isolated counterfactual branch and are never merged into main. Source/workflow changes are reviewed and tested again after corrections. No force push is needed.

## Evidence-only publication closure

Use this route only after a full main build and real live acceptance. It currently covers the legacy root and isolated preview. Review the classifier and smoke targets before a root cutover.

1. Put all source, screenshots, inspected observations, counterfactuals, regression results and save evidence in the full push. A phase or final task awaiting live QA stays IN_REVIEW. Stage its substantive evidence with verdict PENDING_LIVE in the ledger. Do not invent live fields. Leave established VERIFIED evidence intact.
2. Wait for successful CI, exact web artifact deployment, both browser smokes and the live receipt. With that exact main checked out and dist built, run `node tools/qa/closure.mjs receipt`. It reads public Actions metadata and current Pages bytes, verifies the sealed manifest, source, build, runs, artifact ID and digest, and tag objects. It only prints the receipt. Inspect the run and live build yourself.
3. Append its exact Published line once to checkpoint.results. A receipt alone grants no phase credit. For a real preview closure only, promote the reviewed checkpoint phase and, if needed, its final task to DEPLOYED. Keep every substantive field. Use PASS, UTC after completion, the actual Pages run URL, preview URL, liveBuild and publicationScope preview. Meet the [DoD](rules/DEFINITION_OF_DONE.md) including independent review where required.
4. Run `npm run docs:sync`, `npm run docs:check` and inspect the diff. Push one direct child of the accepted main commit. The only eligible paths are docs/progress.json and its exact generated projections docs/progress.md, docs/PHASE_STATUS.md and docs/REQUIREMENTS_TRACEABILITY.md. A new file, mode change, merge, multi-commit push, dependency, asset, test, contract, workflow or other change gets full acceptance. Never edit generated pages by hand.
5. CI still installs locked dependencies, runs types, lint, runtime, content, documentation and validator regressions and rebuilds both entries. The complete remaining Git tree must match. The Linux distribution must match the immutable receipt and all public files must still match live. The receipt binds the hidden .nojekyll marker too. The previous full run and publication must be unique successful first attempts with unexpired artifacts (up to 14 days). Missing proof, stale main, tag drift, failed metadata access or failed validation blocks the claimed closure. Inspect the cause before retrying. For a fresh full gate omit the new receipt and defer any unsupported promotion.
6. Only a proven closure skips Chromium and web upload. The read-only Pages routing job checks the actual triggering attempt. Expect publish and profile-smoke to be **skipped** for this commit. Keep the full parent as the publication identity. Wait for phase-tags and verify annotated objects and targets. A previously pending phase first receives its tag on the accepted closure, never on the pending parent.

## Local batches and measurement

Read the checkpoint and use status/context for eligible work, then open the relevant canonical sources. Group related changes with the same risk and build. Run affected tests after each edit and the complete applicable suite across shared save, simulation, renderer or release boundaries before acceptance. Review actual current-build captures and CF cases individually. Sync once per coherent ledger update and run check after sync. Keep the single browser worker for WebGL isolation.

Reuse a known clean locked installation only while the lockfile, package, platform and compatible tools match. Otherwise use npm ci. Use `npx playwright install --only-shell chromium` for the matching local headless browser if absent. CI retains pinned tooling and clean installs. LF checkout preserves generated text and build hashes on Windows. The observed Windows Vite output omitted the demo favicon injection, so the operator command reads live file contents and checks the receipt. CI always compares its own Linux rebuild byte for byte.

Self-review on the Windows checkout with Node 24.22.1 and npm 11.19.1 measured 5.96 s for the build, 305.71 s for 35 Chromium tests, 2.25 s for 85 runtime tests and 18.49 s for 79 specification tests. These are individual measurements. P02 repeated a 6m07 CI including 5m02 of browser work plus another publication for evidence. Compare run timestamps and actual skipped steps for each closure. No change to gameplay, save schema, root selection or phase credit.

## Recovery without history loss

Before deployment, retain the previous successful run ID, commit SHA, artifact and schema/content identity. In P00 there is no production save. Once P01 adds durable storage, verify backwards-readable save compatibility before reusing an older artifact.

For a local recovery rehearsal, extract an older successful web artifact into a new temporary directory, mount it under `/My-Farm-Market/`, and check its metadata, root and preview without touching the active checkout. Do not copy a previous build over the current source tree.

For an approved source rollback, make a normal revert commit and send it through the same CI pipeline. Do not reset, delete Git history, force-push main or erase player data. If the old build cannot read the current save schema, recover the forward implementation instead of silently downgrading saves.

Completed phases receive tags only after their mandatory acceptance and publication evidence is present. A baseline tag points to the original V3 design snapshot; it is not a completed-phase tag.

The CI `phase-tags` job runs only after successful checks for a main push. It creates an annotated `v3-pXX` tag for newly VERIFIED/DEPLOYED phases whose tasks are all complete. It requires exact current main, preserves existing tags, checks their ancestry, and uses a normal non-force tag push. The implementation is tested against a disposable local Git remote; synthetic test progress never enters the real ledger.
