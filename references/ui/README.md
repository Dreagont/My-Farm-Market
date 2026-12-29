# Cảnh chuẩn để so giao diện

Mục tiêu của bộ ảnh là so cùng thao tác ở hai kích thước [§11.10](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3442-L3455). Khi có bản đã duyệt, ghi đường dẫn ảnh, build, viewport CSS, DPR, ngôn ngữ, nội dung đang mở và phần được dùng làm chuẩn.

- Dọc 360×800 và 390×844, mở kho đầy, chuyển một phần lên quầy, bật bàn phím số rồi làm hiện lỗi thiếu chỗ. Nhìn lượng thật và nút xử lý còn trong vùng chạm.
- Ngang 844×390 và ca riêng P02 800×360, thử mở và đóng sheet khi có toast, xem nút đóng có bị cắt hay không. Tablet 768×1024 thử đổi pointer và touch.
- Desktop 1366×768 và 1920×1080, mở Export lượng 10²¹ và tên dài, rồi đưa focus đến modal xác nhận, đóng và kiểm tiêu điểm trở về. Chụp thêm trạng thái xe bận và hủy khi kho đầy.
- So hai ảnh cùng trạng thái trước/sau sửa với [quy tắc giao diện](../../docs/design/UI_DESIGN_SYSTEM.md). Không dùng ảnh mock để kết luận luồng giao dịch đạt.
