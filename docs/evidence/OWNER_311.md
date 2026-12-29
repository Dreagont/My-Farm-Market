# WEB 3.1.1 · owner amendment

Self-review of the design amendment and bounded preview changes before P02. No additional phase credit.

Baseline main 2dadf3035276c90653bc924d3a1574a21e95dbe6, tag v3-p15 peeled to bceb214. Runtime/economy checkpoint d80a893 and parcel source 4de9e86 produce build **0.1.0-789e7ff22e71**, WEB_BALANCE_V3 content 3.1.1, preview schema 1. The [decisions](../decisions.md#scope-311) and [new test rows](../testing/V3_TEST_CASES.md) govern future implementation. All prior evidence remains attached to its original build.

## Impact on the 38 accepted tasks

| IDs | Action for this amendment | Future verification |
|---|---|---|
| P00.08 | Replace seed-price validation with crop rarity and version checks. Exercise catalog corruption. | Recheck enabled weights and sources on each content wave. |
| P00.05–07, P00.09–11 | Regression of test wiring, dual entries, build identity, automation and preview publication. No pipeline or asset changes. | Require matching live profile smoke on the accepted commit. |
| P01.02, P01.05, P01.13 | Replace initial consumable, repeat debit and stock assertions. Preserve permanent starter on reload and prevent a second cycle. | CHEST-01 in P03 and paid operation in P04.07. |
| P01.10 | Extend strict reader to translate prior exports including spent grants and in-flight work. Reject mixed versions. | Exercise production batch receipts during P04.12 migration. |
| P01.01, P01.03–04, P01.06–09, P01.11–12, P01.14 | Regression of integer work, harvest draw order, unchanged inventory, faults, rollback, ownership, transfer and Unicode UI. | P04 must inject real IDB failures and replay past cache eviction for paid batches. |
| P15.10 | Recheck English starter copy, button, resize and live selectors. | Inspect full ordered reveal at P04 and P13. |
| P15.02, P15.07, P15.11–12 | Preserve native scale, render pipeline, resources and study. Re-run foundation tests. Replace the compact layout assumption in the design validator only. | P02 and P16 require actual interaction, camera and culling traces. P17/P18 repeat at expansion. |
| P00.01–04, P00.12, P15.01, P15.03–06, P15.08–09 | No replacement required. Historical baseline, setup, source assets, shaders and style study retained. | Standard regressions apply. |

## Reproduction and observations

Node 24.22.3, Linux headless Chromium 156 with SwiftShader. Installed from the lockfile with a workspace npm cache. Production checks use npm run typecheck, npm run lint, npm test, npm run test:content, npm run docs:check, npm run test:docs, npm run build, npm run test:e2e and the isolated profile smoke. Set PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH to /usr/bin/chromium on this machine. A static server under /My-Farm-Market/ was used for the separate local smoke after the Vite test process exited. It matched the footer and metadata, original cash 1,250, English creation with a Unicode name, starter result and reload.

Self-inspected [1024×768](amendment/1024.png) and [1366×768](amendment/1366.png) at DPR 1, Medium default, initial river-study camera, vi-VN preference. In the left farm panel, Đồi xanh, zero coins, one plot and the Carrot level line remain legible. Export wraps below Plant and Back at 1024 and fits on the same row at 1366. No overlap with the river or footer. These stills capture a saving indicator. The separate reload assertions cover persistence.

The [controller](../economy/ECONOMY_MODEL_REPORT.md) reconciles cash and products once per second. A separate serial witness finances 100 ten-orders entirely from ordinary paid carrots, returns to zero and uses free sowing plus guaranteed discovery to sell six SKUs. It covers diversity only. Artificial duplicate draws and the reference transaction are tooling. They do not certify browser paid purchases, deployment, Great Ranch timing or novice behavior. Two-tile flood checks caught a blocked gate and a scenic intrusion during authoring. The corrected variants pass the static checks. The coordinate oracle does not exercise runtime pointer events. P15 physical GPU targets remain open.

Local results on this build included 58 passing Vitest checks, 79 passing Node documentation/economy/geometry tests, 26 passing Chromium tests, the phase-tag regression and isolated negative build gates. The generated documentation check reported 20 phases, 268 tasks, 166 test IDs, 37 fixtures and 31 requirements. The source task contracts for P00/P01/P15 match 2dadf30 exactly. The task graph assigns F56 to seed owners and F57 to layout owners. The ledger did not promote any task.

Stop at 38/268. P02.01 remains the first eligible task. No P02 scene, pointer controller, paid runtime chest, full reveal artwork or visual slice was implemented here.
