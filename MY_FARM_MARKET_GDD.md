# My Farm Market — Game Design Document V3.1.1

**Web 2D · Single-player · Desktop PC browser only · English only · Không rebirth**
**Ngày chốt thiết kế: 29/12/2026 · Balance: WEB_BALANCE_V3 · [Tiến độ thực](docs/progress.md)**

**WEB V3.1.1 sau P15** áp dụng [hợp đồng giao diện](docs/design/UI_DESIGN_SYSTEM.md#english) cho mọi task còn lại. Game chỉ dùng tiếng Anh (en-US), kể cả hướng dẫn, nhãn cây/vật phẩm, hội thoại, trợ năng và lỗi. Chỉ hỗ trợ trình duyệt desktop PC, bàn phím và chuột. Kiểm resize, menu, focus, save và hiệu năng desktop. Tài liệu có thể dùng tiếng Việt. P00/P01/P15 deployed at the amendment baseline, 38/268. Recheck status. Read [3.1.1 decisions](docs/decisions.md#scope-311), [Seed Chests](docs/gameplay/SEED_CHESTS.md) and [World Design](docs/design/WORLD_DESIGN.md) before P02.

Người chơi bắt đầu với một ô cà rốt và sạp rau, phát triển thành doanh nghiệp gồm siêu thị, trang trại trồng trọt, trang trại chăn nuôi và xuất khẩu quốc tế. Mỗi lần mở rộng thay đổi không gian và cách quản lý, đồng thời giữ toàn bộ thành quả. Giới hạn diện tích tạo ra lựa chọn; nâng cấp theo chiều sâu tiếp tục sau khi đã mở hết đất.

GDD này thay thế thiết kế Roblox V2.1 cho **bản web hiện tại**. Thiết kế sáu người/server, studs, Robux và server Roblox được lưu trong lịch sử Git, không phải yêu cầu của bản web. Những hệ thống không bị thay thế — Lucky Harvest, Mega Crop, mutation, collection, xuất khẩu, research, offline chính xác và progression vô hạn — vẫn được giữ. [Mapping V2 → V3](docs/V2_TO_V3_MAPPING.md) giải thích thay đổi ở cấp task; [Master Plan](MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md) giữ các hợp đồng thực thi chi tiết.

## Nguồn thiết kế và bằng chứng

- [WORLD_PROGRESSION.md](docs/gameplay/WORLD_PROGRESSION.md) sở hữu topology và đất; [BUSINESS_EXPANSION.md](docs/gameplay/BUSINESS_EXPANSION.md) sở hữu điều kiện/UX mở rộng; [MAP_MIGRATION.md](docs/architecture/MAP_MIGRATION.md) sở hữu giao dịch chuyển đổi.
- [web-balance-v3.json](docs/economy/web-balance-v3.json) sở hữu số liệu V3; [WEB_BALANCE_V3.md](docs/economy/WEB_BALANCE_V3.md) được sinh từ cùng nguồn. Công thức giữ lại ở Master §3–7 và §9.14 vẫn có hiệu lực khi chưa bị V3 thay thế rõ ràng.
- [ART_DIRECTION.md](docs/design/ART_DIRECTION.md), [WORLD_DESIGN.md](docs/design/WORLD_DESIGN.md) và các đặc tả rendering/UI sở hữu hình ảnh và layout.
- Đây là **thiết kế để triển khai**, không phải tuyên bố game đã có đủ tính năng. Mốc thời gian là mục tiêu; số mô hình là tính toán tham chiếu; benchmark, visual approval và playtest cần bằng chứng riêng.

<a id="gdd-1"></a>

## 1. Trải nghiệm cốt lõi

**Bắt đầu nhỏ → trồng → thu hoạch → bán → mở rộng → tự động hóa → chế biến → xuất khẩu → tăng quy mô lâu dài.**

| Thang thời gian | Quyết định của người chơi | Phản hồi cần nhìn thấy |
|---|---|---|
| Vài giây | Thu, bày hàng, tưới, tiếp một kệ đang trống | Cây thay trạng thái, hàng rời kho, khách thanh toán, kệ vơi |
| Vài phút | Mở đất, trồng giống nào, nâng công cụ hay cửa hàng | Thêm ruộng, đổi mặt tiền, có máy mới và nhân viên làm việc thật |
| Một phiên | Giữ nguyên liệu, chọn đơn, phân bổ retail/export | Dây chuyền hoạt động, ETA thay đổi, điểm nghẽn có cách sửa |
| Một bước phát triển | Mua khu thương mại hoặc ranch | Map mới, công trình chuyển đi, đất cũ được giải phóng, tài sản giữ nguyên |
| Nhiều ngày | Mastery, tuyến mới, chuyên môn hóa, collection | Landmark, skin, danh hiệu, phương tiện và năng suất tiếp tục tăng |

Tiền chỉ xuất hiện khi một giao dịch kinh tế hợp lệ thanh toán. Thu hoạch, animation đồng tiền, xe tải và NPC không tự tạo thu nhập. Người chơi phải hiểu hàng đang ở đâu, vì sao một nguồn dừng và việc đầu tư tiếp theo gỡ được điểm nghẽn nào.

<a id="gdd-2"></a>

## 2. Thế giới phát triển qua ba Business Stage

| Stage | Map có thể dùng | Quyền sản xuất tối đa | Store Tier | Mục tiêu tiếp theo |
|---|---|---|---|---|
| Family Farm | `farm_home`, loại family | 12 ô dùng chung crop/pen; ban đầu sở hữu 1 | 1–3 | Mua khu thương mại |
| Growing Business | `farm_home`, loại mixed; `market` | 36 ô dùng chung crop/pen | 4–6 | Mua Great Ranch |
| Agricultural Empire | `farm_home`, loại crop; `market`; `ranch` | 36 ô crop + 36 ô animal = 72 | Giữ T6 sau mở ranch; T7–9 mua riêng | Chuyên môn hóa, tuyến 10 và Galaxy |

Cửa hàng, máy chế biến, kho và dịch vụ **không chiếm ô sản xuất**. Chúng có service bay và footprint riêng. Lựa chọn đất ở hai stage đầu là trồng trọt hay chăn nuôi; lựa chọn máy là ngân sách, nguyên liệu và số service bay. Không đánh đồng diện tích đủ điều kiện mua với diện tích đã sở hữu.

### Family Farm

Map 64×56 tile; một ô ruộng r0c0, sạp T1, kho chung 400 món, 0 tiền, rương miễn phí mở carrot vĩnh viễn. Không có nhân viên và automation mua sẵn. Khu đất cho phép mua dần 12 ô ở r0..2/c0..3. Sạp, kho, supply counter, animal shop, equipment shop, máy ép, Mega Crop, đường NPC, sông và cầu cùng hiện diện trong một không gian dễ đọc. Kiosk tương lai không giả thành chức năng đã mở.

### Growing Business

Grand Opening giữ ID `farm_home`, mở bounds lên 96×80 tile và cho phép mua đến 36 ô. Cửa hàng, máy chế biến và kho dịch vụ được chuyển sang `market` 128×112 tile. Cây, chuồng và landmark ở farm cũ giữ vị trí tương thích; khu sạp cũ trở thành sân và bảng quản lý. Sông, cầu và đường chính giúp nhận ra khu đất quen thuộc.

Market là khu thương mại có retail floor, kệ, quầy thanh toán, nhân viên, bãi xe, kho, máy, Mystery Truck và bến xuất khẩu. Người chơi có thể quản lý hàng và công cụ từ xa; không phải tự chở từng món giữa hai map.

### Agricultural Empire

Great Ranch tạo `ranch` 96×80 tile và chuyển **mọi chuồng đang đặt** sang các ô ranch theo thứ tự xác định. `farm_home` trở thành Crop Farm. Toàn bộ đất đã mua tại home vẫn thuộc người chơi, kể cả các ô vừa được giải phóng bởi chuồng. Gói mở rộng cấp số ô ranch bằng `max(6, số chuồng đang đặt)`, tối đa 36; không bắt người chơi bán động vật nếu Mixed Farm gần như toàn chuồng. Chuồng đang cất trong depot không làm tăng số đất được cấp.

Mỗi map có một bản sắc riêng: Family ấm áp, market sôi động, Crop Farm xanh và dày sản lượng, Animal Farm đồng cỏ thoáng với chuồng đỏ cam, ao và cối xay. Kích thước chi tiết, tọa độ, collider, đường đi và camera nằm ở [WORLD_DESIGN.md](docs/design/WORLD_DESIGN.md).

<a id="gdd-3"></a>

## 3. Mở rộng doanh nghiệp và bảo vệ thành quả

| Điều kiện | Grand Opening | The Great Ranch |
|---|---|---|
| Business Stage | Family | Growing |
| Store Tier | T3 | T6 |
| Đất home đã mua | Ít nhất 10/12 | Ít nhất 30/36 |
| Sản phẩm | Ít nhất 250 đơn vị retail đã thanh toán, 3 SKU retail khác nhau | 6 SKU retail khác nhau |
| Doanh thu trọn đời hợp lệ | 40.000 | 5.000.000 |
| Export | Không yêu cầu | Đã mở route 3 |
| Tiền phải trả | 20.000 | 2.000.000 |
| Phân bổ chi phí | 9.000 đất + 8.000 cửa hàng + 3.000 di chuyển | 1.400.000 đất + 400.000 hạ tầng + 200.000 di chuyển |
| Quyền nhận | Market, T4, home 36 ô đủ điều kiện mua, map navigation | Ranch, home chuyên crop, đất ranch theo công thức trên |
| Mốc mục tiêu | 45–90 phút chủ động | 8–16 giờ; chưa được mô hình dài hạn xác minh |

Đây là gate theo thành quả và khả năng chi trả, không phải timer. Không yêu cầu đang lấp đầy đất, có loài vật cụ thể, mua nhân viên thừa hoặc dùng một layout cố định. Điều kiện có thể hoàn thành qua những chiến lược khác nhau. Doanh thu không giảm khi chi tiền; quà và chuyển kho không tính là doanh thu.

Expansion Preview hiển thị từng điều kiện, số còn thiếu, breakdown phí, lợi ích, bản đồ trước/sau, số tài sản phải chuyển và đất sở hữu sau chuyển. Confirm chỉ hoạt động khi quote và layout còn hợp lệ; phải kiểm lại ví tại commit. Hủy preview không đổi state. Grand Opening không thu thêm giá T4 lần nữa.

Migration là một giao dịch nguyên tử có backup, revision guard và receipt idempotent. Giữ ID entity/cycle, inventory/location ownership, pending, reserve, đồ khóa/hiếm, collection, nâng cấp, nhân viên, hợp đồng, research, automation, buff, quest và statistics. Không buộc thu hết cây, đợi máy xong, làm trống kho hoặc phá công trình. Đóng trình duyệt chỉ được phục hồi về trạng thái hợp lệ trước hoặc sau giao dịch; không có trạng thái nửa cũ nửa mới.

Celebration phát **sau commit**, có Skip. Xe vận chuyển, confetti, camera reveal và khách đến là minh họa kết quả. Grand Opening cấp một entitlement Rush riêng đúng một lần; khi có hàng và không bận mới đề nghị người chơi gọi, không chồng sự kiện đang chạy. Bỏ animation không mất quyền hoặc tạo lại thưởng. [BUSINESS_EXPANSION.md](docs/gameplay/BUSINESS_EXPANSION.md) và [MAP_MIGRATION.md](docs/architecture/MAP_MIGRATION.md) quy định đầy đủ lỗi, recovery và test.

<a id="gdd-4"></a>

## 4. Trồng trọt, chuồng trại và chế biến

### Trồng trọt

[Seed Chests](docs/gameplay/SEED_CHESTS.md) replaces direct seed purchases. The free starter chest unlocks Carrot permanently. Spend earned coins on one or ten guaranteed seed rewards, see per-type odds and replay the committed reveal. Duplicates level up that crop automatically, reducing future growth work separately from harvest mastery. All 17 crops retain base yields, sale prices and cycle times at level one. Planting is free. Discovery chests guarantee variety through paid retail activity, including the three and six SKU gates. The [catalog](docs/economy/WEB_BALANCE_V3.md) owns numeric tuning. Water, weather, offline work and blocked output still apply.

Crop Farm về sau có 36 ô chuyên crop, tưới nâng cao, máy kéo, Mega Crop, mutation, collection, mastery và specialization. Mỗi ô sản xuất đại diện một nguồn với số lượng lớn; không tạo một sprite cho từng sản phẩm. [CROP_FARM_DESIGN.md](docs/gameplay/CROP_FARM_DESIGN.md) mô tả cách đọc các trạng thái và quyết định chuyên canh.

### Chăn nuôi

Giữ chicken, cow, bee, sheep, duck, goat và Golden Hen; thêm pig cho `truffle` từ Stage 3, T7 và route 4. Goat không bị loại chỉ vì danh sách ví dụ mới không nhắc lại. Mỗi loài có feed, chu kỳ, output và vai trò chuỗi sản xuất riêng. Golden Hen là nâng cấp biến thể của chicken, không phải loài mới hoặc cách đổi miễn phí mọi gà đang có.

Chiều sâu 1.0 gồm chọn loài, cấp sản xuất, feed thường/premium, habitat 0–3, mastery từng loài, chính sách feed, Auto Feeder và collector component sẵn trong pen; không thêm một tool Auto Collector phải mua riêng. Premium trả gấp đôi feed để tăng yield 25%, làm tròn cuối; không bảo đảm có lợi ở batch nhỏ. Habitat thêm 5% yield mỗi cấp. Animal mastery tính ở lúc hoàn tất sản xuất, không cộng lại khi chuyển kho/bán. Comfort không suy giảm khi người chơi vắng; không có phạt chăm sóc buộc mở game. Breeding, di truyền và random traits để sau 1.0.

Khác biệt quyết định thực tế: feed cạnh tranh ngân sách; sữa/dê/trứng/truffle có đầu ra khác nhau; bee cần flower feed; habitat và premium có mức hoàn vốn khác theo batch và retail bottleneck. Kiosk, silo, máng và người thu làm rõ vận hành, nhưng inventory vẫn dùng chung. [ANIMAL_FARM_DESIGN.md](docs/gameplay/ANIMAL_FARM_DESIGN.md) có công thức, preview và kiểm tra.

### Chế biến

Giữ sáu máy/công thức: apple juice, bread, cheese, jam, ice cream và pizza. Trừ input khi bắt đầu mẻ; tạo output lúc mẻ hoàn tất; nếu đầy kho thì giữ pending và dừng mẻ kế. Hàng đã reserved có owner; không được dùng một quả táo cho hai máy hoặc đồng thời xuất khẩu. Service bay có giới hạn hữu hạn, Factory Level/batch tăng lâu dài. Gói migration di chuyển máy đang chạy mà không khởi động lại mẻ.

<a id="gdd-5"></a>

## 5. Supermarket là hệ thống quản lý độc lập

Store Tier mở footprint và công suất nền; Store Level tiếp tục tăng theo chiều sâu. Người chơi bố trí kệ theo vùng hợp lệ, gán category/SKU, chọn thứ tự tiếp hàng, bổ sung checkout, tuyển/đào tạo nhân viên và xem báo cáo. Có layout mặc định đủ chức năng; preset và thao tác hàng loạt giảm việc lặp.

| Tier | Tên | Stage | Footprint ngoài (tile) | Tổng kệ, món | Checkout | Suất nền, món/giây | Slot nhân viên | Giá nâng |
|---|---|---|---|---:|---:|---:|---:|---:|
| 1 | Vegetable Stand | Family | 4×3 | 10 | 1 | 1/5 | 0 | Khởi đầu |
| 2 | Wooden Market Stall | Family | 8×5 | 30 | 1 | 1/4 | 0 | 200 |
| 3 | Small Grocery Store | Family | 14×8 | 100 | 1 | 1/3 | 0 | 800 |
| 4 | Town Supermarket | Growing | 18×16 | 600 | 2 | 1 | 6 | Trong gói Grand Opening 20.000 |
| 5 | Fresh Food Center | Growing | 26×20 | 2.000 | 3 | 3 | 10 | 120.000 |
| 6 | Regional Supermarket | Growing | 34×26 | 8.000 | 4 | 8 | 14 | 2.500.000 |
| 7 | Agricultural Supercenter | Empire | 46×32 | 30.000 | 6 | 20 | 20 | 50.000.000 |
| 8 | Hypermarket | Empire | 62×40 | 100.000 | 8 | 75 | 28 | 2.000.000.000 |
| 9 | Mega Market | Empire | 78×48 | 300.000 | 12 | 250 | 36 | 1.000.000.000.000 |

Tên chính thức và mọi numeric field được đối chiếu với JSON; bảng này là tổng quan. T7 cần Empire và route 4; T8 cần route 6; T9 cần route 8. Mua ranch không tặng T7. T1–T3 là mặt tiền mở trong service lot Family; T4+ có interior và các phòng dịch vụ riêng.

Retail throughput bị chặn bởi demand, checkout, kệ có hàng và tốc độ tiếp hàng. Nhân viên chuyển hàng thật hoặc tăng công suất phục vụ theo role/config; không chỉ đi qua lại. Gói tier có crew cơ bản; tuyển thêm trả phí một lần, không payroll theo thời gian vắng. Cashier, restocker và technician có training cap, trong khi cấp hệ thống tiếp tục tăng. UI phải cho thấy marginal benefit trước mua.

Khách có nhóm nhu cầu produce/pantry-animal, hành vi chọn hàng, giỏ và hàng đợi; kế toán thực chạy theo nhóm demand và biên lai, độc lập số NPC. 1.0 không có đồng hồ kiên nhẫn cá nhân phạt kinh tế. Reputation hiển thị chất lượng phục vụ theo cửa sổ quan sát, không giấu thêm multiplier. Kệ không đủ hàng thì không phát cảnh thanh toán giả. Inventory, đồng hồ, quota và các rule không đổi khi người chơi xem map khác.

Từng tier phải đổi silhouette, mặt tiền, số vùng bán, xe, checkout, đèn và hoạt động. T9 có nhiều department, kho lớn, máy công nghiệp, nhiều lane, bãi xe và trung tâm xuất khẩu quốc tế. [SUPERMARKET_DESIGN.md](docs/gameplay/SUPERMARKET_DESIGN.md) chứa layout, role, công thức capacity, ưu tiên và diagnostic.

<a id="gdd-6"></a>

## 6. Các nhịp bất ngờ và mục tiêu sưu tập

- **Lucky Harvest:** một phép xét cho mỗi vụ hợp lệ, seed/counter lưu trong state, không reroll bằng reload hoặc đổi map. Một Golden hướng dẫn là entitlement đã chốt; không cộng quà lại.
- **Shopping Rush:** có chuẩn bị 30 giây rồi 60 giây thực, demand/checkout tăng theo hợp đồng hiện hành. Thu nhập phụ thuộc hàng đã bán thật; không cộng tiền khi xem báo cáo. Grand Opening thêm một quyền gọi riêng, không phá lịch cũ.
- **Mega Crop:** landmark ở home, tăng trọng lượng, tưới/chăm, quyết định nhổ, bán hoặc trưng bày. Animation cần cẩu không cấp thưởng. Không buộc bán để mở map.
- **Mystery Truck:** ưu đãi vật tư công khai, lịch riêng, cùng ID quà apple với Seed Chests để bỏ qua xe vẫn phục hồi được. Xe này khác Tourist Bus và xe xuất khẩu.
- **Mutation và collection:** chín mutation, size và đồ hiếm giữ luật hiện có. Mẫu khóa/archive không bị bán, chế biến hoặc xuất ngầm. Camera reveal không chặn lệnh kinh tế.
- **Mốc tiến bộ:** đất mới, tier mới, máy, nhân viên, route, mastery và hai expansion đều có thay đổi hình ảnh cùng lý do đầu tư rõ ràng.

Ưu tiên một mục tiêu chính và tối đa một nhánh phụ có thể làm ngay. First 30 tập trung Family và cho xem tương lai; không ép xuất khẩu, research, cả bảy loài và mọi panel xuất hiện cùng lúc.

<a id="gdd-7"></a>

## 7. Progression từ một phút đến vô hạn

| Mốc thiết kế | Trải nghiệm mong đợi | Bằng chứng cần thu khi có game |
|---|---|---|
| 1 phút | Trồng/thu/bày/bán lứa đầu, hiểu tiền đến từ khách | Thời điểm receipt đầu, không có tiền khi chỉ thu |
| 5 phút | Vài ô, T2/T3, Golden hướng dẫn và một lựa chọn automation | Người mới tự hiểu nâng gì; không ép tốc độ controller |
| 10 phút | Máy ép/gà cơ bản, chuỗi hàng và Rush đã được giới thiệu dần | Biết giữ input và đọc thiếu hàng |
| 15 phút | Tăng đất, bán đa dạng, bắt đầu gặp nghẽn retail/kho | Dùng bottleneck panel để quyết định |
| 30 phút | Family phát triển, khoảng 6–10 ô tùy chiến lược; thấy Grand Opening preview | Tiếp tục được nếu bỏ Rush/xe/đồ hiếm |
| Giờ đầu | Có thể đạt Grand Opening; làm quen map navigation và market | Không mất tài sản, hiểu lợi ích và retail crew |
| Midgame | Mixed Farm 36 ô đủ điều kiện, T4–6, ba tuyến đầu, research và automation | Đo active/idle, đất crop/animal, ROI và thời gian chờ |
| Mở rộng thứ hai | T6, route 3, đủ điều kiện và 2 triệu tiền | Ranch được cấp đủ ô cho mọi chuồng hiện có |
| Late game | 36 crop + 36 animal, T7–9, processing sâu, route 4–10 | Nhân viên, inventory và xuất khẩu vẫn bảo toàn |
| Endgame | Đã mở hết đất/tier, mastery và collection thành mục tiêu | Nâng cấp còn tạo lợi ích dễ hiểu, không chỉ đổi số UI |
| Infinite | Field/Factory/Animal/Store Level, Research lặp, Galaxy, specialization | Không hard cap tiền; dùng số nguyên lớn và mô phỏng gộp |

[ECONOMY_MODEL_REPORT.md](docs/economy/ECONOMY_MODEL_REPORT.md) chứa mô hình độc lập 90 phút và đối soát. Controller không nâng Store Level đạt Grand Opening khoảng phút 47; bỏ Rush khoảng phút 55. Controller đầu tư flow/checkout sớm có thể đạt khoảng phút 14 với cùng giá và gate; không có minimum timer. Đây **không phải playtest** hoặc cam kết người mới đạt mốc. Model chưa xác minh đường tới ranch/T9/Galaxy; các mục tiêu dài hạn giữ nhãn giả thuyết.

Giữ Field/Factory/Animal Level và các anchor/công thức nguyên hiện có, Store Level ở sáu nhánh, mastery theo từng crop/animal, Farm Rank theo doanh thu hợp lệ. Mastery từ level 5.000 trở đi có điểm specialization mỗi 100 cấp. Sau tuyến 10 có Galaxy I, II…; không reset hay xóa đất để lấy multiplier.

<a id="gdd-8"></a>

## 8. Một nền kinh tế và hệ thống xuất khẩu chung

Tất cả map dùng chung wallet, RP, inventory, collection, research, achievements, rank, hợp đồng và đồng hồ. Lô hàng chỉ ở một location tại một thời điểm: kho free/reserved/locked, kệ, escrow, archive, display, nguồn pending hoặc reclaim. Xe tải chỉ thể hiện flow nội bộ; bản 1.0 không có thời gian vận tải nội bộ thật. Cooldown phương tiện xuất khẩu vẫn là luật riêng.

Thứ tự router: bảo vệ mẫu/khóa → reserved input/quest → chia export → kệ nếu có automation hợp lệ → kho → pending tại nguồn. Giữ phần dư chia hàng. Nếu đơn chỉ thiếu 10 trong lô 100 đã chia 25%, xe chỉ nhận 10. Hàng đang pending không bị chia lại hoặc đổi sang đơn mới.

Export mở ở Stage 2, T4 và ba SKU retail; chuyến hướng dẫn chọn nguồn đang có, quota nhỏ theo công suất thực, không yêu cầu 1.000 món. Giữ ba thẻ đơn, Express/Standard/Bulk, một slot đầu, tăng slot qua research, phân bổ 0/25/50/75/100%, hủy trả hàng, snapshot quota/giá khi nhận và thưởng idempotent khi dispatch. Chỉ đơn sự kiện có hạn đã công bố.

| Route | Đối tác | Phương tiện biểu diễn |
|---|---|---|
| 1 | Nhà hàng | Bán tải |
| 2 | Trường học | Xe tải |
| 3 | Công ty | Container |
| 4 | Thị trấn | Tàu hỏa |
| 5 | Thành phố | Tàu hàng |
| 6 | Quốc gia | Tàu container |
| 7 | Châu lục | Máy bay |
| 8 | Trạm vũ trụ | Tên lửa |
| 9 | Hành tinh | Tàu vũ trụ |
| 10 | Thiên hà | Hạm đội |

Mỗi tuyến cần năm chuyến thành công và milestone cố định để mở tuyến kế. Không tăng quota đã nhận khi nâng máy. Auto Dispatch sau ba chuyến, hàng đợi tối đa ba và Repeat theo mẫu đã hoàn thành; mỗi lần có ID mới. Tiền đơn thường bằng 80% giá cơ bản đã chốt, RP theo tuyến/loại; không nhân Market Demand/Rush lên export. ETA phải tính chung nguyên liệu đầu vào và thời gian cooldown, không lấy mỗi máy đạt cực đại rồi cộng sai.

<a id="gdd-9"></a>

## 9. Research, tự động hóa và quản lý từ xa

Research có ba nhánh Agriculture, Commerce, Technology. Chuyến đầu đủ 10 RP cho một lựa chọn đầu tiên. Giá cấp tiếp, công thức cộng dồn, unlock slot/preset/queue và các trần hữu hạn giữ Master §7.11. Offline efficiency 70% nền, nâng tối đa 90%; khi tới cap UI không tiếp tục bán cấp vô dụng.

Bảy công cụ tự động hóa và tractor giữ chi phí hiện có. Chúng làm việc qua simulation, kể cả map không active; tắt renderer không tắt thu hoạch/tưới/feeding đã mở. Tractor phải tác động một vùng ruộng thực qua command và cycle guard, không chỉ là xe chạy vòng. Planter never spends. Only feed may be purchased under an explicit policy.

Map switcher chỉ hiện map phù hợp stage, có một-click, phím tắt và điều hướng bằng bàn phím. [Authored beds and paths](docs/design/WORLD_DESIGN.md) leave open greens between clusters. Discover neighbors along paths and branch across the bridge or south meadow. Preserve all plot IDs. Use smooth pointer wheel zoom, Fit Map, pan and per-map detail views; notification về đúng entity dù đã di chuyển. Business Overview cho xem và sửa crop/feed/recipe/policy, gọi panel, tiếp hàng và quản lý đơn từ xa. Chuyển map cần thiết cho khám phá, bố cục và cảm nhận thế giới; không phải yêu cầu để thực hiện mọi việc lặp.

<a id="gdd-10"></a>

## 10. Simulation, offline và save an toàn

TypeScript strict, Vite, PixiJS v8, HTML/CSS UI, IndexedDB local save, GitHub Pages. Không cần backend. Simulation thuần dữ liệu là nguồn quyết định kinh tế; command xác thực rồi tạo mutation/receipt. View chỉ đọc selector và gửi ý định. Tiền, lượng, XP và quota dùng `bigint`, serialization thành chuỗi thập phân; UI format riêng.

Có một global simulation clock. Cùng state/command/timeline cho cùng kết quả bất kể map đang xem, 30/60/120 FPS, renderer tắt, quality preset hoặc asset chưa tải. Offline giảm work một lần cho toàn chuỗi, không giảm thêm ở mỗi map/công đoạn. Vắng bao lâu cũng được xử lý, không cắt thành tối đa N ngày. Catch-up chia tại sự kiện và bottleneck, dùng batch/delta không lặp từng giây cho hàng năm. RNG, deadline UTC, buff, quota, reserve, pending và trạng thái blocked giữ đúng semantics.

Một tab có quyền ghi. Save có revision và command journal, backup, recovery, kiểm checksum/format chức năng, import preview và migration theo schema. Không coi lời gọi `put()` là commit; chỉ UI thành công sau transaction hoàn tất. Lỗi/quota phải trả về state đã commit gần nhất và lời nhắc có hành động. Browser storage có giới hạn thực tế; UI hỗ trợ export backup. Chi tiết nằm trong [SAVE_SYSTEM.md](docs/architecture/SAVE_SYSTEM.md), [OFFLINE_SYSTEM.md](docs/architecture/OFFLINE_SYSTEM.md) và [MAP_MIGRATION.md](docs/architecture/MAP_MIGRATION.md).

Báo cáo quay lại tách doanh thu, chi phí và tiền ròng, sản lượng, RP, chuyến đã giao, mẫu hiếm, thời gian nguồn dừng và một gợi ý đúng bottleneck. Nút nhận báo cáo chỉ xác nhận đã xem; không trả tiền lần hai.

<a id="gdd-11"></a>

## 11. Art direction và rendering

Hai PNG trong [references/approved](references/README.md) là chuẩn **art style** đã được người dùng chọn. Không lấy số ô, giá, chữ hoặc layout trong ảnh làm luật gameplay. Asset phải nguyên bản, tách sprite/tile/UI, không biến một concept lớn thành background với nút trong suốt.

True pixel art: tile nền 16×16, pixel vuông rõ, density thống nhất, nearest scaling, silhouette nhỏ và dễ đọc, palette có ramp kiểm soát. Camera orthographic top-down với lưới ngang/dọc; thấy mái và mặt trước; không isometric diamond hay perspective. Nhân vật bé, mũ rõ, mặt tối giản, vật ôm lớn giúp nhận hành động. Emerald/lime, teal shadow, turquoise water, carrot orange, apple red, wheat gold và gỗ nâu ấm theo HEX tokens trong Art Direction.

Renderer WebGL PixiJS v8 là đường production mặc định. Local light, directional cast/contact shadow, water depth/ripple/refraction/reflection/caustic/foam/glint, wind/pollen/rain và bloom chọn lọc có mức phù hợp từng preset. UI HTML/CSS nằm ngoài post-processing. Phân rõ sprite/baked/shader/render texture; không dùng blur toàn màn hình làm mất pixel. WebGPU chỉ được bật sau kiểm API và parity riêng; không coi một GLSL filter tự chạy đúng trên mọi backend.

Chỉ active map có sprite animation, cosmetic NPC pathfinding, VFX, light, water và ambient audio. Map khác vẫn được mô phỏng dữ liệu nhưng không giữ các loop hình ảnh. Shared assets có reference count, map bundles tải theo nhu cầu, RT pool/culling/atlas và cleanup khi rời map. Context loss không ảnh hưởng save. [GRAPHICS_PRESETS.md](docs/design/GRAPHICS_PRESETS.md) chốt Low/Medium/High/Ultra; [PERFORMANCE_BUDGET.md](docs/design/PERFORMANCE_BUDGET.md) chốt ngân sách cần đo, không tuyên bố đã đạt FPS.

<a id="gdd-12"></a>

## 12. UI, game feel và sự kiện

UI navy/charcoal, chữ ivory, tiền gold, icon pixel nguyên bản, border sắc, button có hover/pressed/disabled/selected/focus. Layout gọn để quan sát farm, panel theo cửa sổ desktop, focus keyboard, vùng click đủ lớn, contrast và reduced motion rõ ràng. Không emoji chính thức hoặc nút browser mặc định. [SCREEN_SPECIFICATIONS.md](docs/design/SCREEN_SPECIFICATIONS.md) mô tả nguồn dữ liệu, command, trạng thái, responsive và acceptance cho từng màn.

Feedback cho harvest, collection, checkout, restock, máy, rare reveal, Mega Crop, animal output, upgrade, xây dựng, expansion, export, research, achievement và offline report đọc event đã commit. Có cap đồng thời, gộp số lượng, thời gian/easing và reduced motion; sound/motion không là điều kiện nhận thưởng. [GAME_FEEL.md](docs/design/GAME_FEEL.md) là bảng triển khai.

Giữ thời tiết, lịch supply counter/truck/VIP, Shopping Rush, Black Friday, Night Market, Harvest Festival và nhiệm vụ ngày/tuần của bản web. Các hoạt động cộng đồng ở GDD Roblox cũ chuyển thành mục tiêu cá nhân; không thêm backend hoặc fake người chơi. Đổi ngày không xóa thành tựu dài hạn. SPEC-01 Legendary discount, SPEC-02 VIP hợp lệ và SPEC-03 timeline/offline vẫn có hiệu lực.

<a id="gdd-13"></a>

## 13. Phạm vi thương mại và nội dung đầy đủ

Bản web 1.0 là game đầy đủ với ba stage, ba map cuối, 72 ô tối đa, chín tier, 17 crop, bảy loài + Golden Hen, sáu recipe, mười route, Galaxy, research, mastery, mutation, collection, save/offline và UI tiếng Anh trên desktop PC. Không chia một prototype ít nội dung rồi gọi là hoàn thành toàn game.

Bản 1.0 không có thanh toán thật, Robux, quảng cáo, backend, multiplayer, giao hàng tự lái, breeding hoặc đồng bộ cloud. Hướng mở rộng tương lai không được trở thành dependency cho progression chính. Không trả phí để dùng automation, export hay research. Các gói thương mại Roblox cũ là lịch sử ý tưởng, không phải SKU cần xây cho web.

Phạm vi **đợt revision này** chỉ gồm tài liệu, kiến trúc, workflow, project skills, reference system và validator/reference economy model. `index.html` vẫn là demo trước V3 và không phải bằng chứng Visual Vertical Slice hoặc gameplay production.

<a id="gdd-14"></a>

## 14. Chất lượng cần chứng minh

Visual Vertical Slice P16 diễn ra sớm sau nền state/sim/save, asset/render P15 và core loop. Slice phải có Family nhỏ, nhân vật, một crop đủ stage, sạp, khách mua thật, một máy, đường/sông/cầu, cây/hoa, HUD/panel, feedback, light/shadow/water/bloom, camera và save/load trong architecture thật. Chỉ sản xuất asset hàng loạt sau review hình thực tế.

Kiểm thử cốt lõi: bảo toàn hàng/tiền, đóng/mở tab đúng lúc giao hoặc expansion, double-click, quota error, kho đầy/pending/locked, mixed farm 36 chuồng, 100 map switches, listener/memory ổn định, tương đương timeline qua map/FPS/preset/offline, context recovery và nhiều ngày vắng. Mỗi test có fixture, expected result và evidence, không chỉ checklist tên.

Playtest mới ghi thời gian bán đầu, hiểu bottleneck, lựa chọn automation, nhu cầu mở map, đường bỏ Rush/xe/VIP, thao tác chuột, bàn phím và resize và muốn quay lại sau phiên. Đo first 1/5/10/15/30/60, Grand Opening và Great Ranch riêng; không ép Research vào 30 phút để đạt checklist cũ. Benchmark ghi commit/build/device/preset/viewport, frame-time distribution, memory, chuyển map và catch-up. Các phép thử chưa chạy giữ nhãn chưa xác minh.

<a id="gdd-15"></a>

## 15. Lộ trình và cách bắt đầu thực hiện

20 phase có 268 task; giữ ID của 208 task cũ, bổ sung 60 task ở P15–P19. Thứ tự theo dependency:

**P00 → P01 → P15 → P02 → P03 → P16 → P04 → P05 → P06 → P07 → P17 → P08 → P09 → P18 → P10 → P11 → P12 → P19 → P13 → P14.**

P15 đặt nền art/assets/rendering; P16 xác minh Visual Vertical Slice; P17 tạo Grand Opening, market và management; P18 tạo Great Ranch; P19 hoàn chỉnh graphics trước polish/performance/release. Các phase gốc giữ nội dung kinh tế, save, offline, collection và phát hành, đã sửa những assumptions V2 bị thay thế.

Đọc [AGENTS.md](AGENTS.md), dùng [MASTER_EXECUTION_PROMPT.md](MASTER_EXECUTION_PROMPT.md) cho toàn bộ quá trình hoặc [RESUME_PROMPT.md](RESUME_PROMPT.md) khi bị ngắt. Validator đọc nguồn [v3-model.json](tools/validation/v3-model.json), kiểm dependency, trace, tài liệu sinh và evidence. Các skill trong [.agents/skills](docs/PROJECT_SKILLS.md) bổ sung phương pháp chuyên môn; không thay thế đặc tả. [Báo cáo revision](docs/V3_REVISION_REPORT.md) ghi quyết định, kiểm tra đã chạy và giới hạn còn lại.
