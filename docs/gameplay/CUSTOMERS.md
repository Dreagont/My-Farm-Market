# Khách tại quầy, xe khách và VIP

P03.08, P05.03, P06.11, P08.12 và P12.04. Đọc [quầy và NPC](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L648-L660), [Rush](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1446-L1466), [đề nghị VIP](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1564-L1572), [giao diện](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2286-L2293) và [lịch VIP](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2689-L2696).

## Kiểm tra hai chiều giữa hình ảnh và giao dịch

Khách vào, chọn, chờ và rời theo tín hiệu nhu cầu và biên lai. Hiện vật trong giỏ và số tiền phản ánh món đã bán. Một biên lai có thể đại diện nhiều sản phẩm. Dùng lại sprite cho 15 lượt xuống Tourist Bus. Mystery Truck bán vật tư cho farm, xe Export chở hàng của farm đi. Cả ba cần khác hình dáng, biểu tượng và hướng chuyển hàng.

- Giữ cùng seed, lệnh và thời gian, đổi 8 thành 16 NPC rồi tắt lớp khách. So số món, giá và ledger từ [quầy](RETAIL.md) trong `SHOP-03`. Thử `VIEW-02` khi tái sử dụng khách lâu.
- Đổi chiều kiểm tra bằng cách giữ nguyên xe và khách, để kệ trống cả lượt đã gọi. `SHOP-01` đòi doanh thu và combo bằng 0. Xem thực tế nhân vật có che nút tiếp hàng hoặc diễn cảnh trả tiền cho món không bán hay không.

## Một VIP là một lựa chọn

Từ tier 4, farm có quyền gặp VIP hướng dẫn. Khi tab hoạt động, đã tính bù xong và không còn Rush thông báo/đang chạy hoặc VIP khác, tìm **ít nhất 2 món thường cùng SKU ở một nguồn**. Chỉ tính hàng rảnh trong kho hoặc hàng có thể lấy lại trên kệ. Nếu thiếu thì nhắc chuẩn bị hàng, giữ quyền và chưa chạy đồng hồ. Xét lại khi đủ điều kiện. VIP hướng dẫn không cần trúng roll.

| Hàng có thể bán | Kết quả khi hết bận |
|---|---|
| 1 táo, hoặc 1 táo + 1 cà rốt | Chờ đủ hai món cùng loại |
| 1 táo kho + 1 táo kệ, hoặc 1 táo kho + 1 táo reserved | Chưa có một nguồn đủ hai món |
| 2 táo cùng kệ | Có thể phát đề nghị 2 táo. Người chơi phải chủ động chọn nguồn bán |
| 6 táo rảnh trong kho | Chốt 2–5 táo một lần. Reload không đổi lượng, giá hoặc hạn |

Đề nghị chốt từ 2 đến `min(5, available)` món theo nguồn hợp lệ. VIP hướng dẫn trả ×2 giá cơ bản, so với giá quầy có Market Demand. VIP thường áp Marketing theo [§7.9](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1828-L1833). Đếm 90 giây thực từ lúc phát. Không bắt bán cho VIP để mở Export.

Đề nghị không đặt giữ hàng. Khi xác nhận, kiểm ID, hạn và lượng ở đúng nguồn đã chọn. Nếu thiếu, giữ nguyên đề nghị đến hạn, cho bổ sung hàng hoặc người chơi chọn lại nguồn đủ lượng. Không bán một phần, tự lấy đồ khóa hay tự chuyển nguồn. Hết hạn có ưu tiên tại đúng mốc. Bán thành công tăng tiền, thống kê SKU và doanh thu đúng một lần, không cấp RP.

Khi đã xem đề nghị hướng dẫn, việc nhận, từ chối hoặc để hết hạn kết thúc bước này. Nếu chưa từng xem mà hết hạn, có thể chủ động gọi lại khi đủ điều kiện. Không tự mở lặp và không cấp quà.

VIP thường dùng lượt theo phút UTC ở [§9.14C](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2689-L2696). Chỉ kiểm khi đang chơi sau tính bù. Nếu đang bận giữ tối đa một lượt chờ, ẩn tab thì bỏ lượt chờ. Thiếu nguồn khi xét thì bỏ lượt thường. Xem [hai nhánh VIP-OFF-01](../testing/INTEGRATION_TESTS.md#vip-off-01).
