# Hồ sơ nguồn và đối chiếu tài sản

Thư mục này dùng để tra quyết định art và quyền sử dụng. Manifest chạy trong game thuộc [pipeline phát hành](../../docs/design/ASSET_PIPELINE.md). Khi có tài sản cụ thể, lưu hồ sơ hoặc trỏ đến hồ sơ có sẵn, tránh sao chép atlas và nguồn đóng gói.

| Dữ liệu cần ghi | Câu hỏi khi review |
|---|---|
| Tên, nguồn, người tạo hoặc công cụ, ngày, phạm vi quyền và nghĩa vụ ghi công | Được đóng gói hay chỉ dùng để tham khảo? Tệp nguồn có quyền chỉnh sửa không? |
| ID manifest, content ID, phiên bản, trạng thái, đường dẫn nguồn và bản xuất | Từ một SKU có đi tới đúng icon và trạng thái world được không? Từ một atlas có tra ngược được tất cả nơi dùng không? |
| Với hình, quy cách pixel, frame, pivot và ảnh so trên nền thật | Có lệch màu, bóng, cắt chân, mất dấu hoặc vi phạm bounds không? |
| Với âm, Audio ID, ghi nhận sản xuất, loop, bus, thời lượng, giới hạn voice | Có khớp [§9.7](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2525-L2547), giữ quyền sử dụng và hoạt động khi tab ẩn/hiện không? |
| Build và người duyệt, kết quả, giới hạn | Có bằng chứng xem hoặc nghe file cuối từ build, hay mới duyệt bản phác? |

Bộ chưa rõ nguồn không đủ điều kiện phát hành. Không lấy hình và nhạc của game tham khảo đưa vào bản chạy.
