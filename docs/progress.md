# My Farm Market · V3 checkpoint

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Editable data](progress.json) · [CLI](../tools/validation/README.md) · [Phase status](PHASE_STATUS.md)

**3/268 VERIFIED hoặc DEPLOYED. Tiếp theo P00.03**

Checkpoint P00 / [P00.03](phases/P00/TASKS.md#task-p00-03) · Isolated branch codex/p00-foundation; first commits 965b271 and 4d521e3; main remains baseline pending current-source acceptance

- Build — 0.1.0-e61820297646
- Content — 3.0.0 / WEB_BALANCE_V3 unchanged canonical numeric values
- Schema — Foundation metadata schema 0; production save implementation begins P01

## Next action

Commit current reviewed source/evidence to work branch, run native 9-case CI and clean npm ci, then fast-forward main only after checks and verify publication before closing P00.

Remaining — Complete P00 acceptance/publication and tag, then continue P01 and every later eligible phase through P14.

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

## Defects and limits

- Current-source native 9-case CI, isolated clean checkout, artifact recovery and live publication are still pending.
- No V3 farming loop, durable save, world rendering or final artwork is implemented by P00.

## Context

[AGENTS](../AGENTS.md) · [TASKS](phases/P00/TASKS.md) · [P00_IMPLEMENTATION](evidence/P00_IMPLEMENTATION.md) · [P00_QA](evidence/P00_QA.md) · [P00_TOOLING_REVIEW](evidence/P00_TOOLING_REVIEW.md) · [P00_VISUAL_REVIEW](evidence/P00_VISUAL_REVIEW.md) · [release](release.md) · [README](../tools/validation/README.md)

## Blocked

Không có blocker được ghi; trạng thái PLANNED không có nghĩa runtime đã kiểm.

## Verified task evidence

- [P00.01](phases/P00/TASKS.md#task-p00-01) — Baseline recorder detected changed HEAD, dirty and untracked files in disposable repository. · [P00_IMPLEMENTATION](evidence/P00_IMPLEMENTATION.md) · [p00-baseline-counterfactual.json](evidence/p00-baseline-counterfactual.json) · [baseline](baseline.md)
- [P00.02](phases/P00/TASKS.md#task-p00-02) — Original demo, GDD and master plan match baseline bytes; original commit and local baseline tag retained. · [P00_IMPLEMENTATION](evidence/P00_IMPLEMENTATION.md) · [p00-baseline-counterfactual.json](evidence/p00-baseline-counterfactual.json)
- [P00.11](phases/P00/TASKS.md#task-p00-11) — Removing asset origin/license rejected; planned required assets remain excluded from release. · [P00_TOOLING_REVIEW](evidence/P00_TOOLING_REVIEW.md) · [p00-asset-rights.json](evidence/p00-asset-rights.json) · [README](../art/source/README.md) · [README](../art/export/README.md) · [README](../tests/fixtures/README.md)
