# Kiểm thử trên bản web chạy thật

Dùng [§11.9](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3420-L3440) và [ma trận thiết bị](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3442-L3455). P00.05 tạo runner và ghi lệnh thật trong repo. P00.09 đưa smoke vào CI. Chạy build với đúng base, tạo profile biệt lập và ghi build, engine, phiên bản, viewport cùng cách nhập. Lưu ảnh, trace lỗi và request thất bại. Chỉ dùng adapter điều khiển trong ca phục hồi có ghi rõ. Kết luận luồng người chơi từ điều khiển thật.

| ID và mốc áp dụng | Kiểm thử và bằng chứng |
|---|---|
| [WEB-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3424) P00, P03, P14 | Mở root, refresh, preview và tài nguyên tải muộn dưới `/My-Farm-Market/`. So build ID và log mạng. P00 giữ demo gốc, P03 đổi root sau gate và tách database preview |
| [WEB-02](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3425) P03 | Farm trắng dùng nút gieo/thu/bày rồi sale. Reload sau từng bước, kiểm lượng còn, biên lai, mục tiêu và quyền gieo |
| [WEB-03](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3426) · [WEB-04](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3427) P01 trở đi | Xuất, chơi thêm, xem preview import, hủy rồi xác nhận. So backup. Mở hai tab cùng hồ sơ, đảm bảo tab chỉ xem không ghi, chuyển quyền phải đọc lại revision |
| [UI-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3428) · [UI-02](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3429) P02 | Tap, kéo, pinch, nhả hết rồi tap lại. Pan và resize ở zoom 0,6/1/2/4. Kiểm plot ID, số command thật và lựa chọn sau resize |
| [UI-03](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3430) · [UI-04](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3431) P02 trở đi | Focus input, giữ W/E/Space. Tab tới dialog, Enter một lần, Esc, xác nhận focus quay đúng chỗ và world không nhận phím hay click xuyên |
| [UI-05](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3432) · [UI-06](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3433) P08–P11, hoặc sớm hơn khi có danh sách | 360 px, lượng 10²¹, tên dài, xem đủ số và CTA. Cuộn kho dài, xác minh camera đứng yên, lọc và quay lại đúng mục |
| [UI-07](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3434) · [UI-08](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3435) P05–P13 | Giảm motion và mute khi Rush/Mega/kỷ lục. Tạo kệ trống, máy thiếu, kho đầy và xe bận. Bấm từng nút gỡ lỗi tới đúng nguồn rồi kiểm state tiếp tục |
| [AUDIO-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3436) P13 | Trước và sau lần chạm đầu, ẩn và mở tab khi có máy và sự kiện. Nghe thật theo [Audio](../design/AUDIO.md) |
| [VIEW-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3437) · [VIEW-02](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3438) P02, P13–P14 | Làm mất WebGL context, khôi phục không tạo farm mới. Chạy lặp tạo/hủy NPC và particle 30 phút, ghi lượng sống theo [Performance](PERFORMANCE.md) |

Ưu tiên tự động hóa WEB-01..04 và UI-01..06 khi ổn định. Với nhiệm vụ chưa mở đủ hệ thống, ghi phần chưa thể chạy. Không gọi emulation là điện thoại thật hoặc gọi thử local là bằng chứng live.
