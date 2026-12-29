# Chơi từ farm trắng và đo đúng nguyên nhân

Dùng nguyên [16 bước §11.7](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.7), [12 nhánh §11.8](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.8), [quy tắc tutorial](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-8.20) và [cách đọc chỉ số](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-12.6). P03 kiểm vòng đầu, P07 nối dây chuyền, P08.15–P08.16 kiểm Export/Research sau Grand Opening, P10 thêm quay lại, P14.02–P14.04 nghiệm thu lại trên release candidate.

## Tách ba phép thử

1. Chơi bản production qua URL thật hoặc preview đúng base, profile trắng, không import farm có tiền, dev menu, tua giờ hay điều khiển RNG. Bắt đầu đồng hồ khi điều khiển được. Ghi ai chơi, kinh nghiệm, thời gian active và thời gian thực. Quan sát trước khi giúp, đánh dấu lúc cần giải thích. Thử với người mới thực khi có, ghi rõ nếu chưa có.
2. Dùng harness riêng cho đường không cần Lucky, mutation hay demand thuận lợi. Giữ nguyên Golden có chủ đích. Theo dõi tồn, thu, chi và mốc mở để kiểm khả năng đi tiếp khi không bán Golden hoặc Mega. Ghi cách chọn seed và trường hợp thử, giữ nguyên config production. Không tính lượt này là trải nghiệm người mới.
3. Chạy đường chủ động tốt để tìm giới hạn, tiếp tục mốc [20 phút, 1, 4, 12, 30 giờ](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-10) và sau 30 giờ. So chiến lược chuyên canh, chế biến và cân đối tuyến trên cùng điều kiện. Dữ liệu mô phỏng chỉ chứng minh diễn biến theo giả định.

## Nhật ký cần đối chiếu

| Mốc | Quan sát và số liệu |
|---|---|
| Lần bán đầu | Giờ điều khiển, gieo, thu, bày, sale. Bốn cà rốt, ví chưa tăng lúc thu. Mục tiêu khoảng 30 giây, quá 60 giây trên đường thuận lợi phải điều tra theo [P03](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-10) |
| Ô thứ hai và quầy | Save V3 có một production plot; quầy ở service lot riêng. Ghi tiền trước/sau mua theo WEB_BALANCE_V3, Golden một lần và tier 2/3; không tính quầy thành ô sản xuất thứ hai |
| Rush, chuồng, Mega | Số bán, doanh thu, thời gian trống, số lần tiếp. Đơn 8 cà rốt trước bến. Kết quả Mega, tự chọn gieo cây thứ hai và thời gian chờ |
| Nước ép và tự động | Ba táo thành một nước, kiểm nguồn quà, reserve, fallback khi bán táo. Ghi điểm dừng của từng công cụ, thời điểm mở Harvester và preview Grand Opening; T4 chỉ nhận khi Stage 2 đã commit |
| Export tới Research | Ba SKU đã bán. Ghi thời điểm accept, ETA, tỷ lệ 25%, delivery, RP, node mua và thay đổi thực. Chuyến hướng dẫn dùng năng lực thật sau Stage 2; đọc mốc V3, không ép Export/Research vào 30 phút đầu bằng bypass expansion |
| Quay lại | Preset, đơn, thời gian vắng, nguồn hoạt động, lý do dừng, report khớp ledger và hành động sửa đầu tiên |

Khi lệch mục tiêu, tách thiếu nguồn, thiếu tiền, thời gian đi, nút khó thấy, tác động quota và xe. Ghi cấu hình đã chạy, không sửa giá hay thời gian test cho khớp. Chỉ đổi balance có lý do, version và phép đo lại cùng điều kiện theo [§9.11–9.12](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-9.11).

## V3 · Nhịp doanh nghiệp và đường không bị ép layout

Các mốc 1/5/10/15/30/60 phút, Grand Opening 45–90 phút và Great Ranch 8–16 giờ là **design targets**, chưa phải playtest. Đọc [WEB_BALANCE_V3](../economy/WEB_BALANCE_V3.md), [WORLD_PROGRESSION](../gameplay/WORLD_PROGRESSION.md) và báo cáo economy simulator để biết assumptions. Không dùng số mô phỏng làm lời khẳng định retention hoặc thời gian người thật.

Chơi ít nhất các chiến lược: crop-heavy, animal-heavy, chế biến, ưu tiên retail, ưu tiên export và giữ sample hiếm. Không bắt occupancy/employee/animal count để đạt gate. Người chơi được mở ranch dù đang 0 pen; 36 pen chuyển nguyên sang ranch và giải phóng home để trồng.

Ghi dopamine theo nguồn: first sale, mua đất, tier appearance, Lucky, Rush, Mega, mutation/collection, Mystery Truck, first contract và expansion reveal. Nếu mở quá nhiều panel cùng mốc, dời introduction/theo goal priority đã duyệt, không tự bỏ hệ thống. Supermarket thiếu hàng hoặc checkout phải có bottleneck diagnostics giúp hiểu nên nâng gì.

Đo hành động lặp lại do chuyển map: remote overview phải xử lý recipe/reserve/allocation/automation/export theo quyền; không ép đi lại mỗi sản phẩm. Warm transition và camera có tác động cảm giác nhưng không được thay economics. Bài chơi mới phải bắt đầu 0 coin/một ô/permanent Carrot chest; fixture giàu chỉ dùng integration.
