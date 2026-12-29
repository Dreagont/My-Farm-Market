# P18 · Acceptance

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.0](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

## Phase outcomes

- Tách chăn nuôi khỏi Mixed Farm, giải phóng crop đất cũ và tăng tới 72 ô mà không bắt bán/tháo tài sản.
- Đọc hợp đồng docs/architecture/MAP_MIGRATION.md → triển khai qua đúng module → kiểm đối chứng → ghi bằng chứng → review độc lập.
- Giữ một writer/revision và toàn bộ authoritative state; rendering/animation không quyết định giao dịch. Snapshot và save được kiểm trước/sau mọi thay đổi có tác động.
- Kiểm desktop PC, loading/error/disabled/reduced-motion; thao tác và thông báo dẫn đúng map/entity.
- Đo trên fixture/version/thiết bị ghi rõ; giữ budgets đã định nghĩa và không giảm độ chính xác hoặc xóa hiệu ứng bắt buộc.
- All required task evidence is current and inspected; a successful documentation validator does not verify runtime gameplay.

## Task acceptance

| Task | Kết quả cần quan sát |
|---|---|
| [P18.01](TASKS.md#task-p18-01) | Crop-specialist and animal-heavy layouts have a viable path using the same V3 milestones and costs. |
| [P18.02](TASKS.md#task-p18-02) | An all 36-pen farm receives enough owned ranch cells; zero pens receive 6. Existing home plots remain owned and become available for crops. |
| [P18.03](TASKS.md#task-p18-03) | Every asset, progress remainder, pending output, contract and setting remains present exactly once. |
| [P18.04](TASKS.md#task-p18-04) | Animal decisions have explicit costs, benefits and recovery; animals do not die because the player was offline. |
| [P18.05](TASKS.md#task-p18-05) | The farm remains separate from retail; Mega has its own footprint and all 17 crops retain their later unlock paths. |
| [P18.06](TASKS.md#task-p18-06) | Every pen remains interactable within bounds; the resized desktop scene stays readable at overview zoom. |
| [P18.07](TASKS.md#task-p18-07) | Great Ranch retains Tier 6. Tier 7 requires Stage 3, the real route 4 gate and its separate 50m cost; P11.02 owns Tier 7–9 completion. |
| [P18.08](TASKS.md#task-p18-08) | Internal logistics have no newly invented travel latency; cosmetic truck movement does not duplicate stock. |
| [P18.09](TASKS.md#task-p18-09) | Switching during harvest, sales, processing, Rush or mutation does not lose commands or valid selection. |
| [P18.10](TASKS.md#task-p18-10) | The report lists committed assets, ownership and fees; presentation state does not alter the transaction. |
| [P18.11](TASKS.md#task-p18-11) | Each injected failure preserves valid current/backup data and exact asset accounting; unknown IDs do not cause a reset. |
| [P18.12](TASKS.md#task-p18-12) | Compare the complete authoritative snapshot, RNG and remainders; full long-offline verification remains assigned to P10. |

## Required evidence

Tất cả task phải VERIFIED/DEPLOYED theo [DoD](../../rules/DEFINITION_OF_DONE.md), cùng build hoặc có phân tích tương thích rõ. Phase cần smoke 3–8 bước, automated/manual/save/balance/gaps/next và review thật. Không đánh dấu gameplay, hình ảnh, hiệu năng hay live đạt chỉ vì tài liệu hoặc validator pass.
