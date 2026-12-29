# Từ một luống cà rốt đến một đơn hàng

Ở mỗi mốc, người chơi cần chỉ ra sản phẩm đang ở đâu, tiền đến từ giao dịch nào và đầu tư tiếp vào đâu. Đọc [trải nghiệm và phạm vi web](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L99-L149), [luồng hàng](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L168-L188) và [ma trận phase](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3216-L3234) trước khi nối các module.

## Đường ngắn nhất phải chơi được

Dùng `F00_NEW` ở P03.01–P03.12 với cấu hình [farm mới](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1030-L1046), chỉ hàng thường, không buff. Chạy lại trên URL chính khi xử lý P03.13. Đối chiếu [walkthrough P03](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2871-L2884) với các ảnh và biên lai sau.

| Mốc | Trạng thái quan sát được | Điều làm ca thử thất bại |
|---|---|---|
| Gieo miễn phí | Một vụ carrot, 0 tiền, quyền gieo đầu đã dùng | Nhấn lại tạo vụ thứ hai |
| Chín rồi thu | 4 carrot trong kho, 0 tiền | Tiền bay khi chỉ vừa thu |
| Bày 4 | Kho rỗng, kệ 4/10, 0 tiền | Kệ và kho cùng còn 4 |
| Bán 1 rồi 4 món tổng cộng | Kệ 3, ví 40 rồi kệ 0, ví 160 | Cần đợi NPC đi hết đường mới lưu |
| Gieo lại và bán hết lứa 2 | Chi 10, thu thêm 160, ví 310 | Hạt được miễn phí lần hai |
| Mua ô 3 từ P04 | Trừ 250 còn 60 nếu chưa chi khác | Mua lặp do gửi lại cùng lệnh |

Tách [ruộng](FARMING.md), [kho](INVENTORY.md), [quầy](RETAIL.md) và [khách](CUSTOMERS.md). Thử `WEB-02`, `INV-01` của §11.3 và `SHOP-02` với reload sau từng thao tác. Đối chiếu số dư, hàng theo vị trí, quyền còn lại và mục tiêu được ghim. Tắt renderer rồi phát lại cùng chuỗi lệnh với cùng đồng hồ để bắt các thay đổi kinh tế phụ thuộc hình ảnh.

## Khi đã có lựa chọn

P04–P08 đưa người chơi qua mở đất, giữ mẫu, chăm cây, tích hàng chờ xe, chế biến và chọn tỷ lệ xuất. Dùng [đường đo 30 phút](../economy/FIRST_30_MINUTES.md) để xem từng lựa chọn đã làm thay đổi tiền và hàng ra sao.

P09–P12 mở rộng mục tiêu sang năng suất, kho đầy sau bao lâu, ETA giao và RP. Khi đã kín đất, thử đổi một ruộng thành máy qua [depot](BUILDING.md), so dự báo trước/sau rồi rời farm. Khi trở lại, người chơi phải thấy nguồn dừng thật và có nút đưa tới đúng nơi sửa. Giữ quyền quyết định đổi [đơn](EXPORT.md) và [nghiên cứu](RESEARCH.md) cho người chơi.
