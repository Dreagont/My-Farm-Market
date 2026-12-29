# P19 · Acceptance

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.0](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

## Phase outcomes

- Bốn preset tạo cảnh sống động và giữ mọi tín hiệu gameplay; hoạt động kinh tế giống nhau ở mọi preset.
- Đọc hợp đồng docs/design/RENDERING_ARCHITECTURE.md → triển khai qua đúng module → kiểm đối chứng → ghi bằng chứng → review độc lập.
- Giữ một writer/revision và toàn bộ authoritative state; rendering/animation không quyết định giao dịch. Snapshot và save được kiểm trước/sau mọi thay đổi có tác động.
- Kiểm desktop PC, loading/error/disabled/reduced-motion; thao tác và thông báo dẫn đúng map/entity.
- Đo trên fixture/version/thiết bị ghi rõ; giữ budgets đã định nghĩa và không giảm độ chính xác hoặc xóa hiệu ứng bắt buộc.
- All required task evidence is current and inspected; a successful documentation validator does not verify runtime gameplay.

## Task acceptance

| Task | Kết quả cần quan sát |
|---|---|
| [P19.01](TASKS.md#task-p19-01) | Every preset preserves pixel readability and gameplay; required presentation features match its contract. |
| [P19.02](TASKS.md#task-p19-02) | Material masks, uniforms and ordering preserve warm/cool contrast, silhouettes and readable UI. |
| [P19.03](TASKS.md#task-p19-03) | Shadow direction, length, sorting and footprint agree; caches and desktop GPU fallbacks are explicit. |
| [P19.04](TASKS.md#task-p19-04) | Masks, inputs, uniforms, order and backend support are explicit; the final composition remains crisp. |
| [P19.05](TASKS.md#task-p19-05) | Pools, culling and particle budgets are enforced while weather simulation remains independent. |
| [P19.06](TASKS.md#task-p19-06) | World pixels remain defined and DOM UI stays outside effects; important highlights do not obscure actions or rare-item indicators. |
| [P19.07](TASKS.md#task-p19-07) | Restoration does not duplicate resources or listeners and never resets save/progression. |
| [P19.08](TASKS.md#task-p19-08) | Repeated switches during transitions leave no ghost lights or duplicated audio; camera changes remain contextual. |
| [P19.09](TASKS.md#task-p19-09) | Report actual budgets and measurements, distinguishing cache plateaus from leaks;200–400 ms is a warm target. |
| [P19.10](TASKS.md#task-p19-10) | Huge quantities never instantiate one actor per item; shelves and queues still communicate real bottlenecks. |
| [P19.11](TASKS.md#task-p19-11) | Separate simulation, GPU, UI and GC costs; record frame p95, memory and loading measurements and every untested device. |
| [P19.12](TASKS.md#task-p19-12) | Each required case has inspected artifacts or an explicit blocker; build success alone does not certify visuals or performance. |

## Required evidence

Tất cả task phải VERIFIED/DEPLOYED theo [DoD](../../rules/DEFINITION_OF_DONE.md), cùng build hoặc có phân tích tương thích rõ. Phase cần smoke 3–8 bước, automated/manual/save/balance/gaps/next và review thật. Không đánh dấu gameplay, hình ảnh, hiệu năng hay live đạt chỉ vì tài liệu hoặc validator pass.
