# P03 · Test plan

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.1](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

## Setup

Kiểm tra quyền gieo, kho và target. Plant → cycle → Harvest → storage → StockShelf → sale → wallet → receipt → NPC.

Giữ cycleId, quyền gieo, kệ và remainder qua reload. Thử crash sau sale. Tách DB preview và release. Preserve permanent starter and prior paid cycles across content 3.0.0 imports.

Dùng [F00_NEW](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2770) · [F01_EARLY_STORE](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2771) · [F41_SAVE_FAULTS](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2783) · [F56_SEED_BOOK](../../testing/V3_TEST_CASES.md#L106); nếu chưa có fixture thực thi thì dựng qua builder hợp lệ và ghi rõ. Fixture trong đặc tả chưa phải test đã chạy.

## Required cases

| ID | Hợp đồng nguồn | Cổng nguồn |
|---|---|---|
| [FARM-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2807) |  Manual Harvest và Harvester cùng cycleId  /  Một lô, một lần Lucky, một lượt mastery  /  P03/P07  | P03 · P07 |
| [CMD-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2796) |  Gửi lặp cùng commandId sau receipt  /  Không thay state lần hai; trả kết quả đã áp dụng  /  P01  | P01 |
| [SIM-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2793) |  Cùng seed/commands, render 30/60/120 FPS  /  Ví, hàng, đơn, record và RNG giống nhau  /  P01, mọi lần sửa scheduler  | P01 |
| [INV-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2801) |  Mua/tạo/chuyển/bán/giao trong một log  /  Theo SKU: nguồn+số đầu=số cuối+tiêu+hàng ra; recipe có ledger input/output riêng  /  P03/P07/P08  | P03 · P07 · P08 |
| [SHOP-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2813) |  Kệ có 3 món, reload sau bán 1  /  Chỉ 2 món còn; đúng tiền của 1 món đã bán  /  P03  | P03 |
| [SHOP-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2814) |  Cùng hàng và elapsed, 8 hoặc 16 NPC hiển thị  /  Doanh thu và qty bán bằng nhau  /  P03/P13  | P03 · P13 |
| [WEB-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2946) |  NewGame → gieo → thu → kệ → sale → reload  /  Tiếp tục cùng save, đúng qty/tiền và objective  | — |
| [UI-07](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2955) |  Tắt âm/giảm chuyển động rồi Rush/Mega/kỷ lục  /  Mọi thông tin và phần thưởng vẫn đủ; hình không nháy mạnh  | — |
| [SAVE-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2873) |  Inject fail trước/sau transaction quan trọng  /  Nhận state trước hoặc sau trọn vẹn; không ví mới+đơn cũ  /  P01/P08  | P01 · P08 |
| [WEB-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2945) |  Mở `/My-Farm-Market/`, refresh, mở preview và asset  /  JS/font/atlas/worker/audio không 404; không dùng base path nhầm  | — |
| [COPY-EN-02](../../testing/V3_TEST_CASES.md#L98) |  Danh mục và màn chơi đã mở, tên dài, 10²¹, biến thể, tutorial và command bị từ chối  /  Đối chiếu key, literal, accessible name và ảnh desktop đã mở với bản tiếng Anh đã duyệt. Thử thiếu key và đổi locale trình duyệt  /  Chỉ có tiếng Anh cho UI, cây, vật phẩm, dialog, hướng dẫn, thông báo và lý do lỗi. Không lộ key hoặc placeholder. Thiếu bản dịch phải làm test thất bại, giữ số chính xác và state  /  P02 P03 P16 P08 P11 P13 P14  | P02 · P03 · P16 · P08 · P11 · P13 · P14 |
| [CHEST-01](../../testing/V3_TEST_CASES.md#L111) |  F56, reload starter, skip tutorial, plant twice at zero across harvest, import both revisions  /  One permanent Carrot, no second award, no cash before sale, old paid work unaffected  /  P03/P16/P04  | P03 · P16 · P04 |
| [MAP-03](../../testing/V3_TEST_CASES.md#L30) |  Stage2 hợp lệ, shelf4 carrot, ghi unit price và retail rate từ WEB_BALANCE_V3; tắt nguồn tiếp hàng  /  Chuyển active view quanh bốn sale đầu, so nhánh không switch cùng mốc; expected timeline tính tay từ rate đã ghi  /  Đúng4 món bán và4×unitPrice coin; cùng receipt times/remainders giữa hai nhánh; không sửa tier/rate production để dựng fixture  /  P03 P17  | P03 · P17 |
| [LOG-04](../../testing/V3_TEST_CASES.md#L83) |  Shelf/warehouse rỗng, production tắt, Rush và NPC visual cao  /  Advance 5 phút online rồi switch/skip FX  /  Bán 0, retail revenue 0; không tiền từ NPC/event/truck animation; HUD nêu thiếu hàng và nguồn sửa thực  /  P03 P05 P17 P18  | P03 · P05 · P17 · P18 |

## Counterfactuals

| Task | Thay điều kiện và so kết quả |
|---|---|
| [P03.01](TASKS.md#task-p03-01) | Đặt duration bằng 0 trong fixture → validator bắt đúng carrot. |
| [P03.02](TASKS.md#task-p03-02) | Yêu cầu đổi giống khi Growing rồi hủy xác nhận → giữ cycleId và snapshot. Xác nhận hủy vụ thì mất tiến độ vụ, không yield/XP. |
| [P03.03](TASKS.md#task-p03-03) | Spam Plant, replay after reload and try an unavailable type. No second cycle, charge or unlock. |
| [P03.04](TASKS.md#task-p03-04) | So 14.999 ms và 15.000 ms khi không buff ở ba FPS → đúng một biên chín. |
| [P03.05](TASKS.md#task-p03-05) | Thu khi kho chật, tắt animation và thử lại → sản phẩm còn tại nguồn hoặc đúng một lô. |
| [P03.06](TASKS.md#task-p03-06) | Stock vượt available một món → không âm kho, không tăng tiền. |
| [P03.07](TASKS.md#task-p03-07) | Để kệ rỗng qua nhiều lượt rồi nạp 4 → không tích lượt bán khống, tối đa 160 ở giá gốc. |
| [P03.08](TASKS.md#task-p03-08) | Tắt NPC hoặc đổi pool 8→16 → tổng món bán, tồn và tiền như nhau, giỏ phải khớp khi bật. |
| [P03.09](TASKS.md#task-p03-09) | Chờ lâu mà chưa bán → mục tiêu sale chưa hoàn thành. |
| [P03.10](TASKS.md#task-p03-10) | Hide stock, cancel and reload at zero. Never award a second chest. Pending output still blocks Plant. |
| [P03.11](TASKS.md#task-p03-11) | Bỏ frame thu cuối → kho vẫn nhận đúng một lô, kệ đọc được. |
| [P03.12](TASKS.md#task-p03-12) | Reload từng bước khi còn 3 món trên kệ → không cấp lại rương hoặc trả lại món đã bán. |
| [P03.13](TASKS.md#task-p03-13) | Đã có save preview → root tách hồ sơ, nhập theo xác nhận mới đổi dữ liệu. |

## Regression and recording

Nhìn rõ chín, kho, kệ vơi và 40 tiền sau món đầu. Dùng phím và click thật từ F00 tới sale.

So 30/60/120 FPS, NPC 0/8/16 và không FX. Đo sale đầu bằng thời gian thực. Không hạ duration để bù UI.

Giữ build/schema/content/seed/timeline; so toàn bộ authoritative state, không chỉ số ví. Lưu lỗi, ảnh đã mở, kết quả đã chạy và phần chưa kiểm; xem [V3 matrix](../../testing/V3_TEST_MATRIX.md).
