# P09 · Progression dài hạn và đầy đủ nội dung giữa kỳ

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.1](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

**Nguồn task:** [v3-model.json](../../../tools/validation/v3-model.json) · **Phụ thuộc:** [P08](../P08/OVERVIEW.md). ID phase được giữ ổn định; thứ tự thực thi lấy từ dependency graph, không từ số ID.

## Design intent

Mixed Farm tăng đến 36 ô chung, siêu thị T4–6 và lựa chọn đầu tư dài hạn có đánh đổi.

## Expected experience

Mixed Farm tăng đến 36 ô chung, siêu thị T4–6 và lựa chọn đầu tư dài hạn có đánh đổi.

## Scope and integration

Mixed Farm tăng đến 36 ô chung, siêu thị T4–6 và lựa chọn đầu tư dài hạn có đánh đổi.

Đọc [CONTENT_CATALOG](../../economy/CONTENT_CATALOG.md) · [RETAIL](../../gameplay/RETAIL.md) · [ECONOMY_FORMULAS](../../economy/ECONOMY_FORMULAS.md) · [PROGRESSION](../../gameplay/PROGRESSION.md) · [EXPORT](../../gameplay/EXPORT.md) · [RESEARCH](../../gameplay/RESEARCH.md) · [SCREEN_SPECIFICATIONS](../../design/SCREEN_SPECIFICATIONS.md) · [SEED_CHESTS](../../gameplay/SEED_CHESTS.md) · [WORLD_PROGRESSION](../../gameplay/WORLD_PROGRESSION.md). Đọc thẻ task, nguồn và implementation thật trước khi sửa.

## Authoritative flow

Khai báo ID tuyến và nguồn cùng graph trước, rà mở khóa tích hợp khi đủ tuyến. Kiểm tra các điểm neo và graph nguồn. Quote → mua → thay rate → ETA mới → template lặp theo cooldown.

## Save and regression

Giữ quota cũ và lợi ích nâng cấp. Thử supply chung táo/nước, hoàn đơn và đếm sai Rank.

## Interaction and visual review

Xem trước Buy Max, thời gian hoàn vốn, nguyên nhân nghẽn, công suất và kế hoạch trước khi rời.

## Performance and constraints

Đo tìm Max và mức tăng object ở số lớn. Không lặp theo qty hoặc biến số rút gọn thành giá giao dịch.

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

## Gate

Tất cả 16 task phải có bằng chứng theo [DoD](../../rules/DEFINITION_OF_DONE.md). Chạy walkthrough từ state hợp lệ, ghi giới hạn và review độc lập khi phù hợp. Tài liệu này mô tả yêu cầu, chưa chứng minh runtime đã chạy.

- Mixed Farm tăng đến 36 ô chung, siêu thị T4–6 và lựa chọn đầu tư dài hạn có đánh đổi.
- Khai báo ID tuyến và nguồn cùng graph trước, rà mở khóa tích hợp khi đủ tuyến. Kiểm tra các điểm neo và graph nguồn. Quote → mua → thay rate → ETA mới → template lặp theo cooldown.
- Giữ quota cũ và lợi ích nâng cấp. Thử supply chung táo/nước, hoàn đơn và đếm sai Rank.
- Xem trước Buy Max, thời gian hoàn vốn, nguyên nhân nghẽn, công suất và kế hoạch trước khi rời.
- Đo tìm Max và mức tăng object ở số lớn. Không lặp theo qty hoặc biến số rút gọn thành giá giao dịch.
- All required task evidence is current and inspected; a successful documentation validator does not verify runtime gameplay.

## Resume

Chạy `node tools/validation/run.mjs status`, chọn một task đủ điều kiện, rồi dùng `context TASK_ID`. Giữ ID/entity/revision và kiểm checkpoint/HEAD/diff. Khi phase chỉ còn review, status trả ID phase.
