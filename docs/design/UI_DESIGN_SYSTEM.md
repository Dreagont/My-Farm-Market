# Giao diện HTML/CSS trên world Pixi

Áp dụng cho P00.07, P01.10–P01.14, P02.06–P02.12 và mọi panel mới. [§8.4–8.7](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2108-L2176) quy định ngưỡng và bố cục. [§8.19](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2352-L2371) quy định đủ mã lỗi, câu hiện và hành động khắc phục. Dùng [danh mục màn](SCREEN_SPECIFICATIONS.md) khi nối dữ liệu.

## Từ ý định đến kết quả

UIStore giữ panel, tab, filter, preview và pending. Selector trả DTO có revision. Nút gửi ID và ý định, lượng là chuỗi thập phân. Simulation kiểm lại điều kiện phù hợp với lệnh theo [§3](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L495-L511). Nếu quote đổi, `STALE_STATE` làm mới preview và yêu cầu xác nhận lại. Chênh revision do giao dịch khác không tự động vô hiệu hóa một thao tác còn hợp lệ.

- Khóa đúng nút đang chờ, hiện spinner sau 150 ms, giữ panel và lựa chọn khi thất bại. `ALREADY_APPLIED` hiện kết quả cũ đúng một lần. Phân biệt lưu xong với đang lưu, lỗi lưu và tab chỉ xem.
- Hiện số gọn có cách xem và sao chép số nguyên đầy đủ. So affordability bằng query. ETA ghi rõ giả định, nguồn thiếu và nút sửa. Giá nhiều cấp là tổng các cấp thật. Không ép ví, qty hoặc giá sang Number để tính.
- Ưu tiên lỗi lưu → khôi phục hoặc lựa chọn bắt buộc → báo cáo offline → mục tiêu tutorial → thông báo thường. Một modal chính, drill-down có nút trở lại. Trả focus về điểm mở sau khi đóng. Panel quản lý không tự dừng kinh tế.

## Bố cục và input

| Tình huống | Hành vi cần thấy |
|---|---|
| Desktop từ 1024 CSS px | Panel 360–420 px bên phải, modal lớn tối đa 960×720 px, tối đa ba toast. World không nhận click xuyên |
| Mobile dưới 768 CSS px | HUD tối đa hai dòng, Farm / Kho / Xây-Nâng / Thêm. Sheet tối đa 78% chiều cao khả dụng. Màn lớn có header và action cố định, một toast, cộng safe area |
| Tablet và ngang ở khoảng giữa | Kiểm từng viewport tại §11.10. Đổi cách xếp theo vùng còn lại, không ép cột desktop khiến mất CTA. Ghi quyết định breakpoint thực tế |
| Điều khiển chính | Vùng chạm ít nhất 44×44 CSS px, nội dung từ 14 px, mobile ưu tiên 16 px. Giữ dấu tiếng Việt rõ. Không phụ thuộc hover, màu hay âm thanh |
| Pointer | Tap ≤8 CSS px và ≤350 ms, kéo >8 px hủy tap, giữ 450 ms mở thông tin. Vùng thời gian giữa tap và giữ không tự suy thành mua. Pinch hủy cả hai tap đến khi nhả hết. Cuộn panel ưu tiên hơn zoom |
| Bàn phím | Tab/Shift+Tab theo thứ tự đọc, Enter/Space một lần, Esc đóng lớp gần nhất. Khóa focus trong dialog. Xóa trạng thái phím giữ khi mất focus hay mở input |

Thử [UI-01 đến UI-08](../testing/E2E_TESTS.md) và ghi lại ảnh thật theo [Visual QA](../testing/VISUAL_QA.md).
