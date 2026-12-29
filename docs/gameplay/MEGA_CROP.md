# Một cây kỷ lục và một quyết định sau khi nhổ

P05.06–P05.12, P06.03, P12.03. Xem [toàn bộ thông số Mega](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1484-L1521), [lựa chọn của người chơi](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2268-L2284) và [phạm vi mutation P05](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2936-L2940). Bệ ở ngoài 36 ô, tách riêng với mẫu Giant của ruộng.

## Đường từ gieo tới nhận kết quả

1. Từ `Empty`, dùng quyền hạt hướng dẫn một lần hoặc hạt có thật. Giữ `megaCycleId` và các phần dư. Từ 1.000 g, sau 420.000 ms work cơ bản phải đạt 100.000 g nếu không chăm hoặc có buff. `Liftable` phụ thuộc work gồm tưới. Thêm cân nhờ hiến hàng không tự mở cẩu.
2. Tưới tay cộng 15.000 ms work, cách nhau 60 giây thực. Sprinkler không tưới Mega. Phân tối đa 5 lần, mỗi lần dịch 200 bps từ None sang mutation hợp lệ theo tỷ lệ và quy tắc phần dư lớn nhất. Cho ăn phải preview món tiêu, kg tăng và giá bán bỏ qua. Chỉ lấy hàng thường free, theo giá cơ bản, giữ phần dư.
3. Có thể chăm tiếp sau ngưỡng. Giới hạn hình vẽ khoảng 100 kg, cho số cân và huy hiệu tiếp tục tăng. `HarvestMega` roll profile lúc nhổ, lưu cân, giá, mutation, record và trạng thái `HarvestedPendingChoice` trước cảnh cẩu. Đang chờ thì cân đứng yên và bệ bị khóa.
4. `ResolveMega` bán theo snapshot §6.9 và ghi doanh thu hoặc chuyển đúng mẫu sang Showcase. Khi đã giải quyết, mở bệ cho vụ kế. Nếu bán mẫu trưng bày về sau, dùng snapshot cũ, tiêu một mẫu.

## Dấu vết chống nhận trùng

Với `F03_MEGA_PENDING`, chạy `MEGA-01`, `MEGA-02` và `UI-07`. Đóng giữa cảnh, mở lại rồi bỏ qua, so ID và lựa chọn. Bấm Bán lặp rồi thử Trưng bày. Tại 100 kg không mutation, nhổ cho 0 tiền, bán thành công cho 2.000 đúng một lần. `MEGA-03` thử hiến khi chỉ còn đồ khóa, hàng kệ, reserve và escrow. Không trừ hàng, không tăng cân.
