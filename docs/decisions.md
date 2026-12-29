# Sổ quyết định

Các quyết định sản phẩm D01–D12 nằm ở [§1.6](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L151-L167). Bản web 2.0.1 bổ sung ba quyết định dưới đây vào WEB_BALANCE_V2. Các điều kiện triển khai nằm trong Master Plan.

## Quyết định thiết kế ngày 29/12/2026

| ID và phase | Luật đã chốt | Lý do và cách xác minh |
|---|---|---|
| SPEC-01 · P04.07, P09.01, P11.03 | [Seed Shop §5.4](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1102-L1121) cho mỗi giống Legendary được chọn 1 gói giảm 10% mỗi kỳ 5 phút. | Cả hai giống đều là cây lâu năm. Một gói đủ để bắt đầu trồng, giá thường vẫn luôn có khi đã mở. So stock riêng từng giống, reload và giao dịch sát biên kỳ theo [catalog](economy/CONTENT_CATALOG.md). |
| SPEC-02 · P08.12 | [VIP §6.11](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1564-L1572) mở quyền hướng dẫn từ tier 4, đợi đủ 2 món thường cùng SKU tại một nguồn hợp lệ và hết bận mới phát. | Người chơi không thấy yêu cầu bất khả thi hoặc mất thời gian khi đang gom hàng. Thử các biến thể 1+1, nguồn bị khóa sau preview, quyền gọi lại và hết hạn theo [khách](gameplay/CUSTOMERS.md). |
| SPEC-03 · P10.03, P12.04, P14.01 | [Lịch §9.14C](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2689-L2696) chỉ xét mốc phút đang hoạt động. Tách [VIP-OFF-01](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3335) thành hai nhánh độc lập cùng ID. | Rush 60 giây thực đã hết sau một giờ. Nhánh vắng ngắn kiểm lượt mới phải đợi Rush và đủ 90 giây sau phát. Đối chiếu [mốc UTC](testing/INTEGRATION_TESTS.md#vip-off-01). |

Chưa có schema game phát hành để migration. Khi triển khai, lưu lượng ưu đãi đã mua theo giống/kỳ, trạng thái đã xem và xử lý của tutorial, snapshot và hạn UTC của offer đã phát. Không khôi phục lượt thường chờ qua lần ẩn/đóng tab. Giữ công thức Marketing, giá gốc, lịch Rush và xác suất hiện hành.

## Tổ chức công việc

| ID | Quyết định | Lý do và tác động |
|---|---|---|
| OPS-01 | Giữ tên hai nguồn ở root. Master Plan gốc 2.0 còn trong [Git](https://github.com/Dreagont/My-Farm-Market/blob/a9f83e13ac9871245827599457a2f02e623fe47b/MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md). Phiên bản đang kiểm là 2.0.1 và GDD 2.1. | URL cũ và số dòng còn dùng được. Không nhân bản vào docs/source. Công cụ so SHA-256 sau chuẩn hóa CRLF, phân biệt mục thật với heading trong template. |
| OPS-02 | Dùng [progress.json](progress.json) làm sổ thực thi. Sinh progress.md, PHASE_STATUS, phase và bảng tra từ nguồn bằng sync. | Tránh cập nhật hai lần. Khởi tạo trước P00 theo yêu cầu điều phối, P00.01 vẫn phải kiểm checkout và Pages mới. |
| OPS-03 | Giữ nguyên phụ thuộc §10. Bổ sung thứ tự nội bộ và 208 ca CF trong [tasks.txt](../tools/validation/tasks.txt). | Agent có thể làm phần độc lập khi bị chặn. CF bổ sung, không thay thế ma trận §11. Bộ mã INV ở §3.11 độc lập với Test ID cùng chữ ở §11.3. |
| OPS-04 | Đặt IN_REVIEW giữa IMPLEMENTED và VERIFIED. Phân biệt kiểm tra cấu trúc bằng chứng với đánh giá bằng mắt và chạy game. | Xác minh live cần URL, workflow và build khớp. P00.05 giữ cách viết tên script trong bản gốc, khi triển khai chọn tên chạy được thống nhất trong package, CI và README. |

## Cách ghi quyết định tiếp theo

Nêu ID, ngày và task. Gắn dòng đặc tả, vấn đề, phương án chọn, lựa chọn bị loại và lý do. Ghi config trước/sau, schema, tác động lên vụ/mẻ/đơn đang chạy, migration, test/fixture, kết quả và cách quay lại. Nếu liên quan sản phẩm chưa được chốt, ghi đề xuất trong [vấn đề mở](KNOWN_ISSUES.md) trước khi coi là luật. Xem [§12.5](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3657-L3675).
