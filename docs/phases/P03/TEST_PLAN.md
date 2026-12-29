# P03 · Kiểm thử

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

Chạy ca tương ứng với diff, thử lại từ dữ liệu sạch và kiểm cổng gốc trước khi đóng. Mã §11 chỉ phép kiểm trong bảng gốc. Khi thiếu hệ thống ở phase sau, ghi rõ phần chưa chạy và phase phải chạy lại. P14 đối chiếu toàn ma trận.

## Thiết lập

Kiểm tra quyền gieo, kho và target. Plant → cycle → Harvest → storage → StockShelf → sale → wallet → receipt → NPC.

Giữ cycleId, quyền gieo, kệ và remainder qua reload. Thử crash sau sale. Tách DB preview và release.

Dựng theo [F00_NEW](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3257) · [F01_EARLY_STORE](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3258) · [F41_SAVE_FAULTS](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3270). Với fixture giai đoạn sau chỉ dùng tiền điều kiện có thể tạo hợp lệ. Tra [fixture kỹ thuật và trạng thái](../../testing/FIXTURES.md).

## Ma trận nguồn

| ID | Thao tác | Kết quả yêu cầu | Cổng gốc |
|---|---|---|---|
| [FARM-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3292) | Manual Harvest và Harvester cùng cycleId | Một lô, một lần Lucky, một lượt mastery | P03/P07 |
| [CMD-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3281) | Gửi lặp cùng commandId sau receipt | Không thay state lần hai; trả kết quả đã áp dụng | P01 |
| [SIM-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3278) | Cùng seed/commands, render 30/60/120 FPS | Ví, hàng, đơn, record và RNG giống nhau | P01, mọi lần sửa scheduler |
| [INV-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3286) | Mua/tạo/chuyển/bán/giao trong một log | Theo SKU: nguồn+số đầu=số cuối+tiêu+hàng ra; recipe có ledger input/output riêng | P03/P07/P08 |
| [SHOP-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3298) | Kệ có 3 món, reload sau bán 1 | Chỉ 2 món còn; đúng tiền của 1 món đã bán | P03 |
| [SHOP-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3299) | Cùng hàng và elapsed, 8 hoặc 16 NPC hiển thị | Doanh thu và qty bán bằng nhau | P03/P13 |
| [WEB-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3425) | NewGame → gieo → thu → kệ → sale → reload | Tiếp tục cùng save, đúng qty/tiền và objective | web |
| [UI-07](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3434) | Tắt âm/giảm chuyển động rồi Rush/Mega/kỷ lục | Mọi thông tin và phần thưởng vẫn đủ; hình không nháy mạnh | web |
| [SAVE-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3354) | Inject fail trước/sau transaction quan trọng | Nhận state trước hoặc sau trọn vẹn; không ví mới+đơn cũ | P01/P08 |
| [WEB-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3424) | Mở `/My-Farm-Market/`, refresh, mở preview và asset | JS/font/atlas/worker/audio không 404; không dùng base path nhầm | web |

## Thử phản chứng

| Task | Thay điều kiện và kiểm kết quả |
|---|---|
| [P03.01](TASKS.md#task-p03-01) | Đặt duration bằng 0 trong fixture → validator bắt đúng carrot. |
| [P03.02](TASKS.md#task-p03-02) | Yêu cầu đổi giống khi Growing rồi hủy xác nhận → giữ cycleId và snapshot. Xác nhận hủy vụ thì mất hạt, không yield/XP. |
| [P03.03](TASKS.md#task-p03-03) | Gieo hai lần ở cùng ô → không có hai quyền gieo đầu. |
| [P03.04](TASKS.md#task-p03-04) | So 14.999 ms và 15.000 ms khi không buff ở ba FPS → đúng một biên chín. |
| [P03.05](TASKS.md#task-p03-05) | Thu khi kho chật, tắt animation và thử lại → sản phẩm còn tại nguồn hoặc đúng một lô. |
| [P03.06](TASKS.md#task-p03-06) | Stock vượt available một món → không âm kho, không tăng tiền. |
| [P03.07](TASKS.md#task-p03-07) | Để kệ rỗng qua nhiều lượt rồi nạp 4 → không tích lượt bán khống, tối đa 160 ở giá gốc. |
| [P03.08](TASKS.md#task-p03-08) | Tắt NPC hoặc đổi pool 8→16 → tổng món bán, tồn và tiền như nhau, giỏ phải khớp khi bật. |
| [P03.09](TASKS.md#task-p03-09) | Chờ lâu mà chưa bán → mục tiêu sale chưa hoàn thành. |
| [P03.10](TASKS.md#task-p03-10) | Giữ món cuối trên kệ → không nhận rescue, sau đó thử tình huống thực sự cạn nguồn. |
| [P03.11](TASKS.md#task-p03-11) | Bỏ frame thu cuối → kho vẫn nhận đúng một lô, kệ đọc được. |
| [P03.12](TASKS.md#task-p03-12) | Reload từng bước khi còn 3 món trên kệ → không tái cấp lượt gieo hoặc trả lại món đã bán. |
| [P03.13](TASKS.md#task-p03-13) | Đã có save preview → root tách hồ sơ, nhập theo xác nhận mới đổi dữ liệu. |

## Walkthrough và hồi quy

Nhìn rõ chín, kho, kệ vơi và 40 tiền sau món đầu. Đi và chạm thật từ F00 tới sale.

So 30/60/120 FPS, NPC 0/8/16 và không FX. Đo sale đầu bằng thời gian thực. Không hạ duration để bù UI.

Theo [Visual QA](../../testing/VISUAL_QA.md) khi có hình ảnh. Chạy [hồi quy](../../testing/REGRESSION_TESTS.md), ghi build, setup, seed, lệnh, kết quả thực, ảnh đã đọc và giới hạn. Rà [nghiệm thu](ACCEPTANCE.md) trước khi đóng.
