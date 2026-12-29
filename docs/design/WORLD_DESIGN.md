# World Design V3 — hình học, đường đi và camera

Nguồn hình học có thể đọc bằng máy: [world-layout.v3.json](world-layout.v3.json). Tile = **16 world pixel**, gốc trên-trái, x sang phải/y xuống. Rectangle `[x,y,w,h]` tính từ đầu bao gồm đến cuối không bao gồm. Tâm tile `(tx,ty)` ở `((tx+0.5)*16,(ty+0.5)*16)`. Footprint, collider, visual bounds và render sort là bốn trường riêng.

## 1. Bản đồ và quyền đất

| Stage | Map ID / loại | Kích thước tile / pixel | Đất sản xuất | Store |
|---|---|---|---|---|
| 1 | `farm_home` / Family | 64×56 / 1024×896 | 12 vị trí hợp lệ, bắt đầu sở hữu một ô | T1–3, service lot riêng |
| 2 | `farm_home` / Mixed | 96×80 / 1536×1280 | 36 vị trí dùng chung crop/pen | Đã chuyển sang market |
| 2–3 | `market` / Supermarket | 128×112 / 2048×1792 | Không phải plot sản xuất | T4–9, mặt bằng mở rộng riêng |
| 3 | `farm_home` / Crop | 96×80 / 1536×1280 | Tối đa 36 ô crop | Global retail tại market |
| 3 | `ranch` / Animal | 96×80 / 1536×1280 | Tối đa 36 ô pen | Global retail tại market |

Map ID của khu đất cũ giữ nguyên; `kind` đổi family→mixed→crop. Grid là 6×6: góc ô `(8+8*c,16+8*r)`, mỗi ô 6×6, hai tile giữa các ô là đường công cộng. Stage 1 chỉ r=0..2,c=0..3 đủ 12 ô; ô đầu r0c0. Stage 2 cho mua phần còn lại; vùng sản xuất toàn grid là x8..53,y16..61. IDs map-scoped `plot:<mapId>:<r>:<c>` không đổi khi mở biên, camera hoặc art.

Land ownership là state; eligibility không đồng nghĩa đã mua. Mua ô theo adjacency và giá V3; service buildings không tiêu plot. Crop/pen footprint chiếm một plot, nội thất có collider lùi vào 0.5 tile, chừa dải phía nam để tương tác. Stage 3 release pen cũ giữ quyền sở hữu ô home và mở quyền ranch theo [migration](../architecture/MAP_MIGRATION.md); không nhân item hoặc bán pen bắt buộc.

## 2. Family và khu đất gốc

| Vùng | Rectangle tile | Interaction / đường tiếp cận |
|---|---|---|
| Store service lot | (8,4,14,8) | Cửa nam; (15,12), đường y12..15 |
| Processor service | (30,4,24,8) | 12 bay 4×4; `home.proc.00..11` theo JSON |
| Warehouse service | (0,40,6,10) | (6,45), qua đường x6..7; bên trong có hai pad auxiliary 4×4 |
| Mega | (0,18,6,8) | (6,24); visual tối đa 96×128 px nằm trong west strip |
| Crane | (0,28,6,8) | (6,32); xe/dây là view, collider không đổi trong animation |
| River | x58..61, kéo theo chiều cao map | Không đi được ngoài bridge |
| Bridge | (56,26,8,3) | Toàn cầu đi được; đầu đông báo trước vùng mở rộng |
| Seed kiosk ban đầu | (8,44,8,6) | (12,50), nối cổng và đường nam |
| Equipment kiosk | (20,44,8,6) | (24,50) |
| Animal kiosk | (32,44,8,6) | (36,50) |
| Spawn / gate | (15,14) / (15,52) | Đường ngang y12..15 nối aisle x6..7, y38..43 và cổng |

Hai hàng processor có mặt máy trong 3×2 tile phía bắc của mỗi bay, dải thao tác tại hàng cuối bay. Các dải nối qua side aisle x28..29 và x54..55; không dùng footprint bay làm collider kín. Warehouse là service building; pad auxiliary bên trong là module capacity, không phải collider chồng độc lập.

Stage 2 mở đông/nam, giữ sông/cầu/Mega/crane/đường/plot đã có. Ba kiosk NPC ban đầu chuyển theo cùng ID sang seed(68,8,8,6), equipment(80,8,8,6), animal(68,20,8,6), research(80,20,10,8) trước khi cho mua các plot mới ở vị trí cũ. Offer/grant/shop stock giữ nguyên; kiosk là access point của shop, không là inventory copy. Cửa hàng, processor và warehouse entities chuyển sang market theo transaction; home depot sau đó là access representation của kho chung. Sân store/processing cũ được giải phóng cho trang trí hoặc facility nông nghiệp trên service lot, không tự tăng production slots.

Đường ngoài grid x6..7/x54..55, y14..15/y62..65; đường giữa ô tại `x=14+8*c..15+8*c`, `y=22+8*r..23+8*r`. Family chỉ cần phần trong bounds; tránh dựng đường tới vùng khóa làm người đi ngoài map. Mixed/Crop dùng trục đông y64..67 và hành lang x64..67 nối shops. Decoration dày ở x0..5 ngoài service, y0..3, east bank và biên sau; không chặn aisle.

## 3. Supermarket: không gian tăng trưởng thật

Store NW luôn (8,16); mặt tiền hướng nam. Khi lên tier, footprint tăng về đông/nam. Diện tích mới thuộc store reserved lot, không đè parking hoặc facility. T1–3 nằm trong home service lot; T4 được tạo bởi expansion 1.

| Tier | Footprint tile | Retail interior tile | Kệ | Lanes | Tổng sức chứa kệ |
|---|---|---|---:|---:|---:|
| 1 | 4×3 | Sạp ngoài trời | 1 | 1 | 10 |
| 2 | 8×5 | Sạp có mái | 2 | 1 | 30 |
| 3 | 14×8 | Grocery mở mặt trước | 4 | 1 | 100 |
| 4 | 18×16 | 14×10 | 8 | 2 | 600 |
| 5 | 26×20 | 22×14 | 12 | 3 | 2.000 |
| 6 | 34×26 | 30×20 | 20 | 4 | 8.000 |
| 7 | 46×32 | 42×26 | 32 | 6 | 30.000 |
| 8 | 62×40 | 58×34 | 48 | 8 | 100.000 |
| 9 | 78×48 | 74×42 | 72 | 12 | 300.000 |

T1–T3 là sạp mở mặt trước, không áp dụng phép trừ diện tích nội thất của T4+. Cả ba có origin (8,4) trong service lot. T1 đặt kệ 2×1 tại local (0,0), quầy compact 2×1 tại (2,0), chừa hàng phía nam để tiếp cận. T2 đặt hai kệ tại (0,0)/(3,0) và checkout 2×2 tại (6,1). T3 đặt bốn kệ tại (1,1)/(5,1)/(1,4)/(5,4), checkout 2×2 tại (10,4). Hàng chờ gia đình dùng forecourt riêng (18,12,2,4), nối đường công cộng; không ép queue 2×4 vào sạp 4×3. JSON chứa toàn bộ fixture và entrance; validator kiểm bounds, overlap và route của cả chín tier. T1 là ngoại lệ counter compact được vẽ thành asset riêng.

T4+ retail interior origin local (2,2). Hai tile bắc dành tường, hai bên dành biên; bốn tile phía nam dành checkout và entry. Shelf collider 2×1 tile, visual 2×2; vị trí mặc định chi tiết trong JSON. T4/T5 pitch (4,3), tier sau pitch(5,4); lối giữa tối thiểu 2 tile. Lane collider 2×2 ở local y=height−4, queue 2×4 phía bắc. Các queue slot là vùng dành riêng, shelf không đặt vào. T4 có một trong tám kệ dùng asset `fixture.fridge` cho milk/cheese, cùng collider 2×1 và visual 2×2 như kệ thường. T5 mở khu lạnh riêng; không chờ T5 mới được bán hàng lạnh đã mở tại T4. Tier 9 có sáu department: produce, orchard, chilled dairy/eggs, pantry, processed foods, premium/seasonal; display assignment không tự sinh SKU chưa mở.

| Khu ngoài store | Rectangle | Lối và interaction |
|---|---|---|
| Warehouse | (94,16,24,24) | X92..93 service walk; 36 module bay 4×4 theo JSON |
| Processing | (94,44,24,24) | 36 bay 4×4, work strips như family; input/output từ ledger chung |
| Export center | (94,76,24,20) | (92,86), xe đi từ đường y102..109 qua x120..123 |
| Parking | (8,76,72,24) | Xe trang trí ở bay có biển, pedestrian y70..73 |
| Main road | (0,102,128,8) | Xe đi ngang; avatar dùng crossings x18..21/x86..89 |
| Mystery Truck | (82,76,10,8) | (84,85); không lẫn xe export |
| Tourist Bus | (8,92,12,6) | (20,94); spawn khách theo budget, không biến số actor thành lượng bán |
| Spawn | (18,72) | Main pedestrian y70..73 nối cửa store và service walk |

Dời store tại expansion 1 giữ entity ID; 12 processor gia đình và hai auxiliary warehouse đều có bay đích tương thích trong 36 bay market. Gán entity ID tăng dần vào bay ID tăng dần, ghi source/destination trong preview. Pad trống không tự cấp công trình hoặc capacity. Global cap chỉ tăng khi có mua/upgrade thật.

Store upgrade preview kiểm tất cả shelf/checkout placements hiện có, đường cửa→kệ→checkout→exit, aisle ≥2 tile và footprint mới. Layout mặc định mỗi tier là đề nghị: chấp nhận giữ vị trí hợp lệ hoặc `AutoArrange` sau xác nhận rõ, không âm thầm xóa kệ. Tổng kệ/lane là giới hạn vật lý; tier/level mới có hiệu lực qua command, không chờ xây xong animation.

## 4. Animal Farm

Ranch 96×80 dùng cùng origin/pitch/cell grid để migration dễ hiểu; 36 slots chỉ pen. Barn visual/collider nằm trong pen, nước uống là nội thất, không đòi animal phải đi tới máng trong renderer để có output. River x60..63; bridge(58,64,8,4); spawn(15,66). Animal Shop(70,8,12,8), feed silo(70,22,12,10), research(70,40,14,10), pond(70,52,14,6), remote depot(70,60,18,12). Main path y64..67 và x66..69 nối các service.

Feeder và collector là component của pen hoặc nâng cấp tool toàn cục; chuyển cùng pen, giữ level và cờ bật/tắt. Silo/feed shop/depot là access point của ledger chung, không cấp entity kho hoặc feed mới. Habitat 0–3 nằm trong footprint pen; không đặt thêm service building tự do để tránh thiếu bay khi chuyển đủ 36 pen.

Bảy họ chicken/cow/sheep/pig/duck/bee/goat cùng golden_hen variant có silhouette riêng. Pond ngoài plot là landmark; habitat pond yêu cầu của pen được xây trong footprint tương ứng, không dùng khoảng cách camera tới ao làm productivity. Pen có hatch/fence phía nam, feed/collection indicators và nơi animal nghỉ. Herd là mô hình sản xuất, actor là mẫu giới hạn trong view. Không render một con cho mỗi đơn vị sản lượng.

## 5. Di chuyển và lựa chọn

Avatar speed 5 tile/s chỉ là presentation. A* bốn hướng, không cắt góc. Chân avatar 8×8 native pixel, NPC không cản economy. Local intent giữ `entityId` và `cycleId`; khi tới nơi đọc lại trạng thái trước gửi command. Đổi đích/WASD/Esc hủy intent cũ. Remote management sau gate gửi cùng command, không cần chuyển map hoặc chạy tới từng máy. State outcome không được kiểm `activeMapId` hay sprite distance.

View map navigation lưu camera/zoom/selection theo map trong device preferences. `1/2/3` chọn map đã mở khi không focus input; Stage 1 chỉ nút Family, Stage 2 Market/Mixed, Stage 3 Market/Crop/Animal. Mobile dùng thanh map ba nút trong menu gọn, hit area 44 px. Notification mang stable entity ID; click resolve lại location, chuyển map và focus; entity đã cất thì mở depot thay vì camera sai tọa độ.

## 6. Camera và lớp vẽ

Default zoom 2 CSS px/world pixel; 0,5–4 để fit toàn vùng. Zoom phân số nearest vẫn crisp nhưng có pixel width không đều; chỉ snap gần scale nguyên sau gesture, không đổi logic. Fit bounds trừ HUD và panel; clamp camera theo map visible world rect, không để pan vào texture chưa có. Roof opacity 45% khi che avatar/selection; khôi phục khi rời. Không tự bay camera vì mutation/xe. Expansion reveal luôn Skip và trả camera hợp lệ.

Layer: terrain → water/reflection clipped → ground/cast/contact shadows → Y-sorted bodies/fixtures → canopy/roof split → object feedback/emissive → weather/light composite → world labels → HTML UI. Sorting dùng `(groundY, layerBias, stableEntityId)` để tie ổn định. Culling dùng visual bounds cộng effect padding, không bỏ entity khỏi simulation. [Rendering architecture](RENDERING_ARCHITECTURE.md) quản GPU lifecycle.

## 7. Nghiệm thu hình học

Kiểm mọi rectangle nằm trong map theo stage; nested warehouse/processor bays được đánh dấu module, không tính như hai building chồng nhau. Đường từ spawn tới mọi entrance có route; không block crossing, queue, bridge, gate. Stage 2 relocation kiosk/store/processor/warehouse chạy trước khi mở plot mới. P16 kiểm Family; P17/P18 kiểm mở rộng và paths; P19/P14 kiểm ảnh và tối đa hoạt động. [VIS-V3](../testing/VISUAL_QA.md) và [PERF-V3](../testing/PERFORMANCE.md) là ca cần chạy sau implementation; tài liệu này chưa chứng minh pathfinding runtime.
