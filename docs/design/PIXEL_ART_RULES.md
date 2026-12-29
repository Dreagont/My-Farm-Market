# Pixel Art Rules V3

## Lưới và kích thước

Một world tile = 16×16 native pixel. Plot sản xuất = 6×6 tile, lối đi rộng tối thiểu hai tile và khoảng trống theo WORLD_DESIGN. Character 16×24, icon hàng/HUD 24×24 với hit area 44 CSS px. Đây là quyết định sản xuất V3, không phải số đo từ concept. Mọi asset khai báo native resolution trong [manifest](ASSET_MANIFEST.md).

Vẽ ở kích thước gốc; không vẽ 4K rồi resize/pixel filter. Biên 1 px có chủ ý; không anti-alias hoặc lẫn pixel 2×/3× trong một sprite. Chi tiết vật liệu thành cụm 2–3 px; không dùng gradient mịn thay hình. Pixel vuông; nhân vật dùng sheet bốn hướng, không xoay tự do một ảnh.

## Clusters, vật liệu, màu

- Mỗi material dùng 3–5 bậc trong palette ART_DIRECTION. Highlights nhỏ, outline là màu tối của vật liệu.
- Tán cây gồm 3–5 khối lá và accent. Đất giữ rãnh/khoảng thở; không noise mọi pixel.
- Năm giai đoạn crop đổi silhouette, lá và quả. Cây lâu năm tách quả; harvest giữ thân.
- Loài khác silhouette. Mutation thêm shape/badge bounded, không chỉ tint mất SKU.
- Nắng/đêm/mưa dùng light layer; không xuất atlas cho từng giờ. Highlight tĩnh cùng hướng trên-trái.

## Pivot, bounds, animation

Pivot pixel nguyên: người (8,23), cow (16,23), crop (8,23) cho frame 16×24. Frame khác khai báo riêng. Sort tại chân/cửa; collider theo layout, tách visual bounds. Frame cùng animation giữ canvas/pivot. Atlas trim phải lưu `orig`/`trim`; không crop từng frame gây nhảy chân.

Walk 4 frame/hướng, cơ sở 120 ms/frame. Idle 2 frame/400 ms tùy loài. Công việc có pose riêng. Ready không phát âm vô hạn. Crop sway tắt ở Low, tối đa 1 native px Medium và 2 px High/Ultra; root không di chuyển. Animation không cấp tài nguyên.

## Camera, sampling và xuất

Texture source dùng nearest; không tạo mipmap làm mờ sprite. Renderer world anti-alias off; CSS canvas `image-rendering: pixelated`. Zoom nguyên/camera snap phải cho pixel đều. Wheel zoom/fit ở scale phân số vẫn nearest nhưng pixel có thể rộng không đều; không hứa pixel-perfect mọi zoom. Kết thúc zoom snap về scale nguyên khi gần trong 5%; fit overview giữ toàn map và dùng LOD.

Camera logic dùng số thực; render translation có thể snap theo output grid mà không sửa logic/state. Pointer dùng đúng ma trận cuối đã vẽ. HUD/HTML ngoài world filter. Production asset không thay bằng geometry debug.

Atlas mặc định 1024×1024, tối đa 2048×2048 nếu profile chấp nhận. PNG RGBA; alpha ngoài hình bằng 0, giữ màu cạnh để tránh halo. Extrude 2 native px và gutter 2 px; không rotate frame. UI 9-slice giữ góc. Không dùng concept làm background gameplay.

## Kiểm đầu vào và đầu ra

1. Mở native 1×, nearest 2×, đặt cạnh sprite khác; so density/silhouette/pivot/hướng sáng/ramp.
2. Kiểm frameRect trong ảnh, alpha/bounds/padding, mép atlas khi pan/zoom.
3. Chạy ready/running/blocked và bốn hướng, ngắt animation; kiểm foot sliding.
4. Đặt trên grass/soil/path/water, ngày/đêm/mưa. Grayscale so value; icon đọc khi thu nhỏ cửa sổ PC.
5. Chạy manifest validator. `planned` chưa có file hợp lệ cho tài liệu; build có nội dung enabled thiếu asset approved phải fail.
6. Lưu ảnh native/runtime, nguồn, license và người duyệt; không đổi acceptance để hợp thức hóa kết quả.

Lỗi chặn: blur, density lẫn, sprite cắt, emoji, watermark không rõ quyền, copy asset game khác hoặc asset thiếu bị thay bằng rectangle. Lighting mềm chỉ ở lightmap/glow; base color không blur.

## P15 production key

[Native scales and material ramps](../../src/content/palettes.ts) transcribe ART_DIRECTION in dark-to-light order. Frames use top-left coordinates, x right, y down. At 16 px/tile an oak crown occupies up to 48×64 px but only the trunk base has a 1×1 tile footprint at (1,3). Its sorting foot is (24,63). Avatar and carrot feet are (8,23). A 0.75×0.5 tile foot area at (0.125,1) excludes the avatar hat. Terrain, crop samples, glows and icons never supply movement blockers. Use world terrain for river and bridge passability. The technical study does not grant land or instantiate gameplay collision.
