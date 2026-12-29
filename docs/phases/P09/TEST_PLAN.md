# P09 · Test plan

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.1](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

## Setup

Khai báo ID tuyến và nguồn cùng graph trước, rà mở khóa tích hợp khi đủ tuyến. Kiểm tra các điểm neo và graph nguồn. Quote → mua → thay rate → ETA mới → template lặp theo cooldown.

Giữ quota cũ và lợi ích nâng cấp. Thử supply chung táo/nước, hoàn đơn và đếm sai Rank.

Dùng [F10_MIDGAME](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2775) · [F21_HUGE_NUMBERS](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2777) · [F56_SEED_BOOK](../../testing/V3_TEST_CASES.md#L106); nếu chưa có fixture thực thi thì dựng qua builder hợp lệ và ghi rõ. Fixture trong đặc tả chưa phải test đã chạy.

## Required cases

| ID | Hợp đồng nguồn | Cổng nguồn |
|---|---|---|
| [BUILD-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2805) |  Cất kho phụ khi cap mới nhỏ hơn hoặc bằng used  /  Nhỏ hơn thì từ chối; bằng thì hợp lệ, không mất hàng khóa  /  P09  | P09 |
| [NUM-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2800) |  Đi qua mọi mốc yield và sau level 1.000  /  Yield tăng đơn điệu, đúng mốc neo, không 0/NaN  /  P09/P11  | P09 · P11 |
| [MACH-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2817) |  Factory Level tăng batch nhưng đầu vào thiếu  /  Chỉ chạy lượng mẻ đủ nguyên liệu; không tạo phần thiếu  /  P09  | P09 |
| [SHOP-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2814) |  Cùng hàng và elapsed, 8 hoặc 16 NPC hiển thị  /  Doanh thu và qty bán bằng nhau  /  P03/P13  | P03 · P13 |
| [NUM-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2799) |  Mua 10/100/Max cấp so với mua từng cấp  /  Tổng giá, level và tiền dư bằng nhau  /  P09  | P09 |
| [PROG-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2822) |  Bán/chia lại hàng đã thu  /  Không tăng mastery vụ  /  P09  | P09 |
| [PROG-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2821) |  Chi tiêu lớn, hoàn tiền, nhận quà  /  Rank doanh thu không giảm; quà/refund không làm rank tăng  /  P09  | P09 |
| [EXP-06](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2836) |  Nhận đơn, nâng năng suất rồi giao  /  Quota/thưởng giữ nguyên, ETA có thể giảm  /  P08/P09  | P08 · P09 |
| [EXP-14](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2844) |  Hoàn 5 chuyến thường, chưa làm đơn mốc  /  Tuyến kế vẫn khóa; thẻ chỉ rõ đơn mốc còn thiếu  /  P09/P11  | P09 · P11 |
| [EXP-07](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2837) |  Đơn táo+nước táo dùng chung nguồn  /  ETA xét táo bị tiêu làm nước; không dùng cùng một táo hai lần  /  P09  | P09 |
| [EXP-12](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2842) |  Nhận/fill đơn kế khi xe quay đầu  /  Được gom hàng; ETA=max(đủ hàng, xe sẵn sàng)  /  P09  | P09 |
| [EXP-10](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2840) |  Một Express Ready và nguồn mới đủ đơn kế trong 30 giây; bật lặp Express  /  Mỗi chuyến mới ID, không vượt cooldown 60 giây sản xuất/chuyến  /  P09  | P09 |
| [EXP-11](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2841) |  Ready khi xe chưa về; bấm giao liên tục  /  Không giao sớm; UI giữ Ready và countdown; không mất hàng  /  P09  | P09 |
| [EXP-13](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2843) |  Tutorial dùng cooldown 0 rồi lặp  /  Chỉ lượt tutorial 0; mẫu lặp thường chịu cooldown phù hợp  /  P08/P09  | P08 · P09 |
| [RES-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2847) |  Hiệu suất offline đạt 90%, mua tiếp nhánh  /  Không vượt trần; lựa chọn công suất đúng content  /  P09  | P09 |
| [RES-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2848) |  Bật Auto Dispatch sau 3 chuyến  /  Không bị khóa thêm bởi Research chưa mua  /  P09  | P09 |
| [UI-08](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2956) |  Kệ trống/máy thiếu hàng/kho đầy/xe chưa về  /  Mỗi trạng thái có lý do và một action sửa được  | — |
| [NUM-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2798) |  Ví 10²⁴, trừ 1 rồi export/import  /  Còn đúng 10²⁴−1  /  P01/P09  | P01 · P09 |
| [INV-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2801) |  Mua/tạo/chuyển/bán/giao trong một log  /  Theo SKU: nguồn+số đầu=số cuối+tiêu+hàng ra; recipe có ledger input/output riêng  /  P03/P07/P08  | P03 · P07 · P08 |
| [EXP-08](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2838) |  Đơn thường qua 24 h; event hết hạn ở biên  /  Thường vẫn Active; event hoàn hàng theo luật đúng timestamp  /  P09/P12  | P09 · P12 |
| [CHEST-03](../../testing/V3_TEST_CASES.md#L113) |  Exhaust each interval, empty pool, gated Galaxy, missed Truck, expiration, Lucky, event, Planter at zero  /  One genuine copy per valid opening, no reroll or direct sale, feed budget intact, no mastery windfall  /  P04/P06/P07/P08/P09/P11/P12  | P04 · P06 · P07 · P08 · P09 · P11 · P12 |

## Counterfactuals

| Task | Thay điều kiện và so kết quả |
|---|---|
| [P09.01](TASKS.md#task-p09-01) | Remove a discovery path and require failure even with every sprite present. Exercise both distinct Legendary weight intervals and replay. |
| [P09.02](TASKS.md#task-p09-02) | Tạo điều kiện mở tự phụ thuộc → phát hiện vòng, không cấp free để vượt. |
| [P09.03](TASKS.md#task-p09-03) | Đo ở hai phía điểm neo 250 → không tụt yield hay sai giá trị mốc. |
| [P09.04](TASKS.md#task-p09-04) | So 1.000 và 1.100 cùng modifier → gấp đôi theo công thức số nguyên. |
| [P09.05](TASKS.md#task-p09-05) | Tăng batch mà chỉ còn đủ một mẻ → không có mẻ miễn phí. |
| [P09.06](TASKS.md#task-p09-06) | Chỉ tăng demand khi checkout nghẽn → bán không vượt trần checkout. |
| [P09.07](TASKS.md#task-p09-07) | Đặt ví thiếu 1 để mua 100 → Max và mua từng cấp cho cùng số dư. |
| [P09.08](TASKS.md#task-p09-08) | Chuyển lô qua ba kho và bán → mastery không tăng ngoài lần thu. |
| [P09.09](TASKS.md#task-p09-09) | Hoàn hàng, nhận quà rồi chi tiền → rank không đổi do ba thao tác. |
| [P09.10](TASKS.md#task-p09-10) | Tăng ví và năng suất sau nhận, đủ 5 chuyến thiếu mốc → quota giữ, tuyến kế khóa. |
| [P09.11](TASKS.md#task-p09-11) | Tắt orchard phụ khi cần táo và nước → không đếm hai lần nguồn chung. |
| [P09.12](TASKS.md#task-p09-12) | Đủ hàng sau 30 giây work khi lặp Express → không giao trước mốc 60 giây. |
| [P09.13](TASKS.md#task-p09-13) | Mua tiếp ở trần offline → không vượt 90% hay làm chu kỳ 0. |
| [P09.14](TASKS.md#task-p09-14) | Đủ 3 chuyến, chưa mua research → dùng được Dispatch cơ bản. |
| [P09.15](TASKS.md#task-p09-15) | Đổi chia xuất 0→100% → kế hoạch chỉ rõ thiếu hàng bán nếu có. |
| [P09.16](TASKS.md#task-p09-16) | Giữ rate 120/30/60, giảm chỗ trống từ 300 xuống 150 → ETA đầy từ 10 xuống 5 phút. |

## Regression and recording

Xem trước Buy Max, thời gian hoàn vốn, nguyên nhân nghẽn, công suất và kế hoạch trước khi rời.

Đo tìm Max và mức tăng object ở số lớn. Không lặp theo qty hoặc biến số rút gọn thành giá giao dịch.

Giữ build/schema/content/seed/timeline; so toàn bộ authoritative state, không chỉ số ví. Lưu lỗi, ảnh đã mở, kết quả đã chạy và phần chưa kiểm; xem [V3 matrix](../../testing/V3_TEST_MATRIX.md).
