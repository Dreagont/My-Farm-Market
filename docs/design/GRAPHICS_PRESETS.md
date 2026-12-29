# Graphics Presets V3

Mọi số dưới đây là **giới hạn thiết kế để benchmark**, chưa là kết quả hiệu năng. Preset chỉ đổi presentation; không đổi sản lượng, khách mua, thời tiết authoritative, Lucky/mutation, xuất khẩu, offline efficiency hoặc thời gian. `activeMapId` cũng không quyết định economy.

| Thành phần | Low | Medium | High | Ultra |
|---|---:|---:|---:|---:|
| Backing canvas DPR cap | 1 | 1.25 | 1.5 | 2 |
| NPC khách visible | 8 | 16 | 32 | 48 |
| Nhân viên visible | 4 | 8 | 12 | 16 |
| Animal actors visible toàn map | 12 | 24 | 48 | 72 |
| Crop sprites per nearby visible plot | 9 | 16 | 25 | 36 |
| Crop xa / overview | 1 authored cluster | 4 clusters | 9 clusters | 9 clusters |
| Tractor / freight actors | 1 / 2 | 2 / 3 | 3 / 4 | 3 / 6 |
| Weather particles toàn viewport | 80 | 160 | 240 | 360 |
| Feedback particles đang sống | 24 | 48 | 80 | 120 |
| Pollen/leaves/butterflies (shared environment cap) | 12 | 24 | 40 | 64 |
| Active local lights | 2 | 6 | 12 | 20 |
| Lightmap resolution | Authored tint + glows | 1/4 backing | 1/2 backing | 1/2 backing |
| Shadow | Contact + baked directional | Contact + static cast masks | Dynamic cast length/canopy | High + denser canopy masks |
| Water | Four-frame pixel tile, foam | Flow/ripple shader, baked depth/strips | Depth + flow + reflection + refraction + caustics | High with larger ROI/reflection quality |
| Reflection | Off | Authored strips | Half native ROI, 10 Hz | Native ROI, 15 Hz |
| Bloom | Authored glow sprite | Selective 1/4 mask, radius 2 px | Selective 1/4, radius 4 px | Selective 1/2, radius 6 px |
| Wind | Static crop/grass; a few optional drifting leaves | Sway 1 px, 10 Hz | Sway 2 px, 20 Hz | Sway 2 px, 20 Hz, extra detail |
| Sun shafts / dapple | Off / baked | 2 shafts / mask 10 Hz | 3 shafts / mask 20 Hz | 4 shafts / mask 20 Hz |
| Water ripple / glint caps | 4 / 8 | 8 / 16 | 16 / 24 | 24 / 32 |
| Approximate GPU resource budget | 64 MiB | 96 MiB | 160 MiB | 256 MiB |
| Main-thread non-GPU budget/frame | 8 ms | 8 ms | 7 ms | 7 ms |

DPR cap applies `min(devicePixelRatio, cap)` to backing resolution; CSS dimensions and hit areas are unchanged. It is not an instruction to resize source assets. Fractional DPR/zoom may give uneven nearest-pixel widths; do not claim perfect integer pixels in these modes. Pixel-perfect viewing is available at integral zoom/DPR combinations and is checked separately.

## Nội dung và crowd sampling

NPC/animals là mẫu hình ảnh của activity thật. Retail vẫn bán theo aggregate transaction và shelf availability; không có hàng thì không tạo khách checkout nhận tiền giả. Cảnh đông tạo nhiều nhóm đi/chọn/xếp hàng theo counters, nhưng cap actor không cap customer throughput. Animal productivity đọc pen state; giảm actor không mất animal entity. Tooltip nêu quy mô đàn/đơn hàng thực khi khác số hình.

Mọi preset giữ bản đồ, đường đi, ready/blocked indicators, item identity, giao diện và sự khác biệt tier. Low dùng asset nước/bóng đã làm riêng, không hình khối placeholder. High/Ultra có đủ pass bắt buộc; thiếu program/asset là lỗi capability, không silently downgrade.

## Chọn và đổi preset

Mặc định Medium, người chơi được chọn. Nếu capability thiếu bắt buộc, đề xuất Low/Medium với danh sách khác biệt; không đổi economy. Khi benchmark quan sát frame time cao liên tục ít nhất 10s, chỉ đề xuất giảm, không tự dao động chất lượng mỗi vài giây. Lựa chọn lưu device preference; đồng bộ save không ép máy yếu dùng Ultra.

Đổi preset lập view transaction: chuẩn bị assets/targets → khóa swap một frame → áp mới → release target cũ; nếu lỗi giữ preset trước. Không reload trang, không reset sim, không replay reward. Reduced motion là setting độc lập với preset; Ultra vẫn tôn trọng nó.

## Cổng

P15 Low/Medium foundation; P16 một scene chứng minh High water/light/bloom cơ bản; P19 tất cả preset hoàn chỉnh. P14 so cùng fixture/commands/timeline tại 30/60/120 FPS, renderer off và Low/Ultra; ledger phải trùng. Screenshot comparison cần thiết bị/viewport/DPR ghi thật. Không dùng preset thấp để tuyên bố đã đạt visual Ultra.
