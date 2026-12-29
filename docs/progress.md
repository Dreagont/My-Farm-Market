# My Farm Market · V3 checkpoint

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Editable data](progress.json) · [CLI](../tools/validation/README.md) · [Phase status](PHASE_STATUS.md)

**26/268 VERIFIED hoặc DEPLOYED. Tiếp theo P15.01**

Checkpoint P15 / [P15.01](phases/P15/TASKS.md#task-p15-01) · P01 deployed at 9a0d111, tag v3-p01. Stop before P15.

- Build — 0.1.0-e51ad94b19e1
- Content — 3.0.0 / WEB_BALANCE_V3
- Schema — Preview IndexedDB schema 1. Atomic snapshots, separate device settings and release DB. No prior public profile schema.

## Next action

Plan 3.1.0 applies from P15.01 (eligible, not started) before P02. English-only desktop PC. See docs/decisions.md and the UI contract.

Remaining — P15 onward in dependency order.

## Changed

- src/
- tests/
- package.json
- package-lock.json
- vitest.config.ts
- vite.config.ts
- tools/qa/smoke-profile.mjs
- .github/workflows/deploy.yml
- docs/

## Decisions

Use the existing preview, one global ledger and lease-guarded snapshots. Preserve the demo and canonical balance. · Use the post-deployment smoke job to check the exact published ID and browser reload. · [Decision log](decisions.md)

## Observed results

- Dev CI 52491876096 and main CI 52492612344 passed 55 Vitest, 60 documentation checks, tag regression, content, typecheck, lint, Vite and 14 Chromium cases. Browser and headless states matched.
- Desktop and narrow mobile reviewed in P01_FOUNDATION. The sprout border fits, literal farm name wraps, confirmation is distinct from Back and the recovery action remains visible.
- Pages 52493017203, smoke job 162395884394 verified legacy cash, preview build 0.1.0-e51ad94b19e1, new farm and reload.

## Defects and limits

- Full F53 replay awaits P17/P18. No real device, power-cut or later-schema migration certification.

## Context

[AGENTS](../AGENTS.md) · [TASKS](phases/P01/TASKS.md) · [P01_FOUNDATION](evidence/P01_FOUNDATION.md) · [KNOWN_ISSUES](KNOWN_ISSUES.md) · [decisions](decisions.md) · [UI_DESIGN_SYSTEM](design/UI_DESIGN_SYSTEM.md) · [OVERVIEW](phases/P15/OVERVIEW.md)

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
- [P01.01](phases/P01/TASKS.md#task-p01-01) — The exact wallet codec and full profile retained 10^24 minus one. · [P01_FOUNDATION](evidence/P01_FOUNDATION.md)
- [P01.02](phases/P01/TASKS.md#task-p01-02) — Reload retained one home plot, one grant, zero coins and the separate service lot. · [P01_FOUNDATION](evidence/P01_FOUNDATION.md)
- [P01.03](phases/P01/TASKS.md#task-p01-03) — Repeated maturity boundary emitted a single event, including split advances. · [P01_FOUNDATION](evidence/P01_FOUNDATION.md)
- [P01.04](phases/P01/TASKS.md#task-p01-04) — Reference vector and draw cursors matched with 100 extra cosmetic calls. · [P01_FOUNDATION](evidence/P01_FOUNDATION.md)
- [P01.05](phases/P01/TASKS.md#task-p01-05) — Receipt replay and stale competing plot purchases preserved the first debit. · [P01_FOUNDATION](evidence/P01_FOUNDATION.md)
- [P01.06](phases/P01/TASKS.md#task-p01-06) — Reserving 20 of 100 left 80 available and 100 in storage. No transfer revenue. · [P01_FOUNDATION](evidence/P01_FOUNDATION.md)
- [P01.07](phases/P01/TASKS.md#task-p01-07) — Aborting after a successful profile put preserved the original snapshot and backup. · [P01_FOUNDATION](evidence/P01_FOUNDATION.md)
- [P01.08](phases/P01/TASKS.md#task-p01-08) — The immediate grant receipt survived reopen before the 10s dirty flush. · [P01_FOUNDATION](evidence/P01_FOUNDATION.md)
- [P01.09](phases/P01/TASKS.md#task-p01-09) — Expired writer lost CAS. A second tab took over and loaded the newest purchase. · [P01_FOUNDATION](evidence/P01_FOUNDATION.md) · [title.png](evidence/p01/title.png) · [sale.png](evidence/p01/sale.png) · [import.png](evidence/p01/import.png) · [reader.png](evidence/p01/reader.png) · [quota.png](evidence/p01/quota.png) · [abort.png](evidence/p01/abort.png) · [recovery.png](evidence/p01/recovery.png) · [damaged.png](evidence/p01/damaged.png)
- [P01.10](phases/P01/TASKS.md#task-p01-10) — Schema 2 was refused with unchanged bytes. Confirmed schema 1 import retained before_import. · [P01_FOUNDATION](evidence/P01_FOUNDATION.md) · [title.png](evidence/p01/title.png) · [sale.png](evidence/p01/sale.png) · [import.png](evidence/p01/import.png) · [reader.png](evidence/p01/reader.png) · [quota.png](evidence/p01/quota.png) · [abort.png](evidence/p01/abort.png) · [recovery.png](evidence/p01/recovery.png) · [damaged.png](evidence/p01/damaged.png)
- [P01.11](phases/P01/TASKS.md#task-p01-11) — Two damaged records opened recovery and offered export without starting a new farm. · [P01_FOUNDATION](evidence/P01_FOUNDATION.md) · [title.png](evidence/p01/title.png) · [sale.png](evidence/p01/sale.png) · [import.png](evidence/p01/import.png) · [reader.png](evidence/p01/reader.png) · [quota.png](evidence/p01/quota.png) · [abort.png](evidence/p01/abort.png) · [recovery.png](evidence/p01/recovery.png) · [damaged.png](evidence/p01/damaged.png)
- [P01.12](phases/P01/TASKS.md#task-p01-12) — Injected quota exception prevented success and left retry and the committed export available. · [P01_FOUNDATION](evidence/P01_FOUNDATION.md) · [title.png](evidence/p01/title.png) · [sale.png](evidence/p01/sale.png) · [import.png](evidence/p01/import.png) · [reader.png](evidence/p01/reader.png) · [quota.png](evidence/p01/quota.png) · [abort.png](evidence/p01/abort.png) · [recovery.png](evidence/p01/recovery.png) · [damaged.png](evidence/p01/damaged.png)
- [P01.13](phases/P01/TASKS.md#task-p01-13) — Replays matched across clock jitter and the actual browser command timeline. · [P01_FOUNDATION](evidence/P01_FOUNDATION.md)
- [P01.14](phases/P01/TASKS.md#task-p01-14) — Read-only title prevented reset/import and disabled the purchase until handoff. · [P01_FOUNDATION](evidence/P01_FOUNDATION.md) · [title.png](evidence/p01/title.png) · [sale.png](evidence/p01/sale.png) · [import.png](evidence/p01/import.png) · [reader.png](evidence/p01/reader.png) · [quota.png](evidence/p01/quota.png) · [abort.png](evidence/p01/abort.png) · [recovery.png](evidence/p01/recovery.png) · [damaged.png](evidence/p01/damaged.png)
