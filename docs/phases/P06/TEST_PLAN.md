# P06 · Kiểm thử

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

Chạy ca tương ứng với diff, thử lại từ dữ liệu sạch và kiểm cổng gốc trước khi đóng. Mã §11 chỉ phép kiểm trong bảng gốc. Khi thiếu hệ thống ở phase sau, ghi rõ phần chưa chạy và phase phải chạy lại. P14 đối chiếu toàn ma trận.

## Thiết lập

Kiểm tra chu kỳ, RNG và lock trước mọi đường tiêu. Roll → tách candidate → protect → pile/record. Hai nơi cấp táo dùng cùng grant.

Lưu sample và cursor trước FX. So reload trước và sau cấp, chạm biên kỳ và gộp pile có record.

Dựng theo [RNG_REPLAY_01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L988) · [F01_EARLY_STORE](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3258) · [F22_PROTECTED_PILES](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3265). Với fixture giai đoạn sau chỉ dùng tiền điều kiện có thể tạo hợp lệ. Tra [fixture kỹ thuật và trạng thái](../../testing/FIXTURES.md).

## Ma trận nguồn

| ID | Thao tác | Kết quả yêu cầu | Cổng gốc |
|---|---|---|---|
| [LUCK-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3295) | RNG ép vào đầu/cuối từng khoảng trọng số | Đúng nhánh, bảng tổng 10.000, không khoảng trống/chồng | P06 |
| [FARM-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3292) | Manual Harvest và Harvester cùng cycleId | Một lô, một lần Lucky, một lượt mastery | P03/P07 |
| [FARM-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3294) | Golden tutorial sau ô 3, reload trước/sau claim | Một mẫu thay một món thường; grant chỉ một lần | P06 |
| [FARM-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3293) | Chia stack/chuyển kho nhiều lần sau thu | Không thêm roll hoặc mẫu mới | P06 |
| [INV-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3286) | Mua/tạo/chuyển/bán/giao trong một log | Theo SKU: nguồn+số đầu=số cuối+tiêu+hàng ra; recipe có ledger input/output riêng | P03/P07/P08 |
| [INV-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3287) | Khóa mẫu rồi bật mọi automation | Mẫu vẫn ở vị trí bảo vệ, không bán/ép/giao | P06/P11 |
| [OFF-10](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3351) | Mutation pile lớn sau nhiều ngày | Tất cả qty được bảo vệ; record exact không bịa cân từng món | P10/P11 |
| [CMD-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3282) | Hai command revision cũ cùng tiêu một số dư | Chỉ giao dịch hợp lệ đầu tiên thành công | P01 |
| [CMD-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3281) | Gửi lặp cùng commandId sau receipt | Không thay state lần hai; trả kết quả đã áp dụng | P01 |
| [UI-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3429) | Zoom 0.6/1/2/4, pan, resize rồi chọn cùng ô | Hit đúng ID ô; panel hiện đúng đối tượng | web |
| [LUCK-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3296) | Đổi chế độ full/reduced-quality | Distribution và state kinh tế không đổi | P06/P13 |
| [MEGA-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3304) | Resolve bán lặp/Resolve trưng bày sau đã bán | Chỉ một kết quả sở hữu cuối | P05/P06 |

## Thử phản chứng

| Task | Thay điều kiện và kiểm kết quả |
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

## Walkthrough và hồi quy

Đọc nguồn mẫu, cân nặng, khóa, xác nhận bán. Phân biệt ba loại xe bằng hình dạng.

So số object theo loại và lượng. Không gộp mất lock hoặc sửa phân phối production để tạo kết quả thử.

Theo [Visual QA](../../testing/VISUAL_QA.md) khi có hình ảnh. Chạy [hồi quy](../../testing/REGRESSION_TESTS.md), ghi build, setup, seed, lệnh, kết quả thực, ảnh đã đọc và giới hạn. Rà [nghiệm thu](ACCEPTANCE.md) trước khi đóng.
