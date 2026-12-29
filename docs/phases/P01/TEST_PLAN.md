# P01 · Kiểm thử

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

Chạy ca tương ứng với diff, thử lại từ dữ liệu sạch và kiểm cổng gốc trước khi đóng. Mã §11 chỉ phép kiểm trong bảng gốc. Khi thiếu hệ thống ở phase sau, ghi rõ phần chưa chạy và phase phải chạy lại. P14 đối chiếu toàn ma trận.

## Thiết lập

Kiểm tra bootstrap P00 và chiều import. JSON/clock/intent → validate → reducer/RNG → ledger → CAS → selector.

Tách schema/content/revision/epoch. Làm hỏng current, backup, quota và tab cũ. Chỉ báo bền sau complete.

Dựng theo [NUM_BIGINT_01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L984) · [RNG_REPLAY_01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L988) · [SAVE_EPOCH_01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L994) · [SAVE_IMPORT_01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L995) · [F00_NEW](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3257) · [F21_HUGE_NUMBERS](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3264) · [F40_SAVE_VERSIONS](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3269) · [F41_SAVE_FAULTS](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3270). Với fixture giai đoạn sau chỉ dùng tiền điều kiện có thể tạo hợp lệ. Tra [fixture kỹ thuật và trạng thái](../../testing/FIXTURES.md).

## Ma trận nguồn

| ID | Thao tác | Kết quả yêu cầu | Cổng gốc |
|---|---|---|---|
| [NUM-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3283) | Ví 10²⁴, trừ 1 rồi export/import | Còn đúng 10²⁴−1 | P01/P09 |
| [WEB-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3425) | NewGame → gieo → thu → kệ → sale → reload | Tiếp tục cùng save, đúng qty/tiền và objective | web |
| [SIM-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3279) | Advance một lần vs nhiều chunk đến cùng timestamp | State kinh tế giống nhau; không trả thưởng lại ở biên | P01/P10 |
| [SIM-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3278) | Cùng seed/commands, render 30/60/120 FPS | Ví, hàng, đơn, record và RNG giống nhau | P01, mọi lần sửa scheduler |
| [CMD-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3281) | Gửi lặp cùng commandId sau receipt | Không thay state lần hai; trả kết quả đã áp dụng | P01 |
| [CMD-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3282) | Hai command revision cũ cùng tiêu một số dư | Chỉ giao dịch hợp lệ đầu tiên thành công | P01 |
| [INV-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3286) | Mua/tạo/chuyển/bán/giao trong một log | Theo SKU: nguồn+số đầu=số cuối+tiêu+hàng ra; recipe có ledger input/output riêng | P03/P07/P08 |
| [SAVE-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3354) | Inject fail trước/sau transaction quan trọng | Nhận state trước hoặc sau trọn vẹn; không ví mới+đơn cũ | P01/P08 |
| [SAVE-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3352) | Hai tab cùng mở farm | Một writer; tab kia chỉ xem, revision cũ không ghi đè | P01 |
| [SAVE-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3353) | Tab writer bị đóng khi tab khác chờ | Quyền ghi chuyển theo lease/lock; đọc state mới trước lệnh | P01 |
| [SAVE-04](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3355) | Import JSON lỗi/số âm/ID lạ/quá lớn | Save cũ giữ nguyên; lỗi nói rõ nhóm vấn đề | P01 |
| [SAVE-05](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3356) | Import schema mới hơn app | Từ chối sửa; cho xuất/giữ bản gốc; không reset | P01/P14 |
| [WEB-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3426) | Xuất save → chơi thêm → import bản trước có preview | Dữ liệu thay sau xác nhận; backup bản mới còn theo policy | web |
| [SAVE-07](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3358) | Current hỏng, backup hợp lệ | Cho preview khôi phục và giữ bản lỗi để xuất | P01/P14 |
| [SAVE-08](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3359) | Quota lưu hết hoặc quyền ghi mất | Lỗi nhìn thấy, không báo đã lưu; có đường xuất save | P01 |
| [SAVE-09](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3360) | Export/import số 10²⁴+đơn+sample+RNG | Round-trip khớp các trường authoritative | P01/P14 |
| [WEB-04](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3427) | Hai tab mở, bấm mua ở tab chỉ xem | Không ghi; nhận quyền sau đúng quy trình rồi mua được | web |

## Thử phản chứng

| Task | Thay điều kiện và kiểm kết quả |
|---|---|
| [P01.01](TASKS.md#task-p01-01) | Đổi ví thành 10²⁴+1 → codec giữ đúng chữ số cuối sau trừ 1. |
| [P01.02](TASKS.md#task-p01-02) | Khởi tạo hai farm liên tiếp → mỗi saveId chỉ có quyền gieo của chính nó, không có tiền demo. |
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

## Walkthrough và hồi quy

Title, khôi phục và preview import phải có đường quay lại. Thử tab read-only, cảnh báo lưu và tên farm dạng text.

Đo replay chia đoạn, số bản ghi, không lặp qua từng món hoặc ghi DB mỗi frame.

Theo [Visual QA](../../testing/VISUAL_QA.md) khi có hình ảnh. Chạy [hồi quy](../../testing/REGRESSION_TESTS.md), ghi build, setup, seed, lệnh, kết quả thực, ảnh đã đọc và giới hạn. Rà [nghiệm thu](ACCEPTANCE.md) trước khi đóng.
