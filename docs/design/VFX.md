# Hiệu ứng, tầm nhìn và chi phí dựng cảnh

Đối chiếu [§9.3–9.6](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2468-L2523) và [§9.14 A](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2635-L2660). Bảng preset gốc là nguồn duy nhất cho giới hạn NPC, cây gần/xa, hạt, bóng, nước, ánh sáng và DPR. Người làm P02.12 thiết lập giới hạn, P06.12 dùng queue, P12 nối lịch, P13.07 và P13.12 hoàn thiện.

- **Mưa, gió và đêm** đọc eventId và thời gian còn lại từ scheduler. Vẽ lớp phủ dưới icon và HTML. Nước dưới cầu có mask. Cảnh đêm không làm menu tối theo. Tắt shader vẫn thấy tên thời tiết, tác dụng, hạn còn lại. Tắt hình mưa giữa vụ không thay work hoặc odds.
- **Mutation và kỷ lục** đọc kết quả đã lưu. Dùng hình dạng ngoài màu theo §9.5, ví dụ pha lê, băng, cánh, vòng sao hay quỹ đạo. Kỷ lục có bằng chứng so sánh cân thật. Reduced motion dùng badge tĩnh, tắt nháy và giữ dữ liệu. Mega chạm trần hình vẫn tăng cân hiển thị.
- **Hàng loạt** giới hạn cây gần theo preset 9/16/tối đa 49. Lô cực lớn dùng cụm và nhãn. Thu nhiều ô gộp hiệu ứng thông thường, giữ lựa chọn chờ. Offline dài chỉ minh họa mẫu và chuyến đại diện.
- **Kiểm phản chứng** dùng cùng F20, camera, command và timestamp. Chạy thấp/vừa/cao, tắt FX, chạy không renderer. So ledger, RNG gameplay, record, số khách mua và hàng. Khác giao dịch là lỗi. So ảnh có và không FX để tìm chữ bị phủ, nháy, hở mask và sprite cắt mép.

Chỉ tối ưu sau khi đo theo [Performance](../testing/PERFORMANCE.md). Giữ nội dung và phản hồi bắt buộc khi thay batching, culling và pool. Ghi lại số đối tượng cùng preset thay vì chỉ báo FPS.
