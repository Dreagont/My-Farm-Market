# P00.04 / P00.08 · Pure content foundation and validation

## Scope and identity

- UTC: 2026-12-29T08:14:01Z.
- Source baseline: `38de079c239d77ca6a99d6cd7b1501335bbf201a` plus the P00 implementation working tree. This report precedes the phase commit; Main records the final integrated build identity at the phase gate.
- Runtime: Node 24.24.0, TypeScript 6.0.3, Vitest 5.1.2, tsx 4.23.16.
- Content: `3.0.0` / `WEB_BALANCE_V3`, imported directly from the canonical balance JSON.
- Production save schema and gameplay engine: not implemented or certified by this P00 work.
- Reviewer: Gameplay agent self-review plus QA agent source review of the content validator. Final integrated review belongs to the phase gate.

## Design intent and causal checks

P00.04 establishes a public simulation entry that imports without a browser, renderer, sound device or storage adapter. Stable map/stage identifiers and immutable content live below simulation. The public content identity guard refuses unknown versions with a recovery error; it never substitutes a default crop or modifies a saved profile.

P00.08 makes invalid shipped content observable before gameplay integration: the CLI imports the same balance and asset bindings that the runtime imports, validates them against the authoring asset registry, reports `file/entity/field`, and sets a failing exit status for errors. Runtime content includes logical asset keys but does not bundle the full authoring manifest. Its exact values are unchanged from the canonical V3 source.

The tempting shortcuts are a separate miniature test catalog, a validator that returns success without inspecting data, or silently replacing an unknown product with carrot. Tests mutate the actual catalog clone, assert specific rejection diagnostics, check immutable input, and require an unknown lookup to throw. The pure simulation entry does not claim to be the P01 scheduler or gameplay engine.

## Files and responsibilities

| Files | Implemented responsibility |
|---|---|
| `src/core/identity.ts`, `src/core/readonly.ts` | Stable map/stage/content identity and recursive runtime immutability |
| `src/content/schema.ts`, `src/content/catalog.ts` | Canonical balance import, typed logical asset bindings, strict crop lookup |
| `src/content/validation.ts` | Pure diagnostics for IDs, numeric domains, references, recipe cycles, stages/maps and asset keys |
| `src/sim/index.ts` | Browser-independent public content identity guard |
| `tools/validate-content.ts` | CLI validation of actual runtime catalog against manifest IDs |
| `tests/unit/content.test.ts`, `tests/unit/boundaries.test.ts` | Positive cases, negative mutations and headless import counterfactual |

## Executed checks

| Command / case | Expected | Actual |
|---|---|---|
| `npm run typecheck` | Strict TypeScript passes across the current integrated tree | PASS, exit 0 |
| `npx vitest run tests/unit/content.test.ts tests/unit/boundaries.test.ts` | Canonical data passes; faulty variants are rejected | PASS, 2 files and 18 tests, 0 failures |
| `npx eslint src/core src/content src/sim tools/validate-content.ts tests/unit/content.test.ts tests/unit/boundaries.test.ts` | No lint violations in the assigned files | PASS, exit 0 |
| `node --import tsx tools/validate-content.ts` | Read shipped catalog and report counts | PASS, 17 crops, 7 species, 6 recipes, 51 asset bindings |
| CF-P00.04 | Import/call public simulation entry with no `window` or `document` | PASS in Node Vitest; the identity is `3.0.0` / `WEB_BALANCE_V3` |
| CF-P00.08 | Replace carrot growth binding with an unknown asset key | PASS: `src/content/catalog.ts/carrot/assets.growth: unknown asset key crop.unknown.growth` |
| Duplicate crop ID | Reject duplicate `carrot` | PASS: diagnostic names source file, `carrot`, and `crops.id` |
| Numeric corruption | Reject -1, 1.5, NaN, Infinity, and an unsafe integer | PASS; canonical large decimal route quotas remain exact |
| Invalid decimal strings | Reject negative land price and noncanonical initial money `01` | PASS with matching field diagnostics |
| Recipe missing source / cycle | Reject missing product and recipe consuming itself | PASS; no fallback source inserted |
| Invalid throughput | Reject zero checkout rate denominator | PASS |
| Missing binding / unknown map | Reject omitted crop assets and nonexistent map reference | PASS |
| Unknown catalog versions / crop ID | Require recovery or explicit error | PASS; no automatic reset or substituted crop |
| Validation immutability | Validation leaves input unchanged; shipped nested catalog is frozen | PASS |

## Review finding and correction

QA found that a plain object used as a binding-kind registry inherited `__proto__` and `constructor`. A malformed kind could call a missing `.has` method and throw before producing the required diagnostic. The registry now uses `Map<string, Set<string>>`, and three regression cases cover `__proto__`, `constructor`, and an unknown kind. These cases passed in the 18-test run.

## Environment finding

The standalone `tsx` CLI attempted to open an IPC socket under `/tmp` and failed with `EPERM` in this environment. The normal Node loader invocation `node --import tsx tools/validate-content.ts` executes the same TypeScript entry successfully without that CLI process socket. Main was notified to use the loader invocation in the package script. This is a tooling issue, not a content validation failure.

## Limits and integration follow-up

- Visual evidence: not applicable to these pure content/core changes; they do not change a rendered screen. Boot/preview screenshot review is handled by the Visual/UI and QA work for P00.
- Save impact: none yet. No production save is created, changed, imported or migrated by this work.
- The manifest lookup validates keys, not final PNG bytes, animation quality, provenance approval or release readiness. Those remain under P15/P16 and the asset release gate.
- P00 numerical and reference checks do not certify future research/unlock reachability, odds tables, inventory conservation, RNG, gameplay or offline behavior. Those tests belong to their implementation phases.
- Main must include these files in the integrated P00 clean-install, build, smoke, negative CLI exit-status checks and independent review before completing the phase.
- No commits, tags, branch changes or pushes were performed by this agent.
