# Các pose và silhouette cần đối chiếu

Đọc [§9.2–9.4](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2439-L2496) trước khi làm nhân vật. Lưu đường dẫn bộ frame, hướng, thời lượng, pivot và nguồn sử dụng của từng sheet đã duyệt. Đối chiếu khi đứng trước và sau vật thể cao.

| Nhóm | Cảnh cần xem |
|---|---|
| Avatar | Bốn hướng đi/đứng, quay góc, tưới, thu, mang hàng. Mũ không thay collider chân 8×8, nhân vật sau mái vẫn thấy được |
| Khách | Ít nhất bốn silhouette, tư thế đi, chọn, thanh toán, rời. So hai mật độ NPC trên cùng chuỗi receipt |
| VIP | Ít nhất ba silhouette khác khách thường, hiện trạng thái chờ, giao dịch và rời. Thử hết hạn trong khi đang mở panel |
| Chồng cảnh | Khách xuống bus, xe hàng đỗ, avatar đi ngang và nhân vật đứng trước xe. Không ai chặn điểm thao tác, cướp focus hoặc tạo sale từ pose |

Dùng [quy trình animation](../../docs/design/ANIMATION.md) để thử skip và replay. Cảnh tham khảo không tự chứng minh quyền đóng gói asset.
