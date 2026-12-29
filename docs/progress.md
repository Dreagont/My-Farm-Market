# My Farm Market · V3 checkpoint

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Editable data](progress.json) · [CLI](../tools/validation/README.md) · [Phase status](PHASE_STATUS.md)

**12/268 VERIFIED hoặc DEPLOYED. Tiếp theo P01.01**

Checkpoint P01 / [P01.01](phases/P01/TASKS.md#task-p01-01) · P00 accepted on main at 7f95bda. Paused before P01.

- Build — 0.1.0-e61820297646
- Content — 3.0.0 / WEB_BALANCE_V3 unchanged canonical numeric values
- Schema — Foundation metadata schema 0; production save implementation begins P01

## Next action

Resume P01.01 from main only after the owner starts a new session.

Remaining — P01 onward in V3 dependency order. No P01 implementation started.

## Changed

- src/
- preview/
- public/boot/
- package.json
- package-lock.json
- .github/workflows/
- tests/
- tools/qa/
- tools/check-boundaries.mjs
- tools/tag-completed-phases.mjs
- docs/evidence/
- docs/release.md
- docs/baseline.md

## Decisions

User authorized automatic main commits/pushes and completed-phase tags without force or history deletion. · User separately authorized Pages Source change to GitHub Actions; Main applied and observed success. · Use connected GitHub Git-object/ref API because workspace Git CLI has no write credential; all ref updates require expected parent and fast-forward. · Browser functional readiness is separate from performance measurement; local serverless context instability is recorded without claiming a fully passing combined run. · [Decision log](decisions.md)

## Observed results

- Initial and corrected native GitHub CI runs passed clean install, strict checks, 18 unit tests, 60 existing validator tests and 7 original browser cases.
- Real isolated draft PR negative test rejected TS2307 with no web artifact and passed after corrective commit; PR closed without merge.
- Current source has 9 browser cases; all scenarios passed locally across combined and one isolated rerun, with browser setup limitation disclosed.
- Opened current-build desktop/mobile captures; fixed mobile emblem clipping and unsupported arrow glyph.
- Boundary bypasses and content-blind build identity repaired and independently retested.
- Phase-tag real local remote test passed without moving prior tags.
- Current nine-case suite passed CI 52483270101. Pages 52483500531 and live smoke confirmed 0.1.0-e61820297646. Previous artifact recovery verified.

## Defects and limits

- No V3 farming loop, durable save, world rendering or final artwork is implemented by P00.

## Context

[AGENTS](../AGENTS.md) · [TASKS](phases/P00/TASKS.md) · [P00_IMPLEMENTATION](evidence/P00_IMPLEMENTATION.md) · [P00_QA](evidence/P00_QA.md) · [P00_TOOLING_REVIEW](evidence/P00_TOOLING_REVIEW.md) · [P00_VISUAL_REVIEW](evidence/P00_VISUAL_REVIEW.md) · [release](release.md) · [README](../tools/validation/README.md) · [TASKS](phases/P01/TASKS.md)

## Blocked

Không có blocker được ghi; trạng thái PLANNED không có nghĩa runtime đã kiểm.

## Verified task evidence

- [P00.01](phases/P00/TASKS.md#task-p00-01) — Baseline recorder detected changed HEAD, dirty and untracked files in disposable repository. · [P00_IMPLEMENTATION](evidence/P00_IMPLEMENTATION.md) · [p00-baseline-counterfactual.json](evidence/p00-baseline-counterfactual.json) · [baseline](baseline.md)
- [P00.02](phases/P00/TASKS.md#task-p00-02) — Original demo, GDD and master plan match baseline bytes; original commit and local baseline tag retained. · [P00_IMPLEMENTATION](evidence/P00_IMPLEMENTATION.md) · [p00-baseline-counterfactual.json](evidence/p00-baseline-counterfactual.json)
- [P00.03](phases/P00/TASKS.md#task-p00-03) — Clean npm ci and build reproduced the release without existing node_modules. · [P00_IMPLEMENTATION](evidence/P00_IMPLEMENTATION.md) · [P00_QA](evidence/P00_QA.md) · [P00_TOOLING_REVIEW](evidence/P00_TOOLING_REVIEW.md)
- [P00.04](phases/P00/TASKS.md#task-p00-04) — Headless imports work and forbidden cross-layer dependencies are rejected. · [P00_IMPLEMENTATION](evidence/P00_IMPLEMENTATION.md) · [P00_QA](evidence/P00_QA.md) · [P00_TOOLING_REVIEW](evidence/P00_TOOLING_REVIEW.md)
- [P00.05](phases/P00/TASKS.md#task-p00-05) — Compiler, bundler, boundary and content fault injections returned nonzero before restoration. · [P00_IMPLEMENTATION](evidence/P00_IMPLEMENTATION.md) · [P00_QA](evidence/P00_QA.md) · [P00_TOOLING_REVIEW](evidence/P00_TOOLING_REVIEW.md)
- [P00.06](phases/P00/TASKS.md#task-p00-06) — Root and preview survive refresh under repository base with one canvas each. · [P00_IMPLEMENTATION](evidence/P00_IMPLEMENTATION.md) · [P00_QA](evidence/P00_QA.md) · [P00_TOOLING_REVIEW](evidence/P00_TOOLING_REVIEW.md) · [desktop-ready.png](evidence/p00/desktop-ready.png) · [mobile-error.png](evidence/p00/mobile-error.png) · [P00_VISUAL_REVIEW](evidence/P00_VISUAL_REVIEW.md)
- [P00.07](phases/P00/TASKS.md#task-p00-07) — Delayed and invalid manifests exercise loading, error and Retry without duplicate canvas. · [P00_IMPLEMENTATION](evidence/P00_IMPLEMENTATION.md) · [P00_QA](evidence/P00_QA.md) · [P00_TOOLING_REVIEW](evidence/P00_TOOLING_REVIEW.md) · [desktop-ready.png](evidence/p00/desktop-ready.png) · [mobile-error.png](evidence/p00/mobile-error.png) · [P00_VISUAL_REVIEW](evidence/P00_VISUAL_REVIEW.md)
- [P00.08](phases/P00/TASKS.md#task-p00-08) — Invalid content fixtures identify the offending entity and field. · [P00_IMPLEMENTATION](evidence/P00_IMPLEMENTATION.md) · [P00_QA](evidence/P00_QA.md) · [P00_TOOLING_REVIEW](evidence/P00_TOOLING_REVIEW.md)
- [P00.09](phases/P00/TASKS.md#task-p00-09) — PR 1 rejected TS2307 without web artifact, then accepted the correction. · [P00_IMPLEMENTATION](evidence/P00_IMPLEMENTATION.md) · [P00_QA](evidence/P00_QA.md) · [P00_TOOLING_REVIEW](evidence/P00_TOOLING_REVIEW.md)
- [P00.10](phases/P00/TASKS.md#task-p00-10) — Only the successful main run produced the published site, matching the preview footer. · [P00_IMPLEMENTATION](evidence/P00_IMPLEMENTATION.md) · [P00_QA](evidence/P00_QA.md) · [P00_TOOLING_REVIEW](evidence/P00_TOOLING_REVIEW.md)
- [P00.11](phases/P00/TASKS.md#task-p00-11) — Removing asset origin/license rejected; planned required assets remain excluded from release. · [P00_TOOLING_REVIEW](evidence/P00_TOOLING_REVIEW.md) · [p00-asset-rights.json](evidence/p00-asset-rights.json) · [README](../art/source/README.md) · [README](../art/export/README.md) · [README](../tests/fixtures/README.md)
- [P00.12](phases/P00/TASKS.md#task-p00-12) — Clean build reproduced and older artifact restored locally with its own ID. · [P00_IMPLEMENTATION](evidence/P00_IMPLEMENTATION.md) · [P00_QA](evidence/P00_QA.md) · [P00_TOOLING_REVIEW](evidence/P00_TOOLING_REVIEW.md)
