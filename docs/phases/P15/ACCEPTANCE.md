# P15 · Acceptance

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.1](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

## Phase outcomes

- Thiết lập ngôn ngữ hình ảnh và pipeline thật trước khi làm world và sản xuất hàng loạt.
- Đọc hợp đồng docs/design/ASSET_PIPELINE.md → triển khai qua đúng module → kiểm đối chứng → ghi bằng chứng → review độc lập.
- Giữ một writer/revision và toàn bộ authoritative state; rendering/animation không quyết định giao dịch. Snapshot và save được kiểm trước/sau mọi thay đổi có tác động.
- Kiểm desktop PC, loading/error/disabled/reduced-motion; thao tác và thông báo dẫn đúng map/entity.
- Đo trên fixture/version/thiết bị ghi rõ; giữ budgets đã định nghĩa và không giảm độ chính xác hoặc xóa hiệu ứng bắt buộc.
- All required task evidence is current and inspected; a successful documentation validator does not verify runtime gameplay.

## Task acceptance

| Task | Kết quả cần quan sát |
|---|---|
| [P15.01](TASKS.md#task-p15-01) | Keep original image bytes; treat depicted layouts and numbers as concept details rather than gameplay rules. |
| [P15.02](TASKS.md#task-p15-02) | Every scale and ramp has explicit values; final assets use the same pixel density and rectangular top-down grid. |
| [P15.03](TASKS.md#task-p15-03) | Planned records may have no produced file; a release cannot accept missing, unapproved or placeholder assets. |
| [P15.04](TASKS.md#task-p15-04) | Assets remain separate, editable and traceable to their origin; intentional pixel clusters remain readable. |
| [P15.05](TASKS.md#task-p15-05) | Atlas edges do not bleed at supported zooms; repacking preserves runtime asset IDs and map bundle membership. |
| [P15.06](TASKS.md#task-p15-06) | Official documentation supports the chosen APIs and backend; missing features produce the defined fallback or actionable boot error. |
| [P15.07](TASKS.md#task-p15-07) | Sorting anchors and material order are explicit; selective bloom preserves the pixel grid and UI text. |
| [P15.08](TASKS.md#task-p15-08) | Every light and shadow has masks, update frequency, cost and a Low-preset fallback. |
| [P15.09](TASKS.md#task-p15-09) | Bridge shadows, shore alignment and crisp pixels work; advanced channels are assigned to P19. |
| [P15.10](TASKS.md#task-p15-10) | Important targets reach 44 CSS px, English text is readable, and controls have complete interaction states. Verify lang=en, English create/continue/recovery labels, en-US formatting and a Unicode farm name after save/reload. Preserve schema, IndexedDB namespaces and canonical IDs. |
| [P15.11](TASKS.md#task-p15-11) | Releasing one map does not destroy a shared texture still in use; unused map resources can leave GPU memory. |
| [P15.12](TASKS.md#task-p15-12) | The reviewer inspects references, captures and resource counters; a technical scene is not claimed as a gameplay slice. |

## Required evidence

Tất cả task phải VERIFIED/DEPLOYED theo [DoD](../../rules/DEFINITION_OF_DONE.md), cùng build hoặc có phân tích tương thích rõ. Phase cần smoke 3–8 bước, automated/manual/save/balance/gaps/next và review thật. Không đánh dấu gameplay, hình ảnh, hiệu năng hay live đạt chỉ vì tài liệu hoặc validator pass.
