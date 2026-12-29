# V3 revision validation evidence

Recorded on 2026-12-29 at 14:59 Asia/Bangkok (07:59 UTC), against the working-tree revision based on `e9fab5b`. Runtime: Node.js `v24.24.0`, Linux x64. Evidence class: documentation, tooling, static layout and an independent economy reference model. This report does not certify a production gameplay build, production saves, rendered V3 visuals, device performance, a human playtest or a deployment.

## Executed commands and results

| Command | Observed result |
|---|---|
| `node tools/validation/run.mjs sync` | PASS; 107 generated pages from the canonical source and current root/test tables |
| `node tools/validation/run.mjs check` | PASS; 20 phases, 268 tasks, 157 case IDs, 35 fixture IDs, 27 V3 requirement sections; documentation plus economy, asset and layout validators |
| `node --test tools/validation/workflow.test.mjs tools/economy/economy.test.mjs tools/assets/asset-validation.test.mjs` | PASS: 60 tests, 0 failures, 0 skipped, 0 cancelled; approximately 20.35 seconds |
| `git diff --exit-code e9fab5b -- index.html` | Exit 0; the existing demo entry file is unchanged |
| `node tools/validation/run.mjs status` | 0/268 VERIFIED or DEPLOYED; next eligible task is P00.01 |
| `node tools/validation/run.mjs context P00.01` | Current source, dependency state, all quality fields and a concrete baseline action are available |
| `node tools/validation/run.mjs audit` | 3,476 rows and 3,476 unique current addresses; temporary TSV inspected |
| `git diff --check` | Exit 0 after final source corrections; no whitespace errors |

The combined run contains 16 documentation/workflow groups, nine economy groups and 35 asset/layout tests. Isolated workflow fixtures are explicitly synthetic; the test suite asserts that the real progress ledger remains byte-for-byte unchanged during its run. The real ledger still has zero VERIFIED or DEPLOYED implementation tasks.

Final document scan: 227 Markdown files, 8,188 internal links and 3,476 current GDD/Master source lines. All source lines are covered by the audit exporter without a gap or duplicate. The trace records current source positions and fingerprints; it does not treat historical line numbers as permanent requirement IDs.

The integration check reported 17 crops, seven animal species plus the Golden Hen variant, six recipes, nine retail tiers and two expansions. Six deterministic 90-minute reference scenarios reconcile money and every product at each one-second boundary. The manifest contains 248 planned entries and zero approved runtime assets. The layout validator checks stage capacities, bounds, service bays, fixture/queue separation and two-tile template reachability. Static geometry is not runtime pathfinding evidence.

## Preserved baseline and current coverage

Before editing, the baseline check passed with 15 phases, 208 tasks, 89 tests, 29 fixtures, 149 Markdown files and 4,535 internal links. Its seven workflow groups also passed.

The revision retains all 208 original task IDs, all 89 original case IDs and all 29 original fixtures. It adds five phases with 12 tasks each, 68 V3 cases and six fixtures. The task mapping contains 173 retained, 31 updated and four split original contracts, plus 60 new contracts. No original task is silently deleted. The phase order is determined by the full dependency graph, including both sides of each inserted milestone.

All 12 repository-local skills have valid required metadata, substantive methods, workflows, verification, project references and routing examples. These files do not constitute a personal installation or evidence that this ChatGPT web session automatically discovered a skill.

## Controlled negative validation

The workflow suite exercises the following 14 categories on in-memory clones or an isolated temporary repository. An expected rejection is a passing negative test, not an error concealed in the final report.

| Category | Fault exercised and observed rejection |
|---|---|
| Obsolete assumptions | Active single-farm declarations, simultaneous map rendering, unqualified legacy plot namespace and the 36-plot worker assumption reject; explicit historical migration discussion remains allowed |
| Plot capacities | Invalid stage capacities and disagreement between task/economy models reject |
| Map dependencies | Wrong stage map sets, registry availability and missing incoming/outgoing milestone edges reject |
| Migration coverage | Removing any of 13 transaction requirements or 21 preserved asset classes rejects; invalid home ownership or a fixed ranch grant rejects |
| Business stages | Missing stages, invalid persistent stage IDs and wrong allowed retail tiers reject; Stage 3 must retain Tier 6 eligibility |
| Visual requirements | Missing presets/references, wrong native tile size and removed early visual gates reject |
| Missing references | Missing original tasks, unknown task references, removed declared V3 fixtures and unknown phase fixture IDs reject |
| Broken links | Missing files, missing anchors and out-of-range current source lines reject |
| Duplicate definitions | Duplicate canonical task IDs and duplicate generated task headings reject |
| Dependency cycles | Task self-cycles, phase cycles and task-to-phase-gate cycles reject |
| Missing quality fields | Missing task intent, experience, implementation, constraints, acceptance, counterfactual, regression or evidence fields reject |
| Unsupported completion | Missing/negative evidence, nonexistent or invalid image files, premature phase closure, missing independent reviewer metadata and a mismatched reviewed build reject |
| Stale generation | Changed generated content and same-line source edits reject; a repeated sync is idempotent |
| Skill structure and forward checks | Broken metadata/workflow sections reject; the critical migration and visual-review methods identify adverse fixtures |

Positive scenarios verify clean start at P00.01, a mid-phase P07 resume, independent eligible work after a task is blocked, and explicit contexts before/after expansion and map switching. P03/P03.13 require preview publication evidence; P16.12 requires root-cutover evidence after the independent visual slice review. No test deploys a build.

## Critical skill forward checks

The validation author read `save-and-migration-validation/SKILL.md` and followed its invariant/ownership comparison on isolated adverse source models. Removing `atomicCommit` produced the expected missing-migration rejection. Replacing `max(6, occupiedPenCells)` with a fixed six-plot grant produced the expected ownership rejection. The suite separately checks every preserved asset class. No actual IndexedDB transaction, browser crash or production migration was executed by these tests.

The author read `visual-quality-review/SKILL.md` and applied its evidence gate to a nominal VERIFIED visual task without a screenshot, with an absent file and with text disguised as a PNG. Each was rejected. A synthetic one-pixel PNG is used only inside the temporary structural fixture; it is not a game screenshot or an approved asset. The tests cannot prove that a real reviewer looked at an image, and this report makes no visual-quality claim.

## Independent review findings and disposition

An independent architecture reviewer inspected the current model, evidence gates, dependency semantics and task contracts. Their final source recheck reported no remaining blocking finding within that scope.

| Finding | Correction and verification |
|---|---|
| Inserted phases could lose their incoming prerequisite | Both P01→P15→P02, P03→P16→P04, P07→P17→P08, P09→P18→P10 and P12→P19→P13 edges are required; deletion of each incoming edge now rejects |
| Visual-slice closure accepted self-review metadata | P16.12 requires independent review, a named reviewer, review scope and a reviewed build matching the evidence build; negative cases reject self-review and mismatches |
| Preview evidence could be mistaken for root promotion | P03/P03.13 require publicationScope=preview; P16.12 requires publicationScope=root after its independent visual gate |
| Unknown requested fixtures were silently filtered | Declared and source fixture IDs are validated before generation; invalid or removed entries reject |
| P11 had a semantic late-tier dependency loop | Component/catalog/locked-preview proof is explicit; P11.02 and the P11 gate require legitimately earned route 4, a separate 50m Tier 7 purchase, later tiers and routes 4–10 integration. P14.02/P14.03 repeat the complete family-to-empire progression. Fixture flags cannot count as player achievements |

Additional integration corrections include Stage 3 retaining Tier 6 in both task and economy models, persistent stage IDs separate from display ordinals, current relative trace links, preserved phase-level test/context references, and targeted detection of obsolete namespace/worker declarations. The first integrated check correctly rejected a concurrent same-line Master edit; the sources were then frozen, regenerated and the check passed. No fingerprint or validation rule was weakened to conceal that drift.

Economy review exposed the legal early Store-Level path reaching Grand Opening at 14:01 in the declared reference model. That result is retained in the model report and tested; the 45–90-minute novice target is not falsely presented as a proven minimum. The exact staged-flooring contract was corrected in the balance documentation. Executed tests cover congested pending output, catalog conservation/circularity checks and the published restocking-rate calculation; shared-credit retail runtime remains specified by LOG-02 for future implementation. The asset/layout suite also rejects missing required assets/states, invalid metadata or PNG structure, false approvals, release-flag bypasses and obstructed retail access.

## Scope that remains unverified

All 268 implementation tasks remain PLANNED. Production multi-map simulation, browser/IndexedDB recovery, real map switching, complete late-game economy, human playtests, device benchmarks, actual shader backend parity, runtime assets and current-build visual inspection remain implementation-phase work. The economy controller is an independent design reference, not the game's authoritative simulator. Automatic skill routing was not tested. This revision does not deploy or mark gameplay complete.
