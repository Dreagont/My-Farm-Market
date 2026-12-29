# My Farm Market · Checkpoint

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Dữ liệu cập nhật](progress.json) · [Lệnh cập nhật](../tools/validation/README.md) · [Cổng phase](PHASE_STATUS.md)

**0/208 VERIFIED hoặc DEPLOYED. Tiếp theo P00.01**

Checkpoint P00 / [P00.01](phases/P00/TASKS.md#task-p00-01) · 6b329ef90fa48b11dc532f29c2ece25f21186867 (nguồn đã kiểm tra trước khi thêm workflow)

- Build — Chưa kiểm tra Pages
- Content — WEB_BALANCE_V2 trong đặc tả, chưa có runtime
- Schema — Chưa triển khai
- Đang làm — —
- Đã code, chưa xác minh — —
- Đã kiểm — —
- Đã lên live — —
- Bị chặn — —

## Bước cụ thể

Đọc nhánh, HEAD mới, diff, cây file, nguồn Pages và workflow. Ghi hiện trạng thật vào docs/baseline.md theo P00.01.

Còn lại — P00–P14. Chưa có project TypeScript, fixture chạy được hoặc kết quả benchmark.

[AGENTS](../AGENTS.md) · [OVERVIEW](phases/P00/OVERVIEW.md) · [TASKS](phases/P00/TASKS.md) · [KNOWN_ISSUES](KNOWN_ISSUES.md)

## Tệp đã thay đổi

- AGENTS.md
- START_HERE.md
- MASTER_EXECUTION_PROMPT.md
- RESUME_PROMPT.md
- docs/
- tools/validation/
- references/

## Quyết định

OPS-01 · OPS-02 · OPS-03 · OPS-04 · [Sổ quyết định](decisions.md)

## Kết quả gần nhất

- Node 24.24.0 · check đạt 15 phase, 208 task, 89 Test ID và 29 Fixture ID. audit xuất 4.145 dòng của hai nguồn.
- node --test tools/validation/workflow.test.mjs · 7/7 nhóm đạt trên bản điều phối ban đầu. Mô phỏng tách riêng, chưa chạy gameplay hoặc kiểm live.
- Kiểm độc lập đã phát hiện lỗi cổng trạng thái và ca CF. Đã sửa, chạy lại bộ kiểm tra. Xem tools/validation/workflow.test.mjs để tái hiện.

## Lỗi và giới hạn

- Xem KNOWN_ISSUES.md trước khi cấu hình shop và VIP.

[Tra lỗi](KNOWN_ISSUES.md)

## Việc bị chặn

Chưa có.

## Bằng chứng task

Chưa có.
