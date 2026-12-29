# V3 phase status

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

36/268 VERIFIED hoặc DEPLOYED. Tiếp theo P15.11

| Phase | State | Verified tasks | Gate | Live |
|---|---|---|---|---|
| [P00](phases/P00/OVERVIEW.md) | DEPLOYED | 12/12 | [ACCEPTANCE](phases/P00/ACCEPTANCE.md) | https://dreagont.github.io/My-Farm-Market/preview/ |
| [P01](phases/P01/OVERVIEW.md) | DEPLOYED | 14/14 | [ACCEPTANCE](phases/P01/ACCEPTANCE.md) | https://dreagont.github.io/My-Farm-Market/preview/ |
| [P15](phases/P15/OVERVIEW.md) | IN_PROGRESS | 10/12 | [ACCEPTANCE](phases/P15/ACCEPTANCE.md) | Not verified live |
| [P02](phases/P02/OVERVIEW.md) | PLANNED | 0/12 | [ACCEPTANCE](phases/P02/ACCEPTANCE.md) | Not verified live |
| [P03](phases/P03/OVERVIEW.md) | PLANNED | 0/13 | [ACCEPTANCE](phases/P03/ACCEPTANCE.md) | Not verified live |
| [P16](phases/P16/OVERVIEW.md) | PLANNED | 0/12 | [ACCEPTANCE](phases/P16/ACCEPTANCE.md) | Not verified live |
| [P04](phases/P04/OVERVIEW.md) | PLANNED | 0/12 | [ACCEPTANCE](phases/P04/ACCEPTANCE.md) | Not verified live |
| [P05](phases/P05/OVERVIEW.md) | PLANNED | 0/12 | [ACCEPTANCE](phases/P05/ACCEPTANCE.md) | Not verified live |
| [P06](phases/P06/OVERVIEW.md) | PLANNED | 0/12 | [ACCEPTANCE](phases/P06/ACCEPTANCE.md) | Not verified live |
| [P07](phases/P07/OVERVIEW.md) | PLANNED | 0/16 | [ACCEPTANCE](phases/P07/ACCEPTANCE.md) | Not verified live |
| [P17](phases/P17/OVERVIEW.md) | PLANNED | 0/12 | [ACCEPTANCE](phases/P17/ACCEPTANCE.md) | Not verified live |
| [P08](phases/P08/OVERVIEW.md) | PLANNED | 0/16 | [ACCEPTANCE](phases/P08/ACCEPTANCE.md) | Not verified live |
| [P09](phases/P09/OVERVIEW.md) | PLANNED | 0/16 | [ACCEPTANCE](phases/P09/ACCEPTANCE.md) | Not verified live |
| [P18](phases/P18/OVERVIEW.md) | PLANNED | 0/12 | [ACCEPTANCE](phases/P18/ACCEPTANCE.md) | Not verified live |
| [P10](phases/P10/OVERVIEW.md) | PLANNED | 0/16 | [ACCEPTANCE](phases/P10/ACCEPTANCE.md) | Not verified live |
| [P11](phases/P11/OVERVIEW.md) | PLANNED | 0/15 | [ACCEPTANCE](phases/P11/ACCEPTANCE.md) | Not verified live |
| [P12](phases/P12/OVERVIEW.md) | PLANNED | 0/13 | [ACCEPTANCE](phases/P12/ACCEPTANCE.md) | Not verified live |
| [P19](phases/P19/OVERVIEW.md) | PLANNED | 0/12 | [ACCEPTANCE](phases/P19/ACCEPTANCE.md) | Not verified live |
| [P13](phases/P13/OVERVIEW.md) | PLANNED | 0/14 | [ACCEPTANCE](phases/P13/ACCEPTANCE.md) | Not verified live |
| [P14](phases/P14/OVERVIEW.md) | PLANNED | 0/15 | [ACCEPTANCE](phases/P14/ACCEPTANCE.md) | Not verified live |

## P00

- build — 0.1.0-e61820297646
- utc — 2026-12-29T08:40:31.615456Z
- review — self-review
- verdict — PASS
- files — docs/evidence/P00_IMPLEMENTATION.md · docs/evidence/P00_QA.md · docs/evidence/P00_TOOLING_REVIEW.md
- result — P00 preview published and verified on Pages.
- scope — Build, CI, boot preview, preserved demo and recovery.
- automated — CI 52483270101, nine browser scenarios, validator and tag tests.
- manual — Desktop and mobile captures reviewed by QA. Public footer matched metadata.
- save — No production save. Legacy demo cash stays isolated.
- balance — WEB_BALANCE_V3 unchanged.
- gaps — No V3 gameplay or real device performance certification.
- next — Resume P01.01 from main only after the owner starts a new session.
- smoke — Open and reload the legacy root. · Open and reload the preview. · Compare build metadata with the footer and check console and requests.
- url — https://dreagont.github.io/My-Farm-Market/preview/
- workflow — https://github.com/Dreagont/My-Farm-Market/actions/runs/52483500531
- liveBuild — 0.1.0-e61820297646

## P01

- build — 0.1.0-e51ad94b19e1
- utc — 2026-12-29T09:40:44.240Z
- review — self-review
- verdict — PASS
- files — docs/evidence/P01_FOUNDATION.md · docs/evidence/p01/title.png · docs/evidence/p01/sale.png · docs/evidence/p01/import.png · docs/evidence/p01/reader.png · docs/evidence/p01/quota.png · docs/evidence/p01/abort.png · docs/evidence/p01/recovery.png · docs/evidence/p01/damaged.png
- result — P01 accepted at 9a0d111 and published through Pages. Live build and reload verified.
- scope — Shared deterministic simulation, commands and ledger, JSON transfer, guarded IndexedDB and two-tab recovery.
- automated — Dev CI 52491876096 and main CI 52492612344 passed 55 Vitest, 60 documentation checks, tag regression, content, typecheck, lint, Vite and 14 Chromium cases. Browser and headless states matched.
- manual — Opened desktop and mobile captures from the production preview. Confirmed the mobile emblem correction, literal text, transfer choice and recovery controls.
- save — Preview IndexedDB schema 1. Atomic snapshots, separate device settings and release DB. No prior public profile schema.
- balance — WEB_BALANCE_V3 unchanged. No catalog or acceptance edits.
- gaps — Full F53 replay awaits P17/P18. No real device, power-cut or later-schema migration certification.
- next — P15.01 is eligible in a fresh phase thread. P15 has not started.
- smoke — Open the legacy root and fresh preview. · Create and export a starter profile. · Plant, harvest, stock, observe a sale and reload. · Cancel, reject and confirm imports with byte comparisons. · Transfer authority and buy the second plot. · Inject abort, quota and damaged snapshots and verify recovery.
- url — https://dreagont.github.io/My-Farm-Market/preview/
- workflow — https://github.com/Dreagont/My-Farm-Market/actions/runs/52493017203
- liveBuild — 0.1.0-e51ad94b19e1
