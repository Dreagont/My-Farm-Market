# Theo dấu từng lô từ nguồn đến điểm tiêu

P03.05–P03.07, P04.09–P04.10, P06.04–P06.08, P07.05–P07.06, P08.05–P08.09, P10.08. Đọc [location, reserve và chia hàng](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L583-L646), [cap kho](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1146-L1173), [router](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1523-L1551), [các trạng thái UI](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2212-L2222) và [bất biến §3.11](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L728-L747).

## Một chủ sở hữu tại một thời điểm

Mỗi lần chuyển dùng `moveItems(source, destination, qty, reason)` và giữ SKU, quality, cờ Double Money, ID riêng nếu có. Số dùng của kho chung là tổng ba phần rời nhau `free + reserved + locked`. Đặt giữ hoặc khóa hàng thường chuyển giữa các phần này. Xem riêng vật tư, kệ, escrow từng đơn, archive, trưng bày, nguồn tắc và hàng hoàn chờ nhận. Cấm dùng archive hoặc hủy đơn như đường tự động mở rộng kho.

| Ưu tiên | Quyết định tại biên có hàng |
|---|---|
| Bảo vệ | Tách mẫu đủ điều kiện vào archive. Loại khóa thường, trưng bày và hàng đã có chủ khỏi nguồn khả dụng. |
| Dự trữ | Quest ưu tiên 0, máy mặc định 100, phá hòa bằng ID. Giữ đủ bộ input mẻ nguyên. Đổi policy trả phần chưa tiêu về free. |
| Xuất | Chia một lần theo [đơn và SKU](EXPORT.md). Chặn tại quota, giữ phần dư đúng cặp. |
| Bán và lưu | Nếu Stocker được bật và policy cho phép, bày phần vừa kệ. Đưa phần còn lại vào kho nếu còn chỗ. |
| Nghẽn | Giữ một output tại nguồn, gồm `allocationBatchId`, đơn đã xét và phần từng kênh. Chỉ nguồn đó dừng. Giải phóng dần theo chỗ trống. |

## Dấu vết cần giữ khi kiểm thử

- `EXP-02` với 120 táo, 20 giữ và tỷ lệ 25%, đơn thiếu 10. Kết thúc phải giải thích đủ 20 + 10 + 90. Với `ALLOC-BLOCK-01`, 100 carrot đã chia thành 25 lên xe và 75 pending. Giải phóng nhiều lần rồi đổi đơn. Xe cũ vẫn chỉ nhận 25, xe mới không được tự lấy phần 75.
- `INV-01`, `INV-02`, `INV-03` của [ma trận test](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3286-L3288). So từng SKU, log tiêu đầu vào riêng với log tạo đầu ra. Khi kho đầy, kệ bán tiếp và hàng chờ chỉ nhập một lần. Mốc 80% và 100% cần hiện tình trạng, nút sửa, ETA chỉ khi dòng vào ròng dương.
- `EXP-05` và `BUILD-02`. Hủy lúc kho đầy dùng `reclaim.pending`. Cất kho phụ chỉ hợp lệ nếu cap mới đủ cả hàng khóa. Ngoại lệ `overCapacity` do migration phải giữ nguồn phiên bản, chặn nạp thêm và cho rút đến khi hết vượt.
