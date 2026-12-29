# P10 · AFK, offline không giới hạn ngày và báo cáo quay lại

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.1](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

**Nguồn task:** [v3-model.json](../../../tools/validation/v3-model.json) · **Phụ thuộc:** [P18](../P18/OVERVIEW.md). ID phase được giữ ổn định; thứ tự thực thi lấy từ dependency graph, không từ số ID.

## Design intent

Toàn doanh nghiệp tiếp tục mô phỏng khi vắng, báo cáo khớp tài sản thật và không giới hạn ngày.

## Expected experience

Toàn doanh nghiệp tiếp tục mô phỏng khi vắng, báo cáo khớp tài sản thật và không giới hạn ngày.

## Scope and integration

Toàn doanh nghiệp tiếp tục mô phỏng khi vắng, báo cáo khớp tài sản thật và không giới hạn ngày.

Đọc [OFFLINE_SYSTEM](../../architecture/OFFLINE_SYSTEM.md) · [SIMULATION](../../architecture/SIMULATION.md) · [SAVE_SYSTEM](../../architecture/SAVE_SYSTEM.md) · [FIXTURES](../../testing/FIXTURES.md) · [AUTOMATION](../../gameplay/AUTOMATION.md) · [SCREEN_SPECIFICATIONS](../../design/SCREEN_SPECIFICATIONS.md) · [SEED_CHESTS](../../gameplay/SEED_CHESTS.md). Đọc thẻ task, nguồn và implementation thật trước khi sửa.

## Authoritative flow

Kiểm tra schedule, owner và reducer online. Wall interval → phân đoạn → workQ → events → durable chunk → report.

## Save and regression

Commit state, watermark và reportId cùng nhau. Kiểm bản config cũ, crash worker, lùi giờ và resume khi writer đổi.

## Interaction and visual review

Progress nếu lâu, chi phí thật, nguyên nhân dừng, mẫu nổi bật và lựa chọn chờ. Nút đóng chỉ đánh dấu đã xem.

## Performance and constraints

Đo 1/7/30 ngày, CPU, bộ nhớ và đoạn chặn UI. So engine chuẩn. Không cap hoặc thay RNG bằng kỳ vọng.

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

## Gate

Tất cả 16 task phải có bằng chứng theo [DoD](../../rules/DEFINITION_OF_DONE.md). Chạy walkthrough từ state hợp lệ, ghi giới hạn và review độc lập khi phù hợp. Tài liệu này mô tả yêu cầu, chưa chứng minh runtime đã chạy.

- Toàn doanh nghiệp tiếp tục mô phỏng khi vắng, báo cáo khớp tài sản thật và không giới hạn ngày.
- Kiểm tra schedule, owner và reducer online. Wall interval → phân đoạn → workQ → events → durable chunk → report.
- Commit state, watermark và reportId cùng nhau. Kiểm bản config cũ, crash worker, lùi giờ và resume khi writer đổi.
- Progress nếu lâu, chi phí thật, nguyên nhân dừng, mẫu nổi bật và lựa chọn chờ. Nút đóng chỉ đánh dấu đã xem.
- Đo 1/7/30 ngày, CPU, bộ nhớ và đoạn chặn UI. So engine chuẩn. Không cap hoặc thay RNG bằng kỳ vọng.
- All required task evidence is current and inspected; a successful documentation validator does not verify runtime gameplay.

## Resume

Chạy `node tools/validation/run.mjs status`, chọn một task đủ điều kiện, rồi dùng `context TASK_ID`. Giữ ID/entity/revision và kiểm checkpoint/HEAD/diff. Khi phase chỉ còn review, status trả ID phase.
