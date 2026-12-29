# P02 · Kiểm thử

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

Chạy ca tương ứng với diff, thử lại từ dữ liệu sạch và kiểm cổng gốc trước khi đóng. Mã §11 chỉ phép kiểm trong bảng gốc. Khi thiếu hệ thống ở phase sau, ghi rõ phần chưa chạy và phase phải chạy lại. P14 đối chiếu toàn ma trận.

## Thiết lập

Kiểm tra state headless và lifecycle. Pointer → screen/world → path endpoint → xác minh target → command qua app.

Camera và path tạm không tạo giao dịch. Mất context không reset save hoặc nhân lệnh pending.

Dựng theo [F00_NEW](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3257). Với fixture giai đoạn sau chỉ dùng tiền điều kiện có thể tạo hợp lệ. Tra [fixture kỹ thuật và trạng thái](../../testing/FIXTURES.md).

## Ma trận nguồn

| ID | Thao tác | Kết quả yêu cầu | Cổng gốc |
|---|---|---|---|
| [VIEW-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3437) | Mất và khôi phục WebGL context trong fixture | State giữ, có panel xử lý; không sinh farm mới | web |
| [UI-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3429) | Zoom 0.6/1/2/4, pan, resize rồi chọn cùng ô | Hit đúng ID ô; panel hiện đúng đối tượng | web |
| [SIM-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3278) | Cùng seed/commands, render 30/60/120 FPS | Ví, hàng, đơn, record và RNG giống nhau | P01, mọi lần sửa scheduler |
| [UI-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3430) | Mở input số rồi giữ W/E/Space | Không đi/tương tác world; không gửi nhiều giao dịch do repeat | web |
| [UI-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3428) | Mobile tap ruộng, drag camera, pinch rồi tap | Không mua/thu nhầm từ gesture đã thành drag/pinch | web |
| [CMD-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3282) | Hai command revision cũ cùng tiêu một số dư | Chỉ giao dịch hợp lệ đầu tiên thành công | P01 |
| [UI-04](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3431) | Tab tới nút, mở modal, đóng Esc | Focus không mất và quay đúng nút; không click xuyên | web |
| [UI-06](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3433) | Cuộn kho dài khi world phía sau | Panel cuộn, camera không zoom/pan theo | web |

## Thử phản chứng

| Task | Thay điều kiện và kiểm kết quả |
|---|---|
| [P02.01](TASKS.md#task-p02-01) | Dịch một shop thử ra ngoài bounds → báo footprint lỗi. |
| [P02.02](TASKS.md#task-p02-02) | Đi từ sau ra trước tán → đổi thứ tự vẽ theo chân, HUD luôn trên. |
| [P02.03](TASKS.md#task-p02-03) | Đổi ô sát cạnh thành chỉ chạm góc → mất viền mua được. |
| [P02.04](TASKS.md#task-p02-04) | Đi và đứng yên cùng elapsed → kinh tế như nhau. |
| [P02.05](TASKS.md#task-p02-05) | Click bờ bên kia rồi đổi đích giữa đường → bỏ path cũ và chỉ qua cầu. |
| [P02.06](TASKS.md#task-p02-06) | Gõ W/E trong textbox → player đứng yên. |
| [P02.07](TASKS.md#task-p02-07) | Hủy pointer sau pinch → không phát tap lúc thả ngón cuối. |
| [P02.08](TASKS.md#task-p02-08) | Đổi DPR khi zoom rồi resize → trỏ đúng cùng plot. |
| [P02.09](TASKS.md#task-p02-09) | Xóa mục tiêu lúc đang đi → không thực hiện lệnh tới ID cũ. |
| [P02.10](TASKS.md#task-p02-10) | Cuộn modal trên vị trí ruộng → không zoom hoặc tương tác world. |
| [P02.11](TASKS.md#task-p02-11) | Mờ mái và hiện mái tại cùng điểm chạm → hitbox không đổi. |
| [P02.12](TASKS.md#task-p02-12) | Mất context khi pan → khôi phục camera và state, không tạo farm mới. |

## Walkthrough và hồi quy

Thử chạm khi pan, pinch, modal, textbox, resize. So Y-sort, hitbox và điểm đứng tại cầu, shop, bến.

Profile culling khi zoom, DPR, bounds và khi đổi scene. Không giảm tốc di chuyển để giả khoảng cách.

Theo [Visual QA](../../testing/VISUAL_QA.md) khi có hình ảnh. Chạy [hồi quy](../../testing/REGRESSION_TESTS.md), ghi build, setup, seed, lệnh, kết quả thực, ảnh đã đọc và giới hạn. Rà [nghiệm thu](ACCEPTANCE.md) trước khi đóng.
