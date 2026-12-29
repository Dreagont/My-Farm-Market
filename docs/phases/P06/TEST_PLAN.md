# P06 · Test plan

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.1](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

## Setup

Kiểm tra chu kỳ, RNG và lock trước mọi đường tiêu. Roll → tách candidate → protect → pile/record. Hai nơi cấp táo dùng cùng grant.

Lưu sample và cursor trước FX. So reload trước và sau cấp, chạm biên kỳ và gộp pile có record.

Dùng [F01_EARLY_STORE](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2771) · [F22_PROTECTED_PILES](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2778) · [F56_SEED_BOOK](../../testing/V3_TEST_CASES.md#L106); nếu chưa có fixture thực thi thì dựng qua builder hợp lệ và ghi rõ. Fixture trong đặc tả chưa phải test đã chạy.

## Required cases

| ID | Hợp đồng nguồn | Cổng nguồn |
|---|---|---|
| [LUCK-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2810) |  RNG ép vào đầu/cuối từng khoảng trọng số  /  Đúng nhánh, bảng tổng 10.000, không khoảng trống/chồng  /  P06  | P06 |
| [FARM-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2807) |  Manual Harvest và Harvester cùng cycleId  /  Một lô, một lần Lucky, một lượt mastery  /  P03/P07  | P03 · P07 |
| [FARM-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2809) |  Golden tutorial sau ô sản xuất thứ hai, reload trước/sau claim  /  Một mẫu thay một món thường; grant chỉ một lần  /  P06  | P06 |
| [FARM-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2808) |  Chia stack/chuyển kho nhiều lần sau thu  /  Không thêm roll hoặc mẫu mới  /  P06  | P06 |
| [INV-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2801) |  Mua/tạo/chuyển/bán/giao trong một log  /  Theo SKU: nguồn+số đầu=số cuối+tiêu+hàng ra; recipe có ledger input/output riêng  /  P03/P07/P08  | P03 · P07 · P08 |
| [INV-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2802) |  Khóa mẫu rồi bật mọi automation  /  Mẫu vẫn ở vị trí bảo vệ, không bán/ép/giao  /  P06/P11  | P06 · P11 |
| [OFF-10](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2870) |  Mutation pile lớn sau nhiều ngày  /  Tất cả qty được bảo vệ; record exact không bịa cân từng món  /  P10/P11  | P10 · P11 |
| [CMD-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2797) |  Hai command revision cũ cùng tiêu một số dư  /  Chỉ giao dịch hợp lệ đầu tiên thành công  /  P01  | P01 |
| [CMD-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2796) |  Gửi lặp cùng commandId sau receipt  /  Không thay state lần hai; trả kết quả đã áp dụng  /  P01  | P01 |
| [UI-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2950) |  Zoom 0.5/1/2/4, pan, resize rồi chọn cùng ô  /  Hit đúng ID ô; panel hiện đúng đối tượng  | — |
| [LUCK-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2811) |  Đổi chế độ full/reduced-quality  /  Distribution và state kinh tế không đổi  /  P06/P13  | P06 · P13 |
| [MEGA-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2819) |  Resolve bán lặp/Resolve trưng bày sau đã bán  /  Chỉ một kết quả sở hữu cuối  /  P05/P06  | P05 · P06 |
| [CHEST-03](../../testing/V3_TEST_CASES.md#L113) |  Exhaust each interval, empty pool, gated Galaxy, missed Truck, expiration, Lucky, event, Planter at zero  /  One genuine copy per valid opening, no reroll or direct sale, feed budget intact, no mastery windfall  /  P04/P06/P07/P08/P09/P11/P12  | P04 · P06 · P07 · P08 · P09 · P11 · P12 |
| [MAP-06](../../testing/V3_TEST_CASES.md#L33) |  Vụ chín đã snapshot mutation table; chưa Harvest  /  Nhận notification, switch, đổi weather, thu rồi quay lại  /  Cùng table/cycle/draw; deep link tới đúng source; mở panel không reroll; protected sample không tự bán  /  P06 P17 P18  | P06 · P17 · P18 |

## Counterfactuals

| Task | Thay điều kiện và so kết quả |
|---|---|
| [P06.01](TASKS.md#task-p06-01) | Ép mẫu ở hai phía mọi ranh giới nửa mở → đúng một nhánh, bảng thật giữ nguyên. |
| [P06.02](TASKS.md#task-p06-02) | Reload sát lần Golden và thu lại → một grant thay roll thường. |
| [P06.03](TASKS.md#task-p06-03) | Ép nhánh Giant cùng mutation → tối đa một candidate. |
| [P06.04](TASKS.md#task-p06-04) | Ép mẫu trên yield 1 → ordinary 0, sample 1. |
| [P06.05](TASKS.md#task-p06-05) | Tách lô rồi nhập lại → không nhân bonus hay sinh hạt mới. |
| [P06.06](TASKS.md#task-p06-06) | Khóa mẫu duy nhất và chạy mọi consumer → không nguồn tự động nào lấy được. |
| [P06.07](TASKS.md#task-p06-07) | Đổi mẫu trưng bày → không clone bản cũ và không mất kỷ lục. |
| [P06.08](TASKS.md#task-p06-08) | Gộp pile lớn có record và lock riêng → giữ cả hai cùng tổng qty. |
| [P06.09](TASKS.md#task-p06-09) | Reload giữa kỳ sau mua → giữ nguyên ba offer và stock đã trừ. |
| [P06.10](TASKS.md#task-p06-10) | Nhận táo tại shop rồi thử lại trên xe → chung grant, không phát lần hai. |
| [P06.11](TASKS.md#task-p06-11) | Cho xe đỗ sát đường đi → không sửa walkability hoặc nhầm chức năng xe. |
| [P06.12](TASKS.md#task-p06-12) | Tắt FX trước lúc thu rồi reload → giữ mẫu, record, cursor và thông báo quan trọng. |

## Regression and recording

Đọc nguồn mẫu, cân nặng, khóa, xác nhận bán. Phân biệt ba loại xe bằng hình dạng.

So số object theo loại và lượng. Không gộp mất lock hoặc sửa phân phối production để tạo kết quả thử.

Giữ build/schema/content/seed/timeline; so toàn bộ authoritative state, không chỉ số ví. Lưu lỗi, ảnh đã mở, kết quả đã chạy và phần chưa kiểm; xem [V3 matrix](../../testing/V3_TEST_MATRIX.md).
