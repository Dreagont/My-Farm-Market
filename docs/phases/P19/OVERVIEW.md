# P19 · Ánh sáng, nước và hiệu năng đa map hoàn chỉnh

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.0](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

**Nguồn task:** [v3-model.json](../../../tools/validation/v3-model.json) · **Phụ thuộc:** [P12](../P12/OVERVIEW.md). ID phase được giữ ổn định; thứ tự thực thi lấy từ dependency graph, không từ số ID.

## Design intent

Bốn preset tạo cảnh sống động và giữ mọi tín hiệu gameplay; hoạt động kinh tế giống nhau ở mọi preset.

## Expected experience

Bốn preset tạo cảnh sống động và giữ mọi tín hiệu gameplay; hoạt động kinh tế giống nhau ở mọi preset.

## Scope and integration

Bốn preset tạo cảnh sống động và giữ mọi tín hiệu gameplay; hoạt động kinh tế giống nhau ở mọi preset.

Đọc [GRAPHICS_PRESETS](../../design/GRAPHICS_PRESETS.md) · [LIGHTING](../../design/LIGHTING.md) · [SHADOWS](../../design/SHADOWS.md) · [WATER_SHADER](../../design/WATER_SHADER.md) · [VFX](../../design/VFX.md) · [POST_PROCESSING](../../design/POST_PROCESSING.md) · [MULTI_MAP_ARCHITECTURE](../../architecture/MULTI_MAP_ARCHITECTURE.md) · [ANIMATION](../../design/ANIMATION.md) · [PERFORMANCE](../../testing/PERFORMANCE.md) · [SUPERMARKET_DESIGN](../../gameplay/SUPERMARKET_DESIGN.md) · [PERFORMANCE_BUDGET](../../design/PERFORMANCE_BUDGET.md) · [VISUAL_QA](../../testing/VISUAL_QA.md). Đọc thẻ task, nguồn và implementation thật trước khi sửa.

## Authoritative flow

Đọc hợp đồng docs/design/RENDERING_ARCHITECTURE.md → triển khai qua đúng module → kiểm đối chứng → ghi bằng chứng → review độc lập.

## Save and regression

Giữ một writer/revision và toàn bộ authoritative state; rendering/animation không quyết định giao dịch. Snapshot và save được kiểm trước/sau mọi thay đổi có tác động.

## Interaction and visual review

Kiểm desktop PC, loading/error/disabled/reduced-motion; thao tác và thông báo dẫn đúng map/entity.

## Performance and constraints

Đo trên fixture/version/thiết bị ghi rõ; giữ budgets đã định nghĩa và không giảm độ chính xác hoặc xóa hiệu ứng bắt buộc.

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

## Gate

Tất cả 12 task phải có bằng chứng theo [DoD](../../rules/DEFINITION_OF_DONE.md). Chạy walkthrough từ state hợp lệ, ghi giới hạn và review độc lập khi phù hợp. Tài liệu này mô tả yêu cầu, chưa chứng minh runtime đã chạy.

- Bốn preset tạo cảnh sống động và giữ mọi tín hiệu gameplay; hoạt động kinh tế giống nhau ở mọi preset.
- Đọc hợp đồng docs/design/RENDERING_ARCHITECTURE.md → triển khai qua đúng module → kiểm đối chứng → ghi bằng chứng → review độc lập.
- Giữ một writer/revision và toàn bộ authoritative state; rendering/animation không quyết định giao dịch. Snapshot và save được kiểm trước/sau mọi thay đổi có tác động.
- Kiểm desktop PC, loading/error/disabled/reduced-motion; thao tác và thông báo dẫn đúng map/entity.
- Đo trên fixture/version/thiết bị ghi rõ; giữ budgets đã định nghĩa và không giảm độ chính xác hoặc xóa hiệu ứng bắt buộc.
- All required task evidence is current and inspected; a successful documentation validator does not verify runtime gameplay.

## Resume

Chạy `node tools/validation/run.mjs status`, chọn một task đủ điều kiện, rồi dùng `context TASK_ID`. Giữ ID/entity/revision và kiểm checkpoint/HEAD/diff. Khi phase chỉ còn review, status trả ID phase.
