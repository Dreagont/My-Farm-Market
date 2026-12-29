# Sổ quyết định

Các quyết định sản phẩm D01–D12 nằm ở [§1.6](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L151-L167). Bộ dưới chỉ quy định cách tổ chức công việc.

| ID | Quyết định | Lý do và tác động |
|---|---|---|
| OPS-01 | Giữ hai nguồn ở root đúng tên và nội dung Git tại 6b329ef. | URL cũ và số dòng còn dùng được. Không nhân bản vào docs/source. Công cụ so SHA-256 sau chuẩn hóa CRLF, phân biệt mục thật với heading trong template. |
| OPS-02 | Dùng [progress.json](progress.json) làm sổ thực thi. Sinh progress.md, PHASE_STATUS, phase và bảng tra từ nguồn bằng sync. | Tránh cập nhật hai lần. Khởi tạo trước P00 theo yêu cầu điều phối, P00.01 vẫn phải kiểm checkout và Pages mới. |
| OPS-03 | Giữ nguyên phụ thuộc §10. Bổ sung thứ tự nội bộ và 208 ca CF trong [tasks.txt](../tools/validation/tasks.txt). | Agent có thể làm phần độc lập khi bị chặn. CF bổ sung, không thay thế ma trận §11. Bộ mã INV ở §3.11 độc lập với Test ID cùng chữ ở §11.3. |
| OPS-04 | Đặt IN_REVIEW giữa IMPLEMENTED và VERIFIED. Phân biệt kiểm tra cấu trúc bằng chứng với đánh giá bằng mắt và chạy game. | Xác minh live cần URL, workflow và build khớp. P00.05 giữ cách viết tên script trong bản gốc, khi triển khai chọn tên chạy được thống nhất trong package, CI và README. |

## Cách ghi quyết định tiếp theo

Nêu ID, ngày và task. Gắn dòng đặc tả, vấn đề, phương án chọn, lựa chọn bị loại và lý do. Ghi config trước/sau, schema, tác động lên vụ/mẻ/đơn đang chạy, migration, test/fixture, kết quả và cách quay lại. Nếu liên quan sản phẩm chưa được chốt, ghi đề xuất trong [vấn đề mở](KNOWN_ISSUES.md) trước khi coi là luật. Xem [§12.5](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3657-L3675).
