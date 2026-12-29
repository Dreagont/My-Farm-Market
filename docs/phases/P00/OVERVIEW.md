# P00 · Kiểm kê bản đang chạy, dựng project và đường phát hành

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

**Nguồn task:** [v3-model.json](../../../tools/validation/v3-model.json) · **Phụ thuộc:** —. ID phase được giữ ổn định; thứ tự thực thi lấy từ dependency graph, không từ số ID.

## Design intent

Một checkout sạch khởi động và có đường kiểm chứng build; công việc cũ được giữ nguyên.

## Expected experience

Một checkout sạch khởi động và có đường kiểm chứng build; công việc cũ được giữ nguyên.

## Scope and integration

Một checkout sạch khởi động và có đường kiểm chứng build; công việc cũ được giữ nguyên.

Đọc [CONTEXT_MANAGEMENT](../../rules/CONTEXT_MANAGEMENT.md) · [SYSTEM_ARCHITECTURE](../../architecture/SYSTEM_ARCHITECTURE.md) · [MODULE_BOUNDARIES](../../architecture/MODULE_BOUNDARIES.md) · [TEST_STRATEGY](../../testing/TEST_STRATEGY.md) · [ASSET_PIPELINE](../../design/ASSET_PIPELINE.md) · [REVIEW_WORKFLOW](../../rules/REVIEW_WORKFLOW.md). Đọc thẻ task, nguồn và implementation thật trước khi sửa.

## Authoritative flow

Đối chiếu git status, log, branch, tree và Pages thực. HTML demo + entry preview → Vite base → dist → CI → URL và buildId.

## Save and regression

Chưa có save thật. Ghi hiện trạng, khả năng rollback và đường tách DB trước P03. Không nhập 1.250.

## Interaction and visual review

Mở hai URL dưới base. Cố tình lỗi một asset, đọc Loading, Retry và nhận diện build.

## Performance and constraints

Đo cold load riêng với thời gian sẵn điều khiển. Không thêm service worker, không dùng script exit 0 rỗng.

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

## Gate

Tất cả 12 task phải có bằng chứng theo [DoD](../../rules/DEFINITION_OF_DONE.md). Chạy walkthrough từ state hợp lệ, ghi giới hạn và review độc lập khi phù hợp. Tài liệu này mô tả yêu cầu, chưa chứng minh runtime đã chạy.

- Một checkout sạch khởi động và có đường kiểm chứng build; công việc cũ được giữ nguyên.
- Đối chiếu git status, log, branch, tree và Pages thực. HTML demo + entry preview → Vite base → dist → CI → URL và buildId.
- Chưa có save thật. Ghi hiện trạng, khả năng rollback và đường tách DB trước P03. Không nhập 1.250.
- Mở hai URL dưới base. Cố tình lỗi một asset, đọc Loading, Retry và nhận diện build.
- Đo cold load riêng với thời gian sẵn điều khiển. Không thêm service worker, không dùng script exit 0 rỗng.
- All required task evidence is current and inspected; a successful documentation validator does not verify runtime gameplay.

## Resume

Chạy `node tools/validation/run.mjs status`, chọn một task đủ điều kiện, rồi dùng `context TASK_ID`. Giữ ID/entity/revision và kiểm checkpoint/HEAD/diff. Khi phase chỉ còn review, status trả ID phase.
