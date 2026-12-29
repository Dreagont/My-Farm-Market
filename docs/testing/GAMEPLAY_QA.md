# Chơi từ farm trắng và đo đúng nguyên nhân

Dùng nguyên [16 bước §11.7](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3380-L3403), [12 nhánh §11.8](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3405-L3418), [quy tắc tutorial](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2373-L2414) và [cách đọc chỉ số](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3676-L3684). P03 kiểm vòng đầu, P07 nối dây chuyền, P08.15–P08.16 chạy tới Research, P10 thêm quay lại, P14.02–P14.04 nghiệm thu lại trên release candidate.

## Tách ba phép thử

1. Chơi bản production qua URL thật hoặc preview đúng base, profile trắng, không import farm có tiền, dev menu, tua giờ hay điều khiển RNG. Bắt đầu đồng hồ khi điều khiển được. Ghi ai chơi, kinh nghiệm, thời gian active và thời gian thực. Quan sát trước khi giúp, đánh dấu lúc cần giải thích. Thử với người mới thực khi có, ghi rõ nếu chưa có.
2. Dùng harness riêng cho đường không cần Lucky, mutation hay demand thuận lợi. Giữ nguyên Golden có chủ đích. Theo dõi tồn, thu, chi và mốc mở để kiểm khả năng đi tiếp khi không bán Golden hoặc Mega. Ghi cách chọn seed và trường hợp thử, giữ nguyên config production. Không tính lượt này là trải nghiệm người mới.
3. Chạy đường chủ động tốt để tìm giới hạn, tiếp tục mốc [20 phút, 1, 4, 12, 30 giờ](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3060-L3064) và sau 30 giờ. So chiến lược chuyên canh, chế biến và cân đối tuyến trên cùng điều kiện. Dữ liệu mô phỏng chỉ chứng minh diễn biến theo giả định.

## Nhật ký cần đối chiếu

| Mốc | Quan sát và số liệu |
|---|---|
| Lần bán đầu | Giờ điều khiển, gieo, thu, bày, sale. Bốn cà rốt, ví chưa tăng lúc thu. Mục tiêu khoảng 30 giây, quá 60 giây trên đường thuận lợi phải điều tra theo [P03](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2871-L2884) |
| Ô thứ ba và quầy | Hai vụ thường không chi khác cho 310 tiền trước mua ô 250, còn 60. Kiểm thời điểm mua, Golden một lần sau đó và tier 2/3 |
| Rush, chuồng, Mega | Số bán, doanh thu, thời gian trống, số lần tiếp. Đơn 8 cà rốt trước bến. Kết quả Mega, tự chọn gieo cây thứ hai và thời gian chờ |
| Nước ép và tự động | Ba táo thành một nước, kiểm nguồn quà, reserve, fallback khi bán táo. Ghi điểm dừng của từng công cụ, thời điểm mở Harvester và tier 4 |
| Export tới Research | Ba SKU đã bán. Ghi thời điểm accept, ETA, tỷ lệ 25%, delivery, RP, node mua và thay đổi thực. Chuyến hướng dẫn 3–5 phút theo năng lực, Research khoảng phút 30 là mục tiêu đo |
| Quay lại | Preset, đơn, thời gian vắng, nguồn hoạt động, lý do dừng, report khớp ledger và hành động sửa đầu tiên |

Khi lệch mục tiêu, tách thiếu nguồn, thiếu tiền, thời gian đi, nút khó thấy, tác động quota và xe. Ghi cấu hình đã chạy, không sửa giá hay thời gian test cho khớp. Chỉ đổi balance có lý do, version và phép đo lại cùng điều kiện theo [§9.11–9.12](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2587-L2617).
