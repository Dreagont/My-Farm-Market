# P07 · Test plan

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.1](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

## Setup

Dựng chuỗi 5 ô §10/P07, chạy lại F10 ở P09. Kiểm tra reserve, pending, order tutorial. Apple → giữ 3 → start trừ 3 → 1 juice → kệ → sale. Tranh nguồn với máy thứ hai.

Lưu recipe snapshot, feed, ngân sách và output chờ. Ngắt lúc kho đầy, dời máy và reload hai lần. Planter never purchases. Preserve feed reserve and budget only.

Dùng [F01_EARLY_STORE](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2771) · [F22_PROTECTED_PILES](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2778) · [F56_SEED_BOOK](../../testing/V3_TEST_CASES.md#L106); nếu chưa có fixture thực thi thì dựng qua builder hợp lệ và ghi rõ. Fixture trong đặc tả chưa phải test đã chạy.

## Required cases

| ID | Hợp đồng nguồn | Cổng nguồn |
|---|---|---|
| [INV-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2801) |  Mua/tạo/chuyển/bán/giao trong một log  /  Theo SKU: nguồn+số đầu=số cuối+tiêu+hàng ra; recipe có ledger input/output riêng  /  P03/P07/P08  | P03 · P07 · P08 |
| [SIM-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2794) |  Advance một lần vs nhiều chunk đến cùng timestamp  /  State kinh tế giống nhau; không trả thưởng lại ở biên  /  P01/P10  | P01 · P10 |
| [UI-08](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2956) |  Kệ trống/máy thiếu hàng/kho đầy/xe chưa về  /  Mỗi trạng thái có lý do và một action sửa được  | — |
| [MACH-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2815) |  Máy ép bắt đầu 3 táo → 1 nước, dời giữa mẻ  /  Đầu vào chỉ trừ một lần; đầu ra đúng một  /  P07  | P07 |
| [MACH-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2816) |  Đổi recipe khi mẻ đang chạy  /  Mẻ cũ hoàn tất theo snapshot; chỉ mẻ sau đổi  /  P07  | P07 |
| [INV-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2803) |  Đầu ra đầy kho rồi giải phóng chỗ  /  Hàng chờ được nhận đúng một lần; không mất qty  /  P07  | P07 |
| [OFF-05](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2865) |  Feed auto-buy có budget, vắng 7 ngày  /  Chi không vượt ngân sách đã đặt; dừng đúng khi không đủ  /  P10  | P10 |
| [FARM-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2807) |  Manual Harvest và Harvester cùng cycleId  /  Một lô, một lần Lucky, một lượt mastery  /  P03/P07  | P03 · P07 |
| [INV-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2802) |  Khóa mẫu rồi bật mọi automation  /  Mẫu vẫn ở vị trí bảo vệ, không bán/ép/giao  /  P06/P11  | P06 · P11 |
| [BUILD-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2804) |  Cất máy đang chạy/ruộng có vụ/pending  /  Từ chối, giữ nguyên vật phẩm, progress và vị trí  /  P04/P07  | P04 · P07 |
| [BUILD-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2806) |  Cất công trình hợp lệ rồi đặt lại  /  Cùng ID/level, không hoàn hoặc trừ tiền, automation để tắt  /  P04/P07  | P04 · P07 |
| [CHEST-03](../../testing/V3_TEST_CASES.md#L113) |  Exhaust each interval, empty pool, gated Galaxy, missed Truck, expiration, Lucky, event, Planter at zero  /  One genuine copy per valid opening, no reroll or direct sale, feed budget intact, no mastery windfall  /  P04/P06/P07/P08/P09/P11/P12  | P04 · P06 · P07 · P08 · P09 · P11 · P12 |
| [CHEST-05](../../testing/V3_TEST_CASES.md#L115) |  Zero funds, 1,000 duplicate outcomes, no favorable bonuses, no-spend control, first 1/5/10/15/30 min  /  Earn discovery, sell 3 then 6 distinct SKUs. Withhold last sale to block diversity. Verify all other gates separately  /  P07/P17/P18/P14  | P07 · P17 · P18 · P14 |
| [MAP-04](../../testing/V3_TEST_CASES.md#L31) |  Máy đã tiêu 3 apple, output 1 juice, 30 giây work; kho đầy  /  Switch ở giây 15, complete rồi unload/reload map  /  Cùng batch ID/progress; apple không bị trừ lần hai; chỉ 1 juice pending; chỉ nguồn đó dừng  /  P07 P17 P18  | P07 · P17 · P18 |
| [LOG-01](../../testing/V3_TEST_CASES.md#L80) |  120 apple từ home, reserve 20 cho market, export 25%, quota còn 10  /  Router trong cả ba active views; consumer xuyên map  /  reserve 20 + escrow 10 + free/shelf 90 = 120; mỗi món một physical owner; không copy inventory theo map  /  P07 P17 P18  | P07 · P17 · P18 |
| [LOG-03](../../testing/V3_TEST_CASES.md#L82) |  Ranch tạo milk tại t 10; cheese machine đủ input khác và policy bật  /  Advance qua t 10 khi xem từng map; pause truck animation  /  Milk đổi location tại t 10, không internal travel delay; recipe tiêu một lần; export cooldown giữ riêng  /  P07 P17 P18  | P07 · P17 · P18 |

## Counterfactuals

| Task | Thay điều kiện và so kết quả |
|---|---|
| [P07.01](TASKS.md#task-p07-01) | Giao 7 rồi đủ 8 carrot trước khi có Export → chỉ đủ 8 mới nhận kit một lần. |
| [P07.02](TASKS.md#task-p07-02) | Cắt feed giữa hai chu kỳ rồi thêm lại → không chết hoặc sản xuất miễn phí. |
| [P07.03](TASKS.md#task-p07-03) | Dùng hết starter feed → còn đường mua lại, không tự cấp bộ mới. |
| [P07.04](TASKS.md#task-p07-04) | Đổi recipe giữa mẻ và dời máy → 3 táo đã trừ chỉ ra 1 juice. |
| [P07.05](TASKS.md#task-p07-05) | Hai máy cùng đòi 3 táo cuối → chỉ một máy nhận đủ nguyên liệu. |
| [P07.06](TASKS.md#task-p07-06) | Kho đầy lúc máy xong, reload rồi giải phóng 1 chỗ → nhận đúng một juice. |
| [P07.07](TASKS.md#task-p07-07) | Tắt giữa vụ rồi bật lại → không hồi tố hoặc tạo duration 0. |
| [P07.08](TASKS.md#task-p07-08) | Lock selected type or fill output. No fallback, spending, chest roll or progress. Unlock and retry. |
| [P07.09](TASKS.md#task-p07-09) | Thu tay trùng deadline auto → một cycleId chỉ ra một lần hàng. |
| [P07.10](TASKS.md#task-p07-10) | Chỉ còn 3 táo giữ cho máy và mẫu khóa → kệ trống, máy vẫn có quyền dùng phần giữ. |
| [P07.11](TASKS.md#task-p07-11) | Hai chuồng tranh feed sát mức giữ → đúng ưu tiên, không ăn vào dự trữ. |
| [P07.12](TASKS.md#task-p07-12) | Chọn ô chín và chưa chín → chỉ ô hợp lệ thay đổi, có kết quả riêng. |
| [P07.13](TASKS.md#task-p07-13) | Tắt công cụ rồi làm đầy kho → UI phân biệt Off và Blocked, mở đúng nơi sửa. |
| [P07.14](TASKS.md#task-p07-14) | Bán táo trước hướng dẫn rồi reload → còn đường trồng lại, không nhận grant lặp. |
| [P07.15](TASKS.md#task-p07-15) | Khóa toàn bộ input → actual giảm dù capacity lý thuyết giữ nguyên. |
| [P07.16](TASKS.md#task-p07-16) | Cùng output nhưng kệ là nút thắt → gợi ý đổi theo bottleneck, không spam tăng yield. |

## Regression and recording

Phân biệt máy thiếu input, bị chặn và tắt. Từ cảnh báo phải tới được nơi sửa. Chơi chuỗi 5 ô.

Đo throughput thực và tiềm năng tách biệt. Không polling từng món, không cấp đầu vào dự phòng giả.

Giữ build/schema/content/seed/timeline; so toàn bộ authoritative state, không chỉ số ví. Lưu lỗi, ảnh đã mở, kết quả đã chạy và phần chưa kiểm; xem [V3 matrix](../../testing/V3_TEST_MATRIX.md).
