# WEB_BALANCE_V2 và cách đánh giá thay đổi

P03.01, P08.15–P08.16, P09.16, P11.15 và P14.02–P14.04. Áp [thứ tự ưu tiên và nhãn](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L48-L67). Theo đó, các giá trị WEB_BALANCE_V2 trong §5–7 và §9.14 là cấu hình ban đầu. Mốc thời gian mục tiêu cần đo. Chỉ báo cáo kết quả có bằng chứng từ đúng build.

## Nơi đọc dữ liệu

- [Danh mục và điều kiện](CONTENT_CATALOG.md) dẫn đến từng bảng giá, sản lượng, nguồn, số lượng theo phase, quyền mở và thời gian. Giữ `contentVersion` trên cùng nguồn dùng để build.
- [Phép tính](ECONOMY_FORMULAS.md) chỉ rõ đơn vị, chỗ làm tròn và ví dụ kiểm tra. So kết quả preview với receipt từ cùng logic và cùng trạng thái.
- [Đường 30 phút](FIRST_30_MINUTES.md) tách phép tính của tài liệu khỏi trải nghiệm người chơi. Với P09, ghi thêm [20 phút, 1/4/12/30 giờ](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3060-L3064). P14 so cả sau 30 giờ giữa các chiến lược ở [farm kín](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3123-L3127).

## Khi mục tiêu bị lệch

Ghi commit, build, schema, content và balance version, fixture, seed, đồng hồ, thao tác, trạng thái đầu và kết quả. Dùng [chẩn đoán theo triệu chứng](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2608-L2617) và [hướng dẫn đọc số](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3676-L3684). Tách thu gộp, tiền ròng, doanh thu Rank và RP. Tách sản lượng thật khỏi công suất khi đủ đầu vào. Tách thời gian đầy xe, đợi xe và thao tác.

Nếu Rush ít tiền, kiểm tra tồn đầu, số lần tiếp hàng, thời gian kệ trống, capacity và demand trước. Nếu nâng cấp không đổi thu nhập, gỡ khâu hạn chế rồi đo lại. Nếu chưa nhận đơn, xác định thiếu SKU, thiếu tier hay người chơi không hiểu tỷ lệ chia. Không tự giảm giá, thay odds, cấp quà hoặc ép mốc để nghiệm thu.

Khi phạm vi cho phép thay balance, đổi một nhóm tham số, ghi lý do, tên, giá trị trước/sau, version và fixture chịu ảnh hưởng. Chạy lại cùng tình huống. Áp [bảng tương thích](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3657-L3674) để giữ biên lai, quyền đã mở, vụ, mẻ, escrow, đơn, pending và kết quả RNG cũ. Tính kỳ vắng bằng pack cũ tương thích trước khi chuyển sang cấu hình mới. Thiếu pack thì ghi lỗi cụ thể, không dùng giá mới tính ngược lịch sử.
