# P14 · Kiểm tra cuối, cân bằng, phát hành 1.0 và khả năng khôi phục

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.1](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

**Nguồn task:** [v3-model.json](../../../tools/validation/v3-model.json) · **Phụ thuộc:** [P13](../P13/OVERVIEW.md). ID phase được giữ ổn định; thứ tự thực thi lấy từ dependency graph, không từ số ID.

## Design intent

Bản phát hành có bằng chứng gameplay, hình ảnh, hiệu năng và phục hồi tương ứng đúng build.

## Expected experience

Bản phát hành có bằng chứng gameplay, hình ảnh, hiệu năng và phục hồi tương ứng đúng build.

## Scope and integration

Bản phát hành có bằng chứng gameplay, hình ảnh, hiệu năng và phục hồi tương ứng đúng build.

Đọc [QUALITY_STANDARDS](../../rules/QUALITY_STANDARDS.md) · [FIRST_30_MINUTES](../../economy/FIRST_30_MINUTES.md) · [BALANCE](../../economy/BALANCE.md) · [ECONOMY_FORMULAS](../../economy/ECONOMY_FORMULAS.md) · [VISUAL_QA](../../testing/VISUAL_QA.md) · [PERFORMANCE](../../testing/PERFORMANCE.md) · [SAVE_SYSTEM](../../architecture/SAVE_SYSTEM.md) · [TEST_STRATEGY](../../testing/TEST_STRATEGY.md) · [RELEASE_CHECKLIST](../../testing/RELEASE_CHECKLIST.md) · [SYSTEM_ARCHITECTURE](../../architecture/SYSTEM_ARCHITECTURE.md) · [DEFINITION_OF_DONE](../../rules/DEFINITION_OF_DONE.md) · [SEED_CHESTS](../../gameplay/SEED_CHESTS.md) · [WORLD_DESIGN](../../design/WORLD_DESIGN.md). Đọc thẻ task, nguồn và implementation thật trước khi sửa.

## Authoritative flow

Kiểm tra lịch sử schema, artifact và phạm vi 1.0. Candidate → ma trận → sửa → chạy lại → HTTPS/buildId → diễn tập phục hồi.

## Save and regression

Chạy từng schema đã phát hành, tương lai và hỏng. Rollback chỉ khi tương thích, nếu không thử hotfix.

## Interaction and visual review

Chạy các nhánh người mới và endgame trên ma trận. Ghi tách emulation, người thật, môi trường chưa có.

## Performance and constraints

Đo p95 desktop 16.7 ms, rò 30 phút, cold load và catch-up. Không suy FPS từ build.

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

## Gate

Tất cả 15 task phải có bằng chứng theo [DoD](../../rules/DEFINITION_OF_DONE.md). Chạy walkthrough từ state hợp lệ, ghi giới hạn và review độc lập khi phù hợp. Tài liệu này mô tả yêu cầu, chưa chứng minh runtime đã chạy.

- Bản phát hành có bằng chứng gameplay, hình ảnh, hiệu năng và phục hồi tương ứng đúng build.
- Kiểm tra lịch sử schema, artifact và phạm vi 1.0. Candidate → ma trận → sửa → chạy lại → HTTPS/buildId → diễn tập phục hồi.
- Chạy từng schema đã phát hành, tương lai và hỏng. Rollback chỉ khi tương thích, nếu không thử hotfix.
- Chạy các nhánh người mới và endgame trên ma trận. Ghi tách emulation, người thật, môi trường chưa có.
- Đo p95 desktop 16.7 ms, rò 30 phút, cold load và catch-up. Không suy FPS từ build.
- All required task evidence is current and inspected; a successful documentation validator does not verify runtime gameplay.

## Resume

Chạy `node tools/validation/run.mjs status`, chọn một task đủ điều kiện, rồi dùng `context TASK_ID`. Giữ ID/entity/revision và kiểm checkpoint/HEAD/diff. Khi phase chỉ còn review, status trả ID phase.
