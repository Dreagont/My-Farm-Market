# P01 · Test plan

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

## Setup

Kiểm tra bootstrap P00 và chiều import. JSON/clock/intent → validate → reducer/RNG → ledger → CAS → selector.

Tách schema/content/revision/epoch. Làm hỏng current, backup, quota và tab cũ. Chỉ báo bền sau complete.

Dùng [F00_NEW](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2770) · [F21_HUGE_NUMBERS](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2777) · [F40_SAVE_VERSIONS](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2782) · [F41_SAVE_FAULTS](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2783); nếu chưa có fixture thực thi thì dựng qua builder hợp lệ và ghi rõ. Fixture trong đặc tả chưa phải test đã chạy.

## Required cases

| ID | Hợp đồng nguồn | Cổng nguồn |
|---|---|---|
| [NUM-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2798) |  Ví 10²⁴, trừ 1 rồi export/import  /  Còn đúng 10²⁴−1  /  P01/P09  | P01 · P09 |
| [WEB-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2946) |  NewGame → gieo → thu → kệ → sale → reload  /  Tiếp tục cùng save, đúng qty/tiền và objective  | — |
| [SIM-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2794) |  Advance một lần vs nhiều chunk đến cùng timestamp  /  State kinh tế giống nhau; không trả thưởng lại ở biên  /  P01/P10  | P01 · P10 |
| [SIM-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2793) |  Cùng seed/commands, render 30/60/120 FPS  /  Ví, hàng, đơn, record và RNG giống nhau  /  P01, mọi lần sửa scheduler  | P01 |
| [CMD-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2796) |  Gửi lặp cùng commandId sau receipt  /  Không thay state lần hai; trả kết quả đã áp dụng  /  P01  | P01 |
| [CMD-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2797) |  Hai command revision cũ cùng tiêu một số dư  /  Chỉ giao dịch hợp lệ đầu tiên thành công  /  P01  | P01 |
| [INV-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2801) |  Mua/tạo/chuyển/bán/giao trong một log  /  Theo SKU: nguồn+số đầu=số cuối+tiêu+hàng ra; recipe có ledger input/output riêng  /  P03/P07/P08  | P03 · P07 · P08 |
| [SAVE-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2873) |  Inject fail trước/sau transaction quan trọng  /  Nhận state trước hoặc sau trọn vẹn; không ví mới+đơn cũ  /  P01/P08  | P01 · P08 |
| [SAVE-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2871) |  Hai tab cùng mở farm  /  Một writer; tab kia chỉ xem, revision cũ không ghi đè  /  P01  | P01 |
| [SAVE-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2872) |  Tab writer bị đóng khi tab khác chờ  /  Quyền ghi chuyển theo lease/lock; đọc state mới trước lệnh  /  P01  | P01 |
| [SAVE-04](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2874) |  Import JSON lỗi/số âm/ID lạ/quá lớn  /  Save cũ giữ nguyên; lỗi nói rõ nhóm vấn đề  /  P01  | P01 |
| [SAVE-05](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2875) |  Import schema mới hơn app  /  Từ chối sửa; cho xuất/giữ bản gốc; không reset  /  P01/P14  | P01 · P14 |
| [WEB-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2947) |  Xuất save → chơi thêm → import bản trước có preview  /  Dữ liệu thay sau xác nhận; backup bản mới còn theo policy  | — |
| [SAVE-07](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2877) |  Current hỏng, backup hợp lệ  /  Cho preview khôi phục và giữ bản lỗi để xuất  /  P01/P14  | P01 · P14 |
| [SAVE-08](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2878) |  Quota lưu hết hoặc quyền ghi mất  /  Lỗi nhìn thấy, không báo đã lưu; có đường xuất save  /  P01  | P01 |
| [SAVE-09](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2879) |  Export/import số 10²⁴+đơn+sample+RNG  /  Round-trip khớp các trường authoritative  /  P01/P14  | P01 · P14 |
| [WEB-04](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2948) |  Hai tab mở, bấm mua ở tab chỉ xem  /  Không ghi; nhận quyền sau đúng quy trình rồi mua được  | — |
| [SIM-MAP-01](../../testing/V3_TEST_CASES.md#L66) |  F53, cùng seed/commands/mode trong 120 giây  /  Ba nhánh view home/market/ranch và một nhánh đổi map  /  EconomicProjection bằng tuyệt đối; event order không phụ thuộc map iteration/mount order  /  P01 P17 P18  | P01 · P17 · P18 |
| [SIM-MAP-02](../../testing/V3_TEST_CASES.md#L67) |  Cùng timeline 600 giây và command timestamps  /  Render 30/60/120 FPS, thêm frame jitter  /  Qty/coin/RP/work/RNG/remainders bằng nhau; không dùng delta frame cho economic update  /  P01 P02 P18  | P01 · P02 · P18 |
| [SIM-MAP-03](../../testing/V3_TEST_CASES.md#L68) |  F53, cùng commands/mode  /  Chạy headless và renderer đầy đủ  /  EconomicProjection bằng nhau; NPC không đi tới quầy cũng không hủy transaction  /  P01 P17 P18  | P01 · P17 · P18 |

## Counterfactuals

| Task | Thay điều kiện và so kết quả |
|---|---|
| [P01.01](TASKS.md#task-p01-01) | Đổi ví thành 10²⁴+1 → codec giữ đúng chữ số cuối sau trừ 1. |
| [P01.02](TASKS.md#task-p01-02) | Khởi tạo rồi reload → đúng 1 plot owned, 1 quyền gieo, 0 tiền; không hiện market/ranch. |
| [P01.03](TASKS.md#task-p01-03) | Chia đôi đoạn tại deadline → không lặp event đúng biên. |
| [P01.04](TASKS.md#task-p01-04) | Tăng 100 particle → cursor RNG gameplay không đổi. |
| [P01.05](TASKS.md#task-p01-05) | Gửi lại cùng commandId rồi hai lệnh khác cùng revision → không tiêu hai lần. |
| [P01.06](TASKS.md#task-p01-06) | Đổi hàng từ free sang reserved → available giảm, tổng sở hữu và tiền giữ. |
| [P01.07](TASKS.md#task-p01-07) | Abort sau write trước complete → reload không thấy nửa giao dịch. |
| [P01.08](TASKS.md#task-p01-08) | Cắt nguồn sau lệnh critical trước mốc 10 s → current hoặc backup nguyên vẹn. |
| [P01.09](TASKS.md#task-p01-09) | Đánh thức writer cũ sau đổi epoch → CAS cũ bị từ chối. |
| [P01.10](TASKS.md#task-p01-10) | Nhập schema tương lai sau preview → main và backup giữ nguyên. |
| [P01.11](TASKS.md#task-p01-11) | Làm hỏng cả hai bản → cho xuất bản lỗi, không tự NewGame. |
| [P01.12](TASKS.md#task-p01-12) | Rút quota lúc lưu → không báo Saved, vẫn có hành động phục hồi. |
| [P01.13](TASKS.md#task-p01-13) | Replay lại seed với bước đồng hồ khác → state và RNG khớp. |
| [P01.14](TASKS.md#task-p01-14) | Mở title từ tab chỉ đọc → không có đường ghi đè save. |

## Regression and recording

Title, khôi phục và preview import phải có đường quay lại. Thử tab read-only, cảnh báo lưu và tên farm dạng text.

Đo replay chia đoạn, số bản ghi, không lặp qua từng món hoặc ghi DB mỗi frame.

Giữ build/schema/content/seed/timeline; so toàn bộ authoritative state, không chỉ số ví. Lưu lỗi, ảnh đã mở, kết quả đã chạy và phần chưa kiểm; xem [V3 matrix](../../testing/V3_TEST_MATRIX.md).
