# P16 · Acceptance

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.1](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

## Phase outcomes

- Một Family Farm nhỏ chứng minh game đọc được, đẹp, chơi được và tiếp tục phát triển trên architecture thật.
- Đọc hợp đồng docs/design/VISUAL_VERTICAL_SLICE.md → triển khai qua đúng module → kiểm đối chứng → ghi bằng chứng → review độc lập.
- Giữ một writer/revision và toàn bộ authoritative state; rendering/animation không quyết định giao dịch. Snapshot và save được kiểm trước/sau mọi thay đổi có tác động.
- Kiểm desktop PC, loading/error/disabled/reduced-motion; thao tác và thông báo dẫn đúng map/entity.
- Đo trên fixture/version/thiết bị ghi rõ; giữ budgets đã định nghĩa và không giảm độ chính xác hoặc xóa hiệu ứng bắt buộc.
- All required task evidence is current and inspected; a successful documentation validator does not verify runtime gameplay.

## Task acceptance

| Task | Kết quả cần quan sát |
|---|---|
| [P16.01](TASKS.md#task-p16-01) | The slice contains shop, field, river, bridge, nature and production building; fixture assumptions are documented separately from fresh-save playtesting. Load both authored home variants and ranch as permitted. Check stable ID links, glades, full occupancy, paths and endpoints. |
| [P16.02](TASKS.md#task-p16-02) | Character scale, feet, sorting and carried resources remain readable at normal zoom. |
| [P16.03](TASKS.md#task-p16-03) | A sale consumes an actual product; presentation pools of 0, 8 or 16 customers produce the same economic result. |
| [P16.04](TASKS.md#task-p16-04) | Ready and empty states are readable in a resized desktop window; cycle ID, yield and save state remain correct. Preserve the free starter and 3.0.0 imports. Replant at zero, snapshot work and keep mastery independent. |
| [P16.05](TASKS.md#task-p16-05) | Bridge navigation, collision and visual bounds agree; camera movement reveals no tile seams. Load both authored home variants and ranch as permitted. Check stable ID links, glades, full occupancy, paths and endpoints. |
| [P16.06](TASKS.md#task-p16-06) | Inputs are consumed once and output is granted once; animation reflects idle, running, starved and blocked state. |
| [P16.07](TASKS.md#task-p16-07) | A player completes the loop through real UI; modal focus and camera input do not interfere. The English UI stays readable through desktop resizing. Verify smooth anchored wheel zoom, Fit Map, pan and the same hit ID at min/max and after resize. Profile culling under desktop budgets. |
| [P16.08](TASKS.md#task-p16-08) | Disabling motion or sound preserves all rewards and still communicates results through readable text or icons. |
| [P16.09](TASKS.md#task-p16-09) | The slice demonstrates the intended visual quality without losing pixel silhouettes or readable text. |
| [P16.10](TASKS.md#task-p16-10) | Growth, retail and pending machine output survive reload; no separate temporary save system is used. |
| [P16.11](TASKS.md#task-p16-11) | Record concrete observations about pixels, lighting, readability and interaction, alongside actual device and timing evidence. |
| [P16.12](TASKS.md#task-p16-12) | A missing visual gate blocks dependent content work; independent work may continue only where the dependency graph permits. Actual root cutover belongs here, after visual approval, with live build/save evidence; this future task does not deploy during the design revision. The promoted game reports lang=en and preserves English profile flows. |

## Required evidence

Tất cả task phải VERIFIED/DEPLOYED theo [DoD](../../rules/DEFINITION_OF_DONE.md), cùng build hoặc có phân tích tương thích rõ. Phase cần smoke 3–8 bước, automated/manual/save/balance/gaps/next và review thật. Không đánh dấu gameplay, hình ảnh, hiệu năng hay live đạt chỉ vì tài liệu hoặc validator pass.
