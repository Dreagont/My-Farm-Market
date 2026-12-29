# Bản đồ, di chuyển và chọn đúng mục tiêu

P02.01–P02.12 dựng nền cho P04 xây dựng, P11 khi 36 ô kín và P13 khi bổ sung hình cuối. Dùng nguyên bảng tọa độ và điểm đứng [§8.1](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2040-L2073), chính sách footprint [§8.2](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2075-L2092), di chuyển và input [§8.3–8.5](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2094-L2140), lớp vẽ [§9.3](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2468-L2479).

## Một nguồn hình học

Map 64×56 tile, mỗi tile 16 world pixel, gốc trên trái. ID `plot:r:c` lấy từ lưới 6×6. Góc tile `(6+5*c,8+5*r)`, mỗi ô chiếm 4×4, phần cách một tile là lối đi. Ví dụ quầy `plot:5:2` bắt đầu tại (16,33), ruộng `plot:5:3` bắt đầu tại (21,33), nhân vật đứng giữa tile (21,38) nhìn bắc. Khớp layout với module content duy nhất, tách dữ liệu biến đổi của save khỏi collider tĩnh. Không suy vùng đi từ pixel.

| Hành động | Kiểm tra thực tế |
|---|---|
| Đi từ cổng đến bốn shop, quảng trường, bến, bệ Mega | A* bốn hướng qua cầu x43..48 y39..42. Sông x44..47 chỉ đi được trên cầu. Nhân vật đi 5 tile/s với chân 8×8 pixel. Đất chưa mở đi được nhưng chưa cho xây |
| Bấm đối tượng ở xa, rồi đổi mục tiêu | Chỉ giữ một đích và một ý định theo ID. Vào trong 1,25 tile của điểm thao tác và có đường nhìn thì đọc lại trạng thái. Đích đổi collider thử tìm lại đường một lần rồi báo nếu bị chặn. Click mới, WASD, Esc hủy ý định cũ |
| Đặt công trình rồi hủy, thử chồng lên chân nhân vật | Preview cho thấy footprint, cửa và lỗi. Giữ vị trí ban đầu tới khi commit. Từ chối khi chân cản, chỉ vị trí. Không di chuyển người để ép lệnh hợp lệ. Duy trì đường từ cổng tới mọi điểm đứng |
| Dời quầy, đổi tier, kéo camera | Quầy duy nhất tại hàng 5, nâng tier giữ footprint. Mái mờ còn 45% khi che nhân vật. Tính sortY từ chân, giữ bounds tách hitbox. Xe và NPC có thể đổi đường, không hủy receipt đã ghi |
| Pan, pinch, đổi kích thước và chọn lại | Zoom 0,6–4, mặc định PC 1,5 và mobile 2 CSS pixel/world pixel. Chuyển tọa độ ở pointer-up theo đúng camera đang vẽ. Giữ lựa chọn khi resize, hủy gesture cũ. “Về farm” giữ zoom, “Xem toàn farm” tính cả Mega sau khi trừ HUD |

Xếp nền → nước dưới cầu → bóng/chọn ô → vật thể theo chân → mái/tán → FX → thời tiết → nhãn world → HTML. Đối chiếu [UI-01, UI-02, VIEW-01](../testing/E2E_TESTS.md) và các cảnh [môi trường](../../references/environment/README.md) khi đổi z-order, camera hoặc collider.
