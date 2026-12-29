# P01 · Lõi mô phỏng, số lớn và save có thể phục hồi

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

**Nguồn task:** [v3-model.json](../../../tools/validation/v3-model.json) · **Phụ thuộc:** [P00](../P00/OVERVIEW.md). ID phase được giữ ổn định; thứ tự thực thi lấy từ dependency graph, không từ số ID.

## Design intent

Một hồ sơ giữ tài sản và tiến trình chính xác qua reload, lỗi lưu và nhiều tab.

## Expected experience

Một hồ sơ giữ tài sản và tiến trình chính xác qua reload, lỗi lưu và nhiều tab.

## Scope and integration

Một hồ sơ giữ tài sản và tiến trình chính xác qua reload, lỗi lưu và nhiều tab.

Đọc [DATA_CONTRACTS](../../architecture/DATA_CONTRACTS.md) · [SIMULATION](../../architecture/SIMULATION.md) · [COMMAND_SYSTEM](../../architecture/COMMAND_SYSTEM.md) · [INVENTORY](../../gameplay/INVENTORY.md) · [SAVE_SYSTEM](../../architecture/SAVE_SYSTEM.md) · [FIXTURES](../../testing/FIXTURES.md) · [SCREEN_SPECIFICATIONS](../../design/SCREEN_SPECIFICATIONS.md) · [SHARED_ECONOMY](../../architecture/SHARED_ECONOMY.md). Đọc thẻ task, nguồn và implementation thật trước khi sửa.

## Authoritative flow

Kiểm tra bootstrap P00 và chiều import. JSON/clock/intent → validate → reducer/RNG → ledger → CAS → selector.

## Save and regression

Tách schema/content/revision/epoch. Làm hỏng current, backup, quota và tab cũ. Chỉ báo bền sau complete.

## Interaction and visual review

Title, khôi phục và preview import phải có đường quay lại. Thử tab read-only, cảnh báo lưu và tên farm dạng text.

## Performance and constraints

Đo replay chia đoạn, số bản ghi, không lặp qua từng món hoặc ghi DB mỗi frame.

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

## Gate

Tất cả 14 task phải có bằng chứng theo [DoD](../../rules/DEFINITION_OF_DONE.md). Chạy walkthrough từ state hợp lệ, ghi giới hạn và review độc lập khi phù hợp. Tài liệu này mô tả yêu cầu, chưa chứng minh runtime đã chạy.

- Một hồ sơ giữ tài sản và tiến trình chính xác qua reload, lỗi lưu và nhiều tab.
- Kiểm tra bootstrap P00 và chiều import. JSON/clock/intent → validate → reducer/RNG → ledger → CAS → selector.
- Tách schema/content/revision/epoch. Làm hỏng current, backup, quota và tab cũ. Chỉ báo bền sau complete.
- Title, khôi phục và preview import phải có đường quay lại. Thử tab read-only, cảnh báo lưu và tên farm dạng text.
- Đo replay chia đoạn, số bản ghi, không lặp qua từng món hoặc ghi DB mỗi frame.
- All required task evidence is current and inspected; a successful documentation validator does not verify runtime gameplay.

## Resume

Chạy `node tools/validation/run.mjs status`, chọn một task đủ điều kiện, rồi dùng `context TASK_ID`. Giữ ID/entity/revision và kiểm checkpoint/HEAD/diff. Khi phase chỉ còn review, status trả ID phase.
