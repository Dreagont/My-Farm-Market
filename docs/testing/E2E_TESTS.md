# Kiểm thử trên bản web chạy thật

Dùng [§11.9](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.9) và [ma trận thiết bị](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.10). P00.05 tạo runner và ghi lệnh thật trong repo. P00.09 đưa smoke vào CI. Chạy build với đúng base, tạo profile biệt lập và ghi build, engine, phiên bản, viewport cùng cách nhập. Lưu ảnh, trace lỗi và request thất bại. Chỉ dùng adapter điều khiển trong ca phục hồi có ghi rõ. Kết luận luồng người chơi từ điều khiển thật.

| ID và mốc áp dụng | Kiểm thử và bằng chứng |
|---|---|
| [WEB-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.9) P00, P03, P14 | Mở root, refresh, preview và tài nguyên tải muộn dưới `/My-Farm-Market/`. So build ID và log mạng. P00 giữ demo gốc, P03 chuẩn bị preview, P16.12 đổi root sau gate và tách database preview |
| [WEB-02](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.9) P03 | Farm trắng dùng nút gieo/thu/bày rồi sale. Reload sau từng bước, kiểm lượng còn, biên lai, mục tiêu và quyền gieo |
| [WEB-03](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.9) · [WEB-04](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.9) P01 trở đi | Xuất, chơi thêm, xem preview import, hủy rồi xác nhận. So backup. Mở hai tab cùng hồ sơ, đảm bảo tab chỉ xem không ghi, chuyển quyền phải đọc lại revision |
| [UI-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.9) · [UI-02](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.9) P02 | Click, kéo nút giữa, cuộn zoom, hủy khi blur/resize rồi click lại. Pan và resize ở zoom 0,6/1/2/4. Kiểm plot ID, số command thật và lựa chọn sau resize |
| [UI-03](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.9) · [UI-04](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.9) P02 trở đi | Focus input, giữ W/E/Space. Tab tới dialog, Enter một lần, Esc, xác nhận focus quay đúng chỗ và world không nhận phím hay click xuyên |
| [UI-05](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.9) · [UI-06](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.9) P08–P11, hoặc sớm hơn khi có danh sách | 1024×768, lượng 10²¹, tên dài, xem đủ số và CTA. Cuộn kho dài, xác minh camera đứng yên, lọc và quay lại đúng mục |
| [UI-07](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.9) · [UI-08](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.9) P05–P13 | Giảm motion và mute khi Rush/Mega/kỷ lục. Tạo kệ trống, máy thiếu, kho đầy và xe bận. Bấm từng nút gỡ lỗi tới đúng nguồn rồi kiểm state tiếp tục |
| [AUDIO-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.9) P13 | Trước và sau lần click đầu, ẩn và mở tab khi có máy và sự kiện. Nghe thật theo [Audio](../design/AUDIO.md) |
| [VIEW-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.9) · [VIEW-02](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.9) P02, P13–P14 | Làm mất WebGL context, khôi phục không tạo farm mới. Chạy lặp tạo/hủy NPC và particle 30 phút, ghi lượng sống theo [Performance](PERFORMANCE.md) |

Ưu tiên tự động hóa WEB-01..04 và UI-01..06 khi ổn định. Với nhiệm vụ chưa mở đủ hệ thống, ghi phần chưa thể chạy. Không gọi thử local là bằng chứng live.

## V3 · Walkthrough map và hai lần mở rộng

1. Từ save mới đi qua Family Farm: một production plot, sạp độc lập, map bar chưa lộ map chưa mở như nơi có thể vào. Đạt gate bằng gameplay hoặc fixture test có nhãn, không gọi fixture là phiên chơi thật.
2. Mở expansion preview: requirements tiến độ, 20.000 fee, before/after 12→36, store T4, các máy/warehouse/shops di dời. Hủy không thay state. Confirm một lần; chờ commit rồi xem hoặc skip Grand Opening. Reload ngay khi scene mới chưa tải để kiểm recovery.
3. Ở Stage 2 mở Supermarket/Mixed Farm bằng click và keyboard; quản lý global inventory/recipe/allocation mà không chạy chở hàng. Switch khi Harvest, sale, processing, Rush và mutation; quay lại đúng camera/selection.
4. Đạt Great Ranch bằng fixture hoặc playthrough riêng: preview fee 2.000.000, home giữ đất, đích chuyển của pen IDs, ranch land grant max(6, N), T6 không tự lên T7. Confirm/skip/reload rồi kiểm report và source đang chạy.
5. Chạy biến thể 36 pen và 0 pen với 5 packed pens. Không có màn ép bán/thu/cất trước; packed pens không tự đặt. Từ notification đi đúng entity ở ranch sau migration.
6. Chạy MAP-01/07..10 trên cửa sổ desktop rộng và thu gọn: 100 switches, per-map settings, resize, click, focus, no duplicate listeners và async race. Ghi cold load/warm transition riêng; không coi mục tiêu 200–400 ms là số đo.

Mỗi walkthrough cần ảnh mở xem, DOM/accessibility focus, command receipts, save readback và resource trace phù hợp. UI đang loading/disabled/error phải có đường retry/hủy an toàn. Không deploy game trong đợt chỉnh tài liệu V3; những bước trên thuộc phase triển khai sau.

## English profile transition

P15.10 changes the preview and both `tests/e2e/profile.spec.ts` and `tools/qa/smoke-profile.mjs` together. Follow [COPY-EN-01/02](V3_TEST_CASES.md) and the [English acceptance contract](../design/UI_DESIGN_SYSTEM.md#english). Assert English by accessible name and lang=en. Keep destructive recovery fixtures isolated from real saves. Verify the matching build on Pages and preserve the Unicode reload scenario.
