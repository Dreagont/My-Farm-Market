# Quyền tự động hóa và giới hạn chi tiêu

P07.07–P07.13, P09.12–P09.15, P10.07, P10.15, P11.07 và P11.13. Bảng [giá, điều kiện, preset và quyền](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1221-L1245) áp dụng toàn farm. Đọc [work và thời gian thực](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L535-L562) và [kế hoạch trước khi rời](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2323-L2334).

## Thử tắt từng công cụ trong cùng một bản lưu

| Tắt hoặc thiếu | Điểm dừng cần giải thích |
|---|---|
| Sprinkler | Ruộng lớn bình thường, còn quyền tưới tay nếu chưa tưới |
| Auto Planter | Ruộng một vụ đã chuyển hết hàng chờ gieo, cây lâu năm vẫn có đợt quả tiếp |
| Harvester | Cây chín chờ thu, không tự nhận lô chỉ vì mở Planter |
| Auto Stocker | Kệ vẫn bán tồn có sẵn, muốn tiếp thêm phải bày tay |
| Auto Feeder | Chuồng cần nạp đúng feed. Máy ép có repeat riêng |
| Drone | Không có thu gom theo bộ lọc của Drone. Lượt Lucky và diện tích giữ nguyên |
| Farm Manager | Các thiết lập đã có vẫn kiểm tra theo quyền riêng. Không tự đổi hợp đồng, nâng cấp hoặc tiêu mẫu quý |

Mỗi tác vụ dùng lệnh gốc và cùng quy tắc bảo vệ như thao tác tay. Máy kéo là lệnh chủ động nhiều ô, có kết quả riêng từng ô. Thử một ruộng chưa chín giữa hai ruộng Ready. Không hoàn tác các ruộng hợp lệ. Với Farm Manager, xem trước phạm vi và phần thay đổi, xác nhận rồi kiểm tra lại từng lệnh. [Tự giao](EXPORT.md) mở sau 3 chuyến, không cần Manager.

## Ngân sách

Mặc định tự mua hạt và feed đều tắt. Bật từng loại cần giới hạn riêng theo giờ UTC và tiền tối thiểu giữ lại. Ước tính khi đổi giống hoặc thêm ruộng chỉ là đề xuất. Vượt ngân sách thì dừng giao dịch, báo số thiếu, vẫn dùng tồn đủ nguyên liệu theo policy. Giữ ID giờ và số đã tiêu qua reload, lùi đồng hồ và chia đoạn offline.

Chạy `FARM-01`, `INV-02` ở §11.3, `OFF-03`, `OFF-05`, `OFF-09` và `RES-03`. So dự báo 1/4/8 giờ với thời điểm ngừng thực trong `F31_OFFLINE_BLOCKED`. Bằng chứng cần ghi công cụ sở hữu, công cụ bật, ngân sách trước/sau và lệnh cuối trước khi dừng.
