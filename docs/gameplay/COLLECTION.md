# Collection, quyền sở hữu và kỷ lục

P06.06–P06.08, P06.12, P10.06 và P11.14. Đọc [mô hình vị trí](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L583-L609), [quy tắc gộp và migration](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L714-L726), [dữ liệu Collection](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1398-L1417) và [thẻ mẫu](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2277-L2284).

## Tách lịch sử khỏi món đang có

- Index ghi crop × size × mutation, lần thấy đầu, tổng từng nhận, kỷ lục và nguồn khi nhận. Lịch sử nổi bật giữ 100 lần phá gần đây, gộp phần cũ vào tổng. Bán đi làm giảm sở hữu, không xóa lịch sử.
- Gộp mẫu tự bảo vệ chưa chọn khi SKU, size, mutation, Double Money và chính sách bảo vệ khớp. Giữ qty, min/max, ID tốt nhất và khoảng nguồn. Không roll lại cân khi tách. Một record đã tách làm vật phẩm phải trừ khỏi pile.
- Đặt tên, pin, trưng bày cần dữ liệu chính xác. Giữ ID, gram, thời điểm và nguồn gốc. Khi đã đủ 256 mẫu chi tiết, chặn pin thêm. Migration gặp nhiều hơn vẫn giữ nguyên, không áp trần này cho pile và kỷ lục.

## Từ thẻ mẫu tới giao dịch

Hiện lọc All, New, Protected, Showcase, Records, tìm theo giống, sắp theo giá hoặc cân và giữ vị trí cuộn khi quay lại. Chuyển mẫu vào Showcase đổi location. Tháo khi không đủ chỗ dùng chờ nhận. Đưa từ archive sang kho để dùng tự động cần mở bảo vệ chủ động và kiểm cap trong cùng giao dịch. Không để cờ mở khiến máy hút hàng trực tiếp từ archive.

Bán chủ động từ archive qua `SellSpecimen` cần người chơi cho phép bỏ bảo vệ và xác nhận đúng món, không cần chỗ trung gian. Mẫu đang trưng bày phải tháo trước. Lệnh bán hàng thường không gom các mẫu vừa mở khóa vào mặc định.

Dùng `F22_PROTECTED_PILES`, `INV-02` ở §11.3, `OFF-10`, `SAVE-09` và `NIGHT-01`. Lần lượt bật toàn bộ tự động hóa, thử thiếu chỗ khi mở bảo vệ, bán một phần, di chuyển mẫu lúc đề nghị còn mở rồi reload. Đối chiếu số lượng từng vị trí, giá, exact ID, kỷ lục và tham chiếu Showcase.
