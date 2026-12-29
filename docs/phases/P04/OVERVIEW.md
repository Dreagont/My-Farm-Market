# P04 · Mở đất, xây dựng, quầy và nguồn giống

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.1](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

**Nguồn task:** [v3-model.json](../../../tools/validation/v3-model.json) · **Phụ thuộc:** [P16](../P16/OVERVIEW.md). ID phase được giữ ổn định; thứ tự thực thi lấy từ dependency graph, không từ số ID.

## Design intent

Dùng lợi nhuận mở Family Farm và lựa chọn giống/công trình trong 12 ô dùng chung.

## Expected experience

Dùng lợi nhuận mở Family Farm và lựa chọn giống/công trình trong 12 ô dùng chung.

## Scope and integration

Dùng lợi nhuận mở Family Farm và lựa chọn giống/công trình trong 12 ô dùng chung.

Đọc [BUILDING](../../gameplay/BUILDING.md) · [SCREEN_SPECIFICATIONS](../../design/SCREEN_SPECIFICATIONS.md) · [WORLD_DESIGN](../../design/WORLD_DESIGN.md) · [RETAIL](../../gameplay/RETAIL.md) · [CONTENT_CATALOG](../../economy/CONTENT_CATALOG.md) · [INVENTORY](../../gameplay/INVENTORY.md) · [SAVE_SYSTEM](../../architecture/SAVE_SYSTEM.md) · [SEED_CHESTS](../../gameplay/SEED_CHESTS.md) · [WEB_BALANCE_V3](../../economy/WEB_BALANCE_V3.md) · [SUPERMARKET_DESIGN](../../gameplay/SUPERMARKET_DESIGN.md). Đọc thẻ task, nguồn và implementation thật trước khi sửa.

## Authoritative flow

Family Farm 1→12 ô dùng chung; placement và adjacency theo WORLD_DESIGN; retail có footprint riêng. Quote → revalidate → commit → observable production. OpenSeedChest debits once and commits ordered rewards before skippable presentation. Discovery uses further paid retail units.

## Save and regression

Giữ identity và vụ khi dời. Thử cất đang chạy, hủy placement, reload khi shop đổi kỳ và nâng quầy đầy.

## Interaction and visual review

Hiện giá, số dư sau mua, ô hợp lệ, nguyên nhân từ chối. Test hẹp với kho đầy và bảng stock.

## Performance and constraints

Profile kéo/preview12 ô Family Farm và validator 36 ô Mixed Farm; không quét từng đơn vị inventory.

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

## Gate

Tất cả 12 task phải có bằng chứng theo [DoD](../../rules/DEFINITION_OF_DONE.md). Chạy walkthrough từ state hợp lệ, ghi giới hạn và review độc lập khi phù hợp. Tài liệu này mô tả yêu cầu, chưa chứng minh runtime đã chạy.

- Dùng lợi nhuận mở Family Farm và lựa chọn giống/công trình trong 12 ô dùng chung.
- Family Farm 1→12 ô dùng chung; placement và adjacency theo WORLD_DESIGN; retail có footprint riêng. Quote → revalidate → commit → observable production.
- Giữ identity và vụ khi dời. Thử cất đang chạy, hủy placement, reload khi shop đổi kỳ và nâng quầy đầy.
- Hiện giá, số dư sau mua, ô hợp lệ, nguyên nhân từ chối. Test hẹp với kho đầy và bảng stock.
- Profile kéo/preview12 ô Family Farm và validator 36 ô Mixed Farm; không quét từng đơn vị inventory.
- All required task evidence is current and inspected; a successful documentation validator does not verify runtime gameplay.

## Resume

Chạy `node tools/validation/run.mjs status`, chọn một task đủ điều kiện, rồi dùng `context TASK_ID`. Giữ ID/entity/revision và kiểm checkpoint/HEAD/diff. Khi phase chỉ còn review, status trả ID phase.
