# Visual Target V3

## Nguồn đã thực sự xem

Ngày 2026-12-29, đã mở cả hai PNG dưới đây bằng công cụ xem ảnh. Cả hai RGB **1672×941 px**, được người dùng chọn trong cuộc thảo luận My Farm Market. Bản repo sao chép nguyên byte từ file nguồn; không upscale, crop, chỉnh màu hoặc lấy sprite từ ảnh. Không có ảnh runtime V3 trong tập này.

| ID | File trong repo | Nguồn / trạng thái | Phạm vi được duyệt |
|---|---|---|---|
| `ref.style.master` | [ART_STYLE_MASTER.png](../../references/approved/ART_STYLE_MASTER.png) | Tiny Farm Market by the River.png; concept người dùng yêu cầu tạo | Style midgame: màu, mật độ, tỷ lệ người/cây, nước, ánh sáng, HUD |
| `ref.style.endgame` | [FARM_ENDGAME_REFERENCE.png](../../references/approved/FARM_ENDGAME_REFERENCE.png) | Tier 9 Mega Farm Endgame.png; concept người dùng yêu cầu tạo | Style zoom-out: nhịp ô vuông, đọc production, môi trường, mốc phát triển |

![Tham chiếu midgame](../../references/approved/ART_STYLE_MASTER.png)

![Tham chiếu endgame](../../references/approved/FARM_ENDGAME_REFERENCE.png)

## Quan sát và chuyển thành yêu cầu sản xuất

| Yếu tố | Điều đã quan sát | Quyết định V3 và cách kiểm |
|---|---|---|
| Pixel density | Cụm vuông rõ ở thân cây, mũ, rau, viền; ánh sáng có vùng mịn hơn | Không suy native grid từ ảnh sinh. Game chốt tile 16 px; xem asset native và nearest 2× |
| Nhân vật | Người nhỏ so với plot, đầu/mũ nổi, tay mang thùng/củ quá cỡ | Avatar 16×24; đứng cạnh plot 96 px và cửa T1 vẫn nhận chân/hướng |
| Palette | Emerald/lime tươi, bóng teal, đỏ/orange/gold nổi trên đất | Ramp ART_DIRECTION; kiểm value ngày/đêm, không chỉ saturation |
| Contrast | Rừng tối tạo khung, đường sáng chia plot, hàng nổi không cần panel lớn | Không noise cao trên lối thao tác; ripe crop nhận ở zoom mặc định |
| Tile scale | Ô/đường theo trục ngang/dọc màn hình | Grid 16 px axis-aligned; collider từ world data |
| Building scale | Midgame có nhiều kệ; endgame shop bị nén trong farm cũ | Giữ vật liệu, thay bố cục bằng supermarket độc lập theo chín tier |
| Environment | Rừng/hoa dày ở rìa, sản xuất có hành lang | Decoration band ngoài tuyến chính; deterministic clusters |
| Lighting | Nắng ấm trên-trái, accent nhỏ trên hàng, đèn vùng ấm | Directional art lighting, highlight mask, point lights bounded |
| Shadow | Tán/công trình tối sát chân, bóng dưới-phải | Contact sprites và cast masks theo height, xem SHADOWS |
| Water | Turquoise nông/sâu, glint chữ thập, ripple/foam, cầu che nước | Depth map, masked shader, reflection bounded; Low có tile động |
| UI | Navy/charcoal, border sáng, vàng tiền, bar nhỏ | HTML/CSS tokens; icon pixel gốc, không emoji hoặc chữ raster từ ảnh |
| Object readability | Crop theo cụm, đường chia lưới, mái/tường khác value | LOD vẫn giữ ready/blocked; không che action bằng overlay |
| Detail hierarchy | Thấy vùng sản xuất, rồi shop/máy, sau đó môi trường | Test tìm ba mục cần xử lý; chỉ ghi kết quả khi thực sự kiểm |
| Composition | Midgame thấy grow/process/sell; endgame nhiều phân khu | Stage 1 học chuỗi trong một map; Stage 2/3 dùng overview/map links |

## Không suy yêu cầu gameplay từ ảnh

Giá, giờ, nhiệm vụ delivery, cần câu, kính thiên văn, số ô vẽ thực tế và loại động vật trong ảnh không tự thành feature. Ảnh không chứng minh pixel grid hoàn hảo, sprite độc lập, collision, shader thật, FPS, quyền asset game tham khảo hoặc chất lượng gameplay. Concept style được duyệt không làm asset chưa tạo trở thành `approved`. Layout endgame cũ không cho phép giữ cửa hàng trong một plot.

## Bộ cảnh đích và cách so

[20 prompts](REFERENCE_GENERATION_PROMPTS.md) quy định từng concept. Mỗi concept ghi map/stage, mục tiêu, phiên bản prompt và review; runtime screenshot thêm build, fixture, camera, zoom, preset, viewport, DPR và người mở xem. Chụp cùng vị trí logic, không crop để che lỗi. So màu/silhouette/lớp; latency/animation dùng video. Không dùng một chỉ số giống ảnh giữa hai bố cục khác nhau để chứng minh nghệ thuật.

P16 phải có scene nhỏ chạy thật, ảnh desktop rộng và thu gọn và review độc lập. Scene chưa đạt thì sửa mẫu trước khi làm toàn bộ 17 crop hoặc chín store tier. State/simulation độc lập visual approval vẫn tiếp tục. Đã có hai ảnh gốc và [ảnh kỹ thuật P15](../evidence/P15_FOUNDATION.md). Cổng visual slice P16 vẫn mở.

## P15 measurement log

Both supplied originals opened at 1672×941. SHA-256 matches [the original names and byte records](../../references/approved/provenance.json). Coordinates below are visual estimates in source pixels, upper left inclusive, lower right exclusive, uncertain by about 2–4 px on soft edges. They describe silhouettes, never collision or a recovered native grid.

| Original | Character (hat to feet) | Building excluding cast shadow | Relative scale and pixel marks |
|---|---|---|---|
| Master | Worker (236,215)–(275,264), 39×49 | Striped shop (80,315)–(673,638), 593×323 | Shop 6.6 worker heights tall. Apple crown and trunk (768,87)–(875,213) about 2.6 heights. Eyes near (251,236) about 3×5, path seams roughly 3 px. |
| Endgame | North path (487,65)–(510,95), 23×30 | Red depot (18,373)–(317,548), 299×175 | Depot 5.8 heights. Bed (357,75)–(492,198) about 4.1 heights deep. Hat band roughly 2 px, river cross strokes about 2–3 px. |

The smaller figures retain dark boots, a bright brim and compact face even as the buildings and plots change. At 1× use a 24 px canvas for a standing figure and a 96 px bed. Keep highlights clustered on the upper left, darker teal at the tree line and the path quieter than the crop. The P15 bridge study deliberately relocates the path and removes commerce to test style independently of the depicted layouts.

## Composition after P15

Use [authored districts](WORLD_DESIGN.md) for silhouettes and path placement. Framing trees, quiet grass, readable soil edges and river glints carry the reference style. Keep the willow green open, distinguish buyable trailheads from decorative clearings, and compare Family, full home and ranch at Fit and interaction scales. Reuse the P15 study assets where suitable.
