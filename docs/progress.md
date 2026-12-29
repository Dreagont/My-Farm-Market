# My Farm Market · Checkpoint

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Dữ liệu cập nhật](progress.json) · [Lệnh cập nhật](../tools/validation/README.md) · [Cổng phase](PHASE_STATUS.md)

**0/208 VERIFIED hoặc DEPLOYED. Tiếp theo P00.01**

Checkpoint P00 / [P00.01](phases/P00/TASKS.md#task-p00-01) · a9f83e13ac9871245827599457a2f02e623fe47b + cập nhật Master Plan 2.0.1 (SPEC-01–03)

- Build — Chưa kiểm tra Pages
- Content — WEB_BALANCE_V2 theo Master Plan 2.0.1, chưa có runtime
- Schema — Chưa triển khai
- Đang làm — —
- Đã code, chưa xác minh — —
- Đã kiểm — —
- Đã lên live — —
- Bị chặn — —

## Bước cụ thể

Đọc nhánh, HEAD mới, diff, cây file, nguồn Pages và workflow. Ghi hiện trạng thật vào docs/baseline.md theo P00.01.

Còn lại — P00–P14. Chưa có project TypeScript, fixture chạy được hoặc kết quả benchmark.

[AGENTS](../AGENTS.md) · [OVERVIEW](phases/P00/OVERVIEW.md) · [TASKS](phases/P00/TASKS.md) · [KNOWN_ISSUES](KNOWN_ISSUES.md) · [decisions](decisions.md)

## Tệp đã thay đổi

- AGENTS.md
- MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md
- docs/architecture/OFFLINE_SYSTEM.md
- docs/design/SCREEN_SPECIFICATIONS.md
- docs/economy/CONTENT_CATALOG.md
- docs/gameplay/CUSTOMERS.md
- docs/gameplay/EVENTS.md
- docs/testing/INTEGRATION_TESTS.md
- docs/decisions.md
- docs/KNOWN_ISSUES.md
- docs/progress.json
- docs/progress.md
- docs/REQUIREMENTS_TRACEABILITY.md
- docs/phases/
- tools/validation/model.mjs
- tools/validation/tasks.txt

## Quyết định

OPS-01 · OPS-02 · OPS-03 · OPS-04 · SPEC-01 · SPEC-02 · SPEC-03 · [Sổ quyết định](decisions.md)

## Kết quả gần nhất

- Đã chốt SPEC-01–03 trong đặc tả. Các kịch bản áp dụng khi triển khai P04, P08–P12 và kiểm tra phát hành P14.
- Node 24.24.0 · check đạt 15 phase, 208 task, 89 Test ID và 29 Fixture ID. audit xuất 4.145 dòng của hai nguồn.
- node --test tools/validation/workflow.test.mjs · 7/7 nhóm kiểm tra công cụ tài liệu. Chưa có kết quả kiểm thử gameplay.

## Lỗi và giới hạn

- Không còn câu hỏi mở cho SPEC-01–03. Chưa kiểm bản live và chưa triển khai game mới.

[Tra lỗi](KNOWN_ISSUES.md)

## Việc bị chặn

Chưa có.

## Bằng chứng task

Chưa có.
