# V3 documentation, dependency and evidence validation

Run from the repository root with a compatible Node.js runtime supporting ESM and `node:test`. The documentation-only commands need no packages. Run `npm ci` before the integrated `check` and asset tests for the pinned PNG decoder. The baseline was tested with Node 24.24.0; record the actual runtime when collecting new evidence.

```sh
node tools/validation/run.mjs check
node tools/validation/run.mjs status
node tools/validation/run.mjs context P17.03
node tools/validation/run.mjs trace M:42
node tools/validation/run.mjs audit
node --test tools/validation/workflow.test.mjs
```

`check` verifies all documentation plus the integrated economy and asset validators. `docs-check` explicitly limits execution to documentation, graph and evidence structure; it is used by isolated mutation tests. `status` and `context` read the current model/ledger without changing files. `audit` emits TSV for every current root GDD/Master Plan line; `trace` uses current line addresses, not permanent cross-version IDs.

## Sources and generated files

| Source | Ownership |
|---|---|
| [v3-model.json](v3-model.json) | All 268 task contracts, 20 phases, dependency order, mappings, 27 request sections, retained/new case IDs, stage/migration/visual invariants and skill names |
| Root GDD/Master Plan and hand-authored guides | Authoritative gameplay/design requirements and retained 89 tests / 29 fixtures |
| [V3_TEST_CASES](../../docs/testing/V3_TEST_CASES.md), [VISUAL_QA](../../docs/testing/VISUAL_QA.md), [PERFORMANCE](../../docs/testing/PERFORMANCE.md) | New runtime case/fixture tables; the loader reads their real rows and current source positions |
| [progress.json](../../docs/progress.json) | Runtime implementation status, blockers, checkpoint and actual evidence |
| [model.mjs](model.mjs) | Model parsing, quality fields, full dependency graph, V3 invariants and cross-checks against the economy stage model |
| [render.mjs](render.mjs) | Five pages per phase, roadmap/index, trace, mapping, consolidated test matrix and progress views |
| [check.mjs](check.mjs) | Markdown links, task coverage, skill structure, obsolete assumptions and generated-output drift |
| [progress.mjs](progress.mjs) | Status transitions, prerequisite gates and evidence shape |

The old `phases.txt`, `tasks.txt` and `routes.txt` sources were superseded by the canonical V3 model; their information is preserved in task contracts and the explicit V2→V3 mapping. Git history retains the audited baseline. Do not continue editing obsolete inputs or hand-edit generated outputs.

## Updating a contract or checkpoint

1. Inspect HEAD, staged/unstaged/untracked changes and the current task context. Preserve other work.
2. Edit the appropriate canonical contract, test table or progress record. Keep original task IDs unless a mapped design change requires a split.
3. Review any previous hand changes to generated pages and move valuable content to its real source before regeneration.
4. Run the following commands and inspect the resulting diff:

```sh
node tools/validation/run.mjs sync
node tools/validation/run.mjs check
node tools/validation/run.mjs status
```

`sync` writes only recognized generated pages, then validates them. It does not mark tasks complete, modify gameplay data, deploy or contact GitHub. A failing post-sync check is a real error to fix; do not suppress it. Documentary completion is separate from implementation progress.

## Task quality fields

Every canonical task contains designIntent, expectedExperience, implementation, constraints, forbidden, acceptance, counterfactual, regression and evidence, plus dependencies, source, visual/independent-review requirements and V2 mapping. New phases are inserted by dependency: P15 before P02, P16 before P04, P17 before P08, P18 before P10 and P19 before P13. Phase numbers are stable labels, not chronological order.

## Evidence shape

For VERIFIED or DEPLOYED, attach evidence to the task/phase record. Paths are repository-relative, real nonempty files. Include at least one report under `docs/evidence/`. Do not commit private saves, tokens or cookies.

| Evidence | Required fields |
|---|---|
| Common | build, utc ending in Z, review (`self-review` or `independent`), verdict PASS, result, files |
| Task | intent, checks containing standalone `CF-TASK_ID`, counterfactual, regression, save and visual |
| Independent review | reviewer, reviewScope and reviewedBuild matching build; mandatory when requiresIndependentReview is true, including P16.12 |
| Visual task | visual=`inspected`, an actual image path in files, and observations describing viewport and what was inspected |
| No visible change | visual=`na: specific reason`; this cannot override a task whose canonical contract requires visual evidence |
| Phase | scope, automated, manual, save, balance, gaps, next and smoke array of 3–8 concrete steps |
| Live gates/DEPLOYED | url HTTPS, workflow and liveBuild matching build; these fields still require real observation by the reviewer |
| P03 / P03.13 versus P16.12 | publicationScope must be `preview` for P03/P03.13 and `root` for P16.12; preparing a verified preview does not mean the root cutover occurred |

Every active/verified task requires its task and phase dependencies. An entire phase cannot be BLOCKED while an independent task in that phase remains eligible. Checkpoint fields include phase/task, identity, build/content/schema, changed, decisions, results, defects, remaining, next and docs.

## What these checks prove

The tools prove document/source consistency, ID coverage, graph validity, specified invariants, required metadata and evidence references. Negative tests deliberately corrupt isolated copies to verify rejection. They do not prove that a log is truthful, a reviewer inspected an image, a live URL serves a build, a commercial game is complete or a device meets target FPS. Inspect the real artifacts and execute gameplay tests at the assigned implementation phase.

See [validator scenarios](../../docs/testing/VALIDATOR_TESTS.md), [skill routing](../../docs/PROJECT_SKILLS.md) and [V2→V3 mapping](../../docs/V2_TO_V3_MAPPING.md).

## WEB 3.1.1

V3-30/31 map acquisition and layout to CHEST-01..05, MAP-BEDS-01, MAP-ZOOM-01 and fixtures F56/F57. Edit the catalog and run `node tools/economy/run.mjs sync` before the documentation sync. The economy reference uses Node 24 native TypeScript stripping for the shared RNG. A passing design check does not close a gameplay gate.

## WEB 3.1.0

The webScope field in v3-model.json sets the post-P01 language and platform for context and generated phase documents. V3-28/29 trace desktop and English requirements. COPY-EN-01/02 come from V3_TEST_CASES.md. The validator checks these mappings and flags retired terminology in remaining contracts and source case rows. P00/P01 cards and historical evidence retain their original scope. Inspect English and desktop behavior at the assigned runtime gates.
