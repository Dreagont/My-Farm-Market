# P04 · Kiểm thử

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

Chạy ca tương ứng với diff, thử lại từ dữ liệu sạch và kiểm cổng gốc trước khi đóng. Mã §11 chỉ phép kiểm trong bảng gốc. Khi thiếu hệ thống ở phase sau, ghi rõ phần chưa chạy và phase phải chạy lại. P14 đối chiếu toàn ma trận.

## Thiết lập

Kiểm tra đất, alloc và kệ từ P03. Chọn ô → kiểm cạnh, footprint, giá → mua/đặt → thay nguồn cung → kệ theo epoch.

Giữ identity và vụ khi dời. Thử cất đang chạy, hủy placement, reload khi shop đổi kỳ và nâng quầy đầy.

Dựng theo [F01_EARLY_STORE](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3258) · [F40_SAVE_VERSIONS](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3269). Với fixture giai đoạn sau chỉ dùng tiền điều kiện có thể tạo hợp lệ. Tra [fixture kỹ thuật và trạng thái](../../testing/FIXTURES.md).

## Ma trận nguồn

| ID | Thao tác | Kết quả yêu cầu | Cổng gốc |
|---|---|---|---|
| [CMD-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3282) | Hai command revision cũ cùng tiêu một số dư | Chỉ giao dịch hợp lệ đầu tiên thành công | P01 |
| [BUILD-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3289) | Cất máy đang chạy/ruộng có vụ/pending | Từ chối, giữ nguyên vật phẩm, progress và vị trí | P04/P07 |
| [BUILD-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3291) | Cất công trình hợp lệ rồi đặt lại | Cùng ID/level, không hoàn hoặc trừ tiền, automation để tắt | P04/P07 |
| [INV-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3286) | Mua/tạo/chuyển/bán/giao trong một log | Theo SKU: nguồn+số đầu=số cuối+tiêu+hàng ra; recipe có ledger input/output riêng | P03/P07/P08 |
| [FARM-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3292) | Manual Harvest và Harvester cùng cycleId | Một lô, một lần Lucky, một lượt mastery | P03/P07 |
| [SHOP-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3298) | Kệ có 3 món, reload sau bán 1 | Chỉ 2 món còn; đúng tiền của 1 món đã bán | P03 |
| [INV-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3287) | Khóa mẫu rồi bật mọi automation | Mẫu vẫn ở vị trí bảo vệ, không bán/ép/giao | P06/P11 |
| [INV-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3288) | Đầu ra đầy kho rồi giải phóng chỗ | Hàng chờ được nhận đúng một lần; không mất qty | P07 |
| [UI-08](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3435) | Kệ trống/máy thiếu hàng/kho đầy/xe chưa về | Mỗi trạng thái có lý do và một action sửa được | web |
| [SAVE-06](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3357) | Migration mọi schema đã phát hành | Dữ liệu kinh tế/ID giữ đúng, backup trước migration | P14 |

## Thử phản chứng

| Task | Thay điều kiện và kiểm kết quả |
|---|---|
| [P04.01](TASKS.md#task-p04-01) | Mua ô thứ ba ở tọa độ cạnh khác → cùng giá 250, ô chéo bị chặn. |
| [P04.02](TASKS.md#task-p04-02) | Giảm ví sau preview và double-click → không mua theo ví cũ. |
| [P04.03](TASKS.md#task-p04-03) | Dời ruộng đang lớn rồi thử cất → giữ vụ khi dời, chặn cất. |
| [P04.04](TASKS.md#task-p04-04) | Chắn điểm tiếp cận cuối rồi Cancel → không mất phí hay kẹt nhân vật. |
| [P04.05](TASKS.md#task-p04-05) | Nâng khi kệ đầy → còn đúng số hàng ở chính frontage cũ. |
| [P04.06](TASKS.md#task-p04-06) | Chưa có tut.restaurant → wheat chưa mở, apple tái vụ không clone cây. |
| [P04.07](TASKS.md#task-p04-07) | Để panel mở xuyên kỳ, thử Max khi còn 1 gói rồi reload → từ chối offer cũ, không hồi stock hoặc tự bù giá chuẩn. Kiểm hai Legendary khi P09 mở. |
| [P04.08](TASKS.md#task-p04-08) | Đổi kỳ giữa hai sale → receipt cũ giữ giá, món sau theo kỳ mới. |
| [P04.09](TASKS.md#task-p04-09) | Chỉ còn hàng reserved → restock không rút nguyên liệu. |
| [P04.10](TASKS.md#task-p04-10) | Kho 400/400 rồi giải phóng chỗ → giữ và nhận output đúng một lần. |
| [P04.11](TASKS.md#task-p04-11) | Trừ tiền khả dụng bằng giao dịch khác → gợi ý mua cập nhật ngay. |
| [P04.12](TASKS.md#task-p04-12) | Mở lại fixture P03 với kệ dở → giữ ownership, tier và đất. |

## Walkthrough và hồi quy

Hiện giá, số dư sau mua, ô hợp lệ, nguyên nhân từ chối. Test hẹp với kho đầy và bảng stock.

Đo tính lại vùng đặt khi kéo trên 36 ô. Không quét từng món, không reset mẻ để dời.

Theo [Visual QA](../../testing/VISUAL_QA.md) khi có hình ảnh. Chạy [hồi quy](../../testing/REGRESSION_TESTS.md), ghi build, setup, seed, lệnh, kết quả thực, ảnh đã đọc và giới hạn. Rà [nghiệm thu](ACCEPTANCE.md) trước khi đóng.
