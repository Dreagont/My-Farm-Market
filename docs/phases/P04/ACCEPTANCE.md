# P04 · Acceptance

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.1](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

## Phase outcomes

- Dùng lợi nhuận mở Family Farm và lựa chọn giống/công trình trong 12 ô dùng chung.
- Family Farm 1→12 ô dùng chung; placement và adjacency theo WORLD_DESIGN; retail có footprint riêng. Quote → revalidate → commit → observable production.
- Giữ identity và vụ khi dời. Thử cất đang chạy, hủy placement, reload khi shop đổi kỳ và nâng quầy đầy.
- Hiện giá, số dư sau mua, ô hợp lệ, nguyên nhân từ chối. Test hẹp với kho đầy và bảng stock.
- Profile kéo/preview12 ô Family Farm và validator 36 ô Mixed Farm; không quét từng đơn vị inventory.
- All required task evidence is current and inspected; a successful documentation validator does not verify runtime gameplay.

## Task acceptance

| Task | Kết quả cần quan sát |
|---|---|
| [P04.01](TASKS.md#task-p04-01) | Explicit plot links, giá không phụ thuộc tọa độ; chưa mở stage không mua vượt capacity. Load both authored home variants and ranch as permitted. Check stable ID links, glades, full occupancy, paths and endpoints. |
| [P04.02](TASKS.md#task-p04-02) | Double-click chỉ mua một lần, không âm tiền Load both authored home variants and ranch as permitted. Check stable ID links, glades, full occupancy, paths and endpoints. |
| [P04.03](TASKS.md#task-p04-03) | Mẻ/vụ không reset khi dời; cất chỉ khi nguồn đã trống/ngừng, đặt lại không hoàn tiền hoặc tạo bản sao |
| [P04.04](TASKS.md#task-p04-04) | Mọi lỗi có overlay vị trí và lý do |
| [P04.05](TASKS.md#task-p04-05) | Nâng Tier 2/3 giữ stock; gate tier 4 không bypass business expansion. |
| [P04.06](TASKS.md#task-p04-06) | Apple ra lại quả; thay cây có xác nhận mất cây đang trồng; wheat không mở sớm sai điều kiện Test eligible odds, guaranteed discovery, gated Secret, supply-only offers and zero Planter spending at the relevant gate. |
| [P04.07](TASKS.md#task-p04-07) | Exact odds and prices, durable debit, ten rolls, saved cursor and automatic level jumps before reveal. No direct seed sale. Fence the writer, replay a batch and compare ordered IDs, costs, level crossings, RNG cursor and pending reveals after faults. Test eligible odds, guaranteed discovery, gated Secret, supply-only offers and zero Planter spending at the relevant gate. Inspect rare reveal and ordered result text. Skip, mute, turn on reduced motion and compare receipt identity. |
| [P04.08](TASKS.md#task-p04-08) | Chỉ áp giá khi sale; không cộng vào export tương lai |
| [P04.09](TASKS.md#task-p04-09) | Đồ khóa/giữ trước không xuất hiện là hàng rảnh |
| [P04.10](TASKS.md#task-p04-10) | Đầy kho giữ sản phẩm tại nguồn đúng quy tắc |
| [P04.11](TASKS.md#task-p04-11) | Không gợi ý mua bằng tiền đang giữ cho giao dịch khác |
| [P04.12](TASKS.md#task-p04-12) | Save cũ giữ đúng hàng/quầy/đất Preserve the free starter and 3.0.0 imports. Replant at zero, snapshot work and keep mastery independent. Fence the writer, replay a batch and compare ordered IDs, costs, level crossings, RNG cursor and pending reveals after faults. |

## Required evidence

Tất cả task phải VERIFIED/DEPLOYED theo [DoD](../../rules/DEFINITION_OF_DONE.md), cùng build hoặc có phân tích tương thích rõ. Phase cần smoke 3–8 bước, automated/manual/save/balance/gaps/next và review thật. Không đánh dấu gameplay, hình ảnh, hiệu năng hay live đạt chỉ vì tài liệu hoặc validator pass.
