# P08 · Test plan

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.1](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

## Setup

Kiểm Stage 2, supermarket T4 và ba SKU đã bán. Shared available → escrow → dispatch → receipt/RP → Research. Giữ tutorial ID, chuyển milestone khỏi first 30.

Snapshot khi Accept, giữ remainder và terminal outcome. Thử cancel khi đầy, crash trước hoạt cảnh.

Dùng [F00_NEW](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2770) · [F04_FIRST_EXPORT](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2774) · [F41_SAVE_FAULTS](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2783) · [F56_SEED_BOOK](../../testing/V3_TEST_CASES.md#L106); nếu chưa có fixture thực thi thì dựng qua builder hợp lệ và ghi rõ. Fixture trong đặc tả chưa phải test đã chạy.

## Required cases

| ID | Hợp đồng nguồn | Cổng nguồn |
|---|---|---|
| [INV-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2801) |  Mua/tạo/chuyển/bán/giao trong một log  /  Theo SKU: nguồn+số đầu=số cuối+tiêu+hàng ra; recipe có ledger input/output riêng  /  P03/P07/P08  | P03 · P07 · P08 |
| [EXP-13](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2843) |  Tutorial dùng cooldown 0 rồi lặp  /  Chỉ lượt tutorial 0; mẫu lặp thường chịu cooldown phù hợp  /  P08/P09  | P08 · P09 |
| [EXP-06](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2836) |  Nhận đơn, nâng năng suất rồi giao  /  Quota/thưởng giữ nguyên, ETA có thể giảm  /  P08/P09  | P08 · P09 |
| [EXP-04](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2834) |  Hủy và giao cùng lúc lúc Ready  /  Một trạng thái cuối; hoặc hoàn hàng hoặc thưởng, không cả hai  /  P08  | P08 |
| [EXP-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2830) |  Bốn lô 1 món, export 25%  /  Đúng 1 món ký gửi nhờ phần dư;3 món còn nơi khác  /  P08  | P08 |
| [EXP-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2833) |  Chuyển tỷ lệ 0/25/50/75/100%  /  Không tạo/mất hàng, phần đã ký gửi không tự rút ngược  /  P08  | P08 |
| [EXP-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2832) | 120 táo, giữ 20 cho máy, export 25%, đơn thiếu 10  / 20 giữ máy+10 đơn+90 quầy/kho=120  /  P08  | P08 |
| [ALLOC-BLOCK-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2831) |  100 món, xuất25%, kho/kệ đầy; nhận dần75pending qua nhiều tick  /  Xe luôn25, phần thường75; không chia lại pending hoặc toàn kho free  /  P08/P10  | P08 · P10 |
| [INV-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2802) |  Khóa mẫu rồi bật mọi automation  /  Mẫu vẫn ở vị trí bảo vệ, không bán/ép/giao  /  P06/P11  | P06 · P11 |
| [EXP-09](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2839) |  Reload sau Dispatch trước hoạt cảnh  /  Tiền/RP có đúng một lần; không hồi sinh kho hợp đồng  /  P08  | P08 |
| [SAVE-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2873) |  Inject fail trước/sau transaction quan trọng  /  Nhận state trước hoặc sau trọn vẹn; không ví mới+đơn cũ  /  P01/P08  | P01 · P08 |
| [EXP-05](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2835) |  Hủy Active khi kho đầy  /  Toàn bộ hàng trở lại kho+chờ nhận;0 RP  /  P08  | P08 |
| [RES-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2846) |  Chuyến đầu xong, mua node 10 RP  /  Một research có hiệu ứng rõ, RP trừ đúng  /  P08  | P08 |
| [CMD-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2797) |  Hai command revision cũ cùng tiêu một số dư  /  Chỉ giao dịch hợp lệ đầu tiên thành công  /  P01  | P01 |
| [SIM-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2795) |  Buff hết, vụ chín, đơn đủ cùng timestamp  /  Thứ tự sự kiện đúng chương 3; kết quả ổn định  /  P05/P08/P10  | P05 · P08 · P10 |
| [CHEST-03](../../testing/V3_TEST_CASES.md#L113) |  Exhaust each interval, empty pool, gated Galaxy, missed Truck, expiration, Lucky, event, Planter at zero  /  One genuine copy per valid opening, no reroll or direct sale, feed budget intact, no mastery windfall  /  P04/P06/P07/P08/P09/P11/P12  | P04 · P06 · P07 · P08 · P09 · P11 · P12 |
| [COPY-EN-02](../../testing/V3_TEST_CASES.md#L98) |  Danh mục và màn chơi đã mở, tên dài, 10²¹, biến thể, tutorial và command bị từ chối  /  Đối chiếu key, literal, accessible name và ảnh desktop đã mở với bản tiếng Anh đã duyệt. Thử thiếu key và đổi locale trình duyệt  /  Chỉ có tiếng Anh cho UI, cây, vật phẩm, dialog, hướng dẫn, thông báo và lý do lỗi. Không lộ key hoặc placeholder. Thiếu bản dịch phải làm test thất bại, giữ số chính xác và state  /  P02 P03 P16 P08 P11 P13 P14  | P02 · P03 · P16 · P08 · P11 · P13 · P14 |
| [LOG-02](../../testing/V3_TEST_CASES.md#L81) |  A: 100 carrot, export 25%, kho/kệ đầy. B riêng: T4, Auto Stocker bật, 1 restocker nền 2 unit/s, credit 0, kho 10 carrot, source tạo 10 tại t=1 s, kệ trống, checkout/export tắt  /  A: nhận 75 pending từng phần, switch/đổi order. B: advance 1 work second để direct output và warehouse restock tranh cùng credit; tắt worker 1 s rồi bật lại 1 s  /  A: xe cũ 25, thường 75, không chia lại. B: chỉ 2 trên kệ +18 trong kho; tắt worker vẫn 2+18; bật lại thành 4+16. Không dùng credit hai lần, bypass staff, bank credit khi tắt hoặc mất hàng; đổi map không đổi kết quả  /  P08 P17 P18  | P08 · P17 · P18 |

## Counterfactuals

| Task | Thay điều kiện và so kết quả |
|---|---|
| [P08.01](TASKS.md#task-p08-01) | Tier 3+3 SKU+chờ 2 giờ → export vẫn khóa; commit Grand Opening rồi đủ SKU → mở hợp lệ. |
| [P08.02](TASKS.md#task-p08-02) | Đổi năng lực nguồn trước khi tạo thẻ → chuyến đầu theo snapshot riêng, không áp 1.000 cứng. |
| [P08.03](TASKS.md#task-p08-03) | Nâng năng suất ngay sau Accept → quota, tuyến và thưởng vẫn cố định. |
| [P08.04](TASKS.md#task-p08-04) | Hủy và giao tại cùng Ready → chỉ một trạng thái cuối. |
| [P08.05](TASKS.md#task-p08-05) | Chia lô 4 thành 1+1+1+1 ở 25% → cùng xuất 1 với remainder đúng. |
| [P08.06](TASKS.md#task-p08-06) | Giải phóng dần kho sau khi chia 100 → escrow vẫn 25, không chia lại 75. |
| [P08.07](TASKS.md#task-p08-07) | Đặt reserve sau preview → deposit từ chối lượng đã bị giữ. |
| [P08.08](TASKS.md#task-p08-08) | Ngắt sau commit trước hiệu ứng rồi Dispatch lại → không thêm RP hoặc tiền. |
| [P08.09](TASKS.md#task-p08-09) | Hủy khi kho đầy → nhận dần đủ lượng cũ, không RP. |
| [P08.10](TASKS.md#task-p08-10) | Tắt nguồn SKU cuối → không còn ETA hữu hạn, có lý do. |
| [P08.11](TASKS.md#task-p08-11) | Bấm mua hai lần với đúng 10 RP → một hiệu ứng đo được, ví RP về 0. |
| [P08.12](TASKS.md#task-p08-12) | Một món ở kho và một trên kệ → giữ quyền, chưa tính giờ. Đủ 2 cùng SKU tại một nguồn thì phát 90 giây khi hết bận. Khóa hàng sau preview không được bán hoặc tự đổi nguồn. |
| [P08.13](TASKS.md#task-p08-13) | Đã có mưa tự nhiên trước mốc → không buộc đợi hoặc tặng trùng mưa hướng dẫn. |
| [P08.14](TASKS.md#task-p08-14) | Bỏ hint và hoàn thành sớm một nhánh → quyền mở theo hành động, không softlock. |
| [P08.15](TASKS.md#task-p08-15) | Không Lucky/mutation tốt và bỏ truck → vẫn có lộ trình tới expansion 45–90 phút mục tiêu, research sau Stage 2. |
| [P08.16](TASKS.md#task-p08-16) | Lỡ xe, bán táo và trưng bày Mega → vẫn mở đường tới Research khi tải lại. |

## Regression and recording

Thấy quota, ETA, lý do rate 0, hướng phục hồi và thay đổi sau mua node. Chơi lại bỏ xe/giữ Mega.

Đo hành trình sau Grand Opening theo WEB_BALANCE_V3; first 30 kết thúc Family Farm tự động và expansion preview.

Giữ build/schema/content/seed/timeline; so toàn bộ authoritative state, không chỉ số ví. Lưu lỗi, ảnh đã mở, kết quả đã chạy và phần chưa kiểm; xem [V3 matrix](../../testing/V3_TEST_MATRIX.md).
