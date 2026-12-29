# P13 · Hoàn thiện mỹ thuật, âm thanh và UI desktop

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.1](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

**Nguồn task:** [v3-model.json](../../../tools/validation/v3-model.json) · **Phụ thuộc:** [P19](../P19/OVERVIEW.md). ID phase được giữ ổn định; thứ tự thực thi lấy từ dependency graph, không từ số ID.

## Design intent

Từng map có hình ảnh, âm thanh và thao tác bàn phím và chuột hoàn chỉnh, dễ đọc và nhất quán.

## Expected experience

Từng map có hình ảnh, âm thanh và thao tác bàn phím và chuột hoàn chỉnh, dễ đọc và nhất quán.

## Scope and integration

Từng map có hình ảnh, âm thanh và thao tác bàn phím và chuột hoàn chỉnh, dễ đọc và nhất quán.

Đọc [ASSET_PIPELINE](../../design/ASSET_PIPELINE.md) · [ART_DIRECTION](../../design/ART_DIRECTION.md) · [ANIMATION](../../design/ANIMATION.md) · [SCREEN_SPECIFICATIONS](../../design/SCREEN_SPECIFICATIONS.md) · [VFX](../../design/VFX.md) · [AUDIO](../../design/AUDIO.md) · [UI_DESIGN_SYSTEM](../../design/UI_DESIGN_SYSTEM.md) · [VISUAL_QA](../../testing/VISUAL_QA.md) · [PERFORMANCE](../../testing/PERFORMANCE.md) · [SEED_CHESTS](../../gameplay/SEED_CHESTS.md) · [WORLD_DESIGN](../../design/WORLD_DESIGN.md) · [ASSET_MANIFEST](../../design/ASSET_MANIFEST.md). Đọc thẻ task, nguồn và implementation thật trước khi sửa.

## Authoritative flow

Kiểm tra manifest, layer, pool và accessibility. State/receipt → atlas, pose, feedback, audio → trả actor về pool.

## Save and regression

Setting âm, reduced motion và lựa chọn quan trọng tồn tại qua reload. So state trước và sau tắt shader/FX.

## Interaction and visual review

Chụp mới, giữa, cuối, mưa, đêm và Rush. So menu khi resize, chữ tiếng Anh, focus bàn phím, chuột, nhận biết khi mute.

## Performance and constraints

Đo sau 100 lượt và 30 phút. Tối ưu atlas/culling theo profile, không xóa nội dung hoặc làm sai feedback.

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

## Gate

Tất cả 14 task phải có bằng chứng theo [DoD](../../rules/DEFINITION_OF_DONE.md). Chạy walkthrough từ state hợp lệ, ghi giới hạn và review độc lập khi phù hợp. Tài liệu này mô tả yêu cầu, chưa chứng minh runtime đã chạy.

- Từng map có hình ảnh, âm thanh và thao tác bàn phím và chuột hoàn chỉnh, dễ đọc và nhất quán.
- Kiểm tra manifest, layer, pool và accessibility. State/receipt → atlas, pose, feedback, audio → trả actor về pool.
- Setting âm, reduced motion và lựa chọn quan trọng tồn tại qua reload. So state trước và sau tắt shader/FX.
- Chụp mới, giữa, cuối, mưa, đêm và Rush. So menu khi resize, chữ tiếng Anh, focus bàn phím, chuột, nhận biết khi mute.
- Đo sau 100 lượt và 30 phút. Tối ưu atlas/culling theo profile, không xóa nội dung hoặc làm sai feedback.
- All required task evidence is current and inspected; a successful documentation validator does not verify runtime gameplay.

## Resume

Chạy `node tools/validation/run.mjs status`, chọn một task đủ điều kiện, rồi dùng `context TASK_ID`. Giữ ID/entity/revision và kiểm checkpoint/HEAD/diff. Khi phase chỉ còn review, status trả ID phase.
