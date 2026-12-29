# P05 · Shopping Rush và Mega Crop

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.1](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

**Nguồn task:** [v3-model.json](../../../tools/validation/v3-model.json) · **Phụ thuộc:** [P04](../P04/OVERVIEW.md). ID phase được giữ ổn định; thứ tự thực thi lấy từ dependency graph, không từ số ID.

## Design intent

Rush và Mega Crop tạo lựa chọn và khoảnh khắc đáng nhớ từ trạng thái kinh tế thật.

## Expected experience

Rush và Mega Crop tạo lựa chọn và khoảnh khắc đáng nhớ từ trạng thái kinh tế thật.

## Scope and integration

Rush và Mega Crop tạo lựa chọn và khoảnh khắc đáng nhớ từ trạng thái kinh tế thật.

Đọc [RETAIL](../../gameplay/RETAIL.md) · [SCREEN_SPECIFICATIONS](../../design/SCREEN_SPECIFICATIONS.md) · [MEGA_CROP](../../gameplay/MEGA_CROP.md) · [ANIMATION](../../design/ANIMATION.md) · [GAME_FEEL](../../design/GAME_FEEL.md). Đọc thẻ task, nguồn và implementation thật trước khi sửa.

## Authoritative flow

Kiểm tra rate, vé và item free. Stock → Warning → Active → receipt → Summary. Bệ → chăm → latch → Resolve.

## Save and regression

Giữ vé và lựa chọn qua reload. So cẩu bị skip với hoạt cảnh đủ, thử bán và trưng bày cạnh tranh.

## Interaction and visual review

Đối chiếu báo kệ trống và restock với receipt. Đặt camera khi xe và cẩu trùng nhau.

## Performance and constraints

Đo pool khách và FX khi Rush. Giới hạn scale, không cắt số giao dịch hay dùng combo làm tiền.

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

## Gate

Tất cả 12 task phải có bằng chứng theo [DoD](../../rules/DEFINITION_OF_DONE.md). Chạy walkthrough từ state hợp lệ, ghi giới hạn và review độc lập khi phù hợp. Tài liệu này mô tả yêu cầu, chưa chứng minh runtime đã chạy.

- Rush và Mega Crop tạo lựa chọn và khoảnh khắc đáng nhớ từ trạng thái kinh tế thật.
- Kiểm tra rate, vé và item free. Stock → Warning → Active → receipt → Summary. Bệ → chăm → latch → Resolve.
- Giữ vé và lựa chọn qua reload. So cẩu bị skip với hoạt cảnh đủ, thử bán và trưng bày cạnh tranh.
- Đối chiếu báo kệ trống và restock với receipt. Đặt camera khi xe và cẩu trùng nhau.
- Đo pool khách và FX khi Rush. Giới hạn scale, không cắt số giao dịch hay dùng combo làm tiền.
- All required task evidence is current and inspected; a successful documentation validator does not verify runtime gameplay.

## Resume

Chạy `node tools/validation/run.mjs status`, chọn một task đủ điều kiện, rồi dùng `context TASK_ID`. Giữ ID/entity/revision và kiểm checkpoint/HEAD/diff. Khi phase chỉ còn review, status trả ID phase.
