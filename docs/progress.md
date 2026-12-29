# My Farm Market · V3 checkpoint

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Editable data](progress.json) · [CLI](../tools/validation/README.md) · [Phase status](PHASE_STATUS.md)

**38/268 VERIFIED hoặc DEPLOYED. Tiếp theo P02.01**

Checkpoint P02 / [P02.01](phases/P02/TASKS.md#task-p02-01) · P15 deployed, tag v3-p15 at bceb214. Technical asset and rendering foundation, English preview and profile regression checked by self-review.

- Build — 0.1.0-dbff9d9eb6ed
- Content — 3.0.0 / WEB_BALANCE_V3
- Schema — Preview IndexedDB schema 1. Atomic snapshots, separate device settings and release DB. No prior public profile schema.

## Next action

Stop at P15. P02.01 is next eligible in its own phase.

Remaining — P02 and later phases remain planned.

## Changed

- art/
- public/assets/
- references/assets/
- src/
- preview/
- tools/
- tests/
- docs/
- package.json
- package-lock.json
- playwright.config.ts

## Decisions

Editable native sprites with digest-bound review. Low and Medium render a river study at the preview entry. · Existing save coordinator owns all economic changes. English uses en-US for both browser preferences. · [Decision log](decisions.md)

## Observed results

- 22 native samples, six atlases and preserved reference hashes. Corrected north oak, density limits and canopy turnaround.
- Twelve contracts verified. See the P15 report for actual desktop timing and limitations.
- Main CI 52504437923 and Pages 52505181018 passed on bceb214. Live smoke matched 0.1.0-dbff9d9eb6ed.

## Defects and limits

- P15 is a Low/Medium technical study. Headless SwiftShader p95 was 16.8 ms at 1366 and 50 ms at 1920. Retest on hardware in P16. No world, independent slice signoff, three-map economy, physical GPU matrix, long-session or full asset release claim.

## Context

[AGENTS](../AGENTS.md) · [KNOWN_ISSUES](KNOWN_ISSUES.md) · [decisions](decisions.md) · [UI_DESIGN_SYSTEM](design/UI_DESIGN_SYSTEM.md) · [P01_FOUNDATION](evidence/P01_FOUNDATION.md) · [P15_FOUNDATION](evidence/P15_FOUNDATION.md) · [OVERVIEW](phases/P02/OVERVIEW.md)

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
- [P15.01](phases/P15/TASKS.md#task-p15-01) — Both original digests match. Measurements and the new layout are documented. · [P15_FOUNDATION](evidence/P15_FOUNDATION.md) · [wide.png](evidence/p15/wide.png)
- [P15.02](phases/P15/TASKS.md#task-p15-02) — 16 px terrain, 96 px bed, 16×24 avatar and explicit foot anchors. · [P15_FOUNDATION](evidence/P15_FOUNDATION.md) · [native.png](evidence/p15/native.png)
- [P15.03](phases/P15/TASKS.md#task-p15-03) — 22 native reviews and 226 planned entries. Full release remains gated. · [P15_FOUNDATION](evidence/P15_FOUNDATION.md) · [native.png](evidence/p15/native.png)
- [P15.04](phases/P15/TASKS.md#task-p15-04) — Native sheet review covers the first terrain, actor, effects and carrots. · [P15_FOUNDATION](evidence/P15_FOUNDATION.md) · [native.png](evidence/p15/native.png) · [walk.png](evidence/p15/walk.png)
- [P15.05](phases/P15/TASKS.md#task-p15-05) — Six nearest RGBA atlases, 2 px extrusion, no mips and deterministic outputs. · [P15_FOUNDATION](evidence/P15_FOUNDATION.md) · [dpr-2-4.png](evidence/p15/dpr-2-4.png)
- [P15.06](phases/P15/TASKS.md#task-p15-06) — WebGL2 rendered the packed scene and recovered once from a forced boot error. · [P15_FOUNDATION](evidence/P15_FOUNDATION.md) · [low.png](evidence/p15/low.png)
- [P15.07](phases/P15/TASKS.md#task-p15-07) — World post changes the lantern region and leaves controls alone. · [P15_FOUNDATION](evidence/P15_FOUNDATION.md) · [canopy-clear.png](evidence/p15/canopy-clear.png) · [canopy-on.png](evidence/p15/canopy-on.png) · [canopy-off.png](evidence/p15/canopy-off.png)
- [P15.08](phases/P15/TASKS.md#task-p15-08) — Directional cast masks reverse while contact stays anchored. · [P15_FOUNDATION](evidence/P15_FOUNDATION.md) · [sun-Day.png](evidence/p15/sun-Day.png) · [sun-Dusk.png](evidence/p15/sun-Dusk.png)
- [P15.09](phases/P15/TASKS.md#task-p15-09) — Medium flow, strips and ripples plus Low tile animation and foam. · [P15_FOUNDATION](evidence/P15_FOUNDATION.md) · [rain.png](evidence/p15/rain.png) · [bridge.png](evidence/p15/bridge.png)
- [P15.10](phases/P15/TASKS.md#task-p15-10) — English title, profile, recovery, save transfer and live selectors with explicit en-US. · [P15_FOUNDATION](evidence/P15_FOUNDATION.md) · [compact.png](evidence/p15/compact.png) · [recovery.png](evidence/p15/recovery.png) · [sampling.json](evidence/p15/sampling.json)
- [P15.11](phases/P15/TASKS.md#task-p15-11) — Lease counts, bounded pooled targets, generation guards and context recovery. · [P15_FOUNDATION](evidence/P15_FOUNDATION.md) · [wide.png](evidence/p15/wide.png) · [profile.json](evidence/p15/profile.json)
- [P15.12](phases/P15/TASKS.md#task-p15-12) — Twenty DPR and zoom samples, a walk sequence, trace and ownership review. · [P15_FOUNDATION](evidence/P15_FOUNDATION.md) · [nearest.png](evidence/p15/nearest.png) · [linear-reject.png](evidence/p15/linear-reject.png) · [walk.png](evidence/p15/walk.png) · [profile.json](evidence/p15/profile.json) · [sampling.json](evidence/p15/sampling.json)
