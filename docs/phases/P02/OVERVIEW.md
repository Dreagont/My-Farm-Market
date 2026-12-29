# P02 · Thế giới 2D, nhân vật và điều khiển

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.1](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

**Nguồn task:** [v3-model.json](../../../tools/validation/v3-model.json) · **Phụ thuộc:** [P01](../P01/OVERVIEW.md) · [P15](../P15/OVERVIEW.md). ID phase được giữ ổn định; thứ tự thực thi lấy từ dependency graph, không từ số ID.

## Design intent

Người chơi nhận biết Family Farm, di chuyển và điều khiển map đang xem trên desktop PC.

## Expected experience

Người chơi nhận biết Family Farm, di chuyển và điều khiển map đang xem trên desktop PC.

## Scope and integration

Người chơi nhận biết Family Farm, di chuyển và điều khiển map đang xem trên desktop PC.

Đọc [WORLD_DESIGN](../../design/WORLD_DESIGN.md) · [UI_DESIGN_SYSTEM](../../design/UI_DESIGN_SYSTEM.md) · [VFX](../../design/VFX.md) · [RENDERING_ARCHITECTURE](../../design/RENDERING_ARCHITECTURE.md) · [MULTI_MAP_ARCHITECTURE](../../architecture/MULTI_MAP_ARCHITECTURE.md). Đọc thẻ task, nguồn và implementation thật trước khi sửa.

## Authoritative flow

Authoritative map registry → activeMapId → acquire bundle → mount one scene → camera/input → command. Inactive maps remain in the one simulation; presentation leases do not own gameplay. Load parcels v2 before rendering. Resolve links independently of geometry. Fit, then pan and select by a shared inverse transform.

## Save and regression

Camera và path tạm không tạo giao dịch. Mất context không reset save hoặc nhân lệnh pending.

## Interaction and visual review

Thử click, kéo nút giữa, wheel zoom, modal, textbox, resize. So Y-sort, hitbox và điểm đứng tại cầu, shop, bến.

## Performance and constraints

Profile culling khi zoom, DPR, bounds và khi đổi scene. Không giảm tốc di chuyển để giả khoảng cách.

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

## Gate

Tất cả 12 task phải có bằng chứng theo [DoD](../../rules/DEFINITION_OF_DONE.md). Chạy walkthrough từ state hợp lệ, ghi giới hạn và review độc lập khi phù hợp. Tài liệu này mô tả yêu cầu, chưa chứng minh runtime đã chạy.

- Người chơi nhận biết Family Farm, di chuyển và điều khiển map đang xem trên desktop PC.
- Authoritative map registry → activeMapId → acquire bundle → mount one scene → camera/input → command. Inactive maps remain in the one simulation; presentation leases do not own gameplay.
- Camera và path tạm không tạo giao dịch. Mất context không reset save hoặc nhân lệnh pending.
- Thử click, kéo nút giữa, wheel zoom, modal, textbox, resize. So Y-sort, hitbox và điểm đứng tại cầu, shop, bến.
- Profile culling khi zoom, DPR, bounds và khi đổi scene. Không giảm tốc di chuyển để giả khoảng cách.
- All required task evidence is current and inspected; a successful documentation validator does not verify runtime gameplay.

## Resume

Chạy `node tools/validation/run.mjs status`, chọn một task đủ điều kiện, rồi dùng `context TASK_ID`. Giữ ID/entity/revision và kiểm checkpoint/HEAD/diff. Khi phase chỉ còn review, status trả ID phase.
