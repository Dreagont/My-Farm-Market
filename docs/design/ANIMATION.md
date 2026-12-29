# Animation theo state và receipt

Giữ số frame, cửa sổ thời gian và điều kiện bỏ qua theo [§9.4](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2481-L2496). P03.08 và P03.11 nối luống, kệ và khách. P05.10–P05.12 xử lý cẩu và chồng sự kiện. P13.05–P13.07 hoàn thiện actor và biểu tượng.

| Trình tự | Điểm ngắt để kiểm thử | Kết quả khi tiếp tục |
|---|---|---|
| Nhân vật đi theo vận tốc view → dừng tại điểm thao tác | Mở panel hoặc bấm đích khác, mất focus | Không có tương tác với ID cũ. Vị trí chân và dáng đứng khớp bốn hướng |
| Receipt tưới/thu → 4–6 frame → trạng thái mới | Tắt animation, reload giữa bó hàng | Buff và tồn kho đã có đúng một lần. Giảm motion vẫn nhận ra vụ đã thu |
| Sale đã ghi → pose chọn và thanh toán | Giảm pool NPC, để khách bị đổi đường | Kệ, biên lai, tiến độ và tiền y như khi render đầy đủ. Không tạo giao dịch từ actor |
| Máy chạy → hết mẻ hoặc nghẽn | Đổi recipe hoặc pause ngay trước khi frame lặp | Pose dựa trên mẻ và chỗ thật. Phân biệt running, starved, blocked, ready kể cả khi chỉ còn icon |
| HarvestMega → cẩu 4–7 giây → chọn kết quả | Bỏ qua ở bước móc, nâng, đưa hàng hoặc reload | Trở về cùng lựa chọn đang chờ. Giữ một ID. Chọn bán hoặc trưng bày mới Resolve. Khôi phục camera |
| Dispatch thành công → xe rời | Reload trước khi xe chạy, tắt âm | Đơn đã giao, ví và RP đúng một lần. Không dựng lại cargo. Nếu lưu hỏng trước receipt, giữ Ready |

Dùng video ngắn hoặc chuỗi frame cùng mốc thời gian để xem bước chân trượt, khựng khi đổi hướng, pop-in, reset pose, nhấp nháy và phản hồi quá chậm. Chạy lại với reduced motion, đối chiếu ID và state. Sau 100 lượt Rush/giao, kiểm pool, listener và đối tượng sống theo [P13.05](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3171).
