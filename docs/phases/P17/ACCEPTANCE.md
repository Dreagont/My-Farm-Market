# P17 · Acceptance

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.1](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

## Phase outcomes

- Mở siêu thị riêng mà toàn bộ tài sản Family Farm giữ nguyên; người chơi hiểu lợi ích của map mới.
- Đọc hợp đồng docs/gameplay/BUSINESS_EXPANSION.md → triển khai qua đúng module → kiểm đối chứng → ghi bằng chứng → review độc lập.
- Giữ một writer/revision và toàn bộ authoritative state; rendering/animation không quyết định giao dịch. Snapshot và save được kiểm trước/sau mọi thay đổi có tác động.
- Kiểm desktop PC, loading/error/disabled/reduced-motion; thao tác và thông báo dẫn đúng map/entity.
- Đo trên fixture/version/thiết bị ghi rõ; giữ budgets đã định nghĩa và không giảm độ chính xác hoặc xóa hiệu ứng bắt buộc.
- All required task evidence is current and inspected; a successful documentation validator does not verify runtime gameplay.

## Task acceptance

| Task | Kết quả cần quan sát |
|---|---|
| [P17.01](TASKS.md#task-p17-01) | Every unmet requirement has a reason; alternative legal farm layouts can qualify without filler purchases. Reconcile retail-only variety after duplicates against the current stage. No grant counts as a paid SKU. |
| [P17.02](TASKS.md#task-p17-02) | Preview does not mutate state; its quote records revision and content version, benefits and exact cost. |
| [P17.03](TASKS.md#task-p17-03) | The transaction commits once or preserves the complete previous state; repeated command IDs never charge twice. Fence the writer, replay a batch and compare ordered IDs, costs, level crossings, RNG cursor and pending reveals after faults. |
| [P17.04](TASKS.md#task-p17-04) | Stable entity/production IDs, stock and remaining work survive; home ownership stays and the previous retail area is freed. Load both authored home variants and ranch as permitted. Check stable ID links, glades, full occupancy, paths and endpoints. |
| [P17.05](TASKS.md#task-p17-05) | Current and backup remain valid; a stale writer cannot overwrite the committed expansion. |
| [P17.06](TASKS.md#task-p17-06) | Only one scene is active; the page does not reload and inactive farming and retail continue. Warm switching targets 200–400 ms. Verify smooth anchored wheel zoom, Fit Map, pan and the same hit ID at min/max and after resize. Profile culling under desktop budgets. |
| [P17.07](TASKS.md#task-p17-07) | Every product has one real ledger location; routine logistics do not require carrying goods between maps. |
| [P17.08](TASKS.md#task-p17-08) | Real throughput is constrained by stock, demand, restocking and checkout; visible customer actions correspond to receipt data. |
| [P17.09](TASKS.md#task-p17-09) | Employee upgrades change a measurable capacity or rate and their progression survives save and expansion. |
| [P17.10](TASKS.md#task-p17-10) | Shortage, feed, pending and ready warnings open the correct map/entity; remote management uses the same command validation. |
| [P17.11](TASKS.md#task-p17-11) | Skip, reload and hiding cannot alter migration results; celebration cannot mint an additional reward or ticket. |
| [P17.12](TASKS.md#task-p17-12) | The reviewer compares complete ledger and entity coverage before/after; P08 begins only after the gate is satisfied. |

## Required evidence

Tất cả task phải VERIFIED/DEPLOYED theo [DoD](../../rules/DEFINITION_OF_DONE.md), cùng build hoặc có phân tích tương thích rõ. Phase cần smoke 3–8 bước, automated/manual/save/balance/gaps/next và review thật. Không đánh dấu gameplay, hình ảnh, hiệu năng hay live đạt chỉ vì tài liệu hoặc validator pass.
