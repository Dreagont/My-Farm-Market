# Từ một luống cà rốt đến doanh nghiệp nhiều map

Ở mỗi mốc, người chơi cần chỉ ra sản phẩm đang ở đâu, tiền đến từ giao dịch nào và đầu tư tiếp vào đâu. [GDD](../../MY_FARM_MARKET_GDD.md), [World Progression](WORLD_PROGRESSION.md) và [Master §1.7](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-1.7) định nghĩa trải nghiệm và luồng hàng.

## Đường ngắn nhất phải chơi được

Dùng `F00_NEW` ở P03.01–P03.12: 0 tiền, một ô sản xuất đã sở hữu, sạp T1 ngoài grid, a guaranteed Carrot chest, không buff. P03.13 chuẩn bị promotion artifact; P16.12 chỉ cutover sau khi Visual Vertical Slice đã qua review.

| Mốc | Trạng thái quan sát được | Điều làm ca thử thất bại |
|---|---|---|
| Gieo miễn phí | Một cycle carrot, 0 tiền, quyền trồng vĩnh viễn | Gửi lại command tạo vụ thứ hai |
| Chín rồi thu | 4 carrot, 0 tiền | Thu hoạch tự cộng tiền |
| Bày 4 | Kho giảm 4, kệ tăng 4/10 | Cả kho và kệ cùng giữ bản sao |
| Bán lần lượt đủ 4 | Mỗi giao dịch 40, tổng 160 nếu không chi | Phụ thuộc NPC chạy tới quầy mới lưu |
| Gieo lại, bán hết lứa 2 | Chi 0, thu 160, ví 320 nếu chưa mua gì khác | Any seed debit |
| Mua ô sản xuất thứ hai | Giá 150; từ ví 320 còn170 trong trace cô lập này | Cửa hàng bị tính là một production plot hoặc double-debit |

Người chơi thực có thể mua đất ngay khi đủ 150, vì vậy trace trên chỉ chứng minh ledger theo chuỗi command đã chọn, không bắt mọi người làm giống nhau. ID legacy `tut.buy_plot_3` nay ghi nhận ô sản xuất thứ hai; display text và test phải dùng nghĩa V3.

Tách [ruộng](FARMING.md), [kho](INVENTORY.md), [retail](RETAIL.md), [khách](CUSTOMERS.md). Thử WEB-02, INV-01 và SHOP-02 với reload sau từng hành động. Tắt renderer rồi phát lại cùng clock/command; ledger phải giống nhau.

## Khi đã có lựa chọn

Family có 12 ô dùng chung crop/pen. Store, máy, kho và Mega nằm service zones. P04–P07 mở đất, crop, đồ hiếm, Rush/Mega/Truck, animal và processor. [First 30](../economy/FIRST_30_MINUTES.md) kiểm mức hiểu và lựa chọn thay vì bắt Export/Research trước phút 30.

P17 Grand Opening tạo market, giữ home và mở home lên 36 ô đủ điều kiện mua. Export/RP/VIP được giới thiệu sau đó. P18 Great Ranch giữ toàn bộ đất home, chuyển pen sang ranch, tạo hai vùng sản xuất chuyên biệt 36+36. Quản lý từ xa cho policy/stock/recipe, notification đưa tới đúng entity; không bắt chở từng món.

Kín đất vẫn tăng Field/Animal/Factory/Store Level, mastery, research và Galaxy. Thử portfolio chuyên crop, nhiều animal và mixed; dùng số liệu sản lượng, input, retail/export và stock trend để chỉ đúng bottleneck. Cất một ruộng trống để đặt pen ở Family/Mixed hợp lệ; processor luôn ở service bay. Khi quay lại sau vắng, báo nguồn dừng thật và cách sửa, không phát tiền từ bảng tổng kết.
