# P11 · Kiểm thử

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

Chạy ca tương ứng với diff, thử lại từ dữ liệu sạch và kiểm cổng gốc trước khi đóng. Mã §11 chỉ phép kiểm trong bảng gốc. Khi thiếu hệ thống ở phase sau, ghi rõ phần chưa chạy và phase phải chạy lại. P14 đối chiếu toàn ma trận.

## Thiết lập

Khai báo ID tuyến và nguồn cùng graph trước, rà mở khóa tích hợp khi đủ tuyến. Kiểm tra registry nguồn, đất kín, unlock và tuyến. Content → source graph → chuỗi máy → route milestone → Galaxy.

Giữ ID cũ, preset, đơn, mẫu và mẻ P10. Thử migration có ID lạ và preset cũ sau mở tuyến.

Dựng theo [F20_FULL_FARM](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3263) · [F21_HUGE_NUMBERS](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3264) · [F22_PROTECTED_PILES](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3265) · [F40_SAVE_VERSIONS](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3269). Với fixture giai đoạn sau chỉ dùng tiền điều kiện có thể tạo hợp lệ. Tra [fixture kỹ thuật và trạng thái](../../testing/FIXTURES.md).

## Ma trận nguồn

| ID | Thao tác | Kết quả yêu cầu | Cổng gốc |
|---|---|---|---|
| [UI-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3429) | Zoom 0.6/1/2/4, pan, resize rồi chọn cùng ô | Hit đúng ID ô; panel hiện đúng đối tượng | web |
| [BUILD-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3291) | Cất công trình hợp lệ rồi đặt lại | Cùng ID/level, không hoàn hoặc trừ tiền, automation để tắt | P04/P07 |
| [LUCK-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3295) | RNG ép vào đầu/cuối từng khoảng trọng số | Đúng nhánh, bảng tổng 10.000, không khoảng trống/chồng | P06 |
| [INV-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3287) | Khóa mẫu rồi bật mọi automation | Mẫu vẫn ở vị trí bảo vệ, không bán/ép/giao | P06/P11 |
| [MACH-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3301) | Đổi recipe khi mẻ đang chạy | Mẻ cũ hoàn tất theo snapshot; chỉ mẻ sau đổi | P07 |
| [INV-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3286) | Mua/tạo/chuyển/bán/giao trong một log | Theo SKU: nguồn+số đầu=số cuối+tiêu+hàng ra; recipe có ledger input/output riêng | P03/P07/P08 |
| [EXP-06](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3319) | Nhận đơn, nâng năng suất rồi giao | Quota/thưởng giữ nguyên, ETA có thể giảm | P08/P09 |
| [EXP-14](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3327) | Hoàn 5 chuyến thường, chưa làm đơn mốc | Tuyến kế vẫn khóa; thẻ chỉ rõ đơn mốc còn thiếu | P09/P11 |
| [EXP-15](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3328) | Galaxy nâng bậc rồi chọn tuyến cũ | Quota đơn đang chạy không đổi; tuyến cũ vẫn chơi được | P11 |
| [PROG-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3307) | Bán/chia lại hàng đã thu | Không tăng mastery vụ | P09 |
| [PROG-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3306) | Chi tiêu lớn, hoàn tiền, nhận quà | Rank doanh thu không giảm; quà/refund không làm rank tăng | P09 |
| [NUM-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3283) | Ví 10²⁴, trừ 1 rồi export/import | Còn đúng 10²⁴−1 | P01/P09 |
| [NUM-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3284) | Mua 10/100/Max cấp so với mua từng cấp | Tổng giá, level và tiền dư bằng nhau | P09 |
| [UI-05](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3432) | Mở export ở 360 px, qty 10²¹ và tên dài | Không tràn ngang, đầy đủ CTA, xem được số nguyên đầy đủ | web |
| [UI-08](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3435) | Kệ trống/máy thiếu hàng/kho đầy/xe chưa về | Mỗi trạng thái có lý do và một action sửa được | web |
| [SAVE-06](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3357) | Migration mọi schema đã phát hành | Dữ liệu kinh tế/ID giữ đúng, backup trước migration | P14 |
| [OFF-10](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3351) | Mutation pile lớn sau nhiều ngày | Tất cả qty được bảo vệ; record exact không bịa cân từng món | P10/P11 |
| [VIEW-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3438) | Spawn/destroy NPC/particles liên tục 30 phút | Không tăng đối tượng sống vô hạn; ngân sách render giữ giới hạn | web |
| [NUM-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3285) | Đi qua mọi mốc yield và sau level 1.000 | Yield tăng đơn điệu, đúng mốc neo, không 0/NaN | P09/P11 |

## Thử phản chứng

| Task | Thay điều kiện và kiểm kết quả |
|---|---|
| [P11.01](TASKS.md#task-p11-01) | Lấp 36 ô rồi đổi bố trí → vẫn tương tác được mọi công trình. |
| [P11.02](TASKS.md#task-p11-02) | Nâng tuần tự 6→7→8→9 khi đất kín → quầy không lấn ô, còn hàng và chính sách. |
| [P11.03](TASKS.md#task-p11-03) | Không trúng hạt hiếm → vẫn mở được hai giống cuối bằng điều kiện chuẩn. So thêm hạn mức §5.4 cho cả 17 giống, từng giống Legendary, Mythic, Secret được chọn có 1 gói. |
| [P11.04](TASKS.md#task-p11-04) | Ép ba kết quả muộn tại biên nguồn thích hợp → đúng protection và Collection. |
| [P11.05](TASKS.md#task-p11-05) | Đổi trái cây sẵn có giữa mẻ kem → output không đổi theo kho mới. |
| [P11.06](TASKS.md#task-p11-06) | Chỉ có sữa dê với recipe yêu cầu sữa bò → không tự thay SKU. |
| [P11.07](TASKS.md#task-p11-07) | Áp preset cũ khi có đơn mới và mẫu khóa → revalidate, không tiêu khóa hoặc đổi quota. |
| [P11.08](TASKS.md#task-p11-08) | Đủ 5 chuyến nhưng chưa xong đơn mốc → không mở tắt tuyến kế. |
| [P11.09](TASKS.md#task-p11-09) | Tăng bậc Galaxy nhiều lần rồi về tuyến cũ → vẫn chơi được, quota cũ giữ. |
| [P11.10](TASKS.md#task-p11-10) | Mở skin ở ngưỡng mastery → không ép roll hiếm cho vụ sau. |
| [P11.11](TASKS.md#task-p11-11) | So 10²⁴−1 với 10²⁴ và ×1000 → đúng ranh giới bậc. |
| [P11.12](TASKS.md#task-p11-12) | Hai ví rút gọn giống nhau lệch 1 → tooltip và giao dịch vẫn phân biệt. |
| [P11.13](TASKS.md#task-p11-13) | Đổi giữa ba preset với cùng input → thấy đánh đổi rate và nơi nghẽn. |
| [P11.14](TASKS.md#task-p11-14) | Gặp ID lạ trong save P10 → giữ bản gốc, không xóa đơn hoặc mẻ. |
| [P11.15](TASKS.md#task-p11-15) | Tăng qty 1.000→10²¹ cùng bố cục → số sprite không tăng theo qty. |

## Walkthrough và hồi quy

Đi hết farm 36 ô. Phân biệt ba chiến lược, tooltip số chính xác và lối quay tuyến cũ.

So số sprite 1.000 và 10²¹, profile Buy Max và offline. Không bỏ loài, công thức hoặc đường mở để đạt FPS.

Theo [Visual QA](../../testing/VISUAL_QA.md) khi có hình ảnh. Chạy [hồi quy](../../testing/REGRESSION_TESTS.md), ghi build, setup, seed, lệnh, kết quả thực, ảnh đã đọc và giới hạn. Rà [nghiệm thu](ACCEPTANCE.md) trước khi đóng.
