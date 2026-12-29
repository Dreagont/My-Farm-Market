# Khách tại quầy, xe khách và VIP

P03.08, P05.03, P06.11, P08.12 và P12.04. Đọc [quầy và NPC](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L648-L660), [Rush](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1446-L1466), [đề nghị VIP](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1564-L1572), [giao diện](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2286-L2293) và [lịch VIP](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2689-L2696).

## Kiểm tra hai chiều giữa hình ảnh và giao dịch

Khách vào, chọn, chờ và rời theo tín hiệu nhu cầu và biên lai. Hiện vật trong giỏ và số tiền phản ánh món đã bán. Một biên lai có thể đại diện nhiều sản phẩm. Dùng lại sprite cho 15 lượt xuống Tourist Bus. Mystery Truck bán vật tư cho farm, xe Export chở hàng của farm đi. Cả ba cần khác hình dáng, biểu tượng và hướng chuyển hàng.

- Giữ cùng seed, lệnh và thời gian, đổi 8 thành 16 NPC rồi tắt lớp khách. So số món, giá và ledger từ [quầy](RETAIL.md) trong `SHOP-03`. Thử `VIEW-02` khi tái sử dụng khách lâu.
- Đổi chiều kiểm tra bằng cách giữ nguyên xe và khách, để kệ trống cả lượt đã gọi. `SHOP-01` đòi doanh thu và combo bằng 0. Xem thực tế nhân vật có che nút tiếp hàng hoặc diễn cảnh trả tiền cho món không bán hay không.

## Một VIP là một lựa chọn

Sau tier 4, tutorial có quyền riêng, chờ hết Rush hoặc đề nghị đang mở. Chọn hàng thường khả dụng trong kho hoặc trên kệ với nguồn được ghi rõ. Đề nghị hướng dẫn chốt 2–5 món trong giới hạn tồn, trả ×2 giá cơ bản, hạn 90 giây thực. So cùng lượng với giá quầy hiện tại kể cả khi quầy đang ×5. Từ chối hay hết hạn vẫn cho tiến đến Export.

Ngay lúc nhận, kiểm tra hạn, đúng nguồn, ID và lượng. Bán mất hàng giữa preview và xác nhận phải cập nhật tình trạng thiếu, không tự bù bằng đồ khóa. Giao dịch thành công tăng tiền, thống kê SKU bán lẻ và doanh thu, không cấp RP.

Dùng `VIP-OFF-01` và `F32_CALENDAR_BOUNDARY`. VIP thường chỉ xét khi active, một lần mỗi phút UTC đủ điều kiện. Khi bận giữ tối đa một lượt chờ, bỏ nếu ẩn tab. Không phát bù các phút đã lỡ. Đếm hạn từ khi thực sự phát.

**Điểm cần chốt trước ca biên P08.12** — §6.11 nói có hàng khi mở tutorial nhưng quy định tối thiểu 2 món. Với duy nhất 1 món khả dụng, giữ nguyên giới hạn đã ghi, ghi nhận câu hỏi về thời điểm hiện đề nghị. Không tự cấp món thứ hai hoặc ép giao.
