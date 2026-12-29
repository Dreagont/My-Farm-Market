# P11 · Test plan

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.1](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

## Setup

First implement catalog/source rules and locked previews, using declared legal fixtures for component tests. Then P11.02 starts from legitimately reached Stage 3 / Tier 6, earns route 4, upgrades the store and verifies routes 4–10 in normal progression. Component gates do not claim a completed campaign.

Giữ ID cũ, preset, đơn, mẫu và mẻ P10. Thử migration có ID lạ và preset cũ sau mở tuyến.

Dùng [F20_FULL_FARM](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2776) · [F21_HUGE_NUMBERS](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2777) · [F22_PROTECTED_PILES](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2778) · [F40_SAVE_VERSIONS](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2782) · [F56_SEED_BOOK](../../testing/V3_TEST_CASES.md#L106); nếu chưa có fixture thực thi thì dựng qua builder hợp lệ và ghi rõ. Fixture trong đặc tả chưa phải test đã chạy.

## Required cases

| ID | Hợp đồng nguồn | Cổng nguồn |
|---|---|---|
| [UI-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2950) |  Zoom 0.5/1/2/4, pan, resize rồi chọn cùng ô  /  Hit đúng ID ô; panel hiện đúng đối tượng  | — |
| [BUILD-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2806) |  Cất công trình hợp lệ rồi đặt lại  /  Cùng ID/level, không hoàn hoặc trừ tiền, automation để tắt  /  P04/P07  | P04 · P07 |
| [LUCK-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2810) |  RNG ép vào đầu/cuối từng khoảng trọng số  /  Đúng nhánh, bảng tổng 10.000, không khoảng trống/chồng  /  P06  | P06 |
| [INV-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2802) |  Khóa mẫu rồi bật mọi automation  /  Mẫu vẫn ở vị trí bảo vệ, không bán/ép/giao  /  P06/P11  | P06 · P11 |
| [MACH-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2816) |  Đổi recipe khi mẻ đang chạy  /  Mẻ cũ hoàn tất theo snapshot; chỉ mẻ sau đổi  /  P07  | P07 |
| [INV-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2801) |  Mua/tạo/chuyển/bán/giao trong một log  /  Theo SKU: nguồn+số đầu=số cuối+tiêu+hàng ra; recipe có ledger input/output riêng  /  P03/P07/P08  | P03 · P07 · P08 |
| [EXP-06](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2836) |  Nhận đơn, nâng năng suất rồi giao  /  Quota/thưởng giữ nguyên, ETA có thể giảm  /  P08/P09  | P08 · P09 |
| [EXP-14](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2844) |  Hoàn 5 chuyến thường, chưa làm đơn mốc  /  Tuyến kế vẫn khóa; thẻ chỉ rõ đơn mốc còn thiếu  /  P09/P11  | P09 · P11 |
| [EXP-15](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2845) |  Galaxy nâng bậc rồi chọn tuyến cũ  /  Quota đơn đang chạy không đổi; tuyến cũ vẫn chơi được  /  P11  | P11 |
| [PROG-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2822) |  Bán/chia lại hàng đã thu  /  Không tăng mastery vụ  /  P09  | P09 |
| [PROG-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2821) |  Chi tiêu lớn, hoàn tiền, nhận quà  /  Rank doanh thu không giảm; quà/refund không làm rank tăng  /  P09  | P09 |
| [NUM-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2798) |  Ví 10²⁴, trừ 1 rồi export/import  /  Còn đúng 10²⁴−1  /  P01/P09  | P01 · P09 |
| [NUM-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2799) |  Mua 10/100/Max cấp so với mua từng cấp  /  Tổng giá, level và tiền dư bằng nhau  /  P09  | P09 |
| [UI-05](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2953) |  Mở export ở 1024 × 768, qty 10²¹ và tên dài  /  Không tràn ngang, đầy đủ CTA, xem được số nguyên đầy đủ  | — |
| [UI-08](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2956) |  Kệ trống/máy thiếu hàng/kho đầy/xe chưa về  /  Mỗi trạng thái có lý do và một action sửa được  | — |
| [SAVE-06](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2876) |  Migration mọi schema đã phát hành  /  Dữ liệu kinh tế/ID giữ đúng, backup trước migration  /  P14  | P14 |
| [OFF-10](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2870) |  Mutation pile lớn sau nhiều ngày  /  Tất cả qty được bảo vệ; record exact không bịa cân từng món  /  P10/P11  | P10 · P11 |
| [VIEW-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2959) |  Spawn/destroy NPC/particles liên tục 30 phút  /  Không tăng đối tượng sống vô hạn; ngân sách render giữ giới hạn  | — |
| [NUM-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2800) |  Đi qua mọi mốc yield và sau level 1.000  /  Yield tăng đơn điệu, đúng mốc neo, không 0/NaN  /  P09/P11  | P09 · P11 |
| [CHEST-03](../../testing/V3_TEST_CASES.md#L113) |  Exhaust each interval, empty pool, gated Galaxy, missed Truck, expiration, Lucky, event, Planter at zero  /  One genuine copy per valid opening, no reroll or direct sale, feed budget intact, no mastery windfall  /  P04/P06/P07/P08/P09/P11/P12  | P04 · P06 · P07 · P08 · P09 · P11 · P12 |
| [COPY-EN-02](../../testing/V3_TEST_CASES.md#L98) |  Danh mục và màn chơi đã mở, tên dài, 10²¹, biến thể, tutorial và command bị từ chối  /  Đối chiếu key, literal, accessible name và ảnh desktop đã mở với bản tiếng Anh đã duyệt. Thử thiếu key và đổi locale trình duyệt  /  Chỉ có tiếng Anh cho UI, cây, vật phẩm, dialog, hướng dẫn, thông báo và lý do lỗi. Không lộ key hoặc placeholder. Thiếu bản dịch phải làm test thất bại, giữ số chính xác và state  /  P02 P03 P16 P08 P11 P13 P14  | P02 · P03 · P16 · P08 · P11 · P13 · P14 |

## Counterfactuals

| Task | Thay điều kiện và so kết quả |
|---|---|
| [P11.01](TASKS.md#task-p11-01) | Dùng 36 animal pens trước split → grant đủ 36 ranch plots; home ownership giữ nguyên, crop slots được giải phóng. |
| [P11.02](TASKS.md#task-p11-02) | At Stage 3 / Tier 6 with 50m but without earned route 4, Tier 7 purchase remains rejected. After the genuine route milestone, run 6→7→8→9 and route progression; no fixture unlock flag, scene event or expansion receipt substitutes for the required player achievements. |
| [P11.03](TASKS.md#task-p11-03) | Withhold all random first copies. Verify guaranteed discovery for each of 17 types after its gate, including both final crops. Reject a missing rarity weight. |
| [P11.04](TASKS.md#task-p11-04) | Ép ba kết quả muộn tại biên nguồn thích hợp → đúng protection và Collection. |
| [P11.05](TASKS.md#task-p11-05) | Đổi trái cây sẵn có giữa mẻ kem → output không đổi theo kho mới. |
| [P11.06](TASKS.md#task-p11-06) | Recipe sữa bò chỉ có sữa dê → không chạy; pig source truffle vắng → unlock/source validator báo đúng ID. |
| [P11.07](TASKS.md#task-p11-07) | Áp preset cũ khi có đơn mới và mẫu khóa → revalidate, không tiêu khóa hoặc đổi quota. |
| [P11.08](TASKS.md#task-p11-08) | Five deliveries without the route milestone must not unlock the next route. A fixture-provided Tier 9 flag must not be copied into an actual player save or count as evidence that routes 4–10 were earned. |
| [P11.09](TASKS.md#task-p11-09) | Tăng bậc Galaxy nhiều lần rồi về tuyến cũ → vẫn chơi được, quota cũ giữ. |
| [P11.10](TASKS.md#task-p11-10) | Mở skin ở ngưỡng mastery → không ép roll hiếm cho vụ sau. |
| [P11.11](TASKS.md#task-p11-11) | So 10²⁴−1 với 10²⁴ và ×1000 → đúng ranh giới bậc. |
| [P11.12](TASKS.md#task-p11-12) | Hai ví rút gọn giống nhau lệch 1 → tooltip và giao dịch vẫn phân biệt. |
| [P11.13](TASKS.md#task-p11-13) | Đổi giữa ba preset với cùng input → thấy đánh đổi rate và nơi nghẽn. |
| [P11.14](TASKS.md#task-p11-14) | Gặp ID lạ trong save P10 → giữ bản gốc, không xóa đơn hoặc mẻ. |
| [P11.15](TASKS.md#task-p11-15) | Tăng qty 1.000→10²¹ cùng bố cục → số sprite không tăng theo qty. |

## Regression and recording

Đi từng map, kiểm remote commands và 7 loài; thị trường T9 có nhiều quầy/kệ, không ép toàn bộ doanh nghiệp vào một scene.

So số sprite 1.000 và 10²¹, profile Buy Max và offline. Không bỏ loài, công thức hoặc đường mở để đạt FPS.

Giữ build/schema/content/seed/timeline; so toàn bộ authoritative state, không chỉ số ví. Lưu lỗi, ảnh đã mở, kết quả đã chạy và phần chưa kiểm; xem [V3 matrix](../../testing/V3_TEST_MATRIX.md).
