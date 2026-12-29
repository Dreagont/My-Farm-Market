# P11 · Toàn bộ nội dung 1.0, 72 ô và progression sau tuyến 10

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.1](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

**Nguồn task:** [v3-model.json](../../../tools/validation/v3-model.json) · **Phụ thuộc:** [P10](../P10/OVERVIEW.md). ID phase được giữ ổn định; thứ tự thực thi lấy từ dependency graph, không từ số ID.

## Design intent

Ba map có đủ 72 ô sản xuất, 7 loài, 17 cây, 9 tier và 10 tuyến với progression vô hạn.

## Expected experience

Ba map có đủ 72 ô sản xuất, 7 loài, 17 cây, 9 tier và 10 tuyến với progression vô hạn.

## Scope and integration

Ba map có đủ 72 ô sản xuất, 7 loài, 17 cây, 9 tier và 10 tuyến với progression vô hạn.

Đọc [WORLD_DESIGN](../../design/WORLD_DESIGN.md) · [RETAIL](../../gameplay/RETAIL.md) · [CONTENT_CATALOG](../../economy/CONTENT_CATALOG.md) · [MUTATIONS](../../gameplay/MUTATIONS.md) · [PROCESSING](../../gameplay/PROCESSING.md) · [ANIMALS](../../gameplay/ANIMALS.md) · [AUTOMATION](../../gameplay/AUTOMATION.md) · [EXPORT](../../gameplay/EXPORT.md) · [PROGRESSION](../../gameplay/PROGRESSION.md) · [UI_DESIGN_SYSTEM](../../design/UI_DESIGN_SYSTEM.md) · [SCREEN_SPECIFICATIONS](../../design/SCREEN_SPECIFICATIONS.md) · [SAVE_SYSTEM](../../architecture/SAVE_SYSTEM.md) · [VFX](../../design/VFX.md) · [SEED_CHESTS](../../gameplay/SEED_CHESTS.md) · [CROP_FARM_DESIGN](../../gameplay/CROP_FARM_DESIGN.md) · [SUPERMARKET_DESIGN](../../gameplay/SUPERMARKET_DESIGN.md) · [ANIMAL_FARM_DESIGN](../../gameplay/ANIMAL_FARM_DESIGN.md). Đọc thẻ task, nguồn và implementation thật trước khi sửa.

## Authoritative flow

First implement catalog/source rules and locked previews, using declared legal fixtures for component tests. Then P11.02 starts from legitimately reached Stage 3 / Tier 6, earns route 4, upgrades the store and verifies routes 4–10 in normal progression. Component gates do not claim a completed campaign.

## Save and regression

Giữ ID cũ, preset, đơn, mẫu và mẻ P10. Thử migration có ID lạ và preset cũ sau mở tuyến.

## Interaction and visual review

Đi từng map, kiểm remote commands và 7 loài; thị trường T9 có nhiều quầy/kệ, không ép toàn bộ doanh nghiệp vào một scene.

## Performance and constraints

So số sprite 1.000 và 10²¹, profile Buy Max và offline. Không bỏ loài, công thức hoặc đường mở để đạt FPS.

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

## Gate

Tất cả 15 task phải có bằng chứng theo [DoD](../../rules/DEFINITION_OF_DONE.md). Chạy walkthrough từ state hợp lệ, ghi giới hạn và review độc lập khi phù hợp. Tài liệu này mô tả yêu cầu, chưa chứng minh runtime đã chạy.

- Ba map có đủ 72 ô sản xuất, 7 loài, 17 cây, 9 tier và 10 tuyến với progression vô hạn.
- Ba map;36 Crop Farm+36 Animal Farm, 7 loài gồm pig/goat, 17 cây, 9 tier, 10 tuyến. Content → unlock/source graph → production → route milestone → Galaxy.
- Giữ ID cũ, preset, đơn, mẫu và mẻ P10. Thử migration có ID lạ và preset cũ sau mở tuyến.
- Đi từng map, kiểm remote commands và 7 loài; thị trường T9 có nhiều quầy/kệ, không ép toàn bộ doanh nghiệp vào một scene.
- So số sprite 1.000 và 10²¹, profile Buy Max và offline. Không bỏ loài, công thức hoặc đường mở để đạt FPS.
- All required task evidence is current and inspected; a successful documentation validator does not verify runtime gameplay.
- P11 cannot close on catalog fixtures alone: P11.02 must prove legitimate route-4 earnings, separate Tier 7 purchase, Tier 8/9 and routes 4–10 integration. Final P14.02/P14.03 repeat the complete family-to-empire sequence.

## Resume

Chạy `node tools/validation/run.mjs status`, chọn một task đủ điều kiện, rồi dùng `context TASK_ID`. Giữ ID/entity/revision và kiểm checkpoint/HEAD/diff. Khi phase chỉ còn review, status trả ID phase.
