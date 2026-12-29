# P07 · Chăn nuôi, chế biến, kho và năm công cụ tự động đầu

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.1](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

**Nguồn task:** [v3-model.json](../../../tools/validation/v3-model.json) · **Phụ thuộc:** [P06](../P06/OVERVIEW.md). ID phase được giữ ổn định; thứ tự thực thi lấy từ dependency graph, không từ số ID.

## Design intent

Chuỗi nông sản–chăn nuôi–chế biến tự chạy có điểm nghẽn và cách sửa rõ ràng.

## Expected experience

Chuỗi nông sản–chăn nuôi–chế biến tự chạy có điểm nghẽn và cách sửa rõ ràng.

## Scope and integration

Chuỗi nông sản–chăn nuôi–chế biến tự chạy có điểm nghẽn và cách sửa rõ ràng.

Đọc [CUSTOMERS](../../gameplay/CUSTOMERS.md) · [ANIMALS](../../gameplay/ANIMALS.md) · [PROCESSING](../../gameplay/PROCESSING.md) · [INVENTORY](../../gameplay/INVENTORY.md) · [AUTOMATION](../../gameplay/AUTOMATION.md) · [FARMING](../../gameplay/FARMING.md) · [COMMAND_SYSTEM](../../architecture/COMMAND_SYSTEM.md) · [SCREEN_SPECIFICATIONS](../../design/SCREEN_SPECIFICATIONS.md) · [ONBOARDING](../../gameplay/ONBOARDING.md) · [ECONOMY_FORMULAS](../../economy/ECONOMY_FORMULAS.md) · [SEED_CHESTS](../../gameplay/SEED_CHESTS.md) · [ANIMAL_FARM_DESIGN](../../gameplay/ANIMAL_FARM_DESIGN.md). Đọc thẻ task, nguồn và implementation thật trước khi sửa.

## Authoritative flow

Dựng chuỗi 5 ô §10/P07, chạy lại F10 ở P09. Kiểm tra reserve, pending, order tutorial. Apple → giữ 3 → start trừ 3 → 1 juice → kệ → sale. Tranh nguồn với máy thứ hai.

## Save and regression

Lưu recipe snapshot, feed, ngân sách và output chờ. Ngắt lúc kho đầy, dời máy và reload hai lần. Planter never purchases. Preserve feed reserve and budget only.

## Interaction and visual review

Phân biệt máy thiếu input, bị chặn và tắt. Từ cảnh báo phải tới được nơi sửa. Chơi chuỗi 5 ô.

## Performance and constraints

Đo throughput thực và tiềm năng tách biệt. Không polling từng món, không cấp đầu vào dự phòng giả.

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

## Gate

Tất cả 16 task phải có bằng chứng theo [DoD](../../rules/DEFINITION_OF_DONE.md). Chạy walkthrough từ state hợp lệ, ghi giới hạn và review độc lập khi phù hợp. Tài liệu này mô tả yêu cầu, chưa chứng minh runtime đã chạy.

- Chuỗi nông sản–chăn nuôi–chế biến tự chạy có điểm nghẽn và cách sửa rõ ràng.
- Dựng chuỗi 5 ô §10/P07, chạy lại F10 ở P09. Kiểm tra reserve, pending, order tutorial. Apple → giữ 3 → start trừ 3 → 1 juice → kệ → sale. Tranh nguồn với máy thứ hai.
- Lưu recipe snapshot, feed, ngân sách và output chờ. Ngắt lúc kho đầy, dời máy và reload hai lần.
- Phân biệt máy thiếu input, bị chặn và tắt. Từ cảnh báo phải tới được nơi sửa. Chơi chuỗi 5 ô.
- Đo throughput thực và tiềm năng tách biệt. Không polling từng món, không cấp đầu vào dự phòng giả.
- All required task evidence is current and inspected; a successful documentation validator does not verify runtime gameplay.

## Resume

Chạy `node tools/validation/run.mjs status`, chọn một task đủ điều kiện, rồi dùng `context TASK_ID`. Giữ ID/entity/revision và kiểm checkpoint/HEAD/diff. Khi phase chỉ còn review, status trả ID phase.
