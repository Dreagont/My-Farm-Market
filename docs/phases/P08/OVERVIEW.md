# P08 · Xuất khẩu, RP, VIP và hướng dẫn sau Grand Opening

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.1](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

**Nguồn task:** [v3-model.json](../../../tools/validation/v3-model.json) · **Phụ thuộc:** [P17](../P17/OVERVIEW.md). ID phase được giữ ổn định; thứ tự thực thi lấy từ dependency graph, không từ số ID.

## Design intent

Sau Grand Opening, người chơi giao xuất khẩu và mua nghiên cứu đầu tiên bằng thành quả sản xuất.

## Expected experience

Sau Grand Opening, người chơi giao xuất khẩu và mua nghiên cứu đầu tiên bằng thành quả sản xuất.

## Scope and integration

Sau Grand Opening, người chơi giao xuất khẩu và mua nghiên cứu đầu tiên bằng thành quả sản xuất.

Đọc [EXPORT](../../gameplay/EXPORT.md) · [INVENTORY](../../gameplay/INVENTORY.md) · [RESEARCH](../../gameplay/RESEARCH.md) · [CUSTOMERS](../../gameplay/CUSTOMERS.md) · [EVENTS](../../gameplay/EVENTS.md) · [ONBOARDING](../../gameplay/ONBOARDING.md) · [FIRST_30_MINUTES](../../economy/FIRST_30_MINUTES.md) · [SEED_CHESTS](../../gameplay/SEED_CHESTS.md) · [WORLD_PROGRESSION](../../gameplay/WORLD_PROGRESSION.md) · [WEB_BALANCE_V3](../../economy/WEB_BALANCE_V3.md). Đọc thẻ task, nguồn và implementation thật trước khi sửa.

## Authoritative flow

Kiểm Stage 2, supermarket T4 và ba SKU đã bán. Shared available → escrow → dispatch → receipt/RP → Research. Giữ tutorial ID, chuyển milestone khỏi first 30.

## Save and regression

Snapshot khi Accept, giữ remainder và terminal outcome. Thử cancel khi đầy, crash trước hoạt cảnh.

## Interaction and visual review

Thấy quota, ETA, lý do rate 0, hướng phục hồi và thay đổi sau mua node. Chơi lại bỏ xe/giữ Mega.

## Performance and constraints

Đo hành trình sau Grand Opening theo WEB_BALANCE_V3; first 30 kết thúc Family Farm tự động và expansion preview.

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

## Gate

Tất cả 16 task phải có bằng chứng theo [DoD](../../rules/DEFINITION_OF_DONE.md). Chạy walkthrough từ state hợp lệ, ghi giới hạn và review độc lập khi phù hợp. Tài liệu này mô tả yêu cầu, chưa chứng minh runtime đã chạy.

- Sau Grand Opening, người chơi giao xuất khẩu và mua nghiên cứu đầu tiên bằng thành quả sản xuất.
- Kiểm Stage 2, supermarket T4 và ba SKU đã bán. Shared available → escrow → dispatch → receipt/RP → Research. Giữ tutorial ID, chuyển milestone khỏi first 30.
- Snapshot khi Accept, giữ remainder và terminal outcome. Thử cancel khi đầy, crash trước hoạt cảnh.
- Thấy quota, ETA, lý do rate 0, hướng phục hồi và thay đổi sau mua node. Chơi lại bỏ xe/giữ Mega.
- Đo hành trình sau Grand Opening theo WEB_BALANCE_V3; first 30 kết thúc Family Farm tự động và expansion preview.
- All required task evidence is current and inspected; a successful documentation validator does not verify runtime gameplay.

## Resume

Chạy `node tools/validation/run.mjs status`, chọn một task đủ điều kiện, rồi dùng `context TASK_ID`. Giữ ID/entity/revision và kiểm checkpoint/HEAD/diff. Khi phase chỉ còn review, status trả ID phase.
