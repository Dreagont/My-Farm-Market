# Build, publication and recovery

## Current publication prerequisite

P00's runtime build and CI are implemented. On 29 December 2026, CI run `52480649048`, job `162354084792`, read the actual Pages settings and returned `build_type: legacy`, status `built`, URL `https://dreagont.github.io/My-Farm-Market/`. At that time, the existing branch publisher was in use.

The requested V3 runner explicitly prohibits silently changing Pages settings. The owner subsequently authorized changing **Settings → Pages → Build and deployment → Source → GitHub Actions** in this implementation session. Main applied that single change in the signed-in GitHub UI on 29 December 2026; the page displayed “GitHub Pages source saved” and “Source GitHub Actions”, with the original public URL preserved. This authorization removes the earlier settings blocker. Actual artifact publication and live smoke remain separate acceptance checks.

The artifact publication job still checks the existing mode and refuses to deploy unless it is `workflow`. It does not call a settings update API or silently alter future settings.

## Reproduce and inspect

Use the Node/npm versions in `.nvmrc` and `package.json`, then follow the commands in [README](../README.md). Build both entries with `npm run build`; serve them with `npm run preview` at the `/My-Farm-Market/` base. Inspect the root demo, preview, `build-meta.json`, asset requests, reload and recoverable loading errors. Never serve the unbuilt TypeScript source as a production app.

The root demo remains byte-for-byte preserved in source during P00. Root cutover belongs to P16.12 after the visual vertical slice gates, not to this infrastructure phase.

For [WEB 3.1.0](decisions.md#scope-310), keep the accepted P01 smoke in place until P15.10 translates the preview. Update both browser and live checks with the labels in that change. Run [COPY-EN-01](testing/V3_TEST_CASES.md) against the corresponding preview and repeat on the promoted game at cutover. Use isolated browser data for recovery. No publication settings change is needed.

## Automated artifact path

1. CI checks out one commit and installs from the lockfile.
2. Typecheck, lint/module boundaries, unit, content, specification/validator tests and production build must succeed.
3. Real browser tests run against that built artifact under the repository base.
4. Only successful checks upload `web-<commit SHA>`. Error diagnostics have a separate name and cannot be selected by the publisher.
5. A successful CI **push** run on `main` triggers the publication workflow. It verifies that commit remains main and downloads the exact artifact from that exact CI run.
6. The publication job reads Pages settings and requires workflow mode, uploads the prepared directory to the Pages artifact service and deploys it. It never changes Pages settings.
7. Main must inspect Actions results and load the public preview, metadata and assets. The footer's build ID must match `build-meta.json` and the tested build. A successful workflow alone is not live smoke evidence.

New code is not accepted for main while required build/tests fail. QA fault commits live only on the isolated counterfactual branch and are never merged into main. Source/workflow changes are reviewed and tested again after corrections. No force push is needed.

## Recovery without history loss

Before deployment, retain the previous successful run ID, commit SHA, artifact and schema/content identity. In P00 there is no production save. Once P01 adds durable storage, verify backwards-readable save compatibility before reusing an older artifact.

For a local recovery rehearsal, extract an older successful web artifact into a new temporary directory, mount it under `/My-Farm-Market/`, and check its metadata, root and preview without touching the active checkout. Do not copy a previous build over the current source tree.

For an approved source rollback, make a normal revert commit and send it through the same CI pipeline. Do not reset, delete Git history, force-push main or erase player data. If the old build cannot read the current save schema, recover the forward implementation instead of silently downgrading saves.

Completed phases receive tags only after their mandatory acceptance and publication evidence is present. A baseline tag points to the original V3 design snapshot; it is not a completed-phase tag.

The CI `phase-tags` job runs only after successful checks for a main push. It creates an annotated `v3-pXX` tag for newly VERIFIED/DEPLOYED phases whose tasks are all complete. It requires exact current main, preserves existing tags, checks their ancestry, and uses a normal non-force tag push. The implementation is tested against a disposable local Git remote; synthetic test progress never enters the real ledger.
