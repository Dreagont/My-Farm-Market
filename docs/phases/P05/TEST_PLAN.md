# P05 · Test plan

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.0](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

## Setup

Kiểm tra rate, vé và item free. Stock → Warning → Active → receipt → Summary. Bệ → chăm → latch → Resolve.

Giữ vé và lựa chọn qua reload. So cẩu bị skip với hoạt cảnh đủ, thử bán và trưng bày cạnh tranh.

Dùng [F02_RUSH_READY](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2784) · [F03_MEGA_PENDING](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2785); nếu chưa có fixture thực thi thì dựng qua builder hợp lệ và ghi rõ. Fixture trong đặc tả chưa phải test đã chạy.

## Required cases

| ID | Hợp đồng nguồn | Cổng nguồn |
|---|---|---|
| [SHOP-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2824) |  Rush có 0 hàng  / 0 món bán, 0 doanh thu; combo không tự cấp tiền  /  P05  | P05 |
| [SHOP-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2826) |  Cùng hàng và elapsed, 8 hoặc 16 NPC hiển thị  /  Doanh thu và qty bán bằng nhau  /  P03/P13  | P03 · P13 |
| [UI-08](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2968) |  Kệ trống/máy thiếu hàng/kho đầy/xe chưa về  /  Mỗi trạng thái có lý do và một action sửa được  | — |
| [MEGA-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2830) |  Reload sau nhổ trước Resolve  /  Đúng một lựa chọn chờ, không có tiền/mẫu mới  /  P05  | P05 |
| [SIM-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2806) |  Advance một lần vs nhiều chunk đến cùng timestamp  /  State kinh tế giống nhau; không trả thưởng lại ở biên  /  P01/P10  | P01 · P10 |
| [MEGA-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2832) |  Feed khi kho có hàng khóa/kệ/hàng giữ  /  Chỉ hàng thường khả dụng bị tiêu  /  P05  | P05 |
| [MEGA-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2831) |  Resolve bán lặp/Resolve trưng bày sau đã bán  /  Chỉ một kết quả sở hữu cuối  /  P05/P06  | P05 · P06 |
| [UI-07](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2967) |  Tắt âm/giảm chuyển động rồi Rush/Mega/kỷ lục  /  Mọi thông tin và phần thưởng vẫn đủ; hình không nháy mạnh  | — |
| [SIM-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2807) |  Buff hết, vụ chín, đơn đủ cùng timestamp  /  Thứ tự sự kiện đúng chương 3; kết quả ổn định  /  P05/P08/P10  | P05 · P08 · P10 |
| [MAP-05](../../testing/V3_TEST_CASES.md#L32) |  Shopping Rush đã commit với start/end UTC, shelf có hàng  /  Switch mỗi 5 giây, reload giữa Rush; so cùng timeline  /  Lịch Rush không reset/stack lại; sales cap/tồn/coin bằng control; animation khách không quyết định sale  /  P05 P17 P18  | P05 · P17 · P18 |
| [LOG-04](../../testing/V3_TEST_CASES.md#L83) |  Shelf/warehouse rỗng, production tắt, Rush và NPC visual cao  /  Advance 5 phút online rồi switch/skip FX  /  Bán 0, retail revenue 0; không tiền từ NPC/event/truck animation; HUD nêu thiếu hàng và nguồn sửa thực  /  P03 P05 P17 P18  | P03 · P05 · P17 · P18 |

## Counterfactuals

| Task | Thay điều kiện và so kết quả |
|---|---|
| [P05.01](TASKS.md#task-p05-01) | Bán hết trước khi gọi Rush → vé chưa dùng không mất. |
| [P05.02](TASKS.md#task-p05-02) | Chờ qua mốc khi chưa có sale → không khởi chạy bằng giờ đơn thuần. |
| [P05.03](TASKS.md#task-p05-03) | Tăng NPC nhưng chỉ có một món → không trả tiền combo hoặc lượt dư. |
| [P05.04](TASKS.md#task-p05-04) | Chỉ tiếp kệ nửa sau event → tách rõ nhu cầu hụt và lượng bán thật. |
| [P05.05](TASKS.md#task-p05-05) | Đóng/mở summary hai lần → tổng receipt không đổi, không thưởng thêm. |
| [P05.06](TASKS.md#task-p05-06) | Expand Family→Mixed→Crop khi Mega đang chạy → một pedestal, cùng cycle/progress/pending choice. |
| [P05.07](TASKS.md#task-p05-07) | Không chăm lượt đầu → đủ cẩu theo thời gian cơ bản 7 phút. |
| [P05.08](TASKS.md#task-p05-08) | Feed khi chỉ có sample khóa hoặc hàng escrow → không tiêu. |
| [P05.09](TASKS.md#task-p05-09) | Đổi cân nặng qua 10.000 kg → số thật tăng, bounds hiển thị chịu trần. |
| [P05.10](TASKS.md#task-p05-10) | Reload giữa cẩu và Resolve → một PendingChoice, không tự bán. |
| [P05.11](TASKS.md#task-p05-11) | Skip hai lần rồi trưng bày → không trả tiền hay reroll. |
| [P05.12](TASKS.md#task-p05-12) | Ép xe ghé khi chọn Mega → không giật camera hoặc làm mất lựa chọn. |

## Regression and recording

Đối chiếu báo kệ trống và restock với receipt. Đặt camera khi xe và cẩu trùng nhau.

Đo pool khách và FX khi Rush. Giới hạn scale, không cắt số giao dịch hay dùng combo làm tiền.

Giữ build/schema/content/seed/timeline; so toàn bộ authoritative state, không chỉ số ví. Lưu lỗi, ảnh đã mở, kết quả đã chạy và phần chưa kiểm; xem [V3 matrix](../../testing/V3_TEST_MATRIX.md).
