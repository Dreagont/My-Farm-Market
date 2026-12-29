# Kệ, công suất phục vụ và tiền bán

P03.06–P03.09, P04.05, P04.08–P04.09, P05.01–P05.05, P09.06, P11.02. Xem [tích lũy công suất](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L648-L660), [tier và điều kiện](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1123-L1144), [giá và nhu cầu](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1419-L1444), [Rush](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1446-L1466) và [panel cửa hàng](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2224-L2236).

## Một lần thanh toán

`StockShelf` lấy lượng khả dụng từ kho, giới hạn bằng chỗ còn trên kệ. Nếu chỉ vừa 3/20 thì ghi “Chuyển 3 món” và giữ 17 trong kho. Hiện trạng thái kệ theo mốc 0%, đến 25%, đến 75% và trên 75%. Nếu mọi món đã được giữ, dẫn đến chủ đang giữ.

Scheduler chia khoảng khi tiếp hàng, hết hàng, đổi kỳ, đổi giá hoặc tốc độ. Dùng mức nhỏ hơn giữa nhu cầu và checkout, giới hạn tiếp bằng tồn thực. Giữ chính xác phần công suất lẻ dưới một món, bỏ lượt nguyên không phục vụ được. Mặc định xoay vòng SKU. Ưu tiên nhu cầu, giá hoặc danh sách ghim chỉ đổi lần bán kế.

Mỗi lần bán giảm kệ, cộng ví, doanh thu hợp lệ và bộ SKU đã bán trong cùng giao dịch. Biên lai `RetailSale` giữ SKU, số lượng, hệ số và tiền trả. Định giá theo kỳ **thanh toán**. Mỗi kỳ 5 phút chốt tối đa hai SKU khác nhau có nguồn. Mở panel và thay giống giữa kỳ không đổi thẻ. Xem [quy tắc làm tròn](../economy/ECONOMY_FORMULAS.md).

## Shopping Rush

Dùng `F02_RUSH_READY`. Lượt hướng dẫn có sau lần bán đầu. Thiếu cả hàng hợp lệ trong kho và trên kệ thì chờ, giữ vé. Khi xác nhận, báo trước 30 giây rồi chạy 60 giây thực. Nếu bán hết hàng trong lúc báo trước thì lượt vẫn chạy. Chỉ một Rush đồng thời. Áp ×10 demand và checkout, giữ nguyên cách định giá. [Black Friday](EVENTS.md) không nâng hệ số sự kiện quá ×10.

Trong Rush, thử mua hạt rồi bổ sung hàng. Báo cáo phải lấy số món, doanh thu từ biên lai bán trong khoảng, thời gian kệ trống và một gợi ý. Chênh ví có chứa chi phí nên không thay được doanh thu. Combo hiển thị `min(50, soldUnitsDuringRush)`. Đóng báo cáo hai lần không đổi ví.

Đối chiếu `SHOP-01` khi kệ trống, `SHOP-02` khi reload và `SHOP-03` khi đổi [số NPC](CUSTOMERS.md). Thử nâng tier khi kệ đầy, kiểm tra hàng, vị trí, các level và policy cũ. Rate mới chỉ tính từ lúc nâng.
