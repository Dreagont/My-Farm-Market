# P02 · Acceptance

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.1](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

## Phase outcomes

- Người chơi nhận biết Family Farm, di chuyển và điều khiển map đang xem trên desktop PC.
- Authoritative map registry → activeMapId → acquire bundle → mount one scene → camera/input → command. Inactive maps remain in the one simulation; presentation leases do not own gameplay.
- Camera và path tạm không tạo giao dịch. Mất context không reset save hoặc nhân lệnh pending.
- Thử click, kéo nút giữa, wheel zoom, modal, textbox, resize. So Y-sort, hitbox và điểm đứng tại cầu, shop, bến.
- Profile culling khi zoom, DPR, bounds và khi đổi scene. Không giảm tốc di chuyển để giả khoảng cách.
- All required task evidence is current and inspected; a successful documentation validator does not verify runtime gameplay.

## Task acceptance

| Task | Kết quả cần quan sát |
|---|---|
| [P02.01](TASKS.md#task-p02-01) | Stage 1 chỉ có Family Farm; registry hỗ trợ 12/36/36+36 đúng stage, retail không chiếm production slot. Load both authored home variants and ranch as permitted. Check stable ID links, glades, full occupancy, paths and endpoints. |
| [P02.02](TASKS.md#task-p02-02) | UI nằm ngoài post-processing; background-only scene không được coi là map có state. |
| [P02.03](TASKS.md#task-p02-03) | Distinguish a buyable footprint and its access walk at Fit and detail. Load both authored home variants and ranch as permitted. Check stable ID links, glades, full occupancy, paths and endpoints. |
| [P02.04](TASKS.md#task-p02-04) | Đi không cộng tiền hoặc tăng sản xuất |
| [P02.05](TASKS.md#task-p02-05) | Không xuyên sông; đi tới cạnh mục tiêu thay vì tâm nhà Load both authored home variants and ranch as permitted. Check stable ID links, glades, full occupancy, paths and endpoints. |
| [P02.06](TASKS.md#task-p02-06) | Gõ tên farm không điều khiển nhân vật Verify smooth anchored wheel zoom, Fit Map, pan and the same hit ID at min/max and after resize. Profile culling under desktop budgets. |
| [P02.07](TASKS.md#task-p02-07) | Kéo map không mua đất hoặc thu nhầm Verify smooth anchored wheel zoom, Fit Map, pan and the same hit ID at min/max and after resize. Profile culling under desktop budgets. |
| [P02.08](TASKS.md#task-p02-08) | Quay lại map khôi phục camera/zoom/selection hợp lệ mà không reset simulation. Verify smooth anchored wheel zoom, Fit Map, pan and the same hit ID at min/max and after resize. Profile culling under desktop budgets. |
| [P02.09](TASKS.md#task-p02-09) | Mục tiêu đổi/đã hết hàng trong lúc đi không giao dịch với dữ liệu cũ Verify smooth anchored wheel zoom, Fit Map, pan and the same hit ID at min/max and after resize. Profile culling under desktop budgets. |
| [P02.10](TASKS.md#task-p02-10) | Canvas không nhận click phía sau panel. Mouse and keyboard reach readable English controls after resize. |
| [P02.11](TASKS.md#task-p02-11) | Nhân vật thấy được, không nhấp xuyên sai đối tượng |
| [P02.12](TASKS.md#task-p02-12) | Unload map dừng animation/pathfinding/audio cosmetic; simulation vẫn tiếp tục, khôi phục không NewGame. Verify smooth anchored wheel zoom, Fit Map, pan and the same hit ID at min/max and after resize. Profile culling under desktop budgets. |

## Required evidence

Tất cả task phải VERIFIED/DEPLOYED theo [DoD](../../rules/DEFINITION_OF_DONE.md), cùng build hoặc có phân tích tương thích rõ. Phase cần smoke 3–8 bước, automated/manual/save/balance/gaps/next và review thật. Không đánh dấu gameplay, hình ảnh, hiệu năng hay live đạt chỉ vì tài liệu hoặc validator pass.
