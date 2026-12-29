# P00 independent review of Main-owned build and publication tooling

## Review identity and verdict

- Reviewer: A · Gameplay agent, reviewing Main-owned tooling independently. This is not an independent review of the Gameplay agent's own content implementation.
- UTC: 2026-12-29T08:20:32Z.
- Source HEAD at retest: `965b2718e9963b510b2be5bb7e9d469f4e178a2c` plus the reviewed working-tree corrections listed below.
- Reviewed application input identity: `0.1.0-8f3e8b382d96`.
- Verdict: PASS for the reviewed tooling snapshot and the executed local fault cases. No remaining code blocker was found in this review's scope.
- This verdict does not establish that GitHub CI ran, Pages uses workflow mode, publication succeeded, or a live page serves this build.

## Scope and exact snapshot

The review covered import-boundary enforcement, strict TypeScript settings, build-input identity, CI artifact gating, publication of the exact CI artifact, preservation of existing Pages settings, and README accuracy. The following SHA-256 digests identify the reviewed files; subsequent changes require a relevant recheck.

| File | Reviewed digest |
|---|---|
| `tools/check-boundaries.mjs` | `b059bab0f58eed0e767f52c37ddcb1492ddcf0f9cfcc1f82d9657bb706f18bd8` |
| `vite.config.ts` | `75bc28e78e1782bc46c342b69c20f9cf6e83d6ae98b6afff221fe9c8cd84bce9` |
| `.github/workflows/ci.yml` | `90900d585ae0f5dc6c9b1a5dd31e2a50c669c707cf3da78d0d7e6658bc63ccd6` |
| `.github/workflows/deploy.yml` | `519d0c06f68962a04e3861042f8a14e742de54f8f5e46fb517f3405cf9746ade` |
| `tsconfig.json` | `6c1e54ec1a029f6a3893c45f6f40ecd99aaf0b9cb56a7ccb327899d8f1fc1fdf` |
| `README.md` | `3f33dbe710d9c524fa54a67d75c2cbad9ed171b1bab19f9c1596001e1293866f` |
| `eslint.config.mjs` | `4252dee5dbcb80c156b77514ce26c6129c57cdfdc52de4317c1a68d930ed91fd` |

## Findings resolved by Main

### Import-boundary enforcement

The first checker rejected direct relative imports from simulation to platform, but allowed unprefixed Node builtins, computed dynamic imports, a bridge outside `src`, and DOM access through `globalThis`. Main added TypeScript module resolution, a fail-closed policy for unknown external modules in pure layers, rejection of computed imports, and checks for ambient runtime access and unseeded clock/random reads.

The retest copied the exact checker and TypeScript configuration to disposable directories. No intentionally invalid file was added to the working game. Each case was run with `node tools/check-boundaries.mjs`.

| Fault injected into simulation | Expected | Actual |
|---|---|---|
| Direct re-export of `../platform/browser` | Fail | Exit 1; resolved path identifies `src/platform/browser.ts` |
| Re-export of `readFileSync` from `fs` | Fail | Exit 1; unprefixed builtin rejected |
| `import(path)` with a computed module variable | Fail | Exit 1; computed import rejected |
| Import of `../../bridge`, which re-exports platform | Fail | Exit 1; bridge outside approved layers rejected |
| Read `globalThis.document.title` | Fail | Exit 1; ambient runtime rejected |
| Call `Math.random()` | Fail | Exit 1; seeded randomness required |
| Call `Date.now()` | Fail | Exit 1; injected clock required |
| Actual integrated `src` tree without faults | Pass | Exit 0, `Module boundaries: PASS` |

These tests establish the reported enforcement fixes. They are not a proof that arbitrary hostile JavaScript can never evade a static checker. Review of actual imports and simulation behavior remains required as implementation grows.

### Canonical content and build identity

The original build-input digest omitted the canonical balance JSON imported by the content module. Main included both canonical balance and world-layout JSON, normalized relative paths to forward slashes, and replaced locale-dependent filename sorting with deterministic comparison.

In a disposable complete copy of the hashed inputs, the actual Vite config was imported using `node --import tsx`; its `define.__BUILD_ID__` value was observed after each mutation.

| Input condition | Observed build ID |
|---|---|
| Unmodified reviewed inputs | `0.1.0-8f3e8b382d96` |
| Same inputs, second process | `0.1.0-8f3e8b382d96` |
| Only carrot sale price changed from 40 to 41 | `0.1.0-9c951df2be08` |
| Original balance bytes restored | `0.1.0-8f3e8b382d96` |
| Only world-layout JSON bytes changed | `0.1.0-c43402d37587` |

The changed price was a fault-test mutation only. Production balance was not edited. Cross-platform path normalization was inspected in source; this Linux run does not certify an actual Windows build.

### Existing Pages publication mode

The initial workflow used `configure-pages` with `enablement: false`, which avoids enabling a site but does not itself assert that an existing site uses workflow publication. The action's [official v5 API client source](https://github.com/actions/configure-pages/blob/v5/src/api-client.js) was inspected to distinguish these behaviors.

Main added an explicit GET of the current Pages configuration and a guard requiring `build_type` to equal `workflow`. The publication job does not patch Pages settings. CI also reads the current mode for diagnostic evidence.

The exact guard shell body was extracted from the reviewed YAML and executed under Bash with `-e` and `pipefail`. A local stub replaced the `gh` read API, so no remote settings were read or changed during this unit-level test.

| Stubbed API result | Expected | Actual |
|---|---|---|
| `workflow` | Continue | Exit 0 |
| `legacy` | Stop without publication | Exit 1 |
| `null` | Stop without publication | Exit 1 |
| Read API exits 22 | Stop without publication | Exit 22 |

This proves the guard's local control flow, not the repository's actual Pages configuration. An unavailable or incompatible live configuration remains a publication blocker until resolved through the authorized workflow.

## Other inspected controls

- CI installs from the lockfile, runs type/lint/unit/content/document/build/browser gates, and only then uploads `web-${github.sha}`. Failure diagnostics use a separate artifact name.
- The publication trigger accepts a successful CI run for a push to `main`; it does not accept a pull-request result.
- The deployment job checks out the triggering CI commit and downloads the artifact by that run's ID and head SHA. It does not rebuild a different artifact during deployment.
- A remote-head guard rejects an approved commit that is no longer the current main head at that check.
- Pages configuration is read, not patched; `enablement` remains false.
- TypeScript strictness, indexed access and exact optional properties remain enabled.
- The README distinguishes the preserved demo, foundation preview, verified artifact and observed live publication.

## Remaining verification and limits

Main must still observe the actual CI run, repository Pages mode, artifact upload/publication outcome and live build metadata before assigning live or completed-phase status. Browser visual quality, production gameplay, save integrity and mobile-device performance are outside this tooling review. No Git writes, Main-source edits or remote configuration changes were performed by this reviewer.

## Review amendment · CI diagnostics and P00.11 directories

Reviewed at 2026-12-29T08:25:29Z on source HEAD `4d521e345c730ca0b04304630ffdc084b129f364` plus the pending documentation/CI corrections. The current application identity returned by the actual Vite config was `0.1.0-e61820297646`. This amendment approves only the tooling/documentation scope below, not other application changes or visual output associated with that ID.

**Verdict: PASS for this bounded diff.** The seven previously executed boundary probes were not repeated: the boundary checker and Vite config digests still exactly match the earlier reviewed files. The deploy workflow and its strict publication guard are also unchanged.

### Updated snapshot

These entries supersede the earlier digest only for files listed as changed, and extend the review to the newly added documentation.

| File | Reviewed digest | Review scope |
|---|---|---|
| `.github/workflows/ci.yml` | `10645e2245d5129a4fb349874f07e926afa1b051b910b327646ed91ffa23a531` | Updated diagnostic order and browser evidence upload |
| `README.md` | `4161c8d3e78eda7ca21fa9793e6160274c99ebb4e27f894ac745e050976a579b` | New valid link to release/recovery guidance |
| `art/source/README.md` | `31b3dbda0b72af2cff2739cbe15c9e8035e3e5421b8ef126f79c8b5329407f49` | P00.11 authoring source/provenance rules |
| `art/export/README.md` | `1f06745e6cb1d10a64107eff2395e48e1d9302e937e773701c6121d955f3a174` | P00.11 exported frames and deferred atlas production |
| `tests/fixtures/README.md` | `c51f18678aaff2fe37b7947492d244d2abfbfecc004d464e18d68f136b66ce6d` | P00.11 fixture identity and explicit distinction from real progression |
| `docs/release.md` | `dedc55052f9f43920c0c1aa285c3e5230993e1dd9832cec41b78d69d332fdf11` | Current publication prerequisite, artifact flow and non-destructive recovery |

### CI correction inspected

The read-only Pages diagnostic now occurs after installation, code/content/specification checks, build and browser tests. A diagnostic GET failure produces a warning and does not suppress otherwise valid code checks, which is appropriate for forks or environments without Pages metadata access. It is explicitly not publication evidence. Deployment continues to require the unchanged strict Pages-mode guard.

Browser reports and test results now upload under `browser-evidence-<SHA>` with `if: always()`. This preserves successful captures as well as failure diagnostics. The verified `web-<SHA>` upload still has the normal success condition and remains after all required code/browser checks. The always-run evidence upload does not make earlier failed checks successful or enable publication of their web output.

### P00.11 source/export/fixture review and counterfactual

The three new directories contain README files only. No fake sprite, empty image or synthetic playable save was introduced. The source document points to exact manifest `sourcePath` values and requires actual editable sources and provenance. The export document requires real frame sheets and keeps mandatory planned assets rejected by the release validator. The fixture document defers production save fixtures to P01 and requires schema/content/seed/clock/command identity while prohibiting private saves and developer grants as first-session evidence.

CF-P00.11 was executed without changing the real manifest: a structured clone of the canonical manifest had the first asset's `licenseOrigin.license` removed, then passed to the real `validateManifest` in release mode. Actual result: the validator rejected it with `terrain.grass_base: licenseOrigin missing license`. The unchanged manifest passed metadata validation; required planned artwork still fails the separate release-readiness checks. This proves the license rejection path, not that production artwork has been created or approved.

### Publication status remains separate

The release guide records Main's observed CI run `52480649048` / job `162354084792` result that Pages is in `legacy` mode. This reviewer read that recorded result but did not repeat the live settings request during this amendment. The source/doc review therefore does not close P00's live-publication requirement. No Pages settings were changed and no additional publisher was authorized by this review.

## Review amendment · Annotated completed-phase tags

Reviewed at 2026-12-29T08:29:22Z on source HEAD `4d521e345c730ca0b04304630ffdc084b129f364` plus the pending tag-tool and CI changes. These changes do not alter application build inputs. This review was read-only: the reviewer did not run the Git-writing test or the tag command, and did not create, push or move tags.

**Verdict: PASS for the tag implementation as wired into the reviewed CI job.** No blocking issue was found in that invocation path. Main reported that the disposable bare-Git test passed; this reviewer inspected the test source and does not claim to have independently executed it.

| File | Reviewed digest | Review scope |
|---|---|---|
| `tools/tag-completed-phases.mjs` | `8b18b1389b58a8e8030b15a6fbba1e8344e9652936351223d808177f64e55d69` | Tag eligibility, commit/ref guards and non-destructive Git operations |
| `tools/qa/tag-completed-phases.test.mjs` | `dfd1447cb159c16be28706f314d513c08eacdbe11e3b9867b7891a5b7f8c856d` | Source review of isolated real-Git regression test |
| `.github/workflows/ci.yml` | `4755f7444a838ec1aab26a877d1bd2c3dbe1ed723cb5e42a21712405ce3cbd3d` | New regression command and `phase-tags` job |
| `docs/release.md` | `24c185dcb8e639ef8182324b2e406053356016e646f5cb674ae064d4cd19c410` | Authorized Pages-source change record and tagging description |

### Controls inspected

- `phase-tags` depends on the successful `checks` job and only runs for a push whose ref is exactly `refs/heads/main`. Pull requests and non-main pushes do not execute Git tag writes.
- Repository write permission is granted only to the tag job. The test/build job retains read permissions. The tag job uses a full-history checkout, so existing tags and ancestry are available for inspection.
- The helper requires a 40-character commit SHA, exact main ref, matching checkout HEAD, and a matching current remote main head before processing phases.
- Only VERIFIED/DEPLOYED phase records with PASS evidence and a nonempty build identity are considered. Every task recorded for that phase must also be VERIFIED/DEPLOYED. Full canonical ledger/task coverage is checked earlier by the same commit's documentation gate.
- Tag names are constrained to `v3-pXX`. Existing tags are kept unchanged and must point to an ancestor of the accepted commit. New tags are annotated with phase/build identity and pushed normally without force. No reset, delete or history rewrite is present.
- Git commands use argument arrays through child-process APIs, so phase/build text does not become shell command text.
- The test source creates only a unique disposable checkout and bare remote. It covers non-main rejection, first publication, repeated invocation, remote tag equality, incomplete phase rejection, a stale local/remote head, and preservation of the original tag on a normal descendant commit.

### Scope and publication status

The helper reads the checked-out progress file. Approval here relies on its reviewed use in a fresh CI checkout after successful validation of that commit, with no intervening ledger mutation; it is not a general verifier of arbitrary caller-supplied worktree data. Status/evidence metadata still requires truthful implementation review and does not itself prove runtime acceptance.

Main reports that the owner explicitly authorized the Pages source change and that the signed-in GitHub UI confirmed GitHub Actions as the saved source while preserving the public URL. The release guide now records that authorized change. This reviewer did not perform or independently repeat the UI operation. The earlier legacy-mode observation is historical; live artifact publication and smoke verification remain separate.

A minor wording clarification was sent to Main: the initial legacy observation should use past tense, because the following paragraph records its authorized replacement. This wording issue does not alter the strict publication guard, which remains unchanged from the previously reviewed digest.
