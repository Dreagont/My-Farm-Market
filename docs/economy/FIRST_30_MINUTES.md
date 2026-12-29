# Kiểm tra đường từ farm trắng tới Research

P03.12, P08.15–P08.16, P14.02. Chuẩn bị [mốc tutorial](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1949-L1982), [lịch controller và sổ tham chiếu](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1984-L2032), [16 bước qua UI và 12 nhánh](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3380-L3418). Mọi số ở đây là mốc đối chiếu từ Master Plan. Chưa có bằng chứng game đã đạt.

## Hai phép đo riêng

**Phép tính kiểm tra giá.** Dựng lại giả định §7.14 với bước 1 giây, thao tác tức thì, một Golden hướng dẫn được giữ, các vụ còn lại Normal/None. Giữ lịch chọn ruộng, Rush, reserve hai mẻ khi đã có máy, chi phí feed và mua công cụ đúng nguồn. Không tính lợi ích từ tưới, mưa, VIP, Lucky ngẫu nhiên hoặc bán Mega. Kiểm lần lượt khoản thu, khoản chi, hàng đã bán rồi mới so số dư.

| Đại lượng tham chiếu | Giá trị |
|---|---|
| Retail | 518 carrot + 18 apple + 58 egg + 18 apple_juice, tổng 38.170 tiền |
| Chuyến đầu | Giao 12 carrot ở 27 phút 53 giây trong controller, 384 tiền và 10 RP |
| Chi tiền | 1.360 hạt + 3.000 đất + 9.000 tier + 2.000 tool + 1.200 máy + 50 feed = 16.610 |
| Kết thúc | 38.170 + 384 − 16.610 = 21.944 tiền. Sau nghiên cứu đầu còn 0 RP |

**Buổi chơi thật.** Dùng build production đúng base path, hồ sơ trắng, bắt giờ từ lúc điều khiển được. Dùng UI thật, giữ RNG và lịch của build, không cấp tiền hay ép thời điểm. Ghi từng mốc bằng thời gian thực, điều kiện vừa đạt, ví, kho, kệ, lệnh, receipt và trở ngại. Tách người chơi mới khỏi người đã thuộc đường đi và automation. Nếu chưa có người mới, ghi rõ khoảng trống đó.

## Dấu hiệu cần điều tra

- Lần bán đầu mục tiêu khoảng 30 giây. Trên 60 giây phải đo thời gian đi, thao tác và kệ rỗng. Ghi ô 3, tier 2 và 3, số lượt tiếp hàng trong Rush, thời gian kệ trống và doanh thu thực.
- Ghi kit gà, gọi cẩu, có tự gieo Mega lần hai hay không, nước ép đầu, mưa và lượt tự thu đầu. Ghi riêng lúc mua công cụ và lúc công cụ thật sự chạy.
- Ghi tier 4, ba SKU đã bán, lúc nhận và giao đơn, tỷ lệ chia, ETA và lựa chọn Research. Nếu nhanh hơn 30 phút thì giữ kết quả thật. Kiểm tra kế hoạch rời game và quay lại khi P10 có tính bù.
- Chạy đủ nhánh §11.8, kể cả bỏ xe, bán táo, giữ Mega, tắt từng tool và reload giữa giao dịch. Khi lệch, so điểm đầu tiên hai sổ khác nhau và áp [quy trình phân tích](BALANCE.md).
