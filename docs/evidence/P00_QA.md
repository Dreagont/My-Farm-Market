# P00 independent runtime and visual QA

## Reviewed build and scope

Reviewer: C · QA agent. The reviewer read the P00 task contracts, acceptance and test plan, module-boundary and system architecture contracts, the `visual-quality-review` skill, the actual Gameplay and Visual/UI implementation, and the generated artifacts. This is an independent review of A/B implementation, not a claim of independent review of C's own test code.

Reviewed application build: **`0.1.0-e61820297646`**, schema `0` (foundation; no production save), content `WEB_BALANCE_V3`. The exact artifact digest, capture-time HEAD, browser, viewport, input fixture and PNG digests are recorded in [capture metadata](p00/capture-metadata.json). The preview footer matched this build ID in every inspected final capture.

**Verdict:** No remaining application defect was found in the reviewed P00 content, bootstrap, retry and responsive-screen scope. Required screen captures were opened and inspected. Local browser-runner limitations remain explicitly recorded below. This report does **not** close P00, certify a complete game, approve physical-phone performance or establish a live deployment. Main must verify the current native GitHub CI suite, publication prerequisites, clean-checkout reproduction and the remaining phase tasks.

## Implementation and counterfactual review

| Area | Actual behavior examined | Result and evidence |
|---|---|---|
| Pure module boundary | Core/content/simulation import without DOM, Pixi or storage; runtime content versions reject incompatible packs | Typecheck, lint and headless unit tests passed. Main's stronger boundary checker was separately reviewed in [P00 tooling review](P00_TOOLING_REVIEW.md). |
| Content validator | The actual canonical balance imported by runtime; duplicate IDs, missing products, unknown asset keys, exact nonnegative amounts and missing bindings | Eighteen unit tests passed, including invalid-input regressions. The CLI reads the actual manifest; it does not substitute a passing test-only catalog. |
| Negative build gates | A type error, missing import, simulation-to-platform import, content-to-simulation import, negative carrot yield and invalid crop asset key in disposable copies | Every injected fault failed its intended gate; restoring the exact source passed. See [negative-gate command output](p00/negative-gates.json). No intentionally broken production file was committed. |
| Both repository-base entries | Preserved root demo, root refresh, preview, preview refresh, asset URLs and build ID | Tests exercised `/My-Farm-Market/` and `/My-Farm-Market/preview/`; ordinary paths had no uncaught page errors or HTTP responses of 400 or above. Preview resources stayed under the repository base. |
| Genuine loading | Hold the actual manifest request open | The visible status remained Loading, Retry stayed hidden and no canvas existed until the request was released. Two actual captured frames show the loading bar moving. |
| Manifest failure and Retry | Abort the first real request, inspect Error, focus Retry and press Enter | Error retained readable recovery text and the same build ID. Retry performed one additional request and produced one canvas. Desktop and mobile-width cases passed. |
| Malformed content and repeated Retry | Return an invalid manifest, then click Retry twice rapidly | Invalid content produced Error. The guarded retry created exactly one view, with two total manifest requests. |
| Preserved baseline | Review Main's execution of the fixture helper | [CF-P00.01/02 output](p00-baseline-counterfactual.json) records an actual temporary-repository HEAD change and detected dirty/untracked files. Root demo, GDD and Master Plan matched the original baseline bytes. C did not perform Git writes. |

The negative-gate helper runs against copied files and a dependency symlink. Its cleanup removes only its own temporary directory. The baseline-counterfactual helper is executed by Main because it creates synthetic Git commits; it never commits into or changes the real project checkout.

## Findings corrected during this review

1. **Invalid binding kinds could throw.** A plain-object lookup treated `__proto__` and `constructor` as inherited values and attempted to call `.has` on them. A replaced the lookup with a `Map` and added three malformed-kind regression cases. They passed in the final eighteen-test unit run.
2. **The mobile emblem could be clipped.** A 224-pixel emblem initially sat in a 180-pixel host. B increased the mobile host height to 232 pixels while retaining integer sprite scale. Actual final mobile captures show the complete frame and emblem.
3. **The external-link arrow depended on a missing font glyph.** A real mobile screenshot showed a square in place of the arrow. B replaced the character with an inline SVG. The final desktop and mobile captures show the intended arrow.
4. **The `tsx` CLI required an unavailable IPC socket.** The original content script failed with `EPERM` before validating content. Main changed its invocation to `node --import tsx tools/validate-content.ts`; content validation and the negative-content CLI cases then executed and passed. Validation behavior was retained.

## Browser execution: actual results and limits

The system Chromium path was only a wrapper without its executable. Standard browser downloads for both the bundled Playwright and pinned Playwright returned HTTP 403. An external QA-only installation of `@sparticuz/chromium@158.0.1` supplied a working Linux Chromium binary; no browser package was added to the released game dependencies. Its [official Playwright guidance](https://github.com/Sparticuz/chromium#usage-with-playwright) was read before use.

The final tests used Playwright **1.66.1**, **HeadlessChrome 158.0.8127.0**, software WebGL/SwiftShader, one worker and the repository's normal launch flags. They did not use the package's `--disable-web-security` flag. The test viewports were **1440 × 900** and **390 × 844**, both DPR 1. The latter is a desktop-browser viewport test, not a physical-phone or mobile-touch-engine test.

The first seven-case test implementation combined root/demo navigation and preview navigation and inherited Playwright's five-second expectation timeout. Several local runs timed out despite eventually showing Ready. A diagnostic run with extra serverless process flags did not resolve the instability. These failures were not discarded: [attempt 2](p00/e2e-attempt2.json), [attempt 3](p00/e2e-attempt3.json), an [actual failure capture](p00/initial-desktop-timeout.png) and its [trace timing extract](p00/initial-desktop-timeout-timeline.json) remain available. Those observations do not establish that game code or shader compilation caused the delay.

Main and QA compared this with the P00 contract, which requires functional loading/recovery and separate timing measurements rather than a five-second boot limit. The tests now separate root and preview scenarios, wait up to thirty seconds for functional Ready, and attach navigation-to-Ready timings. No gameplay acceptance, feature, asset, rendering effect or performance target was removed.

The final nine-case combined local run had **eight passes and one browser-fixture failure**. The failure occurred while creating the mobile-preview browser context, before navigation or application code:

```text
browser.newContext: Protocol error (Browser.setDownloadBehavior):
Failed to find browser context for id ...
```

The unchanged missing case passed when launched in a fresh Playwright process. Thus each of the nine final-build cases has a successful observation, but this report does **not** describe the combined local run as all green. The current native Chromium CI run is the remaining complete-suite gate. Raw results: [combined run](p00/e2e-combined-results.json) and [isolated mobile-preview run](p00/e2e-mobile-isolated-results.json).

Reproduction commands:

```sh
PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/tmp/chromium npm run test:e2e
PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/tmp/chromium npm run test:e2e -- --grep 'preview assets.*mobile'
node tools/qa/negative-gates.mjs
```

The executable above is the external QA runtime in this session. On a normal checkout, install the pinned Playwright browser and use `npm run test:e2e` without that override.

## Measured loading observations

These are navigation-to-observed-Ready measurements from the final successful cases, using a fresh context; the browser process itself could already be warm. They are single observations, not percentile benchmarks, real-device certification or internet cold-load guarantees. Browser-fixture setup is outside these values.

| Viewport | Initial navigation to Ready | Reload to Ready |
|---|---:|---:|
| Desktop 1440 × 900 | 678.21 ms | 260.47 ms |
| Mobile-width 390 × 844 | 913.48 ms | 210.31 ms |

The longer total local test durations included unstable serverless browser setup. No FPS, real-device latency, three-map transition, long-session or full-content performance claim follows from these P00 observations.

## Actual visual inspection

The reviewer opened the following eight final-build captures, not only their filenames or build logs:

| State | Desktop evidence | Mobile-width evidence | Observations |
|---|---|---|---|
| Ready | [Desktop Ready](p00/desktop-ready.png) | [Mobile Ready](p00/mobile-ready.png) | Clear navy/cream/gold hierarchy; full emblem frame with crisp pixel edges; no clipped heading or horizontal overflow; correct SVG arrow; build ID legible. The mobile page scrolls vertically to the footer. |
| Recoverable error | [Desktop Error](p00/desktop-error.png) | [Mobile Error](p00/mobile-error.png) | Error panel remains readable; Retry is visible with a distinct keyboard focus outline and adequate button height. No orphan canvas remains after the failed manifest. |
| Loading, frame 1 | [Desktop Loading](p00/desktop-loading.png) | [Mobile Loading](p00/mobile-loading.png) | Honest Loading status while the request is held; no Ready state or fake gameplay. |
| Loading, frame 2 | [Desktop second frame](p00/desktop-loading-frame2.png) | [Mobile second frame](p00/mobile-loading-frame2.png) | The loading bar changes position between actual frames while text and interaction hierarchy remain readable. |

Additional recovered-state captures are saved in the same directory. The P00 emblem is a bootstrap brand mark, not an approved production world sprite or a playable farm. These captures do not approve the future Family Farm visual slice.

## Save, balance, publication and phase limits

- P00 preview does not implement a production profile, save migration, inventory ledger or gameplay loop. The demo's displayed 1,250 is confined to the unchanged demo and was not imported into a new farm.
- Canonical balance values were not altered. Fault-test mutations existed only in disposable copies.
- Runtime asset metadata remains planned. Content-key validation is separate from approval of production sprites and the final asset-release gate.
- This QA report does not claim publication or live build verification. Existing Pages configuration and authorization, the current full CI suite and clean-checkout reproduction remain Main-owned checks.
- Night/rain/graphics presets, long-running simulation, offline behavior, three maps, save safety, device performance and all later gameplay phases are not implemented or verified by these P00 checks.

Next: run the final nine-case suite in native GitHub CI, finish the clean-checkout and publication prerequisites, update the canonical progress ledger honestly, then proceed through the approved dependency graph only after P00's actual gate is satisfied.

## Rollback-artifact addendum · CF-P00.12

Main supplied the actual web artifact from GitHub Actions run `52480294149`, artifact ID `18126798897`. QA independently computed the provided ZIP's SHA-256 as `349271ca5215738996b84c7a518d9a23940d34930968efbde9cca974f688440b` and served its extracted files under the real repository base in an isolated local server. The older artifact identifies itself as **`0.1.0-7ee874200056`**.

Actual Chromium smoke passed: open root, refresh root, open preview, refresh preview, compare the metadata response and visible footer to the expected older build, and require one canvas. No uncaught page errors or HTTP 400+ asset responses were observed. The temporary QA server was stopped after the run. No Git history, production files, live deployment or save data was changed by this check.

QA opened both [restored root capture](p00-rollback/root-after-refresh.png) and [restored preview capture](p00-rollback/preview-after-refresh.png). The root displays the preserved legacy farm and wallet of 1,250. The preview displays Ready with the exact older footer ID. The earlier missing-arrow glyph is present in this old artifact, as expected before the later SVG correction; it is not a regression in the current release candidate.

The [rollback result](p00-rollback.json) records the actual artifact identity, steps, environment, screenshot digests and visual observations. Reproduce with `tools/qa/smoke-rollback.mjs`, passing the extracted site directory and expected build ID. This verifies recovery of a previous P00 web artifact; production-save compatibility remains outside scope because P00 has no production save schema.
