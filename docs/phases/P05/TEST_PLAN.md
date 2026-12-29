# P05 · Kiểm thử

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

Chạy ca tương ứng với diff, thử lại từ dữ liệu sạch và kiểm cổng gốc trước khi đóng. Mã §11 chỉ phép kiểm trong bảng gốc. Khi thiếu hệ thống ở phase sau, ghi rõ phần chưa chạy và phase phải chạy lại. P14 đối chiếu toàn ma trận.

## Thiết lập

Kiểm tra rate, vé và item free. Stock → Warning → Active → receipt → Summary. Bệ → chăm → latch → Resolve.

Giữ vé và lựa chọn qua reload. So cẩu bị skip với hoạt cảnh đủ, thử bán và trưng bày cạnh tranh.

Dựng theo [F02_RUSH_READY](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3259) · [F03_MEGA_PENDING](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3260). Với fixture giai đoạn sau chỉ dùng tiền điều kiện có thể tạo hợp lệ. Tra [fixture kỹ thuật và trạng thái](../../testing/FIXTURES.md).

## Ma trận nguồn

| ID | Thao tác | Kết quả yêu cầu | Cổng gốc |
|---|---|---|---|
| [SHOP-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3297) | Rush có 0 hàng | 0 món bán, 0 doanh thu; combo không tự cấp tiền | P05 |
| [SHOP-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3299) | Cùng hàng và elapsed, 8 hoặc 16 NPC hiển thị | Doanh thu và qty bán bằng nhau | P03/P13 |
| [UI-08](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3435) | Kệ trống/máy thiếu hàng/kho đầy/xe chưa về | Mỗi trạng thái có lý do và một action sửa được | web |
| [MEGA-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3303) | Reload sau nhổ trước Resolve | Đúng một lựa chọn chờ, không có tiền/mẫu mới | P05 |
| [SIM-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3279) | Advance một lần vs nhiều chunk đến cùng timestamp | State kinh tế giống nhau; không trả thưởng lại ở biên | P01/P10 |
| [MEGA-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3305) | Feed khi kho có hàng khóa/kệ/hàng giữ | Chỉ hàng thường khả dụng bị tiêu | P05 |
| [MEGA-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3304) | Resolve bán lặp/Resolve trưng bày sau đã bán | Chỉ một kết quả sở hữu cuối | P05/P06 |
| [UI-07](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3434) | Tắt âm/giảm chuyển động rồi Rush/Mega/kỷ lục | Mọi thông tin và phần thưởng vẫn đủ; hình không nháy mạnh | web |
| [SIM-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3280) | Buff hết, vụ chín, đơn đủ cùng timestamp | Thứ tự sự kiện đúng chương 3; kết quả ổn định | P05/P08/P10 |

## Thử phản chứng

| Task | Thay điều kiện và kiểm kết quả |
|---|---|
| [P05.01](TASKS.md#task-p05-01) | Bán hết trước khi gọi Rush → vé chưa dùng không mất. |
| [P05.02](TASKS.md#task-p05-02) | Chờ qua mốc khi chưa có sale → không khởi chạy bằng giờ đơn thuần. |
| [P05.03](TASKS.md#task-p05-03) | Tăng NPC nhưng chỉ có một món → không trả tiền combo hoặc lượt dư. |
| [P05.04](TASKS.md#task-p05-04) | Chỉ tiếp kệ nửa sau event → tách rõ nhu cầu hụt và lượng bán thật. |
| [P05.05](TASKS.md#task-p05-05) | Đóng/mở summary hai lần → tổng receipt không đổi, không thưởng thêm. |
| [P05.06](TASKS.md#task-p05-06) | Đặt bệ trên map có lưới 36 ô, thử lại F20 ở P11 → bệ vẫn riêng, không có chu kỳ thứ hai đồng thời. |
| [P05.07](TASKS.md#task-p05-07) | Không chăm lượt đầu → đủ cẩu theo thời gian cơ bản 7 phút. |
| [P05.08](TASKS.md#task-p05-08) | Feed khi chỉ có sample khóa hoặc hàng escrow → không tiêu. |
| [P05.09](TASKS.md#task-p05-09) | Đổi cân nặng qua 10.000 kg → số thật tăng, bounds hiển thị chịu trần. |
| [P05.10](TASKS.md#task-p05-10) | Reload giữa cẩu và Resolve → một PendingChoice, không tự bán. |
| [P05.11](TASKS.md#task-p05-11) | Skip hai lần rồi trưng bày → không trả tiền hay reroll. |
| [P05.12](TASKS.md#task-p05-12) | Ép xe ghé khi chọn Mega → không giật camera hoặc làm mất lựa chọn. |

## Walkthrough và hồi quy

Đối chiếu báo kệ trống và restock với receipt. Đặt camera khi xe và cẩu trùng nhau.

Đo pool khách và FX khi Rush. Giới hạn scale, không cắt số giao dịch hay dùng combo làm tiền.

Theo [Visual QA](../../testing/VISUAL_QA.md) khi có hình ảnh. Chạy [hồi quy](../../testing/REGRESSION_TESTS.md), ghi build, setup, seed, lệnh, kết quả thực, ảnh đã đọc và giới hạn. Rà [nghiệm thu](ACCEPTANCE.md) trước khi đóng.
