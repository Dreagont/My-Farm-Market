# My Farm Market · Master plan triển khai web 2D single-player

**Phiên bản tài liệu 3.1.0 · 29/12/2026 · WEB_BALANCE_V3 không đổi · [Quyết định sau P01](docs/decisions.md#scope-310)**

**Đích WEB 1.0** là game single-player trên trình duyệt desktop PC, chỉ bàn phím và chuột. Mọi nội dung do game đưa tới người chơi chỉ dùng tiếng Anh, kể cả HUD, menu, tutorial, tên cây/vật phẩm, hội thoại, trợ năng, lỗi và phục hồi. Tài liệu và tên mô tả bằng tiếng Việt chỉ giải thích thiết kế. Áp dụng [hợp đồng English và desktop](docs/design/UI_DESIGN_SYSTEM.md#english) cho mọi phase còn lại, kể cả khi trình duyệt dùng ngôn ngữ khác. Giữ tiến trình dài hạn và GitHub Pages.

Đây là đặc tả để triển khai. Các checkbox chưa đánh dấu không phải tính năng đã hoàn thành. Các con số mới là mặc định thiết kế có thể đưa vào config ngay, sau đó đo và điều chỉnh; không phải số liệu đã được playtest chứng minh.

GDD V3 và các hợp đồng dưới đây cùng mô tả bản web 2D single-player. V3 thay thế topology một farm cố định, bố cục retail, art direction và nhịp mở rộng của V2; giữ mọi luật kinh tế/save không bị thay thế rõ ràng. [Sổ quyết định](docs/decisions.md), [mapping V2→V3](docs/V2_TO_V3_MAPPING.md), [báo cáo revision](docs/V3_REVISION_REPORT.md) ghi phạm vi và bằng chứng. Revision này chỉ triển khai tài liệu, skill và công cụ; game trong index.html vẫn là demo cũ.

## Mục lục

| Phần | Nội dung |
|---|---|
| 0 | [Cách đọc, mức độ chốt và hiện trạng](#mfm-0) |
| 1 | [Quyết định sản phẩm và ranh giới bản web](#mfm-1) |
| 2 | [Kiến trúc thực thi và ranh giới module](#mfm-2) |
| 3 | [Hợp đồng mô phỏng, vật phẩm và giao dịch](#mfm-3) |
| 4 | [Lưu dữ liệu, phục hồi và mô phỏng offline](#mfm-4) |
| 5 | [Danh mục nội dung và bộ thông số WEB_BALANCE_V3](#mfm-5) |
| 6 | [Đặc tả gameplay từ lệnh người chơi đến kết quả kinh tế](#mfm-6) |
| 7 | [Xuất khẩu, nghiên cứu và progression không rebirth](#mfm-7) |
| 8 | [Bản đồ, điều khiển, màn hình và hướng dẫn](#mfm-8) |
| 9 | [Mỹ thuật, âm thanh, sự kiện và quan sát](#mfm-9) |
| 10 | [Lộ trình triển khai chi tiết 20 phase theo dependency](#mfm-10) |
| 11 | [Ma trận nghiệm thu và chất lượng](#mfm-11) |
| 12 | [Quy trình tiếp tục code, bàn giao và quản lý thay đổi](#mfm-12) |

**Đi thẳng tới phase:** [Phase Index theo dependency](docs/phases/PHASE_INDEX.md) · [Task context và status](tools/validation/README.md) · [Mapping V2 → V3](docs/V2_TO_V3_MAPPING.md)

<a id="mfm-0"></a>

<a id="spec-0"></a>

## 0. Cách đọc, mức độ chốt và hiện trạng

<a id="spec-0.1"></a>

### 0.1. Đọc theo công việc, không bắt mỗi phiên đọc lại toàn bộ

| Người thực hiện | Phần cần đọc trước | Kết quả cần tạo |
|---|---|---|
| Bắt đầu dự án | Mục 0–4, mục 10/P00–P03, mục 12 | Nền code, save và vòng trồng–bán có thể chạy |
| Code gameplay | Mục 3, 5–7 và phase đang làm | Luật trong simulation + UI + dữ liệu lưu tương ứng |
| Làm UI/đồ họa | Mục 1, 8–9 và hợp đồng selector ở mục 2 | Hình ảnh, tương tác và thông báo đọc dữ liệu thật |
| Làm offline/save | Mục 3–4, 7, P10 và ma trận mục 11 | Kết quả bù thời gian đúng, không nhân thưởng |
| Cân bằng | Mục 5–7, first30 ở mục 8, P14 | Config có phiên bản và báo cáo trước/sau |
| Tiếp tục sau khi đổi phiên AI | Mục 12, file progress của repo, phase còn dở | Tiếp tục đúng commit và hạng mục chưa đạt |

Các mục 2–9 là **hợp đồng chức năng**; mục 10 là **thứ tự thực hiện**; mục 11 là **cách chứng minh đã đạt**. Chỉ đọc checklist phase mà bỏ qua luật tương ứng sẽ thiếu yêu cầu.

<a id="spec-0.2"></a>

### 0.2. Quy tắc ưu tiên và nguồn chuẩn

1. Yêu cầu mới rõ ràng của chủ dự án.
2. Product invariants V3 trong GDD và mục 1; [World Progression](docs/gameplay/WORLD_PROGRESSION.md), [Business Expansion](docs/gameplay/BUSINESS_EXPANSION.md), [Multi-map Architecture](docs/architecture/MULTI_MAP_ARCHITECTURE.md), [Map Migration](docs/architecture/MAP_MIGRATION.md) là hợp đồng chuyên trách cho topology/state.
3. [web-balance-v3.json](docs/economy/web-balance-v3.json) là nguồn số; [WEB_BALANCE_V3](docs/economy/WEB_BALANCE_V3.md) được generate từ nguồn đó. Các ví dụ không tự thay config.
4. Những hợp đồng §2–7 và §9.14 không bị V3 thay thế tiếp tục có hiệu lực. [Art Direction](docs/design/ART_DIRECTION.md), [World Design](docs/design/WORLD_DESIGN.md) và các đặc tả rendering/UI chuyên trách sở hữu chi tiết hình ảnh.
5. [v3-model.json](tools/validation/v3-model.json) sở hữu phase/task/dependency/trace. `sync` sinh tài liệu phase và progress; không sửa output để lách cổng.
6. Mã hiện tại chỉ chứng minh hiện trạng. Nó không đúng hơn đặc tả khi còn là demo.

Nếu xung đột, sửa nguồn sở hữu yêu cầu, cập nhật test/mapping/decisions và regenerate. Không dùng hai công thức cho online/offline hoặc hai bản inventory cho hai map. Bảng cân bằng và mô hình tham chiếu chưa phải playtest.

<a id="spec-0.3"></a>

### 0.3. Nhãn bằng chứng

| Nhãn | Ý nghĩa | Hành động |
|---|---|---|
| LOCKED | Web 2D, single-player, 1→2→3 maps, 12→36→36+36 production plots, no rebirth, chính xác, không cap ngày offline | Giữ định hướng, không đổi cho nhanh |
| DEFAULT_V3 | Giá, điều kiện, layout, budget cụ thể để triển khai | Chỉ đổi qua source/version/decision và kiểm lại |
| TARGET | Thời gian progression, FPS, memory, chuyển map | Cần đo trên build/thiết bị thật |
| MODEL_RESULT | Kết quả từ mô hình kinh tế độc lập có giả định được công bố | Không gọi là playtest/gameplay runtime |
| VERIFIED_SOURCE | Nội dung đã đọc, API official đã kiểm, tool đã chạy | Ghi nguồn và phạm vi |
| NOT_IMPLEMENTED | Gameplay/asset/shader/test runtime chưa có bằng chứng | Không đánh dấu VERIFIED |
| DEFERRED_AFTER_1_0 | Nội dung đã loại khỏi bản 1.0 bằng quyết định rõ | Không tạo nút giả trong game |

<a id="spec-0.4"></a>

### 0.4. Hiện trạng đã audit cho V3

- Repository: [Dreagont/My-Farm-Market](https://github.com/Dreagont/My-Farm-Market), baseline revision `e9fab5b`.
- Baseline có GDD 2.1, Master Plan 2.0.1, 15 phase/208 task, 89 test ID/29 fixture, 149 Markdown và bộ generator/validator. `check` và 7 nhóm test workflow baseline chạy thành công trước sửa.
- Đã đọc các entry points, toàn bộ docs/references, phase/task/source/validator/progress và implementation; source-generated documents được kiểm byte-for-byte theo generator trước khi thay nguồn.
- `index.html` là Canvas 2D demo: 1.250 tiền mẫu, hình procedural, nút emoji, thiếu production save/simulation separation. Giữ làm hiện vật cũ; không coi là Visual Vertical Slice hoặc triển khai V3.
- Hai ảnh reference thật đã lấy và xem; nằm trong references/approved, chỉ duyệt hướng style. Ảnh không chứng minh layout/gameplay/hiệu năng hoặc native sprite grid.
- Revision V3 chưa triển khai gameplay, chưa deploy, chưa benchmark và chưa có human playtest. Chạy `status` để biết tiến độ thật, không suy từ số file.

<a id="spec-0.5"></a>

### 0.5. Phạm vi sản phẩm 1.0

| Nhóm | Cam kết |
|---|---|
| World | Family Farm 12 shared → Mixed Farm 36 shared + Supermarket → Crop Farm 36 + Animal Farm 36 + Supermarket; 1 owned production plot ban đầu |
| Retail | 9 tier với footprint riêng, kệ/checkout/nhân viên/policy có tác dụng thật, revenue từ sản phẩm |
| Crop/collection | 17 giống, 6 size, 9 mutation, Lucky, Mega, protected sample, records/mastery |
| Animals | Chicken, cow, bee, sheep, duck, goat, pig/truffle; Golden Hen variant; feed quality/habitat/animal mastery |
| Production | 6 processors, service bays riêng, shared inventory, reservation/escrow/pending exact |
| Automation | 7 tools + Tractor, chính sách và budget rõ, remote management |
| Progression | Field/Factory/Animal/Store levels, rank/mastery/research, 10 routes + Galaxy, không rebirth hoặc arbitrary cash cap |
| Save/offline | IndexedDB, BigInt, revision/epoch, atomic expansion, backup/recovery, 70→90% một lần trên clock, không cap ngày |
| Art/render | Original crisp 16×16-base pixel art, orthographic rectangular grid; light/shadow/water/post, 4 presets, active-map-only renderer |
| Delivery | Desktop PC browser only, English only, keyboard + mouse, resize, GitHub Pages sau cổng release, không backend hoặc thanh toán trong 1.0 |

<a id="mfm-1"></a>

<a id="spec-1"></a>

## 1. Quyết định sản phẩm và ranh giới bản web

<a id="spec-1.1"></a>

### 1.1. Trải nghiệm cần đạt

Người chơi bắt đầu từ một sạp rau và một luống, thấy hàng từ đất đi qua kho/kệ rồi thành tiền thật. Trong nửa giờ, họ chọn giống, mở đất, gặp Lucky/Rush/Mega/Truck, có trứng/nước ép và automation cơ bản. Mục tiêu lớn hiển thị là khánh thành siêu thị riêng, không tự spawn công trình theo timer.

Grand Opening mục tiêu 45–90 phút; Great Ranch mục tiêu 8–16 giờ. Đây là TARGET, không gate đồng hồ. Chuyến xuất khẩu và nghiên cứu đầu chuyển sang sau Grand Opening; các quyền/tutorial ID cũ được giữ, nhưng trace V2 “Export trước 30 phút” không còn là tiêu chí V3.

Cuối game có 36 crop + 36 animal plots, siêu thị riêng và nhiều bottleneck có ý nghĩa. Mọi nâng cấp cho xem sản lượng thật, chi phí, năng lực bán/chế biến, ETA và tác động hình ảnh. Kín đất không hết tiến trình: tiếp tục levels, mastery, research, export và records.

<a id="spec-1.2"></a>

### 1.2. Ba Business Stage và thế giới

Đọc [WORLD_PROGRESSION](docs/gameplay/WORLD_PROGRESSION.md) và [BUSINESS_EXPANSION](docs/gameplay/BUSINESS_EXPANSION.md) trước khi viết world state.

| Stage | Map IDs / kind | Land cap | Retail |
|---|---|---|---|
| family | farm_home / family |12 crop/pen shared|T1–3|
| growing | farm_home / mixed + market |36 crop/pen shared|T4–6|
| empire | farm_home / crop + market + ranch |36 crop +36 animal|T6 carried, upgrade T7–9 separately|

Giữ ID farm_home qua cả ba stage; entity/cycle IDs không encode tọa độ. Production plot chỉ dành crop/pen. Store, processors, warehouse, roads và Mega nằm service zones. Một wallet, inventory, collection, clock, nghiên cứu, export và tiến trình chung. Xe vận chuyển nội bộ chỉ minh họa logistics zero-latency; export cooldown vẫn là luật mô phỏng.

Đây là bản web local single-player. Không còn map sáu người, Robux, server/leaderboard giả hoặc asset Roblox. Multiplayer/cloud save/3D là scope sau 1.0.

<a id="spec-1.3"></a>

### 1.3. Milestone triển khai và milestone người chơi

Phases là thứ tự phát triển, không phải thời gian bắt người chơi chờ. [Phase Index](docs/phases/PHASE_INDEX.md) định nghĩa 20 phase theo dependency. Giữ 208 task cũ, thêm 60 task chuyên trách V3; [mapping](docs/V2_TO_V3_MAPPING.md) giải thích mọi cập nhật/split.

Sau P01, P15.01 là task đủ điều kiện kế tiếp. P15 dựng asset/render foundation trước P02. P15.10 chuyển ngữ preview và cập nhật đồng thời browser test và live smoke theo COPY-EN-01. COPY-EN-02 kiểm nội dung khi mở từng hệ thống. P16 chứng minh Visual Vertical Slice ngay sau vòng P03 và trước sản xuất nội dung P04. P17 sở hữu Grand Opening/large supermarket; P18 sở hữu Great Ranch; P19 sở hữu đồ họa nâng cao trước polishP13. P14 vẫn là final release gate.

Visual slice dùng architecture/save/command thật và artwork gốc đủ chất lượng. Có river/bridge/character/customer/crop/machine/HUD/panel/feedback/light/shadow/water/bloom. Không có screenshot đã mở và review thì không VERIFIED visual. Mọi feature ngoài slice vẫn được làm độc lập nếu không phụ thuộc cổng này.

<a id="spec-1.4"></a>

### 1.4. Những quyết định triển khai đã chốt

- Mọi cửa sổ desktop dùng cùng save schema, công thức và dữ liệu. Resize, đổi focus và locale hệ điều hành không được làm phát sinh command, thay ID hoặc đổi giá trị lưu.
- Một cây/khách/xe nhìn thấy không tương đương một sản phẩm trong mô phỏng. Lô hàng có thể rất lớn mà số sprite không tăng theo số lượng.
- Thu hoạch đưa sản phẩm vào luồng hàng. Tiền chỉ phát sinh khi có giao dịch bán/giao hợp lệ.
- Ô đất không có dây chuyền vật lý cần nối. Người chơi chọn cấu hình, simulation chuyển hàng theo thứ tự cố định.
- Di chuyển công trình không đổi ID, level, vụ, mẻ, phần dư hoặc thứ tự RNG.
- Tự động hóa là quyền điều khiển các lệnh vốn có. Nó không được dùng công thức thưởng riêng.
- Hướng dẫn mở theo hành động. Mốc phút là mục tiêu kiểm tra, không phải lệnh “đứng chờ đủ thời gian”.
- Đơn thường không hết hạn. Chỉ đơn sự kiện có deadline hiển thị trước khi nhận.
- Đồ khóa, đồ trưng bày và hàng ký gửi không là nguồn nguyên liệu tự động.
- Mọi giá trị dùng cho giao dịch đến từ content/simulation; UI chỉ gửi ID và ý định.
- Thay đổi hình ảnh, tắt âm thanh, skip cutscene, giảm FPS hoặc thu nhỏ cửa sổ không thay đổi tiền/hàng.
- Không đưa tài nguyên đồ họa hay nhạc của game tham khảo vào dự án. Asset hoàn thiện có nguồn, manifest và quyền sử dụng rõ.

<a id="spec-1.5"></a>

### 1.5. Sau bản 1.0

Multiplayer thật, tài khoản, cloud save, chống gian lận máy chủ, chuyển sang Roblox/3D, giao hàng tự lái và monetization là các dự án tiếp theo. Có ranh giới command/state để thuận tiện chuyển đổi, nhưng không xây server rỗng, màn hình đăng nhập giả hoặc thanh toán trong phạm vi này.

<a id="spec-1.6"></a>

### 1.6. Quyết định V3 và yêu cầu được giữ

[decisions.md](docs/decisions.md) ghi D01–D12 và SPEC-01–03 được giữ ở nơi còn tương thích, cùng quyết định V3 mới. Không xóa Lucky/quality/RNG, exact arithmetic, snapshot, reservation, full-stock recovery, fixed accepted quota hoặc uncapped offline chỉ vì đổi map.

Thay đổi có chủ ý: topology ba stage; một ô sản xuất khởi đầu; retail/service space riêng; đường giá đất; nhịp first30; thêm pig nhưng giữ goat; feed/habitat/animal mastery; 4 presets; visual gate sớm; canonical task JSON. Giá và gate expansion không yêu cầu occupancy/layout/employee giống nhau. Land grant ranch đảm bảo di dời toàn bộ pen nhưng không tạo animal miễn phí.

<a id="spec-1.7"></a>

### 1.7. Luồng hàng dùng chung cho mọi hệ thống

```mermaid
flowchart TD
    Source["Thu hoạch hoặc hoàn mẻ"] --> Protect{"Mẫu cần bảo vệ?"}
    Protect -->|"Có"| Archive["Kho sưu tập"]
    Protect -->|"Không"| Reserve["Giữ nguyên liệu đã cấu hình"]
    Reserve --> Input["Đầu vào máy"]
    Input --> Factory["Chế biến theo mẻ"]
    Factory --> Source
    Reserve --> Free["Phần hàng còn lại"]
    Free -->|"Theo tỷ lệ, đủ quota thì dừng"| Cargo["Kho hợp đồng"]
    Cargo --> Dispatch["Giao: tiền và RP"]
    Free -->|"Có Auto Stocker, kệ còn chỗ"| Shelf["Kệ bán lẻ"]
    Shelf --> Sale["Thanh toán: tiền"]
    Free -->|"Phần dư"| Warehouse["Kho chung"]
    Warehouse --> Reserve
    Free -->|"Không còn đích nhận"| Pending["Giữ tại nguồn, tạm dừng"]
```

Sơ đồ thể hiện thứ tự ưu tiên, không chia ba bản sao của một lô. Mỗi lần chuyển phải trừ đúng lượng ở nguồn. Khi chưa có Auto Stocker, người chơi dùng lệnh bày hàng để chuyển từ kho lên kệ. Chi tiết về mẫu, khóa thủ công, phần dư phân bổ và trường hợp tràn nằm ở mục 3 và 6.

<a id="mfm-2"></a>

<a id="spec-2"></a>

## 2. Kiến trúc thực thi và ranh giới module

<a id="spec-2.1"></a>

### 2.1. Stack và phân lớp V3

Giữ TypeScript strict, Vite, PixiJS v8, HTML/CSS UI, IndexedDB và GitHub Pages. Không backend. Production default rendering là WebGL; custom shader/backend compatibility phải kiểm với phiên bản Pixi lock ở P00. [Official API research](docs/design/RENDERING_ARCHITECTURE.md) phân biệt API đã kiểm và spike/runtime chưa chạy.

Một SimulationHost giữ toàn bộ doanh nghiệp; maps chứa topology/placement, entities và inventory có ownership duy nhất. Worker offline xử lý cùng state/rules, không tạo worker theo từng map. `MapViewManager` chỉ mount/render active map; inactive maps tiếp tục growth/feed/machines/retail/export/automation bằng clock toàn cục.

[Multi-map architecture](docs/architecture/MULTI_MAP_ARCHITECTURE.md), [data contracts](docs/architecture/DATA_CONTRACTS.md), [shared economy](docs/architecture/SHARED_ECONOMY.md) và [render lifecycle](docs/design/RENDERING_ARCHITECTURE.md) là chi tiết bắt buộc. Không chứa Pixi objects/DOM/audio/camera trong authoritative simulation state.

<a id="spec-2.2"></a>

### 2.2. Cấu trúc file bắt buộc và trách nhiệm cụ thể

Tên file có thể đổi có kiểm soát; trách nhiệm và hướng phụ thuộc dưới đây phải giữ. Không tạo một `GameManager.ts` chứa đồng thời save, công thức giá, vẽ nhân vật và tutorial.

| File/thư mục | Phải chứa | Không được chứa |
|---|---|---|
| `src/core/ids.ts` | Kiểu ID, tạo ID từ bộ đếm đã lưu, kiểm tra định dạng | Tên hiển thị làm khóa catalog |
| `src/core/numeric.ts` | Nhân/chia nguyên, ceil-div, tỷ lệ, tổng giá nâng cấp | Format `1.2M` dùng ngược lại cho giao dịch |
| `src/core/rng.ts` | PRNG gameplay có phiên bản, seed, cursor, `drawBelow` | `Math.random()` cho loot hoặc shop |
| `src/core/time.ts` | Kiểu UTC, work units, quy đổi khoảng thời gian | Tự gọi `Date.now()` ở giữa công thức |
| `src/core/heap.ts` | Hàng đợi sự kiện theo thời điểm, priority, ID | Timer riêng cho từng cây minh họa |
| `src/content/schema.ts` | Schema của crop, building, recipe, research, event | Trạng thái người chơi |
| `src/content/catalog.ts` | Catalog đã validate, lookup bằng ID ổn định | Cập nhật bảng giá từ URL không kiểm soát |
| `src/content/balance.ts` | Hằng số có `balanceVersion`, công thức và điểm neo | Giá khác nhau theo số dư người chơi |
| `src/content/locales/en.ts` | Chuỗi UI, thông báo lỗi và mô tả | Điều kiện mở khóa được viết lại bằng văn bản |
| `src/sim/state.ts` | Trạng thái lưu và các union có trạng thái rõ | Pixi Container, DOM node, AudioNode |
| `src/sim/commands.ts` | Union lệnh, payload, kết quả, mã lỗi | Giá hay RP mà client tự quyết định |
| `src/sim/engine.ts` | `advanceTo`, phân xử lệnh, tăng revision | API IndexedDB hoặc thao tác camera |
| `src/sim/inventory.ts` | Chuyển, dự trữ, gộp, bảo vệ và đối chiếu hàng | Tự tạo sản phẩm khi đích đầy |
| `src/sim/farming.ts` | Vụ mùa, nước, thu hoạch, mẫu vật, mastery | Quyết định người chơi đang nhìn sprite nào |
| `src/sim/market.ts` | Nhu cầu, quầy, giá giao dịch, VIP, Rush | Đợi NPC đi hết animation để cộng tiền |
| `src/sim/production.ts` | Máy, chuồng, đầu vào, mẻ và pending output | Nối dây chuyền theo tọa độ sprite |
| `src/sim/export.ts` | Sinh đơn, giữ hàng, giao/hủy, tuyến, tự lặp | Đổi mục tiêu của đơn đã nhận khi nâng cấp |
| `src/sim/progression.ts` | Rank, research, milestone, unlock | Tự tăng tiền để đảm bảo tutorial nhanh |
| `src/sim/schedules.ts` | Weather, market period, truck, daily/weekly | Lịch phụ thuộc FPS hoặc số lần mở panel |
| `src/sim/queries.ts` | DTO chỉ đọc: tooltip, giá, ETA, bottleneck | Viết save trong lúc UI đọc dữ liệu |
| `src/platform/save/` | Codec, schema migrations, IDB adapter, backup | Bổ sung phần thưởng còn thiếu khi deserialize |
| `src/platform/ownership.ts` | Lease tab, epoch, thông báo chuyển quyền | Tin rằng chỉ có một tab vì chưa thấy broadcast |
| `src/platform/lifecycle.ts` | Visibility, resume, đồng hồ thật, lưu cuối phiên | Cắt bỏ thời gian offline khó tính |
| `src/platform/audio.ts` | Khởi động âm thanh sau tương tác, volume, pooling | Phát thưởng bằng callback khi sound kết thúc |
| `src/platform/worker/` | Worker protocol, catch-up, tiến độ, cancellation | Tự đọc DOM hoặc mở panel |
| `src/view/world/` | Tile layers, sprite pool, culling, Y-sort | Thay tồn kho khi một hiệu ứng biến mất |
| `src/view/navigation/` | A*, vùng đi, điểm đứng, hàng đợi tương tác | Tự trả tiền trước khi người chơi tới điểm mua |
| `src/ui/` | HUD, panel, dialog, focus, mouse capture và keyboard navigation | Bản sao công thức giá hoặc unlock |
| `src/app/bootstrap.ts` | Nối adapter, lifecycle và engine | Logic của từng loại hạt |
| `tests/fixtures/` | Save nhỏ có version, seed, chuỗi lệnh, kết quả chuẩn | Save cá nhân của người chơi thật |
| `tools/validate-content.ts` | ID duy nhất, nguồn nguyên liệu, vòng unlock, atlas | Sửa âm thầm content lỗi rồi tiếp tục build |
| `docs/progress.md` | Phase thật, bằng chứng test, build đang chạy | Đánh dấu hoàn thành dựa trên dự định |

Quy tắc import: `core` không phụ thuộc các tầng khác; `content` chỉ phụ thuộc `core`; `sim` chỉ phụ thuộc `core/content`; `platform/view/ui` được gọi API công khai của `sim`; `app` kết nối các tầng. Test được thay clock, RNG và storage qua interface. Thêm luật lint kiểm tra ranh giới này ngay từ P00.

<a id="spec-2.3"></a>

### 2.3. Trình tự khởi động và trạng thái lỗi

1. Hiện shell HTML ngay: logo, tiến độ, nút hỗ trợ lưu khi có lỗi; chưa hiện số dư giả.
2. Đọc cài đặt nhẹ, phát hiện WebGL, IndexedDB và API worker. Không đòi microphone, notification hoặc đăng nhập.
3. Mở database, xác định hồ sơ và quyền ghi. Tab phụ chuyển sang chế độ xem trước khi gửi bất kỳ lệnh kinh tế nào.
4. Đọc save, validate cấu trúc, kiểm tra schema/content; backup và migration nếu cần.
5. Nạp catalog có phiên bản phù hợp với save. Nếu thiếu một ID còn được save sử dụng, dừng ở màn phục hồi; không thay ID bằng cà rốt.
6. Tính bù đến mốc mở game đã chốt. Trong lúc đó được tải atlas, font và audio độc lập.
7. Commit kết quả catch-up; dựng world từ snapshot đã nhận. Mở báo cáo quay lại nếu có dữ liệu mới.
8. Cho nhập lệnh sau khi trạng thái `Ready` và không có tác vụ khôi phục đang chờ.

| Boot state | Chuyển tiếp hợp lệ | Nội dung người chơi nhìn thấy |
|---|---|---|
| `OpeningStorage` | `ValidatingSave`, `StorageUnavailable` | Đang mở dữ liệu |
| `ValidatingSave` | `MigratingSave`, `CatchingUp`, `RecoveryRequired` | Đang kiểm tra farm |
| `MigratingSave` | `CatchingUp`, `RecoveryRequired` | Đang cập nhật dữ liệu; giữ bản gốc |
| `CatchingUp` | `LoadingWorld`, `SaveBlocked` | Thời gian đã tính, thời gian còn lại, lý do lâu |
| `LoadingWorld` | `Ready`, `AssetLoadFailed`, `RendererUnavailable` | Tải thế giới; có nút thử lại khi lỗi |
| `Ready` | `ReadOnly`, `CatchingUp`, `SaveBlocked` | Game bình thường |
| `ReadOnly` | `CatchingUp` sau khi nhận quyền | Farm đang được mở ở tab khác |
| `SaveBlocked` | `Ready` sau khi lưu lại thành công | Dừng lệnh tiêu/nhận; vẫn cho xuất dữ liệu |
| `RecoveryRequired` | Chọn backup/import hợp lệ | Không có nút reset tự kích hoạt |

WebGL không khả dụng thì hiện hướng dẫn mở bằng trình duyệt được hỗ trợ và nút tải save; không tạo một engine Canvas dự phòng ở P00 chỉ để che lỗi. Preview phát triển dùng database khác release, ví dụ `my-farm-market-preview`; bản demo cũ không được ghi vào hồ sơ 1.0.

<a id="spec-2.4"></a>

### 2.4. Kiểu dữ liệu và đơn vị đo

```ts
type Coin = bigint;
type Qty = bigint;
type ResearchPoint = bigint;
type ProgressLevel = bigint; // cấp lặp và mastery, không phải tier hữu hạn
type Revision = bigint;
type WorkQ = bigint; // 1 Q = 1/10.000 millisecond sản xuất chuẩn
type UtcMs = number; // số nguyên an toàn, millisecond UTC
type DurationMs = number; // số nguyên dương đã validate
type Bps = number; // số nguyên; 10.000 = 100%
type EntityId = string;
type SkuId = string;
type DecimalInteger = string;

interface Rational {
  numerator: bigint;
  denominator: bigint; // > 0
}

interface SaveHeader {
  saveId: string;
  schemaVersion: number;
  contentVersion: string;
  balanceVersion: string;
  rngVersion: number;
  revision: Revision;
  savedAtUtc: UtcMs;
  simulatedThroughUtc: UtcMs;
  producedWorkQ: WorkQ;
  nextEntitySequence: bigint;
  nextOrderSequence: bigint;
}

interface Wallet {
  coins: Coin;
  researchPoints: ResearchPoint;
  lifetimeRetailRevenue: Coin;
  lifetimeExportRevenue: Coin;
  lifetimeGiftCoins: Coin;
  lifetimeSpending: Coin;
}

interface ItemStack {
  sku: SkuId;
  qty: Qty;
  quality: {
    sizeId: string; // hàng thường dùng normal
    mutationId: string; // hàng thường dùng none
    doubleMoney: boolean;
  };
  specimenId?: string; // nếu có thì qty = 1; giữ tham chiếu record riêng
}

interface PendingOutput {
  sourceId: EntityId;
  operationId: string;
  items: readonly ItemStack[];
  createdAtUtc: UtcMs;
  allocationBatchId: string;
  exportSplitApplied: boolean; // phần dư bán lẻ không bị chia xuất lần hai
  allocationOrderId?: string;
}

type CropState =
  | { kind: 'empty' }
  | { kind: 'growing'; cropId: string; cycleId: string;
      progressQ: WorkQ; requiredQ: WorkQ; yieldSnapshot: Qty; watered: boolean }
  | { kind: 'ripe'; cropId: string; cycleId: string;
      yieldSnapshot: Qty; lootTableSnapshotId: string }
  | { kind: 'output_blocked'; cropId: string; cycleId: string;
      output: PendingOutput };

type MachineState =
  | { kind: 'idle'; blockedBy: 'none' | 'input' | 'output' | 'disabled' }
  | { kind: 'working'; batchId: string; recipeId: string;
      batchCount: Qty; progressQ: WorkQ; requiredQ: WorkQ;
      inputSnapshot: readonly ItemStack[];
      outputSnapshot: readonly ItemStack[] }
  | { kind: 'output_blocked'; batchId: string; output: PendingOutput };
```

Đây là giao diện tối thiểu của hợp đồng, không phải toàn bộ file source để chép vào repo. Mỗi trường bổ sung phải có người sở hữu và quy tắc migration. `cropId`, `sku`, `recipeId`, `buildingId` khác vai trò dù dùng string; ở code chính thức dùng kiểu ID phân biệt hoặc validator ở biên module.

Cấp nâng lặp, XP và counter dài hạn dùng BigInt; tier 1–9, ô 0–35 và index nhỏ có miền rõ dùng Number. `Bps` dạng Number chỉ dành cho tỷ lệ bị chặn có kiểm miền; multiplier tăng theo research/level dùng `Rational` BigInt, không đổi một cấp rất lớn sang Number để nhân 5%. Chỉ đổi sang Number sau khi đã chứng minh index nằm trong bảng tối đa 1.000 phần tử.

ID nội dung dùng `snake_case`, ví dụ `carrot`, `apple`, `wheat`, `egg`, `apple_juice`, `strawberry_jam`. Plot có ID `plot:<mapId>:r:c` với `r,c` từ 0 đến 5; home và ranch không chia cùng namespace. Công trình có ID độc lập vị trí; di chuyển máy không đổi `buildingId`, batchId hay RNG stream.

Trong Wallet, `lifetimeRetailRevenue` tổng hợp doanh thu thực từ kệ, VIP, bán Mega và Night Market; ledger giữ subtype để báo cáo từng nguồn. Farm Rank đọc tổng này cộng `lifetimeExportRevenue`. Không bỏ sót doanh thu Mega chỉ vì tên field dùng chữ Retail; quà và hoàn tiền vẫn ở nhóm riêng.

<a id="spec-2.5"></a>

### 2.5. State tree và map state

State gồm profile/schema/content/balance versions; clock/revision/ownership epoch; businessStage/completedExpansions; map records; global entity registry; unique inventory ledger; store/employees; automation; export/research/mastery/collection; schedules/quests/grants/stats.

`maps[farm_home|market|ranch]` lưu kind/bounds/owned plots/placements/layoutRevision; chỉ tạo record cho map được mở. Entity references trỏ tới một placement hoặc depot. Global inventory không được copy vào mỗi map. Migration thêm location/capacity đã công bố nhưng giữ economic key/quantity.

Camera/zoom/selected entity per map, activeMapId và asset load state là device/view preferences, không tham gia economic equality. Logical layout collision/access có thể quyết định fixture vận hành; cosmetic A* và sprite visibility không được ảnh hưởng giao dịch. Đọc typed contract trong [DATA_CONTRACTS](docs/architecture/DATA_CONTRACTS.md) và [MULTI_MAP_ARCHITECTURE](docs/architecture/MULTI_MAP_ARCHITECTURE.md).

<a id="spec-2.6"></a>

### 2.6. API duy nhất cho gameplay

```ts
interface CommandEnvelope {
  commandId: string;
  expectedRevision: DecimalInteger;
  type: string;
  targetId?: EntityId;
  quoteId?: string;
  payload: unknown; // parse thành discriminated union trước khi xử lý
}

interface CommandFailure {
  ok: false;
  commandId: string;
  code: CommandErrorCode;
  currentRevision: DecimalInteger;
  details: Readonly<Record<string, string>>;
}

interface CommandReceipt {
  ok: true;
  commandId: string;
  revision: DecimalInteger;
  receiptId: string;
  appliedAtUtc: UtcMs;
  durability: 'committed';
  replayed: boolean; // retry nhận lại receipt cũ thì true; UI không phát thưởng lại
  events: readonly DomainEvent[];
}

interface SimulationHost {
  query<T extends QueryName>(name: T, args: QueryArgs<T>): QueryResult<T>;
  dispatch(command: CommandEnvelope): Promise<CommandReceipt | CommandFailure>;
  advanceTo(targetUtc: UtcMs, mode: 'online' | 'offline'): Promise<void>;
  subscribe(listener: (update: QueryUpdate) => void): () => void;
}
```

`DomainEvent`, `QueryName`, `QueryArgs` và `QueryResult` là union riêng trong module API; phần này mô tả chữ ký, không dùng `unknown` sau bước parse. Lệnh được xử lý tuần tự trong host. UI không gửi `nowUtc`; clock adapter của app xác định thời điểm đáng tin trong phạm vi máy cục bộ.

Mỗi domain event có `eventId`, `sourceOperationId`, `occurredAtUtc` và payload định kiểu. Các tên nền gồm `Harvested`, `ItemsMoved`, `RetailSaleRecorded`, `OrderDispatched`, `OrderCancelled`, `GrantClaimed`, `ResearchPurchased`, `MegaChoicePending` và `CollectionRecordBroken`. Tutorial/achievement nghe những event này hoặc đọc counter bền vững; không nghe callback animation. Event nhận lại từ receipt `replayed=true` không phát confetti/âm thanh/notification lần nữa.

Một query trả `revision` đã commit và `viewSequence` của snapshot RAM. `revision` chỉ tăng khi ghi durable; `viewSequence` tăng khi dữ liệu hiển thị thay đổi giữa các lần ghi và không cần lưu. Quote mua giữ ID cùng các input giá liên quan. Query không roll RNG, không claim reward và không đổi tỷ lệ phân bổ. ETA trả kiểu `known`, `blocked`, hoặc `insufficient_history`, không dùng chuỗi `Infinity phút`.

<a id="spec-2.7"></a>

### 2.7. Hợp đồng các nhóm lệnh

| Lệnh | Payload người gọi được gửi | Engine bắt buộc kiểm tra | Kết quả kinh tế |
|---|---|---|---|
| `Plant` | fieldId, cropId, seedSource | Đất trống; giống mở; đủ seed/giá; không pending output | Trừ đúng nguồn hạt, tạo cycle mới |
| `WaterField` | fieldId, cycleId | Đúng vụ đang lớn; chưa dùng lượt tưới tương ứng | Thêm tiến độ/hiệu ứng đúng rule, không thu tiền |
| `Harvest` | fieldId, cycleId | Đúng vụ chín; chưa thu; chỗ nhận hoặc pending hợp lệ | Một sản lượng, một Lucky, một lần mastery |
| `StockShelf` | sku, qty dưới dạng chuỗi | Chỉ lấy kho free; đủ hàng; đủ chỗ | Chuyển kho sang kệ, chưa cộng doanh thu |
| `PurchasePlot` | plotId | Chưa mua; chung cạnh; đủ giá theo thứ tự ô | Trừ tiền và mở đất cùng transaction |
| `PlaceBuilding` | destination{mapId,kind,plotId\|bayId}, buildingTypeId, orientation | Vị trí đúng loại đã sở hữu: production plot hoặc service bay; trống; hợp lệ lối đi; đủ blueprint/tiền | Đặt một buildingId mới |
| `MoveBuilding` | buildingId, destination{mapId,kind,plotId\|bayId} | Đích cùng map, đúng loại plot/bay và trống; không chắn interaction; cross-map relocation chỉ qua expansion | Đổi vị trí, giữ level/mẻ/ID |
| `PackBuilding` | buildingId | Idle; không active crop/in-process/pending; không main store/Mega; kho phụ tháo ra vẫn đủ cap | Giải phóng reserve, cất depot giữ ID/level; không hoàn tiền |
| `PlaceStoredBuilding` | buildingId, destination{mapId,kind,plotId\|bayId} | Building thuộc depot; map/stage hợp lệ; production plot đúng loại, owned và trống hoặc service bay đúng loại/footprint và trống | Đặt lại cùng ID, không thu phí; giữ config nhưng automation riêng của building tắt tới khi chủ bật |
| `UpgradeBuilding` | buildingId, statId, count hoặc max | Nội dung cấp; tổng giá; khả năng nhận cấp mới | Trừ một lần; không lấy Number để tính Max |
| `SetMachineRecipe` | machineId, recipeId, mode | Recipe mở; `after_current_batch` nếu đang chạy | Thay recipe kế tiếp, không đổi mẻ snapshot |
| `SetAutomation` | toolId, enabled, config | Đã mở tool; budget không âm; SKU hợp lệ | Thay policy và áp từ ranh giới xử lý kế tiếp |
| `SetAllocation` | sku hoặc default, ratioBps | Chỉ 0/2500/5000/7500/10000 ở UI 1.0 | Thay phân bổ tương lai; không rút lại hàng trong xe |
| `AcceptOrder` | offerId | Offer còn tồn tại; đủ slot; nội dung vẫn khả dụng | Snapshot đơn; không thu phí nhận |
| `DispatchOrder` | orderId | Đơn Ready, xe hết cooldown, chưa Delivered, chưa hết hạn nếu event | Tiêu escrow, cộng tiền/RP/chuyến đúng một lần; đặt mốc xe kế tiếp |
| `CancelOrder` | orderId | Đơn Active hoặc Ready | Hoàn escrow vào kho/chờ nhận; không RP |
| `SetRepeatOrder` | templateId, enabled | Đã hoàn thành mẫu thường; đúng tuyến được chọn | Thiết lập đơn tương lai, không nhận event |
| `BuyResearch` | nodeId, count | Mở nhánh; đủ RP; trần riêng từng chỉ số | Trừ RP, tăng cấp, áp hiệu ứng tương lai |
| `ClaimGrant` | grantId | Điều kiện đạt; chưa claim; grant còn hợp lệ | Quà và dấu claim trong một lần ghi |
| `LockSpecimen` | specimenId hoặc pileKey, qty, enabled | Đang tồn tại; không ở giao dịch khác; khi mở bảo vệ phải có đủ chỗ kho | Mở bảo vệ chuyển atomic về warehouse với đủ quality; không bật auto-consume ngay trong archive |
| `SellSpecimen` | specimenId/pileKey, qty, quoteId | Có xác nhận; đồ không còn trong showcase; quote hợp lệ | Bán đúng món; xử lý cờ Double Money một lần |
| `ShowcaseSpecimen` | specimenId, slotId | ID còn giữ, slot cho phép | Gắn tham chiếu; không sao chép vật phẩm |
| `HarvestMega` | megaCycleId | Đạt ngưỡng; chưa nhổ | Chốt một kết quả và chuyển sang pending choice |
| `ResolveMega` | megaCycleId, `sell` hoặc `showcase` | Pending choice đúng vụ, chưa resolve | Thực hiện đúng một nhánh; bệ sẵn sàng |
| `RestorePending` | pendingId, qty | Hàng chờ nhận còn đó; kho có chỗ | Chuyển lượng hợp lệ; không tái tạo phần đã nhận |

Các thao tác `BuySeed`, `BuyTruckOffer`, `FeedAnimal`, `SetReservePolicy`, `ChooseVIPOffer` dùng cùng envelope và cùng quy tắc transaction; khai báo payload cụ thể trước phase tương ứng. Không thêm đường gọi nội bộ bỏ qua invariant chỉ vì đó là automation.

<a id="spec-2.8"></a>

### 2.8. Mã lỗi và cách UI phục hồi

| Mã | Tình huống | Phản hồi UI |
|---|---|---|
| `STALE_STATE` | Revision/quote đã cũ do auto sale hoặc một lệnh khác | Refresh dữ liệu, giữ lựa chọn hợp lệ, yêu cầu bấm lại khi giá/qty đổi |
| `NOT_ENOUGH_MONEY` | Ví thấp hơn giá tổng | Hiện phần còn thiếu và nguồn kiếm phù hợp |
| `NOT_ENOUGH_ITEMS` | Hàng đã được máy/đơn khác giữ | Hiện free/reserved rõ ràng; không trừ một phần |
| `CAPACITY_FULL` | Kệ/kho/đích không đủ chỗ cho lệnh all-or-nothing | Hiện chỗ trống và nút chọn lượng vừa chỗ |
| `LOCKED_ITEM` | Mẫu được bảo vệ hoặc đang trưng bày | Chỉ dẫn quản lý mẫu, không tự mở khóa |
| `NOT_UNLOCKED` | Chưa đạt điều kiện | Hiện điều kiện còn thiếu từ cùng query unlock |
| `INVALID_PLACEMENT` | Chồng ô, ngoài đất, chắn điểm đứng | Tô đỏ ô/điểm bị chắn; giữ công trình ở vị trí cũ |
| `NOT_READY` | Vụ/mẻ/đơn chưa sẵn sàng | Cập nhật tiến độ; không rung cảnh báo liên tục |
| `TRANSPORT_BUSY` | Đơn đủ hàng nhưng chưa đến `transportAvailableAtWorkQ` | Hiện thời gian xe sẵn sàng; vẫn cho xem/đổi phân bổ |
| `ALREADY_APPLIED` | Vụ/grant/đơn đã xử lý | Trả receipt cũ khi còn; không phát tiền/âm thanh lần nữa |
| `EXPIRED_OFFER` | Truck, VIP hoặc event offer đã hết | Làm mới thẻ, giữ panel tại cùng nhóm |
| `INVALID_PAYLOAD` | Qty âm, ID lạ, tỷ lệ ngoài miền | Hủy lệnh; ghi diagnostic nội bộ |
| `READ_ONLY_TAB` | Tab không còn lease/epoch | Khóa nút ghi, đọc snapshot mới, cho nhận lại quyền |
| `SAVE_FAILED` | Transaction không commit được | Giữ kết quả chưa công bố; vào SaveBlocked và cho export |

Thao tác nhanh như auto stock có thể dùng chế độ `up_to` được khai báo rõ để chuyển `min(requested, free, capacity)`; các nút mua, claim, giao và nâng cấp luôn all-or-nothing. Không tự chuyển mọi lỗi thiếu hàng thành thành công một phần.

<a id="mfm-3"></a>

<a id="spec-3"></a>

## 3. Hợp đồng mô phỏng, vật phẩm và giao dịch

<a id="spec-3.1"></a>

### 3.1. Một lệnh phải đi qua những bước nào

1. Parse payload và kiểm tra quyền ghi hiện hành.
2. Tìm `commandId` trong receipt cache; nếu đã commit, trả kết quả đã có.
3. Đưa simulation đến mốc lệnh bằng clock đã chuẩn hóa; xử lý hết biến cố đến hạn trước lệnh.
4. Kiểm tra target/cycleId, trạng thái, unlock, tiền, free inventory, quote còn đúng và sức chứa; dùng expectedRevision làm ngữ cảnh stale của UI.
5. Dựng transaction draft gồm delta kinh tế, trạng thái mới, flags, RNG và domain events.
6. Kiểm tra invariant ở phạm vi thay đổi; bản dev/fixture kiểm thêm toàn state.
7. Với lệnh kinh tế, commit snapshot/receipt/mốc simulation trong IndexedDB transaction có kiểm tra revision và epoch.
8. Sau `transaction.complete`, mới công bố snapshot và sự kiện thành công cho UI/audio.
9. Nếu commit thất bại, không hiện “Purchased” hoặc cộng tiền bay; hủy draft lệnh chưa được xác nhận, giữ snapshot đã commit gần nhất và mở màn phục hồi. Export mặc định dùng snapshot hợp lệ này, không lén đưa phần thưởng chưa commit vào file.

Revision ở UI có thể cũ vì thời gian trôi. Chênh expectedRevision tự nó không bắt mọi lệnh thất bại: engine revalidate các điều kiện liên quan. Lệnh có giá snapshot như mua/nâng cấp phải xác nhận lại nếu quote thay đổi; lệnh mang ID bất biến như Harvest dùng cycleId để kiểm đúng vụ. Không làm Harvest hoặc mua nâng cấp giá cố định thất bại liên tục chỉ vì quầy vừa bán một món. CAS ở storage dùng `baseCommittedRevision` do host giữ, khác expectedRevision của UI.

Không giữ IndexedDB transaction mở trong suốt lúc tính offline, tải asset hoặc chạy animation. Mô phỏng trên draft trước; chỉ mở transaction ngắn để kiểm tra phiên bản và ghi kết quả.

<a id="spec-3.2"></a>

### 3.2. Thứ tự tại cùng một thời điểm

Interval tính toán là `[start, end)`. Khi tiến đến `end`, xử lý các biến cố tại đó theo bảng dưới đây. Buff hết hạn đúng `end` không tác dụng lên lượt bán/thu sau mốc này. Phần tiến độ đã tích lũy trước `end` vẫn giữ nguyên.

| Priority | Nhóm sự kiện | Quy tắc phá hòa |
|---:|---|---|
| 10 | Kết thúc buff, đóng offer, hết hạn đơn event, đổi kỳ | eventId rồi orderId |
| 20 | Hoàn tất tăng trưởng/mẻ/chuồng/Mega threshold | buildingId rồi cycleId/batchId |
| 30 | Thu tự động đủ điều kiện; Lucky, size, mutation, mastery | fieldId và chỉ số vụ |
| 40 | Giải phóng pending có chỗ; giữ nguyên liệu; chia hàng xuất | priority policy rồi sourceId |
| 50 | Đơn đủ: đánh Ready, auto dispatch, khởi tạo đơn lặp tiếp theo | orderId |
| 60 | Auto Stocker, service bán hàng đến hạn | ưu tiên SKU đã lưu, sau đó sku ID |
| 70 | Bắt đầu mẻ/chu kỳ mới, auto plant, auto feed | buildingId |
| 80 | Đánh giá unlock, tutorial, achievement và bottleneck | goalId |
| 90 | Lệnh thủ công đang chờ tại mốc này | command sequence tại host |

Một sự kiện có thể làm phát sinh sự kiện cùng thời điểm ở priority cao hơn về số. Nếu nó tạo việc ở priority đã qua, đưa vào lượt giải quyết tiếp theo của cùng timestamp. Vòng này phải có tiến triển cụ thể: chuyển hàng, đổi state, tiêu input hoặc tăng cycle. Nếu lặp mà không thay đổi trạng thái, dừng với lỗi invariant; không dùng vòng `while(true)` chờ kho tự trống.

Ở timestamp một đơn event vừa hết hạn và vừa đủ hàng, hết hạn thắng: hoàn escrow, không nhận RP. Đơn thường không có deadline. Nếu người chơi bấm hủy đồng thời auto dispatch, thứ tự trên quyết định một kết quả duy nhất; UI đọc receipt, không giả định nút mình bấm luôn thắng.

**Mặc định web bổ sung — chu kỳ phương tiện:** Dispatch trả thưởng ngay và đặt `transportAvailableAtWorkQ = currentWorkQ + cooldownMs × 10.000`. Express chờ 60 giây work, Standard/đơn mốc 180 giây work, Bulk 600 giây work; chuyến tutorial một lần có cooldown 0. Có thể nhận và nạp hàng đơn sau trong lúc chờ, nhưng không dispatch trước mốc xe. ETA giao là giá trị lớn hơn giữa ETA đầy hàng và ETA xe sẵn sàng. Đây là quyết định `WEB_BALANCE_V3`, không phải quy tắc đã có trong GDD; nó giữ nhịp giao hàng và chặn vòng tự lặp vô hạn tại cùng timestamp khi có lượng kho rất lớn.

<a id="spec-3.3"></a>

### 3.3. Hai loại thời gian và công thức hiệu suất

`wallUtc` dành cho lịch, hiệu lực buff, hạn offer và ngày/tuần. `workQ` dành cho sự tiến triển sản xuất và năng lực phục vụ. Không dùng ngày thực để mở khóa một công nghệ vốn phải mở theo gameplay.

Với đoạn dài `dtMs`, hiệu suất `effBps` và không đổi mode:

```text
deltaWorkQ = BigInt(dtMs) × BigInt(effBps)
online:  effBps = 10.000
offline: effBps = 7.000 + researchBonusBps, tối đa 9.000
requiredWorkQ = BigInt(baseDurationMs) × 10.000
```

Đơn vị Q cố định tránh làm tròn ở mỗi frame. Một giây online tăng `10.000.000 Q`; một giây offline 70% tăng `7.000.000 Q`. Không cần ép `workQ` sang Number.

Nếu mưa hoặc nâng cấp tốc độ làm source chạy ở `speedBps`, source nhận:

```text
raw = deltaWorkQ × speedBps + sourceSpeedRemainder
sourceProgressQ += raw div 10.000
sourceSpeedRemainder = raw mod 10.000
```

Chỉ áp offline ở `deltaWorkQ`. Không nhân 70% lần nữa cho số cà rốt, lượng nước ép, năng lực bán hoặc tiền thu. Các source đều nhận cùng delta work nhưng được phép có tốc độ/content buff riêng.

Một buff 10 phút có hiệu lực theo wall time, dù offline chỉ tạo 7 phút work. Nếu offline bắt đầu lúc buff còn 2 phút, tách đúng đoạn 2 phút đó; 6 giờ còn lại không được dùng buff. Nhu cầu thị trường cũng phải tách tại kỳ đổi giá.

Vụ trồng snapshot yield và required work ở lúc Plant; nâng Field Level áp từ vụ sau. Tưới chỉ cộng work/hiệu ứng của vụ hiện tại và không thay yield; phần tưới vượt ngưỡng không chuyển sang vụ kế. Mẻ máy và chuồng snapshot lượng, đầu vào, đầu ra và duration lúc start. Mega tích lũy gram/work theo từng đoạn; đổi buff chỉ ảnh hưởng tương lai.

<a id="spec-3.4"></a>

### 3.4. Quy tắc số nguyên và làm tròn

| Đại lượng | Quy tắc |
|---|---|
| Tiền mua nâng cấp | Tính giá tổng bằng hữu tỉ hoặc bảng rồi `ceil` một lần theo định nghĩa giá |
| Doanh thu lô | Nhân các hệ số hợp lệ trên giá cơ bản; làm tròn tại đơn vị giao dịch đã định nghĩa |
| Giá bán thường một SKU | Tính đơn giá nguyên từ catalog và modifier; `qty × unitPrice`, không floor từng frame |
| Phân bổ phần trăm | Giữ remainder theo SKU + order; không floor riêng từng lô rồi bỏ dư |
| Công suất bán | Giữ phần service dưới một món; cơ hội bán nguyên khi không có hàng bị mất, không tích thành hàng giờ bán tức thì |
| Yield mỗi cycle | Sau bước xác định base yield theo level ở mục 7.8, nhân toàn bộ modifier yield hợp lệ rồi floor một lần tại cycle; không giữ phần lẻ yield sang vụ khác. Base 4 × 1,05 vẫn là 4 mỗi vụ; base 25 × 1,05 là 26 |
| Extra Harvest | Theo rule nội dung `max(1, floor(baseYield × 25/100))` khi trúng nhánh; không đổi thành 25% mọi vụ |
| Tăng cấp nhiều lần | Tổng đúng bằng mua lẻ tuần tự cùng giá; Max tìm số cấp lớn nhất đủ ví |
| Số rút gọn | Chỉ format khi hiển thị; tooltip/detail luôn đọc được giá trị đầy đủ |
| JSON | BigInt thành chuỗi thập phân không dấu phân cách; không lưu `1e24`, `1,000` hoặc `10n` |

Nếu công thức cho phép các lô khác nhau có đơn giá khác nhau, kho phải giữ economic key cần thiết để không gộp nhầm. Không trung bình hai giá rồi làm mất phần lẻ. Không đổi giá cơ bản của hợp đồng đã nhận khi balance mới được tải.

BigInt không được `JSON.stringify` trực tiếp mặc định. Codec chuyển các trường xác định trong schema sang string và parse ngược theo schema; không vá toàn cục `BigInt.prototype`. Tham khảo [MDN BigInt — JSON](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt#use_within_json), kiểm tra ngày 29/12/2026.

<a id="spec-3.5"></a>

### 3.5. Các nơi một món hàng có thể nằm

| Location | Có tính vào sức chứa kho chung? | Tự bán/tự lấy làm input? |
|---|---|---|
| `warehouse.free` | Có | Có, sau khi kiểm policy |
| `warehouse.reserved` | Có, cùng một món chỉ tính một lần | Chỉ reservation owner được lấy |
| `warehouse.locked` | Có; khóa hàng thường không tạo kho miễn phí | Không tự lấy cho tới khi chủ mở khóa |
| `store.shelf` | Không; tính sức chứa kệ | Chỉ retail service |
| `order.escrow` | Không; tối đa nhu cầu đơn | Chỉ dispatch/cancel của đúng đơn |
| `machine.inProcess` | Đã tiêu input; ghi trong snapshot chuyển hóa | Không lấy lại giữa mẻ |
| `machine.pendingOutput` | Không; chứa tối đa output của mẻ đang chặn | Phải giải phóng trước mẻ mới |
| `field.pendingOutput` | Không; chứa tối đa một vụ đã thu | Phải giải phóng trước vụ tiếp theo |
| `animal.pendingOutput` | Không; chứa tối đa một chu kỳ | Phải giải phóng trước chu kỳ tiếp theo |
| `collection.protected` | Không; chỉ mẫu vật có quality đặc biệt đủ điều kiện sưu tập | Không tự bán, xuất, ép hoặc feed |
| `reclaim.pending` | Không; chỉ nhận hàng hoàn/cứu dữ liệu có nguồn | Không phải đích tùy chọn để né dung lượng kho |

`reserved` là một phần của kho vật lý, không phải bản sao bên cạnh `free`. Ví dụ kho tổng 100 táo gồm free 80 và reserve 20; tổng tồn của location đó là 100, không phải 120.

Khóa thủ công một lô hàng thường chuyển từ free sang `warehouse.locked`, vẫn chiếm dung lượng. Không biến 1000 táo thường thành pile ngoài kho bằng cách bấm khóa. Auto archive ngoài kho chỉ nhận specimen có quality đặc biệt do quy tắc thu hoạch tạo; kỷ lục cân nặng của hàng Normal/none/không Double Money chỉ là dữ liệu lịch sử, không tạo vật phẩm ngoài kho.

Mọi chuyển hàng gọi `moveItems(source, destination, qty, reason)`. Hàm chỉ được chuyển cái đang có; không vừa trừ free vừa giảm một “tổng kho” độc lập khác có thể lệch. Tổng kho là query từ stacks hoặc cache được kiểm invariant.

Economic key được suy ra từ SKU và toàn bộ quality; chuyển warehouse, shelf, escrow hoặc archive không được bỏ size/mutation/Double Money. Named specimen còn giữ specimenId và chỉ có quantity 1. Normal/none/không Double Money dùng default quality và stack bulk chung.

Mở bảo vệ pile để đưa vào luồng tự động phải chuyển lượng đã chọn từ archive sang warehouse trong cùng transaction và kiểm sức chứa. Nếu thiếu chỗ, thất bại toàn phần hoặc dùng chế độ `up_to` đã hiện rõ; không chỉ đổi cờ trong archive rồi cho máy dùng nó như kho miễn phí. `SellSpecimen` là hành động chủ động riêng: xác nhận rồi tiêu hàng và nhận tiền atomic trực tiếp từ archive, không yêu cầu đặt tạm vào kho và không được automation tự gọi.

Đầu vào của máy được tiêu ở lúc `StartBatch`; output của mẻ chưa tồn tại trong kho. Ledger ghi input consumed và planned output riêng. Khi mẻ kết thúc, output mới được tạo một lần rồi vào kho/pending. Di chuyển máy, đổi recipe sau mẻ hoặc reload không tạo lần trừ thứ hai.

<a id="spec-3.6"></a>

### 3.6. Dự trữ nguyên liệu và ưu tiên nhận hàng

Mỗi máy có policy reserve theo recipe tiếp theo, gồm số mẻ dự trữ, enabled và thứ tự ưu tiên. Mặc định dự trữ cho một mẻ kế tiếp; không dự trữ vô hạn rồi làm đói quầy.

Reservation owner là union `machine` hoặc `quest`, không chỉ machineId. Ba táo quà ép nước thuộc reserve `quest:tut.juice_1`; khi người chơi xác nhận công thức đầu, một transaction chuyển owner sang máy ép được chọn rồi StartBatch tiêu đúng 3 táo. Nếu chủ bỏ giữ, táo về free và quà không phát lại. Không để reserve nhiệm vụ giữ táo vĩnh viễn trong khi máy ép báo thiếu nguyên liệu.

1. Loại các mẫu tự bảo vệ, explicit lock và đồ trưng bày khỏi nguồn phân phối.
2. Hoàn thiện reserve còn thiếu: quest đã nhận có priority 0, máy mặc định priority 100; người chơi có thể sắp ưu tiên giữa các máy. Hòa bằng owner/entity ID. Quyền quà ba táo chỉ được chuyển cho đúng recipe như trên, không phát lại khi thiếu.
3. Lấy phần còn lại phân cho order active theo tỷ lệ đã chọn.
4. Phần dư vào shelf nếu Auto Stocker đã mở/bật và kệ nhận SKU này.
5. Phần còn lại vào kho free.
6. Nếu không đủ đích, giữ phần dư ở pending source; source không được tạo lứa mới.

Thay reserve policy không rút hàng khỏi kệ hay escrow. Khi hạ reserve hoặc tắt máy, trả phần reserve chưa tiêu về kho free trong cùng transaction. Không hoàn input của mẻ đã bắt đầu. Nếu hai máy cùng cần táo, chỉ lượng đã chuyển vào reserve của máy thứ nhất mới bị trừ khỏi nguồn cho máy thứ hai.

Ví dụ chuẩn: nhận 120 táo; máy cần giữ 20; phần chia còn 100; tỷ lệ 25% nhưng xe chỉ thiếu 10. Kết quả máy giữ 20, xe nhận 10, free/shelf nhận 90. Remainder của phân bổ phản ánh 100 đã xét; 15 món vượt nhu cầu xe không thành “nợ xuất” cho đơn sau.

<a id="spec-3.7"></a>

### 3.7. Phân bổ không mất phần lẻ

Với lượng hợp lệ `q`, tỷ lệ `r` theo bps và dư `d` của đúng cặp SKU/order:

```text
raw = q × r + d
intendedExport = raw div 10.000
nextRemainder = raw mod 10.000
actualExport = min(intendedExport, orderRemaining)
retailOrWarehouse = q - actualExport
```

Khi đơn hoàn tất/hủy/hết hạn, xóa dư của đơn đó. Đơn mới bắt đầu dư bằng 0. Khi người chơi đổi tỷ lệ của đơn đang chạy, giữ phần dư đã tích lũy nhưng không áp cho SKU/đơn khác; nếu muốn reset phải là hành động đã ghi rõ trong rule và test.

Fixture bắt buộc: bốn lô mỗi lô 1 món ở 25% cho kết quả xuất lần lượt 0,0,0,1; tổng quầy/kho là 3. Đổi sang 0% không tự xuất khoản dư; dư chỉ có thể đạt một món khi có thêm lượng phân bổ. Khi không còn active order, không tích dư mới.

**Chia đúng một lần cho một lượng đầu ra:** việc áp tỷ lệ Export chỉ chạy khi một lượng hàng mới đi qua router, hoặc khi người chơi chủ động dùng lệnh phân bổ hàng tồn có mô tả rõ. Không chạy lại tỷ lệ trên toàn kho free mỗi tick. Mỗi pending output giữ allocationBatchId, dấu đã xét tỷ lệ, orderId đã xét và phần còn chờ chuyển theo kênh. Hàng đã được quyết định là phần bán lẻ vẫn giữ quyết định đó khi kho đầy rồi có chỗ; thay active order không tự biến nó thành một lô thu hoạch mới. Máy vẫn được lấy hàng kho để làm input và Stocker vẫn được tiếp kệ theo quyền của chúng, nhưng các thao tác này không tạo lượt chia Export mới.

Fixture bắt buộc: tạo 100 carrot, reserve0, Export25%, đơn còn thiếu100 và kho/kệ đầy. Xe nhận25, còn75pending kênh thường. Giải phóng kho từng phần qua nhiều tick; kết thúc xe vẫn25, phần thường75, tổng100. Nếu muốn đưa thêm vào xe, người chơi dùng DepositOrder từ hàng free theo số lượng đã chọn.

<a id="spec-3.8"></a>

### 3.8. Quầy bán hàng và NPC

Trong mỗi đoạn không đổi rate, tính công suất bán bằng giới hạn nhỏ hơn giữa nhu cầu và checkout. Tồn kho kệ giới hạn lượng thực bán. Giá được lấy tại thời điểm giao dịch; hàng đã bày trước kỳ demand mới vẫn dùng giá của lúc thanh toán.

Source mới nạp kệ ở giữa đoạn bắt buộc chia đoạn tại thời điểm nạp. Không lấy toàn sản lượng cuối 10 phút rồi giả sử kệ có đủ ngay từ đầu. Cơ hội bán lúc kệ trống bị bỏ, vì không có hàng để khách mua.

Một receipt bán có thể gộp `quantity > 1` ở endgame; game không cần một receipt/NPC cho từng món. Receipt vẫn chứa SKU, quantity, đơn giá/các hệ số, tổng tiền và kỳ giá. Ledger tổng giữ số món/coin chính xác; UI chỉ hiện một combo ngắn.

Service accumulator giữ phần dư hữu tỉ chính xác hoặc cùng mẫu số cố định đã chọn cho mọi rate trong catalog. Đổi tốc độ quầy không được xóa phần đã phục vụ dở; khi chưa có hàng, bỏ các cơ hội phục vụ nguyên đã trôi qua, chỉ giữ phần nhỏ hơn một món. Scheduler không tạo một event cho mỗi món: tích hợp cả lượng phục vụ trong đoạn và chỉ cắt khi kệ hết, hàng mới tới, giá/rate đổi hoặc milestone có ảnh hưởng.

HUD tiền và khách có thể phản hồi từ trạng thái RAM của auto sale, với trạng thái lưu riêng; không phải mỗi coin bay là một receipt durable. Lần bán đầu gắn tutorial là checkpoint quan trọng và được flush ngay. Lệnh người chơi nhận/mua/giao vẫn đợi commit như mục 3.1. Cách này giữ phản hồi nhanh mà không buộc IndexedDB ghi cho từng món cuối game.

NPC được dựng từ các receipt/demand cues có giới hạn hiển thị. Tắt animation, giảm NPC, camera ở xa hoặc mất focus không làm tăng/giảm doanh thu ngoài chuyển mode online/offline đã quy định.

<a id="spec-3.9"></a>

### 3.9. RNG và một lần xét mẫu mỗi vụ

Chốt PRNG gameplay `mfm-sfc32-v1`, gồm bốn word uint32; đây là bộ tạo số cho game, không dùng cho bảo mật. Không đổi phép chuyển trạng thái trong save cũ mà giữ nguyên `rngVersion`. Hàm dưới đây định nghĩa chính xác phiên bản của dự án; mỗi lần gọi ghi lại bốn word mới và tăng draw counter.

```ts
type RngWords = [number, number, number, number];

function nextU32(s: RngWords): number {
  const a = s[0] >>> 0, b = s[1] >>> 0;
  const c = s[2] >>> 0, d = s[3] >>> 0;
  const t = ((a + b) | 0) + d | 0;
  s[3] = (d + 1) >>> 0;
  s[0] = (b ^ (b >>> 9)) >>> 0;
  s[1] = (c + (c << 3)) >>> 0;
  s[2] = (((c << 21) | (c >>> 11)) + t) >>> 0;
  return t >>> 0;
}

function drawBelow(s: RngWords, n: number): number {
  if (!Number.isInteger(n) || n < 1 || n > 0x100000000) {
    throw new Error('INVALID_RNG_BOUND');
  }
  const limit = Math.floor(0x100000000 / n) * n;
  let x: number;
  do { x = nextU32(s); } while (x >= limit);
  return x % n;
}
```

Fixture raw state `[1,2,3,4]`, chưa warm-up, phải cho tám giá trị đầu: `7, 34, 56623200, 188882296, 3431242869, 399395954, 785775158, 3843710725`. Đây là fixture chức năng, không phải tuyên bố chất lượng thống kê đã được benchmark.

NewGame nhận bốn word seed từ platform một lần và lưu nguyên chúng. Stream cấp phát đối tượng khởi tạo từ seed đó, chạy bỏ 12 bước warm-up. Mỗi field/Mega mới lấy bốn word kế từ stream cấp phát, chạy bỏ 12 bước warm-up riêng rồi lưu state/cursor; đổi vị trí không tạo stream mới. Test truyền seed cố định thay nguồn seed platform.

Các lịch cần truy cập trực tiếp một kỳ dùng `period` dạng bigint, không lặp từ kỳ đầu tới hôm nay. Lấy `lo = Number(period & 0xffffffffn)`, `hi = Number((period >> 32n) & 0xffffffffn)`. Khởi tạo bốn word lần lượt bằng XOR seed gốc với `(lo ^ streamTag)`, `(hi ^ 0x9e3779b9)`, `(lo ^ 0x85ebca6b)`, `(hi ^ 0xc2b2ae35)`, ép uint32 rồi warm-up 12 bước. Tag cố định trong catalog: Seed Shop 1, Truck 2, Weather 3, Market Demand 4, Event 5. Offer xuất khẩu dùng stream riêng và sequence đã lưu. Không dùng cơ chế này làm chữ ký save hoặc kiểm soát truy cập.

| Stream | Scope | Không được dùng chung với |
|---|---|---|
| Farm loot | Mỗi fieldId, duy trì qua di chuyển và đổi giống | NPC idle animation |
| Mega mutation/weight | Mỗi Mega cycle | Vụ thường |
| Shop/truck | Seed hồ sơ + mã kỳ + loại shop | Số lần mở bảng |
| Weather/event | Seed hồ sơ + kỳ lịch | Thời gian tải atlas |
| Export offers | Seed hồ sơ + route/Galaxy + offerPeriodId + type/slot; sequence riêng cho contract ID | Số lần refresh tooltip ETA |
| Cosmetic | Tùy renderer | Bất kỳ kết quả kinh tế nào |

Mỗi cycle đã thu lấy đúng một bộ draw cho Lucky, size, mutation, weight và seed bonus. Lấy theo thứ tự cố định kể cả khi nhánh Golden/Giant ghi đè một thuộc tính, để thêm/bớt hiệu ứng không làm lệch stream. Draw chọn số nguyên dưới N dùng rejection sampling từ uint32 để bảng bps khớp miền 0–9999; không quy xác suất từ số ngẫu nhiên mỹ thuật.

Chỉ `Harvest` hợp lệ mới tiêu bộ draw đó. Khi vụ chuyển sang ripe, chốt snapshot bảng mutation/weather/điều kiện có hiệu lực; để cây chín qua thời tiết khác rồi mới bấm thu không đổi bảng này. Click lại, chuyển hàng, tách stack, vào Collection hoặc reload không roll lại. Thu tự động gọi cùng logic; offline không đổi sang “15% mỗi sản phẩm”. Mega có quy tắc riêng: chốt một kết quả khi Uproot hợp lệ, không roll lại ở nút bán/trưng bày.

Kết quả tối đa một sample được tách khỏi sản lượng thường. Nếu candidate cuối là Normal, không mutation và không Double Money, luôn giữ nó trong bulk; nếu cân nặng phá kỷ lục thì chỉ ghi record lịch sử, không lấy mất một món khỏi kho thường. Extra Harvest bổ sung hàng thường theo content; không tạo một sample thứ hai.

Golden từ Lucky cố định mutation Golden; Giant từ Lucky cố định size Giant. Thuộc tính còn lại vẫn xét theo rule đã công bố. Không cộng trực tiếp 1% Giant Lucky với 1,8% Giant size để ghi một tỷ lệ cuối sai.

<a id="spec-3.10"></a>

### 3.10. Lưu sưu tập mà không tạo hàng triệu object

Giá specimen phụ thuộc SKU, size, mutation và cờ Double Money cùng modifier giao dịch; cân nặng chỉ phục vụ kỷ lục/trưng bày, không nhân giá lần thứ hai. Quyết định này phải thống nhất với bảng economy.

Một sample được người chơi đặt tên hoặc đưa lên showcase giữ exact specimenId, gram, cycleId, thời điểm và nguồn. Named slot là tài nguyên trình bày, đề xuất tối đa 256 record riêng; số lượng hàng được khóa trong pile không có giới hạn gameplay vì dùng bigint. Hết named slot chỉ chặn đặt tên thêm, không mở khóa/xóa đồ hiếm.

Nếu một save cũ hợp lệ đã có nhiều named records hơn giới hạn mới, giữ nguyên toàn bộ record đó và chặn tạo thêm cho đến khi phù hợp; migration không được xóa hoặc gộp các món người chơi đã khóa riêng. Chỉ auto-protected record chưa được người chơi chọn mới đủ điều kiện gộp tự động.

Đồ tự bảo vệ chưa được đặt tên gộp theo economic key: SKU, size, mutation, Double Money, protection policy. Pile giữ qty, min/max gram, bestRecordId và khoảng nguồn/chu kỳ tổng hợp. Record tốt nhất cần trưng bày được giữ riêng như một đơn vị thật, trừ khỏi qty pile nếu chuyển location.

Khi gộp, chỉ bỏ chi tiết cân từng món không kỷ lục; không bỏ số lượng hay giá trị. UI ghi đó là lô sưu tập, không cho mở lô thành các specimen có cân nặng được bịa lại. Người chơi bán một lượng của pile với giá đúng; bảo vệ toàn pile vẫn hiệu lực.

Collection discovery, best weight và count sở hữu là ba chỉ số riêng. Bán một mẫu không xóa discovery hoặc kỷ lục lịch sử, nhưng showcase không được tiếp tục trỏ đến món đã bán.

<a id="spec-3.11"></a>

### 3.11. Bất biến cần kiểm ở mọi hệ thống

| Invariant ID | Điều phải luôn đúng |
|---|---|
| `INV-01` | Tiền, RP, qty, level và tiến độ không âm; mẫu số tỷ lệ lớn hơn 0 |
| `INV-02` | Mỗi món chỉ ở một physical location; reserve không đếm hai lần |
| `INV-03` | Free + reserved + locked không vượt kho; kệ không vượt capacity; escrow không vượt requirement, trừ ngoại lệ migration được ghi rõ |
| `INV-04` | Source có pending output không bắt đầu lứa/mẻ tiếp |
| `INV-05` | Vụ đã thu không được tạo thêm yield, Lucky hoặc mastery |
| `INV-06` | Đơn Delivered/Cancelled/Expired không trở lại Active cùng ID |
| `INV-07` | Quà có grantId và một dấu nhận bền vững; toast không phải dấu đã nhận |
| `INV-08` | Doanh thu lifetime chỉ cộng tiền bán/giao thật, không cộng quà/hoàn hàng |
| `INV-09` | Đồ khóa/showcase không thuộc nguồn automation |
| `INV-10` | simThroughUtc, revision và sequence không đi lùi |
| `INV-11` | Unlock không khiến recipe đòi sản phẩm chưa có cách tạo |
| `INV-12` | `baseCommittedRevision` và lease epoch khớp trước mọi save commit |

Với từng SKU: `tồn đầu + tạo + mua + quà = tồn cuối + bán + giao + tiêu recipe/feed/Mega + tiêu có lý do khác`. Recipe chuyển hóa phải ghi tiêu input và tạo output riêng; không đòi tổng số món đầu vào bằng tổng số món đầu ra. Với ví: `đầu + bán + giao + quà + hoàn tiền = cuối + chi`. Những đẳng thức này là fixture chính, không chỉ kiểm UI đẹp.

Nếu migration làm capacity nhỏ hơn lượng đang giữ, bảo toàn mọi món và ghi `overCapacity` với nguồn version/migration. Đích đó tạm không nhận thêm hàng; bán, xuất, chuyển ra hoặc nâng capacity vẫn được phép. Xóa ngoại lệ khi lượng trở lại trong ngưỡng. Ngoại lệ này không cho phép một command bình thường tạo hàng vượt chỗ và không cho phép importer âm thầm bỏ hàng để đạt invariant.

<a id="mfm-4"></a>

<a id="spec-4"></a>

## 4. Lưu dữ liệu, phục hồi và mô phỏng offline

<a id="spec-4.1"></a>

### 4.1. Database và version

Database release có tên `my-farm-market`, object store không dùng tên repo chung như `game`. Đổi URL build trong cùng origin không tự tạo save mới; đổi sang origin khác cần export/import.

| Store | Key | Dữ liệu |
|---|---|---|
| `profiles` | `main` | Save envelope/DTO hiện tại đã commit |
| `backups` | `last_good`, `before_migration`, `before_import` | Snapshot đầy đủ và lý do giữ |
| `settings` | `device` | Cài đặt thiết bị, không chứa ví thứ hai |
| `ownership` | `main` | ownerId, epoch, expiresAtUtc, savedRevision |
| `reports` | reportId | Báo cáo offline chưa đọc/gần nhất; không chứa thưởng có thể claim lại |
| `diagnostics` | sequence | Ring log lỗi/lần save, đã giới hạn số bản ghi |

`databaseVersion` của IndexedDB chỉ đổi khi thay object store/index. `schemaVersion` của save đổi khi shape/ý nghĩa dữ liệu thay đổi. `contentVersion` mô tả danh mục ID. `balanceVersion` mô tả tham số kinh tế. Bốn version này không được gộp thành một số khó migration.

<a id="spec-4.2"></a>

### 4.2. Chính sách ghi và điều kiện thành công

- Mua, nâng cấp, claim, thủ công harvest, dispatch/cancel, nhổ/resolve Mega, đổi bố cục và đổi cấu hình automation: commit trước phản hồi thành công.
- Simulation liên tục: đánh dirty và snapshot tối đa mỗi 10 giây khi có thay đổi; gộp các lượt bán để tránh ghi đĩa từng món.
- Trước export save: đưa host tới mốc hiện tại, hoàn tất lệnh pending, tạo snapshot nhất quán.
- Khi `visibilitychange` sang hidden: chốt đoạn online, ghi mốc mode offline và snapshot ngay nếu có thể; sau đó dừng vẽ/audio.
- Khi bấm thoát trong menu: lưu trước, báo trạng thái lưu; không tuyên bố code có thể đảm bảo callback lúc hệ điều hành kill process.
- Sau migration/import/catch-up: phải commit xong mới mở game nhận lệnh.

Thành công của một request `put()` chưa phải thành công của toàn transaction; adapter phải chờ `complete`. Transaction cũng có thể abort do quota, lỗi I/O hoặc lỗi ứng dụng. Tham khảo [MDN IDBTransaction](https://developer.mozilla.org/en-US/docs/Web/API/IDBTransaction), kiểm tra ngày 29/12/2026. Backup và export vẫn cần thiết vì “commit thành công” không phải lời bảo đảm tuyệt đối trước mọi sự cố thiết bị.

Visibility hidden là điểm thích hợp để chốt phiên và ngừng cập nhật UI. Không đặt toàn bộ việc lưu vào `beforeunload`. Tham khảo [MDN visibilitychange](https://developer.mozilla.org/en-US/docs/Web/API/Document/visibilitychange_event), kiểm tra ngày 29/12/2026.

Nếu app đóng đột ngột trước snapshot định kỳ, đoạn tối đa khoảng 10 giây chưa commit sẽ được dựng lại theo dữ liệu gần nhất và xử lý như khoảng vắng. Các lệnh quan trọng đã nhận receipt bền vững vẫn còn. Không hứa “không bao giờ mất một giây” khi hệ điều hành kill tab.

<a id="spec-4.3"></a>

### 4.3. Ghi có điều kiện và chống thực hiện lại

Trong một transaction `readwrite` gồm `profiles`, `ownership` và store liên quan:

1. Đọc ownership hiện tại; ownerId và epoch phải trùng với token của host.
2. Đọc revision của hồ sơ; phải bằng `baseCommittedRevision` mà host dùng để tạo draft. Những thay đổi RAM chưa lưu không được tự sửa revision durable.
3. Nếu sai, abort; host bỏ draft và đọc lại current, không tự merge hai ví.
4. Nếu đúng, ghi snapshot mới cùng receipt/flags/mốc simulation và tăng revision.
5. Cập nhật backup nếu đến kỳ/điểm bảo vệ, rồi kết thúc transaction.

Giữ tối đa 512 receipt command gần nhất để trả lại kết quả khi UI retry nhanh. Đây chỉ là cache tiện lợi. Chống lặp dài hạn nằm trong state thực: cycle đã hoàn thành, order terminal, grant flags, next sequence và period watermark. Không thể nhân tiền bằng cách chờ receipt cũ bị dọn rồi gửi lại orderId đã giao.

Delivered order cũ có thể gộp lịch sử sau khi cập nhật counter tuyến và ledger; chỉ giữ một danh sách receipt gần nhất cần UI. Một ID không còn trong active/ready không được API dispatch phục hồi trở lại.

<a id="spec-4.4"></a>

### 4.4. Một tab ghi, các tab khác xem

Sự đúng đắn dựa vào transaction kiểm tra ownership epoch, không dựa riêng vào broadcast. Mặc định lease sống 15 giây, owner hiện cập nhật heartbeat mỗi 5 giây; đây là hằng kỹ thuật có fixture, không phải thưởng gameplay.

- Tab đầu lấy lease trong transaction IDB và tăng epoch khi có phiên sở hữu mới.
- Tab thứ hai thấy lease sống thì mở read-only; được xem và xuất snapshot hiện tại, không gửi lệnh.
- Nút “Play in this tab” gửi handoff request. Tab cũ lưu, nhả lease rồi chuyển read-only; tab mới đọc snapshot, tính bù và nhận quyền.
- Nếu owner chết hoặc không phản hồi và lease đã hết, tab mới lấy lease bằng transaction so sánh; epoch mới vô hiệu mọi draft cũ.
- Tab cũ resume phải đọc ownership trước khi tiếp tục simulation; nếu token cũ, dừng ghi và nhận snapshot mới.
- BroadcastChannel chỉ giúp thông báo nhanh. Nếu không hỗ trợ, polling IDB khi focus/heartbeat vẫn phải chặn ghi đè.

Web Locks có thể dùng để điều phối đoạn nhận lease ngắn khi API khả dụng; không cần giữ một lock vô hạn trong tab bị treo. Dù có Web Locks, vẫn giữ kiểm tra epoch/revision trong IDB. API này hỗ trợ phối hợp tab/worker cùng origin và yêu cầu secure context ở các trình duyệt hỗ trợ: [MDN Web Locks](https://developer.mozilla.org/en-US/docs/Web/API/Web_Locks_API), kiểm tra ngày 29/12/2026.

Không dùng thao tác đọc localStorage rồi ghi localStorage riêng lẻ làm khóa độc quyền. Nếu storage không dùng được, không tự chuyển sang hai tab cùng ghi file tạm; hiển thị chế độ phiên tạm với cảnh báo rõ và nút xuất nếu người chơi chọn tiếp tục.

<a id="spec-4.5"></a>

### 4.5. Backup và phục hồi

`last_good` được luân phiên từ một snapshot trước đó đã validate; giữ ít nhất một bản trước migration và một bản trước import cho tới khi người chơi xác nhận farm mới mở được. Không ghi đè toàn bộ backup bằng cùng một payload vừa lỗi.

Khi đọc current lỗi:

1. Giữ nguyên bytes current để người chơi có thể tải chẩn đoán.
2. Validate các backup theo version tương thích, xếp theo mốc lưu và hiển thị thời điểm/tiền/farm.
3. Cho chọn phục hồi bản hợp lệ. Preview chỉ đọc dữ liệu, không nhận phần thưởng hoặc chạy offline lên current.
4. Khi xác nhận, backup current bị lỗi ở file xuất/chẩn đoán nếu lưu được; thay main bằng bản đã chọn, tăng storage epoch.
5. Tính offline từ mốc của bản vừa phục hồi đúng một lần và hiển thị báo cáo.

Nếu current và mọi backup đều hỏng, dừng tại RecoveryRequired với Import, Export dữ liệu lỗi và Farm mới có xác nhận. Không tự đoán farm bằng số tiền ở HUD cũ.

Hết quota: dừng tăng log/thumbnail, thử dọn cache không phải save, giữ snapshot trong memory, cho tải JSON; chỉ resume sau ghi thành công hoặc người chơi chủ động chọn phiên tạm. Không xóa hồ sơ để “sửa lỗi quota”.

Sau khi người chơi đã tạo farm và hiểu lưu cục bộ, có thể gọi `navigator.storage.persist()` nếu hỗ trợ. Kết quả có thể là false và không thay thế export backup. Tham khảo [MDN StorageManager.persist](https://developer.mozilla.org/en-US/docs/Web/API/StorageManager/persist), kiểm tra ngày 29/12/2026.

<a id="spec-4.6"></a>

### 4.6. Format export/import

```json
{
  "format": "my-farm-market-save",
  "schemaVersion": 1,
  "contentVersion": "web-1.0-content",
  "balanceVersion": "web-1.0-balance-a",
  "exportedAtUtc": 1798500000000,
  "save": {
    "header": { "saveId": "example-only", "revision": "42" },
    "wallet": { "coins": "1000000000000000000000000", "researchPoints": "10" }
  }
}
```

Ví dụ trên chỉ minh họa envelope và cách lưu BigInt; không phải save đầy đủ để import. Export thật chứa toàn bộ state cần khôi phục. Tên file mặc định `my-farm-market_<farm-slug>_<UTC-date>.json`; tên farm không trở thành HTML/script.

Importer cần thực hiện theo thứ tự:

1. Kiểm tra file tối đa 16 MiB ở format 1; nếu export thật có thể vượt mức, nâng format/limit trước khi phát hành, không tạo file mà chính app không đọc lại.
2. Parse JSON như dữ liệu; không `eval`, không gọi URL/asset từ file, không dùng object import làm prototype/config executable.
3. Xác nhận `format`, version, các field bắt buộc và array/object size hợp lệ.
4. Các bigint chỉ nhận chuỗi thập phân chuẩn `0` hoặc chữ số không có dấu cộng, dấu cách, phân số hay exponent; giới hạn parser 4.096 chữ số mỗi scalar để không treo vì file bất thường.
5. Kiểm tra nonnegative, cap bps, ID catalog, uniqueness, ownership plot, state union và reference không mồ côi.
6. Chạy invariant vật phẩm, không có cùng specimen trong showcase và shelf; escrow không lớn hơn requirement.
7. Nếu schema mới hơn app, từ chối import nhưng giữ file gốc; không hạ cấp bằng cách bỏ field lạ.
8. Nếu schema cũ, migrate trên bản sao, validate lại, rồi hiển thị preview tên farm, mốc lưu, coin, rank và khác biệt sẽ ghi đè.
9. Chỉ sau xác nhận ghi đè mới backup current và commit bản import trong transaction.

Import là chuyển một hồ sơ, không cộng ví nhập vào ví hiện có. Save không được ký như tài khoản server; người dùng có thể sửa file cục bộ. Bản single-player không cần xây hệ chống gian lận giả để che thực tế này.

<a id="spec-4.7"></a>

### 4.7. Schema migration và business expansion

Schema migration và Business Expansion là hai giao dịch khác nhau. Schema upgrade đổi format của save hợp lệ; expansion là hành động người chơi trả giá đã preview để đổi topology. Cả hai giữ backup, versions, stable IDs, inventory/snapshots/remainders, unlocks và exactly-once markers.

Đọc [MAP_MIGRATION](docs/architecture/MAP_MIGRATION.md) cho preview, deterministic placement, capacity validation, writer epoch/revision CAS, atomic commit, crash/reload/quota/multi-tab recovery và report. Không gọi PackBuilding cho business expansion vì đang có crop/pen/machine chạy vẫn phải chuyển được.

Demo index.html không có production schema để tự import tiền minh họa. Không dựng đường migration giả từ dữ liệu chưa tồn tại. Nếu triển khai schema V2 thật trước V3, viết adapter có fixture/version rõ: nhận diện store/service plots, giữ paid ownership value và mọi tài sản, không biến một ordinal khác nghĩa thành cấp miễn phí. Thiếu migration/compatible content pack phải vào RecoveryRequired, không reset hoặc loại unknown ID âm thầm.

Grand Opening giữ home ownership, dời retail/processors/warehouse bằng stable ID, upgradeT4 trong một fee. Great Ranch giữ home ownership, dời deployed pens và grant max(6,pen footprint count) ranch plots. 36pen vẫn chuyển đủ; không đòi bán/thu/dọn kho. Chỉ animation sau transaction complete.

<a id="spec-4.8"></a>

### 4.8. Xử lý đồng hồ và khoảng vắng

Trong phiên hiện, clock adapter neo một mốc UTC với `performance.now()` để thời lượng nội bộ không nhảy theo mỗi lần đọc giờ hệ thống. Khi resume/reload, lấy UTC hệ thống mới và so với `simulatedThroughUtc`.

- Nếu giờ mới nhỏ hơn mốc đã xử lý, delta tính bù bằng 0; giữ nguyên mốc cũ, ghi `clock_backwards` và thông báo nhẹ trong cài đặt.
- Không trừ mùa vụ, không đưa đơn Delivered về Active, không giảm ngày đã claim vì đồng hồ lùi.
- Khi giờ thực vượt mốc cũ trở lại, tiếp tục tính từ đúng mốc đó; không cộng lại khoảng đã xử lý.
- Nếu giờ nhảy tới tương lai, bản local không có nguồn server để xác minh; xử lý như khoảng vắng và giữ cảnh báo chẩn đoán, không quảng cáo khả năng chống chỉnh giờ.
- Khi đổi múi giờ, chỉ đổi cách hiển thị giờ; mã kỳ UTC và watermark quà giữ nguyên.

Period grant lưu `lastClaimedPeriod` hoặc tập kỳ gần nhất có watermark, vì một ring receipt command ngắn không đủ chặn nhận lại daily bằng cách lùi lịch. Weekly dùng chuẩn tuần được chốt trong content, không lấy locale trình duyệt ngầm định.

<a id="spec-4.9"></a>

### 4.9. Offline không có trần thời gian

**Không giới hạn 8 giờ.** GDD và master cũ chọn tính toàn bộ khoảng vắng. Mốc 8 giờ là fixture đối chiếu 70% với 5 giờ 36 phút; 1 ngày, 7 ngày và 30 ngày là fixture hiệu năng/đúng đắn. Không âm thầm bỏ ngày thứ 9 hoặc đổi toàn bộ khoảng dài thành một khoản tiền ước tính.

Offline chỉ thực hiện các automation đã mở và bật. Ruộng không có Harvester dừng ở chín. Cây một vụ không có Planter thì dừng sau thu; cây lâu năm đã trồng tự bắt đầu vụ quả sau khi thu và giải phóng output, không cần Planter hay mua lại cây. Máy thiếu input dừng; chuồng thiếu feed dừng; kệ hết hàng không bán; không Auto Dispatch thì xe Ready đứng chờ; Mega đạt ngưỡng không tự bán.

Đơn thường đang active tiếp tục dù quá ETA ban đầu. Đơn event dùng deadline thật. Đơn/offer cần người chơi chọn không được worker tự nhận. Quà có lựa chọn và VIP offer không được tự quyết theo “giá tốt nhất” nếu người chơi chưa bật một policy có mô tả đó.

<a id="spec-4.10"></a>

### 4.10. Thuật toán catch-up chuẩn

1. Chốt `targetUtc` tại lúc bắt đầu lần tính bù; đọc state ở `simulatedThroughUtc` đã commit.
2. Xác định mode offline và hiệu suất hiện hành; research không tự đổi trong thời gian vắng vì không có lệnh mua.
3. Tính ranh giới gần nhất: hết buff, đổi market/weather, hết hạn order, vụ/mẻ chín, kệ hết, kho đầy, seed/feed/budget hết, order đủ, xe hết cooldown hoặc target.
4. Tích hợp tiến độ và service trên đoạn không đổi rate bằng bigint/remainder.
5. Đến ranh giới, chạy thứ tự priority ở mục 3.2; cập nhật nguồn, reserve, escrow, hàng bán, trạng thái pending và goals.
6. Nếu mọi producer bị chặn và không có consumer tự giải phóng, nhảy đến biến cố lịch liên quan/target, không lặp mỗi giây.
7. Nếu source có thể chạy nhiều cycle giống nhau trong một đoạn an toàn, dùng batch engine với điều kiện mục 4.11.
8. Lặp đến target trong worker; gửi tiến độ và checkpoint; commit xong rồi mới công bố báo cáo.

Hàm dự đoán ranh giới phải giải `ceil` chính xác số work/wall units còn thiếu. Không để rate nhỏ gây event ở quá khứ hoặc bước 0 lặp vô tận. Mọi source có duration dương; tăng level chủ yếu tăng lượng theo mẻ, không giảm duration về 0.

Nhu cầu/giá kỳ trước phải tái tạo được bằng seed và mã kỳ, không cần lưu hàng ngàn bản tin thị trường. Nếu một loại sự kiện chỉ kích hoạt khi đang chơi, interval offline không tự sinh lượt đó; quy tắc này nằm trong event catalog và báo cáo, không được worker suy đoán.

<a id="spec-4.11"></a>

### 4.11. Batch engine: điều kiện được gộp và điều kiện phải tách

Batch không có nghĩa lấy số phút nhân thu nhập hiện tại. Chỉ gộp một đoạn khi chứng minh tất cả các điều kiện cần thiết cho phép tính gộp còn đúng.

| Được gộp | Phải cắt batch tại |
|---|---|
| Nhiều món giống nhau trong một output | Thay cycle/yield snapshot hoặc recipe |
| Nhiều giao dịch cùng SKU/đơn giá khi hàng luôn đủ | Kệ hết, có SKU ưu tiên mới, demand đổi |
| Nhiều cycle với cùng input/output và không chạm capacity | Thiếu seed/feed/input, đầy kho, hết budget |
| Các lần phân bổ cùng tỷ lệ | Đơn đủ/hủy/hết hạn, đổi active order |
| Ledger/counter cộng dồn | Unlock tự làm đổi policy hoặc multiplier |
| Các random outcomes đã tính theo từng cycle | Mốc event/mutation table thay đổi |

PRNG vẫn xét từng cycle hợp lệ; không tạo draw cho từng sản phẩm trong lô `10^21` món. Dùng bộ đệm block, ví dụ 256 cycle, để thu outcomes và gộp delta cùng loại, nhưng chỉ áp cả block nếu không có barrier bên trong. Precompute dùng cursor tạm và lưu cursor tại từng ranh giới cycle. Nếu phải cắt block, cursor authoritative chỉ tiến đến phần đã tiêu; phần chưa dùng có thể bỏ và tái tạo cùng kết quả sau checkpoint, không được âm thầm làm mất lượt RNG.

Khi random Extra Harvest làm thay đổi thời điểm đầy kho/đủ đơn, batch phải dùng các outcome thật để tìm điểm cắt; không lấy kỳ vọng 15% để quyết định đã đầy xe. Kết quả tối ưu phải khớp engine tham chiếu theo cùng seed trên fixture nhỏ. Không gọi phép lấy số kỳ vọng là “cùng RNG”.

Ví dụ để ước tính khối lượng: 36 source cùng chu kỳ hiệu dụng 10 giây work, không có buff tăng tốc/tưới thêm, chạy liên tục 30 ngày ở 70% sẽ có khoảng 6,53 triệu vụ. Đây chỉ là phép tính minh họa theo các giả định vừa nêu, không phải trần đã chứng minh cho mọi weather/upgrade. Benchmark phải lấy duration hiệu dụng thấp nhất thực sự hợp lệ từ catalog. Chi phí đi theo số vụ/biến cố, không theo số món; một vụ sinh `10^21` món vẫn chỉ xét Lucky một lần. Worker có tiến độ và resume là fallback chính xác nếu máy yếu; không cắt thời gian để đạt benchmark đẹp.

<a id="spec-4.12"></a>

### 4.12. Worker protocol và checkpoint tính bù

| Message | Hướng | Payload chính |
|---|---|---|
| `START_CATCHUP` | Main → Worker | sessionId, baseRevision, state DTO, targetUtc, catalog version |
| `PROGRESS` | Worker → Main | processedThroughUtc, targetUtc, eventsProcessed, stage |
| `CHECKPOINT_READY` | Worker → Main | next state DTO, report delta, base revision, resume marker |
| `CHECKPOINT_COMMITTED` | Main → Worker | committed revision/epoch để tiếp tục |
| `CANCEL_AFTER_CHECKPOINT` | Main → Worker | Dừng ở ranh giới commit; không bỏ phần đã ghi |
| `COMPLETE` | Worker → Main | Final checkpoint và report tổng |
| `FAILED` | Worker → Main | Mã lỗi, last safe marker, diagnostic không chứa save thật trong analytics |

Main vẫn là nơi quản lý storage/ownership. Worker không tự commit cạnh tranh với main. Sau khi gửi checkpoint, worker không chạy tiếp trên revision chưa được main xác nhận. Nếu epoch đã mất, main không commit và hủy worker; tab read-only đọc dữ liệu chủ mới.

Chia công việc theo budget xử lý, ví dụ nhường để gửi progress sau khoảng 50 ms CPU; gửi checkpoint khi đã xử lý thêm tối đa 6 giờ game hoặc khoảng 5 giây CPU, chọn mốc tới trước. Đây là mặc định kỹ thuật cần đo ở P10, không phải giới hạn tiến trình được thưởng.

Checkpoint chứa cả state mới, `simulatedThroughUtc`, RNG cursors, fractional remainders và báo cáo cộng dồn của session. Đóng tab giữa hai checkpoint chỉ phải tính lại đoạn chưa commit từ state cũ; không nhận lại phần đã commit.

Khi mở lại một session catch-up chưa xong, tiếp tục từ checkpoint, rồi mở rộng target đến mốc mở lại mới bằng cùng logic. Báo cáo giữ `fromUtc` ban đầu và cộng dồn chính xác; không tạo nút claim cho từng checkpoint.

Không cần Worker riêng cho từng ruộng. Một worker mô phỏng toàn doanh nghiệp: tối đa 36 crop + 36 animal và mọi processor/retail/service entity; không truyền toàn GameState mỗi frame. Online dùng host có cùng core, query update theo revision/viewSequence và khoảng refresh UI phù hợp. Bản 1.0 không bắt buộc service worker hoặc cài PWA: có tiến trình offline nghĩa là tính bù khi mở lại, không tự đồng nghĩa mọi asset tải được khi thiết bị mất mạng.

<a id="spec-4.13"></a>

### 4.13. Báo cáo quay lại và ý nghĩa từng con số

| Dòng báo cáo | Cách tính |
|---|---|
| Vắng bao lâu | `toUtc - fromUtc`, theo thời gian thực đã xử lý |
| Hiệu suất | Các đoạn 70–90% đã dùng; nếu thay version phải ghi rõ |
| Tiền bán lẻ | Tổng receipt retail thực trong khoảng |
| Tiền xuất khẩu | Tổng reward các đơn Delivered thực |
| Chi phí tự động | Seed, feed và chi mua tự động đã cho phép |
| Tiền ròng | Bán lẻ + xuất khẩu + quà tự động hợp lệ - chi tự động; tách riêng quà |
| Hàng tạo | Số lượng output nguồn tạo, không phải tất cả còn trong kho |
| Hàng đang có | Snapshot free/reserved/shelf/escrow/pending ở cuối |
| Mẫu nổi bật | Kỷ lục mới, mutation mới, count pile được bảo vệ |
| RP và chuyến | Chỉ từ dispatch thật, không từ xe Ready |
| Điểm nghẽn | Source bị chặn, loại thiếu, thời gian bị chặn theo wall/work ghi rõ |
| Gợi ý tiếp theo | Một hành động có tác động đo được, không tự tiêu tiền |

Ví dụ “The juicer stopped for 48 minutes because it ran out of apples.” phải đo tổng wall time ở trạng thái thiếu input, không lấy thời gian offline trừ thời gian chạy rồi gán tất cả cho táo nếu còn lý do kho đầy.

State và report được lưu trước khi mở panel. Nút đóng chỉ đánh đã xem, không cộng coin. Reload khi panel đang mở hiện lại report chưa đọc hoặc bản tổng hợp mới; số dư không đổi chỉ vì panel xuất hiện lại.

<a id="spec-4.14"></a>

### 4.14. Fixture kỹ thuật tối thiểu trước khi nối nội dung lớn

| Fixture | Input | Kết quả cần bằng tuyệt đối |
|---|---|---|
| `NUM_BIGINT_01` | Ví `10^24`, mua giá 1, export/import | Ví `999999999999999999999999` |
| `TIME_OFFLINE_01` | 8h offline70%, không buff/RNG/đổi lịch, automation tương đương | Cùng economy với 5h36 work online100% |
| `TIME_OFFLINE_02` | 8h offline90% cùng điều kiện | 7h12 work online100% |
| `TIME_BUFF_01` | Buff còn120s wall, vắng600s | Chỉ84s work ở70% chịu buff; 336s work còn lại không buff |
| `RNG_REPLAY_01` | Cùng save/seed/lệnh tại30/60/120FPS | State kinh tế, stream cursor và sample cùng kết quả |
| `ALLOC_01` | 4 lô1 món ở25%, xe thiếu10 | Export1, free/shelf3, remainder0 |
| `ALLOC_02` | 120 táo, reserve20,25%, xe thiếu10 | reserve20,escrow10,còn90 |
| `MACHINE_01` | Máy ép3 táo→1 nước, di chuyển giữa mẻ, kho đầy | Trừ3 táo một lần, đúng1 nước pending, không start mẻ mới |
| `ORDER_01` | Dispatch/hủy/spam cùng Ready ID | Một terminal state; chỉ một payout hoặc một refund |
| `ORDER_COOLDOWN_01` | Một Express Ready tại t0, bật repeat; nguồn tạo đủ hàng cho đơn kế ở t30s work, xe ban đầu sẵn sàng | Một dispatch tại mốc0, lần sau sớm nhất60s work; offline70% cần ít nhất khoảng85,715s wall |
| `SAVE_EPOCH_01` | TabA epoch1, TabB lấyepoch2, A tiếp tục save | A bị từ chối, state B nguyên vẹn |
| `SAVE_IMPORT_01` | JSON âm, ID lạ, future schema, file quá limit | Main và backup hiện tại không bị thay |
| `OFF_LONG_01` | 1/7/30 ngày; seed/feed hết; queue3 và repeat | Dừng đúng nguồn; không mất hàng; resume checkpoint không lặp |
| `OFF_COMPARE_01` | Nhiều seed fixture nhỏ, engine chậm và batch engine | State, remainders, RNG, ledger giống nhau |
| `CLOCK_01` | Lùi1 ngày rồi tiến lại, đã claim daily | Không sim âm, không claim lại kỳ cũ |

Fixture chỉ kiểm lõi cần bảo toàn dữ liệu và tính toán. Không viết hàng trăm test sao chép CSS hoặc đếm đúng tên hàm. Khi một fixture tìm thấy sai lệch, giảm thành trường hợp nhỏ nhất và sửa nguyên nhân trước khi mở rộng phase.

<a id="spec-4.15"></a>

### 4.15. Điều kiện bàn giao phần kỹ thuật

- Có file cấu hình phiên bản và các interface công khai; phase sau không cần tự đoán đơn vị qty/money/time.
- Save trước/sau lệnh critical có thể chứng minh atomic; import lỗi giữ nguyên hồ sơ.
- Replay độc lập renderer cho cùng kết quả trong miền test.
- Tách chính xác real clock và work clock; không cap offline, không nhân hiệu suất nhiều lần.
- Phần gộp chỉ tối ưu những đoạn có bằng chứng tương đương; pending output, reserve, RNG và order deadlines có fixture.
- Mọi thiếu sót benchmark hoặc thiết bị chưa thử được ghi là chưa xác minh, không đánh dấu hoàn tất vì worker đã chạy một lần.

<a id="mfm-5"></a>

<a id="spec-5"></a>

## 5. Danh mục nội dung và bộ thông số WEB_BALANCE_V3

<a id="spec-5.1"></a>

### 5.1. Nguồn cân bằng và content

[web-balance-v3.json](docs/economy/web-balance-v3.json) sở hữu giá, cycle, yield, gate và capacity V3. [WEB_BALANCE_V3](docs/economy/WEB_BALANCE_V3.md) chứa đủ bảng 17 crop, 7 loài + Golden Hen, 6 processor, 9 tier, 7 tool + tractor, 2 expansion và giá đất home/ranch. Chạy `node tools/economy/run.mjs sync` và `check` để giữ bảng sinh khớp nguồn.

Giữ các công thức chính xác và thông số không bị thay thế ở §3–7, §9.14. Content ID snake_case ổn định, độc lập tên hiển thị. Mỗi runtime row cần introducedPhase, enabled, unlockRule, iconKey, descriptionKey và contentVersion. Build có code một tính năng không đồng nghĩa save đã mở tính năng đó. Không enable content thiếu asset, nguồn hàng hoặc đường unlock.

Tiền, lượng, RP, XP dùng BigInt; JSON dùng chuỗi thập phân cho số lớn. Thời gian là ms nguyên, tỷ lệ có miền rõ. Giá không thay theo ví. Crop/pen dùng production plot 6×6 tile; store/processor/warehouse dùng service footprint riêng. Không nhân đôi mọi giá chỉ vì đất cuối game tăng lên 72 ô.

<a id="spec-5.2"></a>

### 5.2. Farm mới, đất và quyền sở hữu

Bắt đầu với 0 coin, 0 RP, 1 ô sản xuất đã sở hữu tại `farm_home` r0c0, một sạp T1 ngoài production grid, kho 400 món trống và một quyền gieo carrot. Không có nhân viên hoặc tool mua sẵn. Gieo carrot lần sau giá 10; một vụ cho 4 món sau 15 giây work, giá cơ bản 40/món. T1 chứa 10 món, phục vụ 1 món/5 giây.

Home có 12 ô đủ điều kiện mua ở Family và 36 ở Growing/Empire. Mua ô phải chung cạnh với đất đã sở hữu và nằm trong tập hợp stage cho phép. Giá theo thứ tự sở hữu: ô 2 giá 150, ô 3 giá 300, ô 4 giá 600; toàn bảng trong balance. Mua chỉ mở đất trống, không tự sinh công trình. Giữ ID legacy `tut.buy_plot_3`, nhưng semantics V3 là mua **ô sản xuất thứ hai**; UI không tiếp tục gọi đây là ô thứ ba. Đây là migration mapping rõ ràng, vì cửa hàng không còn chiếm một production plot.

Store, kho, máy, Mega Crop và đường đi ở service zones. Mọi đất home đã mua được giữ qua cả hai expansion. Great Ranch cấp `max(6, số pen đang đặt)` ô ranch trong gói phí, tối đa 36; không thu lại tiền ô đã cấp. Packed pen vẫn trong depot và không tăng land grant. Xem [BUILDING](docs/gameplay/BUILDING.md), [World Progression](docs/gameplay/WORLD_PROGRESSION.md) và [World Design](docs/design/WORLD_DESIGN.md).

<a id="spec-5.3"></a>

### 5.3. Catalog 17 giống cây

Bảng đầy đủ nằm trong [WEB_BALANCE_V3](docs/economy/WEB_BALANCE_V3.md). Giữ 17 ID: carrot, potato, tomato, corn, strawberry, wheat, watermelon, pumpkin, apple, pineapple, grape, mango, dragon_fruit, star_fruit, moon_melon, sunflower_king, galaxy_fruit.

Mỗi Plant tiêu một gói hạt hoặc quyền hợp lệ; cây lâu năm chỉ trả giống khi trồng mới. Giá hạt tính cho cả cycle, không nhân theo Field Level. Mỗi field có một cropId; số sprite không đại diện số cây kinh tế. Đổi giống khi Growing/Ready phải xác nhận hủy vụ/mất giống; di chuyển giữ cycle.

Mỗi giống có assets seed/sprout/growing/mature/ready và nhận diện được ở cửa sổ thu gọn và zoom xa. Preview tách sản lượng, chi phí lặp và chi phí cây giống ban đầu: `netPerCycle = yield × basePrice − repeatedSeedCost`. Đây là giá trị nguồn tiềm năng; retail hoặc input bottleneck có thể làm doanh thu thực thấp hơn. P09 có 15 giống đầu, P11 hoàn thiện hai giống cuối; unlock theo catalog, không tự thêm giống để đủ con số.

<a id="spec-5.4"></a>

### 5.4. Seed Shop, hàng cơ bản và hàng xoay vòng

| Phần của shop | Nội dung | Giá / hạn mức | Khi reload |
|---|---|---|---|
| Danh mục chuẩn | Tất cả giống đã mở | Giá bảng; luôn mua được | Không đổi |
| Ưu đãi 5 phút | 3 giống khác nhau trong nhóm đã mở | Giảm 10% theo từng giống được chọn mỗi kỳ. Common 10 gói, Uncommon 5, Rare 3, Epic 2, Legendary 1, Mythic 1, Secret 1 | Cùng kỳ giữ cùng hàng và lượng đã mua |
| Vật tư | Feed, phân cơ bản, hạt Mega | Giá cố định | Không tự refill quà |
| Quà hướng dẫn | Gói apple chưa nhận nếu đã đủ điều kiện | Miễn phí một lần | Chung `grantId` với xe Mystery |
| Giống chưa mở | Thẻ xem trước | Nút dẫn tới điều kiện còn thiếu | Không cho mua nhầm |

- `shopPeriodId = floor(realUtcMs / 300000)`; seed danh mục phụ thuộc save seed, period ID và shop ID.
- Tiền trong ví, số lần mở bảng và thời điểm click không được tham gia seed của danh mục.
- Chỉ làm mới khi đổi kỳ. Theo dõi lượng ưu đãi đã mua theo `saveId + shopPeriodId + cropId`. Mỗi giống Legendary đã mở có thể được chọn, không bảo đảm xuất hiện. Mua hết một giống không ảnh hưởng giống khác. Reload hoặc nhập lại cùng save trong kỳ không phục hồi lượt đã mua.
- Khi người chơi lùi đồng hồ, không phục hồi stock của một period đã đi qua; dùng mốc period lớn nhất đã xử lý.
- Nếu ít hơn 3 giống đã mở, điền bằng vật tư có ích, không tạo ba thẻ cùng một món.
- `Mua 1 / 5 / 10 / Tối đa` kiểm tiền, tồn ưu đãi và chỗ trống trước khi commit. Số lượng cố định phải đủ toàn bộ, Tối đa chỉ tính phần còn mua được theo giá đang xem. Hết ưu đãi vẫn mua được ở danh mục chuẩn theo giá gốc nếu người chơi chủ động chọn. Không tự bù phần thiếu bằng giá gốc.
- Hạt, kit và vật tư lưu trong kho vật tư riêng; không chiếm 400 chỗ hàng nông sản. Mọi loại có stack `bigint`, không tạo object từng hạt.
- Hạt Secret do Lucky có thể đến trước điều kiện trồng. Giữ trong sưu tập hạt, ghi rõ điều kiện còn thiếu; không tự mở toàn bộ endgame.
- Lối cứu trợ: chỉ cấp một quyền gieo carrot khi không có tiền mua hạt, không có hạt dùng được, không có sản phẩm bán được và không có nguồn sản xuất sắp cho hàng. Không cấp nếu còn tiền trong kệ chờ bán, hàng thường ở pending hoặc máy đang chạy.
- Cứu trợ không hoàn thành nhiệm vụ, không tăng doanh thu trọn đời và không cho bán hạt lấy tiền. Quyền chỉ được dùng vào một ruộng trống đã có.

<a id="spec-5.5"></a>

### 5.5. Chín tier retail với footprint riêng

[SUPERMARKET_DESIGN](docs/gameplay/SUPERMARKET_DESIGN.md) mô tả tên, ngoại hình, footprint/interior, kệ, checkout, nhân viên, layout, chính sách và animation. [Balance](docs/economy/WEB_BALANCE_V3.md) là bảng đủ chín hàng về giá, gate, capacity, rate, slots, crew và mốc mục tiêu.

T1 Vegetable Stand → T2 Wooden Market Stall → T3 Small Grocery Store ở Family. T4 Town Supermarket tới T9 Mega Market ở market. T4 chỉ mở qua Grand Opening giá 20.000, đã gồm 8.000 xây cửa hàng; không thu hai lần. Great Ranch giữ T6; T7 cần Empire, route 4 và 50 triệu tiền riêng.

Upgrade giữ store ID, hàng/quality, nhân viên/training, Store Level, policy, service remainder và receipt. Footprint mở trong commercial envelope; kiểm path, stock và mọi move trước commit. Rate/capacity mới chỉ áp từ commit. Crew được cấp phần tăng thêm có preview, không sao chép cả đội cũ. T9 vẫn tiếp tục Store Levels vô hạn.

<a id="spec-5.6"></a>

### 5.6. Kho chung, kho vật tư và kho bổ sung

| Kho / nguồn sức chứa | Giá trị | Mục đích |
|---|---|---|
| Kho chung level 0 | 400 món | Nông sản, sản phẩm và nguyên liệu đã giữ |
| Nâng kho chung từ level `n` | `ceil(500 × (5/2)^n)` tiền | Level 0 → 1 giá 500 |
| Sức chứa kho chung level `n` | `400 × 2^n` | Không chiếm thêm đất |
| Nhà kho phụ level 1 | Xây 5.000 tiền, dùng một warehouse service bay | Thêm 50% sức chứa kho chung hiện tại |
| Nhà kho phụ level `l` | Hệ số thêm `0,5 × 2^(l−1)` | Giá lên level `l+1`: `ceil(2500 × (5/2)^(l−1))` |
| Kho vật tư | Stack vật tư, không cap theo món | Hạt, feed, kit, phân; không chứa nông sản |
| Kệ cửa hàng | Theo tier và Store Capacity | Chỉ hàng đã bày; không tính vào kho chung |
| Kho hợp đồng | Đúng quota còn thiếu | Chỉ hàng của đơn đó; không tính vào kho chung |
| Pending máy/ruộng | Tối đa một lô đang bị nghẽn mỗi nguồn | Không được bắt đầu lô kế khi chưa chuyển hết |
| Chờ nhận hoàn trả | Hoàn hàng do hủy/reset công trình | Không cho bán tự động; nhận lại khi có chỗ |
| Archive bảo vệ | Không giới hạn theo 400 chỗ kho thường | Chỉ sample tự bảo vệ; gộp theo economic key |

- Tổng cap kho = kho chung × (1 + tổng hệ số nhà kho phụ), làm tròn xuống sau cùng. Các kho phụ không nhân lẫn nhau.
- Hàng đã reserve cho máy vẫn nằm vật lý trong kho và chiếm chỗ. Không tạo bản sao để “giữ nguyên liệu”.
- `usedStorage = freeInventory + reservedInventory + explicitlyLockedOrdinary`; mỗi phần là một partition rời nhau, không cộng hai lần reserved hoặc locked.
- Tháo kho phụ phải kiểm tra cap sau tháo. Nếu hàng vượt cap mới, từ chối và hiện cần giải phóng bao nhiêu; không xóa hàng.
- Sample hiếm tự bảo vệ đi thẳng vào `collection.protected`, không chiếm 400 chỗ kho thường. Đây là archive sưu tập, không là nguồn máy/kệ/order tự động.
- Hàng thường mà người chơi tự khóa khi đang trong kho vẫn nằm ở kho và chiếm cap. Không cho chuyển bulk thường vào archive để làm kho vô hạn.
- Bỏ bảo vệ sample rồi chuyển về kho phải kiểm tra cap; thiếu chỗ thì giữ ở archive với trạng thái cũ. Có thể bán trực tiếp từ panel Collection bằng xác nhận riêng.
- Mẫu đã chuyển vào Showcase dùng một slot trưng bày. Không thể đồng thời nằm ở kho chung và Showcase.
- Không giới hạn số lượng sản xuất bằng số sprite. Mỗi SKU có một dòng và `bigint` quantity.
- Cảnh báo vàng khi dùng 80%, đỏ khi 100%. Hiện ETA đầy chỉ khi net input đang dương và estimator có dữ liệu đủ.
- Khi output của một mẻ lớn hơn toàn bộ cap, preview phải nói rõ. Người chơi được nâng kho, tăng phân bổ xuất hoặc giảm batch multiplier trước khi chạy.
- “Cancel order” được hoàn vào pending return để không mất hàng, nhưng không dùng luồng này làm kho tự động vô hạn.

<a id="spec-5.7"></a>

### 5.7. Animal catalog và lựa chọn sản xuất

[ANIMAL_FARM_DESIGN](docs/gameplay/ANIMAL_FARM_DESIGN.md) và [balance](docs/economy/WEB_BALANCE_V3.md) có chicken, cow, bee, sheep, duck, goat, pig và biến thể Golden Hen. Pig cho truffle; giữ goat/goat_milk. Egg khác duck_egg, milk khác goat_milk; không tự thay recipe/contract.

Feed tiêu ở đầu mẻ, output chốt theo snapshot. Thiếu feed chỉ dừng mẻ mới; một whole batch phải có đủ input. Pending giữ output và chặn mẻ kế. Premium tiêu gấp đôi feed, cho hệ số yield 12.500 bps, làm tròn sau batch và modifier; UI phải báo khi lô nhỏ không tăng thêm một món. Habitat 0–3, mỗi cấp +500 bps yield, giá từ n lên n+1 là `ceil(buildPrice × (n+1)^2 / 4)`. Animal Mastery theo loài và chu kỳ, không theo số actor.

Golden Hen chuyển variant tại biên cycle, giữ ID/level. Kit gà và feed hướng dẫn tới từ đơn 8 carrot một lần. Feeder/collector là component của pen; habitat không chiếm thêm plot. Great Ranch giữ pen đang chạy, rare variant, progress, reserve và pending. Breeding, di truyền và random traits để sau 1.0.

<a id="spec-5.8"></a>

### 5.8. Sáu máy và công thức 1.0

| Máy / recipe ID | Đầu vào một mẻ | Đầu ra một mẻ | Giá bán đầu ra | Thời gian/mẻ | Giá máy | Điều kiện |
|---|---|---|---:|---:|---:|---|
| `juicer` / `apple_juice` | 3 apple | 1 apple_juice | 600 | 30 s | 1.200 | Đã nhận gói apple và hoàn `tut.restaurant` |
| `bakery` / `bread` | 2 wheat | 1 bread | 140 | 45 s | 5.000 | Tier 4 và đã thu wheat |
| `cheese_maker` / `cheese` | 2 milk | 1 cheese | 700 | 60 s | 15.000 | Có chuồng cow, tier 4 |
| `jam_pot` / `strawberry_jam` | 3 strawberry | 1 strawberry_jam | 480 | 60 s | 75.000 | Tier 7; P11 |
| `ice_cream_maker` / `ice_cream` | 1 milk + 1 apple | 1 ice_cream | 650 | 90 s | 250.000 | Tier 7 và tuyến 4; P11 |
| `pizza_oven` / `pizza` | 1 bread + 1 cheese + 1 tomato | 1 pizza | 1.400 | 90 s | 1.000.000 | Tier 8 và tuyến 5; P11 |

- Trong công thức kem 1.0, “một trái cây” của GDD được chốt thành apple. Không tự cho mọi quả thế chỗ với cùng giá đầu ra.
- Cấu trúc recipe hỗ trợ thêm flavor về sau; muốn thêm phải khai báo recipe ID, whitelist input, giá đầu ra và migration rõ ràng.
- Sản phẩm chế biến không kế thừa size/mutation của input. Tự động chỉ lấy hàng thường; muốn dùng mẫu quý phải mở khóa và xác nhận đúng món trước.
- Bản 1.0 không roll mutation/Lucky trên thành phẩm, không tặng thêm mastery crop khi ép hoặc bán.
- Công thức có đồ thị không vòng: wheat → bread; milk → cheese; bread + cheese + tomato → pizza. Validator phải phát hiện cycle nếu thêm recipe về sau.
- Giá thành phẩm cao hơn tổng giá nguyên liệu thường trong bảng, nhưng không chắc cao hơn giá nguyên liệu đang có nhu cầu ×5. UI so sánh cơ hội bán tại thời điểm xem.
- Máy level 1 chạy 1 mẻ. Các level cao tăng batch count, không làm mỗi mẻ tiêu đầu vào ít đi nếu chưa có research khai báo tiết kiệm.
- Máy nhận output vào `pendingOutput`, rồi router chuyển tới kho, kệ hoặc đơn. Chỉ bắt đầu batch mới sau khi pending cũ đã ra hết.
- Recipe, batch count, input consumed và thời điểm hoàn tất được snapshot khi start. Nâng level giữa mẻ chỉ tác động mẻ sau.
- Nút `Dừng sau mẻ` không hủy đầu ra đang chạy. Nút đổi recipe đặt `nextRecipeId`, áp dụng khi mẻ hiện tại và pending output đã xong.

<a id="spec-5.9"></a>

### 5.9. Bảy bậc tự động hóa và máy kéo chủ động

| Thứ tự / ID | Giá | Điều kiện mua | Hành động tự động | Cấu hình bắt buộc |
|---|---:|---|---|---|
| 1 `sprinkler` | 100 | Đã mua productionplotthứhai | Tưới một lần khi chu kỳ bắt đầu | Bật/tắt toàn farm; không cần vật phẩm nước |
| 2 `auto_planter` | 400 | Có Sprinkler, thu 12 chu kỳ | Gieo giống đã chọn sau khi ruộng trống | Hạt tồn; tự mua phải opt-in và có ngân sách |
| 3 `harvester` | 1.500 | Có Planter, thu 30 chu kỳ | Thu ruộng Ready qua cùng lệnh Harvest | Bộ lọc giống; dừng nếu output chưa chuyển được |
| 4 `auto_stocker` | 2.500 | Có Harvester, đã bán 3 SKU | Đưa hàng không bị giữ lên kệ | Ưu tiên SKU, giữ tối thiểu, ngưỡng tiếp hàng |
| 5 `auto_feeder` | 8.000 | Có Stocker và ít nhất 1 chuồng | Cấp feed cho chu kỳ mới | Tồn feed; tự mua có ngân sách riêng |
| 6 `drone` | 150.000 | Có Feeder, mở tuyến 3 | Áp bộ lọc thu gom nhiều khu | Không lấy protected/locked/showcase |
| 7 `farm_manager` | 2.000.000 | Có Drone, mở tuyến 4 | Áp preset gieo, dự trữ và phân bổ | Preview diff, chọn phạm vi, xác nhận một lần |
| Chủ động `tractor` | 1.800 | Tier 3, mua ít nhất 4 ô | Thu tất cả ruộng Ready được chọn bằng một lệnh | Tôn trọng `cycleId`; không tự bán |

- Toolmộtlầnchotoànbusiness;khôngmuạilạikhimởmaphoặctừngplot.
- Sprinkler thực hiện đúng phần tăng trưởng của một lần tưới tay; không cộng thêm nếu người chơi đã tưới chu kỳ đó.
- Planter, Harvester và Stocker là ba chức năng khác nhau. Có Harvester không đồng nghĩa hạt hoặc kệ tự đầy.
- Machine repeat là chức năng của máy sau khi chọn recipe; Auto Feeder chỉ quản lý chuồng, không khóa khả năng tự chạy máy.
- Mặc định `autoBuySeeds=false`, `autoBuyFeed=false`. Sau khi bật, UI yêu cầu trần chi theo giờ thực và số tiền tối thiểu giữ lại.
- Preset gợi ý cho một ruộng cà rốt: tối đa 3.000 tiền/h cho hạt, 500 tiền/h cho feed, giữ lại 300 tiền. Cà rốt không tưới dùng 240 gói/h ×10 =2.400 tiền/h; 3.000 tạo khoảng đệm cho Sprinkler. Khi đổi số ruộng/giống, UI tính nhu cầu hạt/giờ theo config ×1,25 và đưa ra hạn mức đề xuất mới để người chơi xác nhận; không tự tăng quyền chi tiêu. Người chơi có thể nhập mức khác hoặc chủ động dùng ngân sách thấp để giảm hoạt động.
- Trần chi kiểm tra theo fixed UTC hour ID và lưu số tiền đã dùng; lùi đồng hồ không hoàn ngân sách giờ cũ.
- Nếu một giao dịch vượt trần, không mua một phần ngầm. Có thể giảm số batch tự chạy để dùng tồn còn lại.
- Drone không tăng xác suất rare, không nâng công suất ngoài số liệu đã ghi và không mở thêm đất.
- Farm Manager không được tự đổi hợp đồng đang Active, mua upgrade, bán mẫu quý hoặc thay chính sách khi chưa xác nhận.
- Auto Dispatch thuộc Export, mở sau 3 chuyến; không bắt mua Farm Manager hay nghiên cứu mới được tự giao.
- Hết tiền/hạt/feed là trạng thái có lý do rõ, không phải lỗi cần reset game. Bộ quản lý chỉ gợi ý một hành động sửa ưu tiên.

<a id="spec-5.10"></a>

### 5.10. Bộ vật tư và phần thưởng có thể cấp

| ID | Giá mua chuẩn | Công dụng | Nguồn miễn phí |
|---|---:|---|---|
| `mega_seed` | 200 | Gieo một vụ Mega | `tut.mega_sow`, một lần |
| `fertilizer_basic` | 100 | +200 bps mutation của một vụ Mega, tối đa 5 lần/vụ | Daily tùy chọn |
| `feed_basic` | 5 | Feed gà, bò, cừu, vịt, dê | 20 đơn vị từ đơn nhà hàng đầu |
| `feed_flower` | 10 | Feed ong | Không cần quà để mua |
| `chicken_pen_kit` | Không bán | Đặt một chuồng gà level 1 | `tut.restaurant`, một lần |
| `rush_ticket` | Không bán trong 1.0 | Gọi một Shopping Rush khi có hàng | Lượt hướng dẫn và daily cụ thể |
| `cosmetic_token` | Không dùng trong 1.0 | Không tạo tiền tệ thứ ba | Dùng unlock cosmetic trực tiếp |

- Vật tư không tự hết hạn; vé Rush chưa dùng được giữ khi đóng tab.
- Quà đã cấp gắn `grantId`; bấm nhận lại, đổi sang shop hoặc replay không cấp thêm.
- Reward bằng kit giữ lựa chọn bố cục. Nếu inventory vật tư đang hiển thị bộ lọc khác, toast phải có nút “Place building”.
- Quà tiền, refund và cứu trợ không tăng Farm Rank. Bán sản phẩm được cấp trực tiếp cũng không cần tạo một định nghĩa doanh thu khác: giao dịch bán vẫn là doanh thu, nhưng nguồn quà được giữ trong ledger để đo cân bằng.
- Không thưởng hạt/recipe không có trong build phase hiện tại. Reward pool lọc theo `enabled` rồi theo unlock.

<a id="mfm-6"></a>

<a id="spec-6"></a>

## 6. Đặc tả gameplay từ lệnh người chơi đến kết quả kinh tế

<a id="spec-6.1"></a>

### 6.1. Một chu kỳ ruộng và thời điểm chốt thông số

| State | Điều kiện vào | Người chơi thấy | Lệnh hợp lệ | Điều kiện ra |
|---|---|---|---|---|
| `Empty` | Ruộng mới hoặc vụ một lần đã thu hết | Đất trống, nút Gieo | Plant, chọn giống, di chuyển | Có hạt hoặc đủ tiền và Plant thành công |
| `Growing` | Plant commit | Cây non, thanh tiến độ, còn bao lâu | Water, di chuyển, hủy có xác nhận | Đủ work đã snapshot |
| `Ready` | Tiến độ đủ | Cây chín, icon thu | Harvest, di chuyển | Một lần Harvest commit đúng cycleId |
| `OutputBlocked` | Thu nhưng lô chưa chuyển hết | Bao hàng, lý do thiếu chỗ | Chuyển phần còn lại, mở kho | Pending của vụ về 0 |
| `WaitingSeed` | Planter bật nhưng thiếu hạt/ngân sách | Hạt thiếu, nút mua | Mua hạt, đổi policy, gieo tay | Có đầu vào |

1. `Plant` xác thực ô, giống đã mở, trạng thái, số hạt, phí, seed budget và revision. Hạt trừ đúng một lần khi lệnh thành công.
2. Lúc Plant, snapshot `cropId`, level, baseYield, requiredWork, bộ nhân yield và nguồn hạt. Upgrade sau đó chỉ tác động chu kỳ kế tiếp.
3. Lệnh `WaterField` tưới tay thêm một lượng work bằng 10% requiredWork, tối đa một lần mỗi cycle. Không thu phí nước và không đổi quantity.
4. Sprinkler gọi cùng quy tắc tưới ở đầu cycle. Nếu người chơi đã tưới thì không thêm lần thứ hai.
5. Modifier thời tiết thay đổi tốc độ work trong đoạn thời gian nó có hiệu lực; không thay lại requiredWork của cây đang lớn.
6. Mưa mặc định tăng tốc ruộng 20% trong khoảng mưa. Hiệu suất offline áp một lần trước khi tốc độ làm việc được đưa vào dây chuyền chung.
7. Khi đủ work, ghi `weatherAtMaturity` và trạng thái Ready. Cây không chết và không sinh thêm sản lượng nếu người chơi để chín lâu.
8. Lucky/size/mutation roll một lần khi thu hợp lệ, dùng cycle ID và weather đã chốt lúc chín. Chờ đến một thời tiết khác rồi mới bấm thu không đổi cơ hội của vụ cũ.
9. Nếu kho không đủ, tạo một lô pending gắn cycle ID. Chuyển được bao nhiêu thì chuyển, nhưng không có cycle kế tiếp trước khi pending cũ đã ra hết.
10. Thu bằng tay, Harvester, Tractor, Drone và offline đều gọi cùng handler. Mỗi nguồn chỉ khác cách chọn mục tiêu, không có bảng thưởng riêng.
11. Ruộng một vụ trở về Empty khi lô được giải phóng hết. Planter kiểm tra policy rồi gieo tiếp; chưa có Planter thì chờ người chơi.
12. Cây lâu năm bắt đầu đợt quả kế khi output cũ đã ra hết, không cần Planter; vẫn cần thao tác thu hoặc Harvester.
13. Hủy Growing không cấp XP hoặc roll Lucky. Hủy Ready trước thu cũng không tạo thưởng. UI phải nêu số hạt sẽ mất.
14. Di chuyển ruộng giữ entity ID, cycle ID, progress, snapshot và pending. Không “nhổ lên trồng lại” để reset thời gian.
15. `Harvest` trùng cycle ID trả `ALREADY_APPLIED` hoặc kết quả đã ghi, không lấy RNG lần nữa.
16. Mức tốc độ tổng không làm requiredWork hoặc duration thành số âm; nếu dùng duration quy đổi UI, hiển thị tối thiểu 1 ms và vẫn bảo toàn lượng work.

<a id="spec-6.2"></a>

### 6.2. Lucky Harvest: một nhánh và tối đa một mẫu mỗi vụ

| Nhánh | Weight bps | Hành động bổ sung | Không được làm |
|---|---:|---|---|
| `normal` | 6.990 | Giữ sản lượng cơ bản | Không nghĩa là cấm size/mutation |
| `extra_harvest` | 1.500 | Thêm `max(1, floor(baseYield/4))` hàng thường | Không tạo thêm lượt sample |
| `double_money_crop` | 800 | Gắn cờ Double Money vào 1 mẫu | Không nhân đôi cả lô hoặc RP |
| `lucky_seed` | 400 | Thêm 1 gói hạt của pool đã mở | Không thay sản lượng thành hạt |
| `golden_crop` | 200 | Ép mutation của mẫu thành Golden | Không tạo mẫu Golden thứ hai |
| `giant_crop` | 100 | Ép size của mẫu thành Giant | Không cộng size Giant lên size đã roll |
| `secret_seed` | 10 | Thêm 1 gói Galaxy seed sưu tập | Không tự bỏ điều kiện trồng Galaxy |
| **Tổng** | **10.000** | | |

**Trình tự tạo lô**

1. Tính `baseYield` từ snapshot chu kỳ. Trong gameplay bình thường luôn ít nhất một món.
2. Chọn đúng một Lucky outcome. Nếu còn quyền `tut.lucky_sample`, thay outcome bằng Golden và tiêu quyền trong cùng giao dịch nhận sample.
3. Tính Extra nếu outcome tương ứng. Extra luôn vào hàng thường, không nằm trong pool sample mới.
4. Xét một candidate từ một đơn vị của baseYield. Roll size, mutation và weight theo luồng RNG của cycle.
5. Golden outcome ghi đè mutation thành Golden; Giant outcome ghi đè size thành Giant; Double Money bật flag cho candidate đó.
6. Nếu candidate là Normal, không mutation và không Double Money, cộng lại vào bulk bình thường, không tạo item object riêng. Kỷ lục Normal chỉ ghi metadata lịch sử; không tự tách mất một carrot trong những vụ đầu.
7. Nếu candidate đặc biệt, tách đúng 1 đơn vị khỏi bulk và đưa vào stack/sample tương ứng. Tổng bulk + sample bằng baseYield + Extra.
8. Hạt Lucky thêm vào kho vật tư, không trừ thêm một đơn vị nông sản. Seed reward có nguồn cycle ID để chống nhận lại.
9. Mastery chỉ nhận một event harvest của cycle, lấy quantity thực tạo; không cộng XP riêng vì có sample hoặc seed.
10. UI chỉ phát cảnh lớn khi sample là kỷ lục mới hoặc lần đầu của một ô Collection; các lần thường gộp toast nhỏ.

- Tổng xác suất Giant thực tế không bằng 1% của nhánh bảo đảm. Những nhánh khác vẫn có thể roll size Giant trở lên.
- Không cộng hai con số 1% và 1,8% để quảng cáo “2,8% chính xác”; còn nhánh bảo đảm, override và các size cao hơn cần tính theo cây xác suất đầy đủ.
- QuyềnGolden tutorialcókhiđãmua productionplotthứhai;legacyquestIDgiữtut.buy_plot_3. Lần thu carrot hợp lệ tiếp theo dùng quyền đó; không gắn cứng “lần thu thứ ba” trên farm có nhiều ruộng.
- Quyền này đã dùng thì không quay lại sau import cùng revision, hủy mẫu, bán mẫu hoặc tắt hướng dẫn.
- Sample Double Money bán một lần và biến mất như hàng bình thường. Đưa lên kệ, lấy xuống, đổi vị trí không nhân thêm cờ.
- Double Money chỉ nhân giá bán lẻ của mẫu đó. Export, Mega feed, recipe và XP không nhân đôi.

<a id="spec-6.3"></a>

### 6.3. Size, khối lượng và giá trị mẫu

| Size ID | Weight bps | Hệ số giá | Khoảng khối lượng so với cân cơ sở | Mặc định bảo vệ |
|---|---:|---:|---|---|
| `normal` | 7.500 | ×1 | 80–120% | Không, trừ mutation hiếm |
| `large` | 1.800 | ×2 | Trên 120–200% | Không, trừ mutation hiếm |
| `huge` | 500 | ×5 | Trên 200–500% | Không, trừ mutation hiếm |
| `giant` | 180 | ×15 | Trên 500–1.500% | Có |
| `titanic` | 19 | ×50 | Trên 1.500–5.000% | Có |
| `colossal` | 1 | ×250 | Trên 5.000–25.000% | Có |
| **Tổng** | **10.000** | | | |

| SKU | Cân cơ sở (gram) | SKU | Cân cơ sở (gram) |
|---|---:|---|---:|
| carrot | 100 | potato | 200 |
| tomato | 150 | corn | 300 |
| strawberry | 30 | wheat | 20 |
| watermelon | 3.000 | pumpkin | 5.000 |
| apple | 200 | pineapple | 1.500 |
| grape | 50 | mango | 400 |
| dragon_fruit | 500 | star_fruit | 150 |
| moon_melon | 10.000 | sunflower_king | 500 |
| galaxy_fruit | 1.000 | | |

- Mỗi khoảng được đổi thành đầu mút gram nguyên, dưới dùng ceil và trên dùng floor; interval sau bắt đầu lớn hơn upper của interval trước ít nhất 1 gram.
- Roll gram cơ sở trong khoảng crop × size trước khi áp nghiên cứu, rồi nhân modifier Weight bằng BigInt và floor một lần. Khoảng RNG cơ sở lớn nhất hiện tại là 2.500.000 g, nằm trong miền drawBelow uint32; nghiên cứu không làm cận RNG vượt miền đó. Weight phục vụ kỷ lục và hình ảnh; không nhân giá thêm lần nữa sau size multiplier.
- Field level tăng số lượng lô, không tự nhân trọng lượng của từng mẫu. Nghiên cứu Weight áp modifier được khai báo tại thời điểm tạo mẫu.
- Kích thước sprite giới hạn trong footprint; Giant/Titanic/Colossal khác nhau bằng bóng, icon, viền và trạng thái Collection khi đã chạm giới hạn vẽ.
- Giá sample trước các buff bán lẻ = base price × size multiplier × mutation multiplier × Double Money nếu có.
- Ví dụ Golden Giant carrot: 40 × 15 × 3 = 1.800 tiền cơ bản. Nếu có Double Money thì 3.600; nếu chỉ cân nặng gấp đôi trong cùng size, giá vẫn giữ nguyên.
- Retail pipeline nhân tất cả tỷ lệ hợp lệ của một món rồi floor đúng một lần để có `unitPrice` nguyên; tổng trả = quantity × unitPrice. Không round riêng sau từng multiplier.
- Chia hoặc gộp một lô cùng economic key giữ nguyên tổng tiền vì cùng unitPrice nguyên. Không lưu phần lẻ tiền; chỉ work, công suất dịch vụ và phân bổ hàng cần remainder.

<a id="spec-6.4"></a>

### 6.4. Chín mutation và bảng theo thời tiết

| ID | Giá nhân | Dấu hình ảnh | Bảo vệ mặc định | Nội dung tối thiểu |
|---|---:|---|---|---|
| `golden` | ×3 | Viền vàng, đốm sáng | Có | Lucky hoặc mọi thời tiết |
| `frozen` | ×2 | Lớp băng xanh | Có | Snow/Aurora |
| `crystal` | ×5 | Tinh thể tím | Có | Rain/Thunder |
| `rainbow` | ×8 | Dải màu chậm | Có | Rainbow |
| `magma` | ×10 | Vệt đỏ nóng | Có | Meteor |
| `toxic` | ×12 | Bong bóng xanh | Có | Thunder |
| `angelic` | ×20 | Cánh và ánh trắng | Có | Harvest Festival; P11 |
| `celestial` | ×35 | Vòng sao xanh | Có | Aurora/Galaxy Storm; P11 |
| `galaxy` | ×60 | Vòng thiên hà | Có | Galaxy Storm; P11 |

| Profile khi chín | Trọng số mutation khác None | None bps | Tổng bps | Điều kiện profile được dùng |
|---|---|---:|---:|---|
| `clear` | Golden 100 | 9.900 | 10.000 | Mặc định |
| `rain` | Golden 100; Crystal 50 | 9.850 | 10.000 | Mưa |
| `snow` | Golden 100; Frozen 200 | 9.700 | 10.000 | Tuyết |
| `thunder` | Golden 100; Crystal 150; Toxic 100 | 9.650 | 10.000 | Sấm |
| `rainbow` | Golden 100; Rainbow 300 | 9.600 | 10.000 | Cầu vồng |
| `meteor` | Golden 100; Magma 250 | 9.650 | 10.000 | Thiên thạch |
| `aurora` | Golden 100; Frozen 100; Celestial 200 | 9.600 | 10.000 | Cực quang; Celestial từ P11 |
| `festival` | Golden 100; Angelic 300 | 9.600 | 10.000 | Festival đang chạy; Angelic từ P11 |
| `galaxy_storm` | Golden 100; Celestial 100; Galaxy 200 | 9.600 | 10.000 | Tuyến 8 đã mở; P11 |

- Mutation trong 1.0 loại trừ nhau; một mẫu không vừa Golden vừa Rainbow. Size là trục độc lập và có thể đi cùng bất kỳ mutation nào.
- Nếu một mutation chưa `enabled` trong build, chuyển weight của nó vào None. Không chia lại cho các mutation đang mở, vì sẽ làm odds giữa phase thay đổi ngoài ý muốn.
- Khi nhiều sự kiện cùng ảnh hưởng, chọn một profile theo ưu tiên: Galaxy Storm → Festival → thời tiết hiện tại → Clear. Không cộng chồng tất cả bảng.
- Golden từ Lucky là nhánh bảo đảm và ghi đè profile roll. Đây là ngoại lệ duy nhất của mutation table cho ruộng thường.
- Weather profile không lấy từ cường độ shader hoặc preset chất lượng. Tắt mưa hình ảnh vẫn giữ mưa simulation.
- Một sample có `mutationId`, `sizeId`, `doubleMoney`, `sourceCycleId`, `weightGram` và cờ bảo vệ. Mọi đường bán/chế biến phải đọc cờ bảo vệ.
- Người chơi có thể mở bảo vệ theo mẫu hoặc cả stack bằng xác nhận cụ thể; Auto Stocker không tự làm thao tác này.
- Thu offline dùng cùng bảng profile tại thời điểm vụ chín, không áp thời tiết lúc người chơi mở lại cho mọi vụ trong đêm.
- Các tỷ lệ trên là đề xuất cân bằng mới, không diễn giải thành tỷ lệ cố định của Roblox hoặc của game khác.

<a id="spec-6.5"></a>

### 6.5. Collection, khóa mẫu và nén dữ liệu dài hạn

| Loại dữ liệu | Giữ gì | Cách dùng |
|---|---|---|
| Index theo crop × size × mutation | Seen, firstSeen, số lượng thu trọn đời, best weight | Bộ sưu tập, thành tích |
| Mẫu kỷ lục | Exact ID, exact weight, nguồn, modifiers | So kỷ lục, trưng bày |
| Stack cùng giá trị | SKU, size, mutation, Double Money, protection, quantity | Lưu nhiều mẫu không tạo hàng triệu object |
| Mẫu người chơi pin/đặt tên | Exact ID và thông tin gốc | Không tự gộp mất tên hoặc khóa |
| Lịch sử nổi bật | 100 lần phá kỷ lục gần nhất | Các lần cũ gộp vào số liệu tổng |

- Stack chỉ gộp khi economic key và protection giống nhau. Không gộp Double Money với mẫu thường.
- Vì weight không tham gia giá, sample không phải kỷ lục có thể gộp quantity mà không làm mất tiền bán. Giữ min/max weight và một representative cho UI.
- Nếu user chọn tách một mẫu từ stack, chỉ cấp representative weight có sẵn hoặc metadata được bảo toàn; không roll một weight mới để săn kỷ lục.
- Những mẫu user pin/showcase giữ metadata chính xác. Tối đa 256 mẫu có tên/exact detail trong 1.0 để bảng dễ dùng; đạt ngưỡng thì phải bỏ pin một mẫu trước khi pin thêm, không tự bỏ mẫu cũ. Số lượng protected stack và index kỷ lục không bị giới hạn bởi 256.
- Chuyển vào Showcase đổi vị trí sở hữu của cùng item, không clone. Tháo trưng bày cần chỗ hoặc trả vào pending return.
- Mỗi lần “Sell sample” hiện ảnh, SKU, size, mutation, weight, giá và trạng thái kỷ lục. Bán mẫu đã trưng bày cần tháo khỏi Showcase trước.
- Nút “Sell all standard items” chỉ chọn bulk Normal/None/unlocked; tên nút không được bao gồm một Huge/Golden đã mở khóa mà người chơi chưa thấy.
- Bộ lọc giữ `All / New / Protected / Showcase / Records`, tìm theo tên crop và sắp theo giá hoặc weight.
- Sưu tập được ghi nhận từ event nhận hàng, không từ event bán. Bán mẫu không xóa dấu đã sưu tập hoặc best historical record.
- Trophy giữ lịch sử kỷ lục ngay cả khi vật phẩm đã bán; tooltip phải phân biệt “đã từng đạt” với “đang sở hữu”.

<a id="spec-6.6"></a>

### 6.6. Bán lẻ, kệ và khách hàng

1. Lệnh `StockShelf` chuyển hàng thực từ kho sang kệ. Chỉ nhận quantity khả dụng, không lấy hàng locked, reserved, quest hoặc order.
2. Không có Auto Stocker: nút `Bổ sung cả lô` chọn hàng theo policy trong panel; phải preview nếu trộn nhiều SKU. Có Auto Stocker: router làm việc tại biên có hàng hoặc kệ xuống ngưỡng.
3. Tốc độ thực = min(nhu cầu khách, checkout capacity). Tiếp theo giới hạn bởi hàng có trên kệ; không cộng tiền cho công suất chưa được dùng.
4. Dùng phần dư công suất để 1 món/3 giây đúng ở mọi FPS. Khi kệ trống, không tích “lượt bán” vô hạn cho tương lai.
5. Khi có nhiều SKU, policy mặc định round-robin theo SKU để một món mới được bán và tutorial không bị nghẹt sau hàng nghìn carrot.
6. Người chơi được đổi policy sang ưu tiên nhu cầu, ưu tiên giá hoặc danh sách pin. Policy chỉ ảnh hưởng lần bán kế tiếp.
7. Khách có thể cầm giỏ nhiều món để minh họa. Tổng số giỏ và NPC không quyết định số món bán trong sổ giao dịch.
8. Transaction thanh toán trừ shelf quantity, cộng tiền, cộng recognized revenue và cập nhật sold SKU cùng nhau.
9. Sự kiện hiển thị gồm `RetailSale {sku, qty, unitPriceFactors, paidAmount}`. UI không tính lại giá từ current weather khi animation chậm.
10. Thay tier hoặc Store Level giữa giỏ không đổi giá giao dịch đã commit. Tương tác tiếp hàng vẫn dùng revision mới.
11. Khi có hai cửa sổ UI gửi tiếp hàng cùng lúc, chỉ lệnh đầu lấy lượng còn sẵn; lệnh sau nhận trạng thái kho mới.
12. Tooltip kệ hiển thị trống/ít/vừa/đầy theo 0%, 1–25%, 26–75%, trên 75%. Luôn có số chính xác khi mở panel.
13. Tiền bay thành nhiều số nhỏ chỉ là animation. Tắt hiệu ứng hoặc gộp số không được thay đổi số dư.
14. Nếu quầy không thể tiếp hàng do mọi món đều đang giữ, hiện đúng “Reserved for processing or orders”, không báo chung “Out of stock”.

**Nhu cầu thị trường**

- Mỗi kỳ 5 phút có tối đa 2 SKU nhu cầu tăng. Chọn từ nhóm đã mở và có nguồn sản xuất; luôn cho thấy một lựa chọn cơ bản.
- Hệ số một thẻ lấy từ pool: ×1,5 weight 6.000; ×2 weight 2.500; ×3 weight 1.000; ×5 weight 500; tổng 10.000.
- Mỗi SKU chỉ có một hệ số Market Demand trong kỳ. Nếu pool ít sản phẩm thì giảm số thẻ, không nhân cùng SKU hai lần.
- Snapshot danh sách khi kỳ bắt đầu; mở bảng hoặc unlock thêm crop giữa kỳ không reroll thẻ đang có.
- Giá áp tại lúc thanh toán thành công. Hàng đã đặt lên kệ trước đó có thể hưởng nhu cầu mới nếu bán trong kỳ mới.
- Export và Mega sale không lấy Market Demand. VIP offer có giá chốt riêng và nói rõ bên dưới.
- Offline tái dựng từng period đã đi qua; không áp ×5 hiện tại lên tất cả doanh thu nhiều ngày.

<a id="spec-6.7"></a>

### 6.7. Shopping Rush và vé xe khách

| State | Duration/điều kiện | Tác dụng kinh tế | UI |
|---|---|---|---|
| `Available` | Có vé hoặc lượt tutorial chưa dùng | Chưa cộng buff | Nút Gọi xe, dự báo hàng có |
| `WaitingForStock` | Kệ và kho hợp lệ đều trống | Không tiêu lượt | “Stock your shelves before calling” |
| `Announced` | 30 giây thực | Chưa tăng tốc | Bus ETA, nút Bổ sung |
| `Running` | 60 giây thực | Nhu cầu và checkout ×10, không nhân giá | 15 lượt khách theo nhóm, combo |
| `SummaryPending` | Sau khi kết thúc | Số liệu đã chốt | Món đã bán, tiền, giây trống kệ |
| `Completed` | Đóng tổng kết | Không thưởng lần hai | Đề xuất đầu tư |

- Lượt tutorial có sau first sale; khuyến nghị dùng khi đã có tier 3 và một lượng hàng dự trữ. Người chơi có thể gọi sớm nếu muốn.
- Nếu gọi khi không có hàng, giữ vé. Nếu người chơi đã xác nhận và bán hết hàng trong 30 giây báo trước, Rush vẫn chạy; không hoàn vé vì quyết định đó.
- Chỉ một Rush trên farm. Nút gọi thêm chuyển sang Disabled với lý do còn bao lâu; không tiêu thêm vé.
- 15 khách là 15 lần biểu diễn xuống xe, dùng pool tối đa khách hiển thị của renderer. Họ không giới hạn tối đa 15 món bán.
- Combo `min(50, soldUnitsDuringRush)` là trình bày; không nhân tiền, RP hoặc giá từng món.
- Khi kệ trống, throughput chưa dùng bị bỏ, timer vẫn trôi theo giờ thực. Người chơi có động lực chuẩn bị và tiếp hàng.
- Nếu đóng tab trong Rush, buff chỉ tồn tại trong phần real time còn lại. Mô phỏng offline vẫn giảm productivity một lần; không kéo Rush thành 60 giây sản xuất hiệu dụng.
- Thông báo xe hàng Mystery không cướp camera hoặc đóng panel Rush. Quà apple vẫn nhận ở Seed Shop.
- Tổng kết đọc sale ledger trong khoảng Rush, không lấy chênh số dư ví vì khoảng đó có thể mua hạt và nâng cấp.
- Doanh thu 0 khi bán 0; không có khoản tiền thưởng “hoàn thành Rush” ẩn.

<a id="spec-6.8"></a>

### 6.8. Mystery Truck: ba món công khai và quà apple

1. Chuyến thường xuất hiện mỗi 300 giây thực, ở lại 90 giây. Một chuyến có `visitId`, thời điểm đến/đi, ba offer ID và lượng đã mua.
2. Offer 1: một gói hạt đã mở giảm 10%, hạn 1–3 theo rarity. Offer 2: 5 fertilizer_basic hoặc 20 feed_basic, giá chuẩn giảm 10%. Offer 3: vật tư hoặc crop giống ít dùng đã mở, giá chuẩn.
3. Không bán loot box, không mua lượt roll và không giấu nội dung trong hình dấu hỏi.
4. Nếu chưa có đủ nhóm nội dung, lặp nhóm nhưng đổi SKU; khi thực sự không đủ, chỉ hiện hai món và ghi số thật.
5. Quà lần đầu nằm ngoài ba offer: 1 cây giống apple và 3 apple thường. Chung `grant.tut.apple_gift` giữa Truck và Seed Shop.
6. Ba apple được reserve mặc định cho tutorial ép nước. UI có nút “Release reservation”; nếu người chơi bỏ rồi bán, không cấp lại, chỉ hướng tới vụ apple kế tiếp.
   Khi người chơi chạy recipe đầu, StartBatch chuyển đúng 3 apple từ owner `tut.juice_1` sang owner machine ID rồi consume trong cùng transaction. Không yêu cầu người chơi tự mở khóa ba apple hoặc trừ chúng hai lần. Nếu người chơi đã bỏ giữ, máy dùng free inventory bình thường.
7. Claim ở shop sau khi xe đi vẫn hợp lệ khi đã đủ điều kiện; claim ở truck sau đó chỉ hiển thị “Claimed”.
8. Món quà không đòi mua hàng trước, không đòi đứng chờ đủ 5 phút và không gắn vào một khoảng UTC dễ bỏ lỡ.
9. Mua khi timer vừa hết phải kiểm tra ở simulation, không theo chữ countdown chưa kịp cập nhật. Nếu expired, không trừ tiền.
10. Màu/biểu tượng phân biệt: xe này chở hàng **vào** để bán; Bus chở **khách mua**; xe Export chở hàng **ra**.
11. Hàng tới muộn khi offline không tự mua hoặc tự claim quà. Lượt chưa nhận giữ ở shop, nội dung thường theo lịch hiện tại.
12. Một lần người chơi đổi đồng hồ hoặc reload không đổi offer của visit đã chốt.

<a id="spec-6.9"></a>

### 6.9. Mega Crop: tăng cân, chăm, nhổ và quyết định bán

**Dữ liệu cho một vụ**

- `megaCycleId`, crop skin, seed source, state, plantedAtUtc, baseGrowthWork, weightGram, growth remainder, fertilizerCount, lastWaterAtUtc, feedsBySku, harvestedSnapshot và claim state.
- Các state: `Empty → Growing → Liftable → HarvestedPendingChoice → Sold | Showcased`. `Liftable` vẫn tăng cân; không tự chuyển sang Harvested.
- Bệ ngoài productiongrid chỉ có một vụ đang lớn. Sau nhổ, khóa thao tác gieo tới khi `ResolveMega` hoàn tất bán hoặc chuyển Showcase; không tích nhiều màn lựa chọn chờ.

| Tham số | WEB_BALANCE_V3 | Ý nghĩa |
|---|---:|---|
| Giá hạt | 200 | Hạt đầu từ tutorial miễn phí |
| Cân ban đầu | 1.000 g | 1 kg |
| Work cơ bản để Liftable | 420.000 ms | 7 phút ở online 100%, chưa tưới |
| Cân tại ngưỡng cơ bản | 100.000 g | 100 kg nếu không thêm chăm/buff |
| Tăng trước ngưỡng | `99.000 g / 420.000 ms work` | Tích lũy remainder nguyên |
| Tăng sau ngưỡng | `100.000 g / 420.000 ms work` | Không đặt cap cân nặng |
| Tưới tay | +15.000 ms growth work | Cooldown 60 giây thực, không tự tưới Mega bằng Sprinkler |
| Bón phân | Tối đa 5 lần/vụ | Mỗi lần +200 bps cơ hội mutation, xem quy tắc dưới |
| Hấp thụ hàng | 200 tiền giá cơ bản → 1 kg | Trừ hàng thường thực; đổi bằng giá cơ bản, không theo thị trường |
| Giá bán Mega | 20 tiền/kg × mutation | Không nhân Market/Rush/Double Money |

- Bệ có nút Gieo, Tưới, Bón, Cho ăn, Nhổ và Xem kỷ lục tùy state. Không dùng E để tự động chọn cả sáu hành động.
- Cân tăng theo work thực đã chạy. Modifier nghiên cứu hoặc mưa tác động đoạn tăng trưởng sau khi áp dụng, không tính lại toàn bộ cân quá khứ.
- Ngưỡng Liftable kiểm tra work gốc lũy kế, có tính work từ tưới. Không cần mua phân, hiến hàng hoặc người chơi khác để đạt.
- Nút Cho ăn mở danh sách SKU thường + quantity. Preview số hàng mất, số kg thêm và cơ hội bán lẻ đã bỏ qua; phải xác nhận.
- Lượng kg thêm từ feed = floor(tổng `basePrice × qty` × 1000 / 200) gram, giữ remainder theo vụ. Không dùng mutation value làm đầu vào để né bảo vệ.
- Giá trị bán tăng do feed chỉ bằng 10% giá cơ bản đã hiến trước mutation; feed chủ yếu phục vụ phá kỷ lục, không phải vòng kiếm tiền chắc lời.
- Chỉ lấy free inventory. Không lấy đồ trên kệ, reserved cho máy, quest/order, protected hoặc Showcase.
- Fertilizer chuyển tối đa 1.000 bps từ None sang các mutation đang đủ điều kiện, phân bổ tỷ lệ theo weights của profile tại lúc nhổ; làm tròn bằng largest remainder và ID ổn định.
- Nếu profile chưa có mutation nào enabled, fertilizer vẫn giữ trong vụ đến lúc có profile hợp lệ; UI không cho tiêu thêm khi đã đủ 5 lần.
- Mutation được roll đúng một lần trong lệnh `HarvestMega`; dùng current eligible profile và fertilizer. Snapshot trước animation, không roll lại khi mở lại màn lựa chọn.
- Weight, giá và mutation ở `HarvestedPendingChoice` không tiếp tục tăng. Chỉ sau khi đã chọn Bán hoặc Trưng bày thành công thì bệ trở về Empty và có thể gieo vụ mới.
- “Sell” trả `floor(weightGram × 20 × mutationBps / (1000 × 10000))` và đánh dấu snapshot đã tiêu. “Display” chuyển cùng mẫu sang Showcase.
- Sau khi chọn trưng bày, bán về sau dùng snapshot giá cơ bản đã giữ; không nhận lại phần thưởng nhổ. Vẫn là một lần tiêu vật phẩm.
- Skip cutscene chỉ rút ngắn hình ảnh. Reload khi cẩu đang nhổ phải mở lại đúng snapshot còn lựa chọn.
- Kỷ lục cập nhật ngay khi nhổ và so weight, không chỉ cập nhật khi bán. Huy hiệu mốc 1/10/100/1.000/10.000 kg là lịch sử cá nhân.
- Đồ họa chạm giới hạn ở khoảng 100 kg; số cân và badge tiếp tục tăng. Không để cây phủ cả map hoặc che panel.
- Mega sale là giao dịch bán sản phẩm thực và vào recognized revenue; gieo/nhổ không tự cộng tiền trước khi người chơi chọn bán.

<a id="spec-6.10"></a>

### 6.10. Chuồng, máy và bộ phân phối hàng

**Thứ tự router khi nhận một lô mới**

1. Tách sample tự bảo vệ sang archive `collection.protected`, giữ hàng thường đã khóa đúng location và ghi nhận Collection.
2. Hoàn phần còn thiếu của reservation đã được cấu hình cho quest hoặc tối đa những mẻ máy kế tiếp.
3. Phần free còn lại đi vào bộ chia Export theo tỷ lệ của SKU và quota chưa đủ.
4. Auto Stocker đưa phần bán lẻ lên kệ theo ưu tiên và quyền hợp lệ. Family dùng crate-loader tức thì đã mở; từ T4 cần restocker được phân công và transfer credit còn lại của store theo SUPERMARKET_DESIGN. Production output đi thẳng lên kệ và restock từ kho cùng tiêu một service pool, không được mỗi nguồn nhận riêng toàn công suất. Thiếu tool/credit/nhân viên thì phần hàng về free inventory hoặc pending theo bước5. Logistics nội bộ không có travel delay khác với handling throughput hữu hạn.
5. Dư còn lại nằm kho; thiếu cap thì giữ trong pending của nguồn, kèm dấu tỷ lệ Export đã xét cho lượng đó. Khi giải phóng pending, không lấy 25% thêm lần nữa trên phần thường còn lại; giữ allocationBatchId/kênh theo mục 3.7. Nguồn bị nghẽn, những nguồn khác vẫn được chạy nếu có đường ra.

| Cấu hình máy | Mặc định | Quy tắc |
|---|---|---|
| Repeat | Bật sau khi người chơi chọn recipe và xác nhận chạy | Không tự chọn recipe mới |
| Input reserve | 1 mẻ kế | Có thể 0/1/2/5; cap bằng nhu cầu recipe × batch count |
| Batch multiplier | Toàn bộ công suất | Có slider hoặc ô nhập để chạy nhỏ hơn |
| Allow partial | Bật | Chạy số mẻ nguyên đủ tất cả input |
| Output priority | Theo router chung | Không tự tạo policy vượt Export/lock |
| Stop after current | Tắt | Bật thì hoàn mẻ hiện tại rồi nghỉ |

- Reservation là lượng được đánh dấu trong kho, không là hàng đã tiêu. Khi StartBatch thành công mới trừ đầu vào khỏi tồn vật lý.
- Hai máy cùng cần apple được cấp theo priority rõ và entity ID ổn định. Không máy nào thấy cùng một apple là khả dụng sau khi máy trước đã reserve.
- Nếu một recipe cần nhiều input, chỉ reserve một bộ mẻ nguyên; không ôm vô hạn tomato trong khi cheese bằng 0.
- Chọn “Reserve 2 batches” nghĩa là tối đa input của 2 batch đã cấu hình, không 2 triệu mẻ khi field level tăng.
- Khi đổi batch count/recipe, giải phóng reservation thừa về free inventory trong cùng command; không làm tăng cap đang dùng.
- Hủy máy giữa mẻ không hoàn đầu vào đã tiêu. Mặc định UI chỉ cho “Stop after this batch”; thao tác hủy thật cần xác nhận số input sẽ mất.
- Output sau hoàn tất phải được ghi dù kho đầy. Pending đó không được phát thưởng lần thứ hai khi có chỗ.
- Máy tạm dừng có một reason ưu tiên: output blocked → missing input → disabled → waiting cycle. Tooltip có thể mở thêm các lý do phụ.
- Không có băng chuyền bắt buộc. Đường đi nhân vật và NPC không quyết định có chuyển được vật phẩm từ kho đến máy hay không.
- Tự động hóa còn thiếu vẫn có thao tác tay tương đương trong panel. Không bắt người chơi mua một tool chỉ để lấy output của máy đã trả tiền.

<a id="spec-6.11"></a>

### 6.11. VIP, đơn nhà hàng nhỏ và đường không bị kẹt

**Đơn nhà hàng hướng dẫn**

- Sau Rush đầu hoặc sau khi đã bán và nhận apple, hiển thị offer giao 8 carrot thường. Đây là quest container riêng, không dùng slot Export chưa mở.
- Khi nhận, UI đề nghị giữ 8 carrot từ vụ tới; người chơi có thể giao lượng đã có. Hàng đã giao không nằm ở kệ hoặc kho thường.
- Khi đủ, một command hoàn đơn trừ quest cargo, cấp `chicken_pen_kit` + 20 `feed_basic` và mở wheat; không thưởng tiền hoặc RP.
- Nếu hủy, trả đúng số carrot đã góp vào kho/pending return. Có thể nhận lại offer cùng nội dung; reward vẫn chỉ một lần.
- Bỏ qua nhiệm vụ không phá game. Animal Shop chỉ rõ chuồng gà mở bằng nhiệm vụ và có nút pin lại.
- Nếu mất nguồn carrot vì đổi cả hai ruộng, shop và panel quest hướng người chơi đổi một ruộng về carrot; không tạo sản phẩm miễn phí để sửa lựa chọn.

**VIP**

- Từ tier ≥ 4, giữ quyền `tut.vip_1` cho tới khi được xử lý theo §8.20. Chỉ phát đề nghị khi tab đang hoạt động, đã tính bù xong, hết bận theo §9.14C và có ít nhất 2 món thường cùng SKU tại **một nguồn** (hàng rảnh trong kho hoặc hàng trên kệ có thể lấy lại). Không cộng kho với kệ hay hai SKU khác nhau. Loại mẫu, hàng khóa, trưng bày, dự trữ, quest, escrow và pending.
- Nếu chưa đủ hàng, chỉ hiện gợi ý chuẩn bị, không bắt đầu đếm giờ hay mất quyền. Xét lại khi nguồn, tier hoặc trạng thái bận thay đổi. Khi phát, chốt SKU, lượng từ 2 đến `min(5, available)` của nguồn đủ hàng và giá lô. VIP hướng dẫn trả ×2 giá cơ bản, VIP thường áp thêm điều chỉnh Marketing nếu có theo §7.9. Thời hạn 90 giây thực tính từ lúc phát.
- Panel so sánh với giá quầy hiện tại, gồm Market Demand. Chấp nhận VIP có thể kém lời hơn thị trường ×5; đây là lựa chọn có thông tin.
- Đề nghị không giữ hàng. Khi nhận, kiểm lại ID, hạn và lượng tại đúng nguồn người chơi chọn. Nếu thiếu thì báo thiếu, giữ nguyên giá, lượng và hạn, cho bổ sung hàng hoặc chủ động chọn lại nguồn đủ điều kiện. Không tự đổi nguồn, chia nhỏ hoặc đổi SKU. Trừ hàng và trả tiền trong cùng một giao dịch.
- Hết hạn không lấy hàng, không phạt và không chặn Export. Nếu người chơi chưa xem đề nghị hướng dẫn trước khi hết hạn, giữ quyền và cho gọi lại khi đủ điều kiện. Một khi đã xem và nhận, từ chối hoặc để hết hạn, đánh dấu hoàn tất đúng một lần. Không thưởng thêm ngoài tiền bán thật.
- Khách VIP thường dùng marketing probability đã cap; mỗi offer cần active interaction, không tự lấy rare stack khi người chơi offline.
- VIP tính là bán lẻ hợp lệ cho sold SKU và recognized revenue. Không tạo RP.

<a id="spec-6.12"></a>

### 6.12. Ví dụ xuyên suốt để kiểm tra bảo toàn hàng

| Tình huống | Đầu vào | Kết quả chính xác |
|---|---|---|
| Thu thường có sample | Base 4, sample Golden | 3 bulk + 1 Golden; không phải 4 + 1 |
| Extra cùng sample | Base 4, Extra +1, sample Large | 4 bulk + 1 Large; tổng 5 |
| Chế biến | 6 apple, batch count 2 | Trừ 6 apple; sau 30 s nhận 2 juice |
| Thiếu input một phần | 5 apple, capacity 2, partial bật | Chạy 1 mẻ, trừ 3, giữ 2; không cho 2 juice |
| Router mẫu GDD | 120 apple, reserve 20, xuất 25%, đơn thiếu 10 | Reserve 20, order 10, free/kệ 90 |
| Kệ gần đầy | Kho 20 carrot, kệ còn 3 chỗ | Chuyển 3, kho còn 17 |
| Kho đầy khi máy xong | Mẻ đã trừ input, không còn chỗ | Giữ output ở máy, không chạy mẻ mới |
| Lệnh Harvest lặp | Cùng cycle ID hai lần | Chỉ lô đầu được tạo, Lucky và XP một lần |
| Mega nhổ rồi reload | Snapshot 100 kg chưa chọn | Vẫn một lựa chọn 100 kg, không có cây thứ hai |
| Đồ bảo vệ | Chỉ còn 1 Giant carrot locked | Không có hàng khả dụng cho máy/kệ/order; kho vẫn giữ 1 |

<a id="spec-6.13"></a>

### 6.13. Cất, đặt lại và thay công trình khi kín đất

1. `PackBuilding` chuyển nguyên công trình vào depot ngoài lưới; giữ entity ID, level, cosmetic, recipe và policy. Không hoàn tiền và không xóa vĩnh viễn.
2. Chỉ cất khi công trình idle, không có crop đang lớn/chín, input đã tiêu, mẻ đang chạy hoặc pending output. Nếu không đạt, chỉ rõ mẻ/cycle phải xử lý trước.
3. Reservation chưa tiêu được giải phóng thành free inventory trong cùng command. Không hoàn input của mẻ đã bắt đầu.
4. Muốn đổi một ruộng đang trồng, dùng luồng Hủy vụ có xác nhận trước; mất hạt theo quy tắc 6.1. Không cho cất để reset thời gian hoặc lấy lại hạt.
5. Nhà kho phụ chỉ cất khi cap sau cất vẫn lớn hơn hoặc bằng free + reserved + explicitly locked ordinary. Archive protected không tham gia phép kiểm này.
6. Không cất quầy chính, bệ Mega, bến hoặc công trình dịch vụ ngoài farm. Store chỉ đặt trong service envelope đúng stage; relocation sang map khác chỉ qua ExpandBusiness.
7. `PlaceStoredBuilding` dùng cùng ID, không thu tiền xây lại, cần vị trí trống đúng loại đã sở hữu: production plot cho crop/pen, service bay cho processor/warehouse; điểm tương tác phải có đường tới.
8. Công trình đặt lại giữ config nhưng `enabled=false` cho tới khi người chơi bật; không tự tiêu nguyên liệu vì vừa chọn preview đặt.
9. Depot không chứa hàng nông sản hoặc mẻ đang chạy. Nó chỉ chứa các công trình đã rỗng, nên không thay vai trò kho.
10. Trong Mixed Farm có thể đổi crop/pen bằng packing khi idle; processor/warehouse dùng service bay riêng. Empire home chỉ crop, ranch chỉ pen. Không cần rebirth để đổi bố cục.

<a id="mfm-7"></a>

<a id="spec-7"></a>

## 7. Xuất khẩu, nghiên cứu và progression không rebirth

<a id="spec-7.1"></a>

### 7.1. Mở Export và mô hình ba thẻ đơn

- Điều kiện mở bến: `storeTier >= 4` và ít nhất 3 SKU đã có giao dịch bán lẻ thành công. SKU khác mutation/size không tính là sản phẩm thứ tư.
- Carrot, egg, apple_juice là đường hướng dẫn; apple, wheat hoặc sản phẩm khác hợp lệ vẫn được tính. Không bắt người chơi bán đúng ba món mẫu.
- Quest nhà hàng đầu không tăng Export completion, không cho RP và không chiếm active slot.
- Ban đầu có một active contract. Màn hình mở bằng bến hoặc nút HUD sau unlock, không bắt đi bộ tới bến để chỉnh phân bổ.
- Ba thẻ thường gồm Express một SKU, Standard một hoặc hai SKU, Bulk tối đa hai SKU. Luôn có một Express dùng raw crop đã mở và đang có đường sản xuất.
- Mỗi thẻ hiện tuyến, loại, hàng, quota, lượng free hiện có, lượng đã reserve, ETA, tiền, RP và cooldown xe sau chuyến.
- Không nhận phí đặt cọc. Nhận đơn snapshot điều kiện và reward; hủy chỉ hoàn hàng thực đã góp.
- Đơn thường không có deadline. ETA dài hơn 8 giờ không biến thành thua hoặc tự hủy.
- Đơn sự kiện có deadline UTC riêng và badge “Limited”; không trộn deadline với dòng ETA.
- Chuyến hướng dẫn chỉ xuất hiện một lần. Nó được thiết kế bằng năng suất hiện tại để dạy phân bổ; các chuyến thường dùng công thức tuyến cố định dưới đây.

<a id="spec-7.2"></a>

### 7.2. Mười tuyến và quy mô tham chiếu

`Qroute` là số carrot tương đương của một Standard tham chiếu; mục đích giữ đường cong quy mô GDD. Nó không phải minimum quota của mọi chuyến.

| Tuyến / ID | Khách | `Qroute` | Phương tiện | Điều kiện mở |
|---|---|---:|---|---|
| 1 / `restaurant` | Nhà hàng | 1.000 | Xe bán tải | Mở Export |
| 2 / `school` | Trường học | 10.000 | Xe tải | 5 chuyến tuyến 1 và milestone 1 |
| 3 / `company` | Công ty | 100.000 | Xe container | 5 chuyến tuyến 2 và milestone 2 |
| 4 / `town` | Thị trấn | 1.000.000 | Tàu hỏa | 5 chuyến tuyến 3 và milestone 3 |
| 5 / `city` | Thành phố | 10.000.000 | Tàu hàng | 5 chuyến tuyến 4 và milestone 4 |
| 6 / `country` | Quốc gia | 1.000.000.000 | Tàu container | 5 chuyến tuyến 5 và milestone 5 |
| 7 / `continent` | Châu lục | 1.000.000.000.000 | Máy bay | 5 chuyến tuyến 6 và milestone 6 |
| 8 / `space_station` | Trạm vũ trụ | 1.000.000.000.000.000 | Tên lửa | 5 chuyến tuyến 7 và milestone 7 |
| 9 / `planet` | Hành tinh | 1.000.000.000.000.000.000 | Tàu vũ trụ | 5 chuyến tuyến 8 và milestone 8 |
| 10 / `galaxy` | Thiên hà | 1.000.000.000.000.000.000.000 | Hạm đội | 5 chuyến tuyến 9 và milestone 9 |

- Chuyến hướng dẫn thành công được tính là một trong 5 chuyến tuyến 1; không cấp lại bằng tạo offer tutorial mới.
- Chuyến Cancelled/Expired không tăng đếm. Cùng một Delivered ID replay không tăng đếm lần nữa.
- Đủ 5 chuyến thì xuất hiện thẻ milestone ở một ô riêng, không tự thay active contract.
- Milestone yêu cầu Standard quy mô `Qroute`, ưu tiên 2 SKU đã mở có nguồn; nếu chỉ có một nguồn hợp lệ, dùng một SKU và giữ tổng giá trị quy mô. Quota được chốt lúc tạo offer, không tăng sau upgrade.
- Không chọn SKU cần tier/tuyến mà milestone đó đang có nhiệm vụ mở: milestone 3 không yêu cầu jam tier 7; milestone 5 không yêu cầu pizza tier 8. Validator chạy đồ thị unlock để chặn vòng này.
- Milestone trả tiền/RP của Standard, ghi trophy một lần và mở tuyến kế. Nó không tự cộng thêm 5 chuyến sang tuyến mới.
- Tuyến cũ luôn chọn lại được. Không tự đổi tuyến vì vừa mở tuyến mới hoặc vừa nhận research.
- P09 cho tuyến 1–3 hoạt động; P11 mở tuyến 4–10 và Galaxy tiếp diễn. Các tuyến chưa enabled chỉ hiện preview trong cây tiến độ nếu có mô tả rõ.
- Tuyến 10 hoàn 5 chuyến + milestone 10 thì mở Galaxy I. Không reset level, quầy, đất, tiền hoặc lịch sử.

<a id="spec-7.3"></a>

### 7.3. Thuật toán sinh quota thường, không tự đuổi theo sức mạnh

| Loại | Hệ số `Qroute` | Reference duration | Số SKU | RP multiplier | Cooldown xe |
|---|---:|---:|---:|---:|---:|
| Express | 4% | 10 phút | 1 | ×1 | 60 s work |
| Standard | 100% | 60 phút | 1–2 | ×4 | 180 s work |
| Bulk | 600% | 360 phút | 1–2 | ×16 | 600 s work |

1. Tính carrot-equivalent quantity: `Qtype = ceil(Qroute × typeBps / 10000)`.
2. Tính budget hàng theo giá cơ bản: `valueBudget = Qtype × 40`. Đây là đơn vị nội bộ để so các SKU có giá khác nhau, không phải tiền trả thêm.
3. Chọn SKU từ candidate có unlock, nguồn hoặc dây chuyền đang sở hữu/đặt được. Crop/recipe disabled, feed, seed, Mega và mẫu vật không nằm trong pool.
4. Với một SKU, quota = `max(1, ceil(valueBudget / basePriceSku))`.
5. Với hai SKU, chọn tỷ trọng cố định 50/50 hoặc 70/30 từ offer seed. Quota từng món = `max(1, ceil(valueBudget × weightBps / (10000 × basePriceSku)))`.
6. Sau khi làm tròn quota, tính lại actual base value từ các quota nguyên để chốt payout. Không trả theo valueBudget cũ nếu actual lớn hơn.
7. Khác nhau về số lượng/giá sản phẩm là chủ ý: 40 carrot hoặc 10 apple đều tương đương 1.600 giá trị cơ bản ở Express tuyến 1.
8. Mỗi route/type có reference rate riêng vì người chơi thường nâng cấp trước khi làm Standard/Bulk. Không mặc định cả ba loại đều hoàn thành cùng tốc độ từ farm trắng.
9. Không dùng số dư, recent windfall hoặc field level hiện tại để tăng quota thường. Nâng ruộng thật sự rút ngắn thời gian đơn sau, không chỉ đơn đang chạy.
10. Chỉ thay tuyến hoặc bậc Galaxy khi người chơi chủ động chọn. Đây là lựa chọn tăng quy mô, không điều chỉnh độ khó kín.
11. Offer giữ seed và requirements cho tới refresh period tiếp theo; nút mở/đóng không reroll. Không thu tiền refresh trong 1.0.
12. Khi có less than 3 candidate hợp lệ, có thể tạo ba loại cùng raw SKU; sự khác biệt là quy mô, RP, thời gian dự kiến.
13. Nếu một công trình vừa bị cất làm offer không còn khả dụng, thẻ vẫn có thể xem nhưng nút nhận phải chỉ rõ nguồn thiếu. Luôn tạo fallback Express từ raw crop đã mở, không khóa toàn bảng.
14. Xác nhận Accept lưu `offerId`, `contractId`, quotas, per-unit base prices, reward, route, type, acceptedContentVersion và deadline nếu có.
15. Patch content hoặc nâng cấp sau Accept không sửa quota/reward đang active. Offer mới dùng version mới.

**Kỳ đổi thẻ và việc giữ một lời hứa đã chọn**

- `exportOfferPeriodMs = 300000`; `offerPeriodId = floor(realUtcMs / 300000)`. Bộ ba thẻ phụ thuộc save seed, route/bậc Galaxy đang chọn, type, slot và period ID; không phụ thuộc số lần mở bảng.
- Thẻ chưa được nhận đổi ở biên kỳ 5 phút. Lệnh Accept tại biên kiểm tra offer ID mới, trả `EXPIRED_OFFER` nếu người chơi đang bấm thẻ cũ; không tự nhận một sản phẩm khác.
- Trong cùng kỳ, có thể nhận lại mẫu đơn thường đã hoàn tất với cùng quota/reward; mỗi Accept tạo contract ID mới. Không reroll thẻ để tìm quà; cooldown phương tiện vẫn áp dụng. Tutorial và milestone không thuộc ngoại lệ nhận lặp này.
- Đơn đã Active không thay khi kỳ thẻ đổi. Entry thường đã được người chơi xác nhận đưa vào queue trở thành template có snapshot riêng, không hết hạn theo kỳ của thẻ gốc.
- Khi kích hoạt queue, kiểm tra nguồn hợp lệ và nội dung tương thích; deadline chỉ áp cho loại có deadline riêng. Queue 1.0 chỉ nhận đơn thường, nên một Standard kéo dài hơn 5 phút không làm mất cả hàng đợi.
- Đổi tuyến làm lại bộ ba thẻ theo seed/tuyến/kỳ tương ứng, không xóa active contract hoặc cho nhận lại quà tuyến.

**Ví dụ tuyến 1**

| Loại / SKU | Quota | Base value | Tiền trả 80% | RP | ETA ở nguồn mẫu sau chia |
|---|---:|---:|---:|---:|---|
| Express carrot | 40 | 1.600 | 1.280 | 10 | 10 phút nếu xuất 4 carrot/phút |
| Express apple | 10 | 1.600 | 1.280 | 10 | 13 phút 20 giây nếu xuất 0,75 apple/phút |
| Express apple_juice | 3 | 1.800 | 1.440 | 10 | 12 phút nếu xuất 0,25 juice/phút |
| Standard carrot | 1.000 | 40.000 | 32.000 | 40 | 40 phút nếu xuất 25 carrot/phút |
| Bulk carrot | 6.000 | 240.000 | 192.000 | 160 | 4 giờ nếu xuất 25 carrot/phút |

- Reference duration 10/60/360 phút là mục tiêu thiết kế, không lời hứa trên mọi farm. UI luôn dùng nguồn thật để báo ETA hiện tại.
- Nếu người chơi tier 4 nhưng chưa nâng sản lượng, Standard có thể mất vài giờ; gợi ý nâng ruộng hoặc chọn Express, không âm thầm giảm quota của họ.
- Carrot level 10 cho 25 món/vụ cơ bản, 100 món/phút trước tưới; phân bổ 25% đạt 25/phút. Vì vậy Standard/Bulk tuyến 1 có đường đạt nhịp mục tiêu bằng upgrade cụ thể.

<a id="spec-7.4"></a>

### 7.4. Chuyến hướng dẫn riêng

- Chọn một crop đang sản xuất và đã bán được, ưu tiên carrot. Không chọn sample, thành phẩm nhiều input hoặc sản phẩm chỉ có từ quà.
- Tính `netRateAt25Percent` bằng dây chuyền hiện tại với policy đề xuất, không trừ hàng đang có thành sản lượng mới.
- `tutorialQuota = clamp(ceil(netRatePerMinute × 3), 4, 60)`; 4–60 là phạm vi riêng của tutorial, không của đơn thường.
- Nếu rate bằng 0 vì không còn crop/hạt/tool, chỉ rõ cần trồng/gieo/thu. Không sinh quota 0 và không phát RP miễn phí.
- First order không có deadline, không có phí và cooldown sau giao bằng 0. Flag đã dùng tutorial bảo vệ nhánh này khỏi vòng auto-repeat.
- Payout dùng 80% base value của quota, cộng 10 RP cố định. Crop có giá cao không tăng 10 RP tutorial thành quà vô hạn.
- Ở baseline carrot 4/15 s, phân bổ 25% cho 4/phút: quota 12; trả `12 × 40 × 0,8 = 384` và 10 RP; thời gian fill khoảng 3 phút.
- Có nút “Use available stock” để góp free inventory. Không tự lấy hàng trên kệ hoặc input reserve để làm xe đầy ngay.
- Tutorial không bắt chờ đúng 3 phút nếu người chơi đã chuẩn bị hàng hoặc nâng ruộng. Nhanh hơn là kết quả được phép.
- Sau giao mở bảng Research với ba lựa chọn cấp 1 cùng giá 10 RP; mục được ghim mặc định là Commerce Value, giúp giá carrot cơ bản tăng từ 40 lên 41 sau floor, nhìn thấy ngay ở lô nhỏ. Người chơi vẫn được chọn Agriculture hoặc Technology.
- Template tutorial không nằm trong danh sách Repeat và không được cộng lại bằng đổi route rồi quay về.

<a id="spec-7.5"></a>

### 7.5. Phân bổ, tiền thưởng, hủy và cooldown phương tiện

| State | Chuyển tới | Điều kiện |
|---|---|---|
| Offered | Active | Accept còn hiệu lực, có slot |
| Active | Ready | Mọi quota đã đủ hàng riêng của đơn |
| Active/Ready | Cancelled | Người chơi hủy trước Dispatch commit |
| Active/Ready | Expired | Deadline sự kiện đã tới |
| Ready | Delivered | Dispatch hợp lệ và xe đã sẵn sàng |
| Delivered/Cancelled/Expired | Không quay lại | Trạng thái kết thúc bất biến |

1. Default allocation 2.500 bps; preset 0/2.500/5.000/7.500/10.000. Tùy chọn nâng cao cho từng SKU không mở trước khi người chơi hiểu preset.
2. Với mỗi SKU và contract, giữ `allocationRemainder`. Ví dụ bốn lô một món ở 25% phải đưa đúng một món vào đơn.
3. Không đổi remainder thành tiền. Khi một đơn kết thúc, remainder của đơn đó bị bỏ như phần tỷ lệ chưa tạo thành hàng; không hoàn một đơn vị vật phẩm tưởng tượng.
4. Lượng đưa vào cargo luôn `min(splitResult, quotaRemaining)`. Phần vượt quota quay về luồng retail/free, không giữ ngoài đơn.
5. Khi Ready, dừng phân bổ ngay. Nếu xe đang cooldown, người chơi có thể dùng sản lượng mới cho kệ hoặc kho trong lúc chờ.
6. Payout thường = `floor(sum(quota_i × acceptedBasePrice_i) × 8 / 10)`; floor một lần trên tổng giá trị đơn.
7. RP = `10 × routeNumber × typeMultiplier`. Không áp Market, Rush, VIP, Double Money, size hay mutation vào Export.
8. Dispatch consume toàn cargo, cộng tiền/RP, đánh dấu Delivered, cập nhật count và cooldown trong một transaction.
9. Cooldown là quyết định mới của WEB_BALANCE_V3: Express 60 s, Standard/milestone 180 s, Bulk 600 s theo work clock. Mục tiêu là tránh vòng giao vô hạn cùng timestamp và cho phương tiện có nhịp quay đầu rõ.
10. Tiền/RP nhận ngay khi Dispatch commit; cooldown không giữ tiền thêm một chuyến đi. Người chơi được nhận và fill đơn kế trong lúc xe quay đầu.
11. ETA giao thực = max(ETA đủ hàng, thời gian xe còn bận). UI đổi work time thành wall time theo chế độ hiện tại, không ghi 60 giây online cho 70% offline.
12. Hủy Active/Ready hoàn hàng trong cargo vào kho. Phần không vừa chuyển pending return. Không trừ phí và không thưởng tiền/RP.
13. Nếu Cancel và Dispatch cùng tranh một revision, chỉ một lệnh thắng. Lệnh còn lại trả trạng thái mới, không được vừa hoàn hàng vừa trả thưởng.
14. Event expiration chạy trước Dispatch khi cùng timestamp; tới đúng deadline không giao được. UI ghi rõ “before hh:mm:ss”, không dùng ngày mơ hồ.
15. Hàng protected không vào cargo tự động. Muốn giao sample đã bỏ bảo vệ, panel cảnh báo chỉ nhận giá cơ bản của SKU; mặc định 1.0 ưu tiên giữ sample ở Collection.
16. Thay tỷ lệ từ 100% về 0% không rút cargo đã góp. Muốn lấy lại phải hủy đơn hoặc dùng luồng trả hàng rõ ràng được thiết kế riêng, không giả lập bằng một tỷ lệ âm.

<a id="spec-7.6"></a>

### 7.6. ETA và tránh đếm trùng đầu vào

- ETA dùng một bản state clone và cùng rules simulation với hàng, hạt, feed, reservations, shelf, cargo và cooldown hiện có. Bản dự báo không commit, không tiêu RNG của game thật.
- Tối thiểu phải kiểm tra đồ thị recipe theo thứ tự topological. Một apple không đồng thời được tính là raw apple giao đơn và input của juice.
- Ví dụ đơn cần 10 apple + 5 juice: phần nguồn apple cần ít nhất 25 apple nếu chưa có juice/input tồn; không được lấy max(10, 15) thành 15.
- Với nhiều máy chung raw input, chia năng lực theo policy/priority thật. Không cộng tất cả maximum throughput độc lập rồi coi đó là nguồn đồng thời.
- Thời gian máy dự kiến bao gồm batch đang chạy, output pending, lượng input còn giữ và số mẻ nguyên có thể chạy.
- Nếu không có Harvester, crop Ready có thể tạo hàng chỉ khi người chơi tiếp tục thao tác. Panel phân biệt “while playing” với “automatically while away”.
- Nếu thiếu Planter mà crop một vụ sắp hết, offline ETA phải báo dừng sau vụ hiện tại. Không lấy rate của vụ đầu kéo dài cả đêm.
- Ngân sách tự mua hạt/feed, mức tiền giữ lại và kho đầy đều có thể làm ETA vô hạn; hiển thị nguyên nhân + cách sửa, không in NaN/Infinity.
- Chạy forecast lại khi đổi allocation, recipe, level, công trình, policy hoặc có một lượng tồn đáng kể; debounce UI để không chạy mỗi frame.
- Với dự báo dài, có thể dừng ở horizon 30 ngày và ghi “over 30 days with current settings”. Đây là giới hạn estimator UI, không phải cap offline hoặc cap hợp đồng.
- Không dự báo lợi ích từ action tương lai chưa cam kết như mua thêm máy, bán Mega, claim quà, gọi Rush hoặc thắng rare roll.
- Cho người chơi bật “assuming no events” để nhìn công suất ổn định; nhãn phải cho biết forecast đang dùng lịch đã biết hay baseline.
- Nút “Why is this taking so long?” trình bày tối đa ba bottleneck: raw supply, machine capacity, quota allocation, seed/feed budget, storage hoặc vehicle.

**Ngân sách cho bộ dự báo:** query HUD dùng ước tính lưu lượng theo đồ thị và cache tối thiểu 2 giây. Dự báo chi tiết chỉ chạy trong worker khi mở panel/nhấn “Recalculate”, debounce 300 ms và hủy job cũ khi snapshot thay đổi. Mỗi job dùng tối đa 500 ms CPU trước khi trả tiến độ/kết quả tạm; nếu chưa tới đích, ghi “Calculating” hoặc cận đã biết, không trả số chính xác giả. Chỉ giữ một forecast job cho một farm; simulation thật và lưu dữ liệu có ưu tiên cao hơn. Các mốc này là ngân sách kỹ thuật cần đo, không thay đổi quota hoặc cap offline.

<a id="spec-7.7"></a>

### 7.7. Auto Dispatch, hàng đợi và Repeat

1. Sau 3 Delivered contract hợp lệ, mở Auto Dispatch miễn phí và thông báo một lần. Tutorial đầu được tính trong ba chuyến.
2. Auto Dispatch mặc định tắt khi mới unlock; người chơi bật sau khi xem nó sẽ tiêu cargo và nhận thưởng tự động.
3. Có hai mode loại trừ nhau: queue tối đa 3 offer/template đã chọn, hoặc repeat một template thường đã hoàn thành ở tuyến hiện tại.
4. Queue entry chứa requirements/reward snapshot phù hợp lúc chọn. Trước khi activate, kiểm tra slot, eligibility, deadline và version; entry không còn hợp lệ được đánh dấu cần xem, không tự thay món khác.
5. Mỗi vòng repeat có contract ID mới, cargo mới, remainder mới và phần thưởng riêng. Giữ `templateId`, không copy trạng thái Delivered của vòng trước.
6. Chỉ repeat normal Express/Standard/Bulk. Không repeat tutorial, milestone, event hoặc offer VIP.
7. Không tự đổi tuyến hoặc bậc Galaxy. Chọn template mới có preview quota/RP/cooldown, không phụ thuộc một click vào hình phương tiện.
8. Khi người chơi đổi policy, đơn đang nhận giữ quota. Các vòng tiếp theo dùng template đã chọn cho tới khi đổi template rõ ràng.
9. Dừng repeat không hủy đơn hiện tại; dừng sau đơn đó. Hủy ngay phải đi qua xác nhận hoàn cargo.
10. Nếu không thể cấp đầu vào, repeat dừng sản xuất theo các nguồn thật. Không sinh hợp đồng đã hoàn tất từ công suất giả.
11. Offline chỉ chạy mode đã bật. Không tự bật queue sau khi đạt 3 chuyến trong khoảng offline nếu người chơi chưa từng bật.
12. Khi quay lại sau nhiều chuyến, hiển thị count, tổng cash, tổng RP và một xe đại diện. Không bắt xem 4.000 cutscene.
13. Cooldown đảm bảo hai lần Dispatch thường liên tiếp không xảy ra cùng timestamp. Các đoạn lặp ổn định có thể được batch theo quy tắc kỹ thuật mà vẫn bảo toàn chính xác số chuyến.
14. Có cảnh báo “Reserved for processing” khi template cần raw input của recipe đã bật; người chơi được chọn lại reserve hoặc allocation trước khi đi offline.

<a id="spec-7.8"></a>

### 7.8. Field Level, Factory Level và công thức số nguyên

**Hàm sản lượng carrot chuẩn `F(L)`**

| Level `L` | `F(L)` | Dấu mốc |
|---:|---:|---|
| 1 | 4 | Luống đất |
| 10 | 25 | Hàng rào |
| 25 | 100 | Tưới rõ hình |
| 50 | 500 | Máy thu hoạch minh họa |
| 100 | 5.000 | Golden Field |
| 250 | 50.000 | Crystal Field |
| 500 | 500.000 | Rainbow Field |
| 1.000 | 10.000.000 | Galaxy Field |

- Giữa hai neo `(La,A)` và `(Lb,B)`, đặt `n=Lb−La`, `k=L−La`; `F(L)` là số nguyên nhỏ nhất `x` sao cho `x^n >= A^(n−k) × B^k`.
- Đây là nội suy hình học rồi ceil đúng một lần, không dùng float để làm sai neo. Build tạo sẵn bảng 1–1.000 bằng BigInt integer root, runtime đọc bảng.
- Sau level 1.000: `F(L)=ceil(10.000.000 × 2^((L−1000)/100))`. Định nghĩa nguyên tương đương: tìm x nhỏ nhất sao cho `x^100 >= 10.000.000^100 × 2^(L−1000)`. Cache theo level/block, không thay bằng float thiếu chính xác.
- Những cấp đầu theo quy tắc ceil: 1→4, 2→5, 3→7, 4→8, 5→10, 6→12, 7→14, 8→17, 9→21, 10→25.
- Crop khác: `yieldBeforeBonuses = max(1, floor(baseYieldCrop × F(L) / 4))`. Carrot phải khớp tuyệt đối bảng neo.
- Yield cuối = floor(yieldBeforeBonuses × tất cả multiplier yield hợp lệ), round một lần. Không dùng size/mutation để nhân toàn bộ lô.
- Chuồng/máy: `parallelBatches(L)=max(1, floor(F(L)/4))`. Level 10 có 6 mẻ song song, cần đầy đủ input của 6 mẻ.
- Research Parallel tăng batch count bằng số nguyên; nếu chưa đủ để tăng một mẻ, UI phải hiện tiến độ tới mẻ kế và không quảng cáo “Added 1 batch”.
- Các level không giảm cycle duration. Sản lượng tăng theo batch, giúp render và offline không cần xử lý từng sản phẩm.

**Giá nâng một cấp ruộng: `Cfield(L)` là giá từ L lên L+1**

| Level hiện tại | Giá cấp tiếp theo |
|---:|---:|
| 1 | 60 |
| 10 | 1.500 |
| 25 | 15.000 |
| 50 | 250.000 |
| 100 | 2.500.000 |
| 250 | 100.000.000 |
| 500 | 5.000.000.000 |
| 1.000 | 1.000.000.000.000 |

- Nội suy giá giữa neo bằng cùng integer-root/ceil rule. Giá tăng đơn điệu và không phụ thuộc số dư của người chơi.
- Sau 1.000: `Cfield(L)=ceil(10^12 × (41/20)^((L−1000)/100))`, tăng ×2,05 mỗi 100 cấp; yield tăng ×2. Tương đương tìm x nhỏ nhất với `x^100 × 20^(L−1000) >= (10^12)^100 × 41^(L−1000)`. Đây là đường thử cho endgame, phải đo lại P14.
- Giá nâng máy/chuồng = `ceil(Cfield(L) × buildPrice / 1500)`, tối thiểu 1. Chicken thường dùng buildPrice 1.500; Golden Hen giữ giá nâng theo pen chicken, không phạt gấp hàng nghìn vì cosmetic variant.
- Level hiện có không giảm khi di chuyển/cất. Crop mới trên một field giữ field level; mastery vẫn theo riêng crop.
- Mua 10/100 cấp phải tính tổng từng `Cfield` trong khoảng, rồi thanh toán một lần. Không lấy giá cấp hiện tại nhân số cấp.
- `Max` tìm `n` lớn nhất với tổng giá ≤ ví, dùng prefix sum vùng 1–1.000 và exponential/binary search ở vùng cao. Preview và commit dùng cùng hàm.
- UI “Increase yield” cho biết batch đang chạy vẫn dùng snapshot cũ; tooltip “Applies to the next crop”.
- Ở mức quá lớn để vẽ từng level, giữ cùng sprite theo mốc và thêm badge số. Không sinh model mới cho mỗi cấp 1.001, 1.002…

<a id="spec-7.9"></a>

### 7.9. Store Level và bảng điểm nghẽn

Đặt `R(n)=F(n+1)/4` là tỷ lệ hữu tỉ tăng công suất, với `n` là số cấp upgrade riêng của nhánh; `R(0)=1`.

| Upgrade ID | Hiệu ứng ở cấp `n` | Giá cấp `n+1` | Điều cần UI nói rõ |
|---|---|---|---|
| `customer_flow` | Nhu cầu × R(n) | ceil(Cfield(n+1)/2) | Có thể vẫn nghẽn checkout |
| `basket_size` | Nhu cầu × (1 + 0,02n) | 100 × (n+1)³ | Tăng giỏ, không tạo hàng |
| `checkout` | Checkout × R(n) | ceil(Cfield(n+1)/2) | Có thể vẫn thiếu khách/hàng |
| `shelf_capacity` | Cap kệ × R(n), floor | ceil(Cfield(n+1)/3) | Không tự tăng throughput |
| `product_value` | Giá bán lẻ × (1 + 0,02n) | 200 × (n+1)³ | Không tăng giá Export |
| `marketing` | VIP chance +25 bps/cấp tới cap; giá VIP tăng sau cap | 500 × (n+1)³ | Không cho xác suất vượt 20% |

- Base demand và checkout cùng lấy rate của tier. `saleRate=min(demand,checkout)` trước kiểm hàng sẵn.
- Nếu mua flow mà checkout đang thấp hơn, preview phải nói “Revenue is limited by checkout capacity.”. Vẫn cho mua nếu người chơi hiểu và muốn chuẩn bị.
- Gợi ý `Nâng thông lượng` có thể gom một cấp flow + một cấp checkout thành preview tổng; không mua gói ẩn hoặc tự dùng tiền.
- Marketing thường bắt đầu 100 bps khi đã mở VIP. `vipChance=min(2000,100+25n)`; các cấp vượt phần cap thêm 1% giá offer VIP mỗi cấp, không cộng lại vào chance.
- Giá trị Product Value cộng dồn trong nhánh, nhân với các nhánh khác theo pipeline. Không cộng 2% vào giá đã tăng ở cấp trước để biến thành lũy thừa ngoài ý muốn.
- Throughput và capacity dùng tỷ lệ BigInt, không ép R(n) sang Number. UI chỉ rút gọn khi hiển thị.
- Bảng điều hành lấy cửa sổ 60 giây gần nhất: tạo, input máy, xuất, bán, thay đổi kho. Số đo ngắn phải có nhãn “Estimating”.
- Ví dụ 120 apple/phút, reserve/máy 0, export 30, retail 60: net kho +30/phút. Còn 300 chỗ → đầy sau 10 phút.
- Ví dụ cùng farm có máy tiêu 45 apple/phút: net kho =120−45−30−60=−15/phút; không được vẫn cảnh báo đầy sau 10 phút.
- Mỗi lúc chỉ ghim một bottleneck chính theo thiệt hại dự kiến: output blocked, thiếu input, thiếu hạt/feed, checkout, thiếu khách hoặc tỷ lệ allocation.
- Nút gợi ý đi tới đúng panel và highlight đúng mục; không thay config cho người chơi.

<a id="spec-7.10"></a>

### 7.10. Crop Mastery, chuyên môn và Farm Rank

**XP mastery**

- Khi một cycle đã thu hợp lệ, `xp = 10 + min(100, floor(log2(1 + quantityCreated)))`.
- Dùng bit-length BigInt để tính floor log2, không chuyển quantity 10²¹ sang Number.
- Quantity gồm bulk + sample + Extra của cycle, không gồm seed reward. Một million-item batch không được cộng XP một triệu lần.
- Ngưỡng XP tổng để đạt mastery level `m` là `50 × m × (m+1)`, level 0 có 0 XP; từ m lên m+1 cần `100 × (m+1)` XP.
- Harvest manual/auto/offline cùng XP. Bán, ép, chuyển kho và giao lại không tăng mastery crop.
- Counter theo crop ID; đổi field sang apple giữ carrot mastery nhưng bắt đầu/tiếp tục apple mastery của farm.

| Mốc mastery mỗi giống | Phần thưởng | Quy tắc |
|---:|---|---|
| 10 | +10% yield giống đó | Áp từ cycle kế |
| 25 | +5% giá bán lẻ giống đó | Không tăng Export base price |
| 50 | Skin vàng | Cosmetic, không ép mutation Golden |
| 100 | Super cultivation, thêm +10% yield | Cộng vào bonus mastery của giống |
| 250 | Hình thái Giant và +5% sample weight | Không bảo đảm Giant ở mọi lần thu |
| 500 | Skin Crystal | Không khóa Crystal ngẫu nhiên trước mốc này |
| 1.000 | Skin Galaxy | Không biến SKU thành galaxy_fruit |
| 2.500 | Skin Cosmic và badge | Không thêm tiền tệ |
| 5.000 | Huy hiệu Secret mastery | Vẫn tiếp tục nhận XP |
| Mỗi 100 cấp sau 5.000 | 1 mức chuyên môn | Chọn yield +1%, retail value +0,5% hoặc weight +1% cho giống |

- Các mốc skin không cấm người chơi sớm roll được mutation tương ứng. Mastery mở hình thái chăm trồng, không thay bảng rare thành guaranteed.
- Chuyên môn là phân bổ tiến độ đã kiếm, không một ví tiền thứ ba. Cho đổi phân bổ miễn phí trong giai đoạn cân bằng, áp modifier mới từ cycle tiếp theo.
- Reset phân bổ không hoàn XP thành tiền hoặc RP và không làm giảm best historical records.

**Farm Rank**

| Rank | Recognized revenue trọn đời tối thiểu | Danh hiệu |
|---:|---:|---|
| 1 | 0 | Beginner Farmer |
| 2 | 10.000 | Farmer |
| 3 | 100.000 | Skilled Farmer |
| 4 | 1.000.000 | Farm Owner |
| 5 | 10.000.000 | Entrepreneur |
| 6 | 100.000.000 | Millionaire |
| 7 | 1.000.000.000 | Billionaire |
| 8 | 10¹² | Farming Tycoon |
| 9 | 10¹⁵ | Agriculture King |
| 10 | 10¹⁸ | Farm Emperor |
| 11 | 10²¹ | Farming Legend |
| 12 | 10²⁴ | Divine Farmer I |

- Divine Farmer `k` yêu cầu `10^(24+3×(k−1))`; tăng doanh thu ×1.000 để lên bậc kế.
- Recognized revenue gồm tiền từ giao dịch bán thực: kệ, VIP, Mega/Night Market và Export. Không tính grant, refund, di chuyển nội bộ hoặc tiền nhập vào từ dev fixture.
- Chi tiền không giảm rank. Import save không “cộng lại” doanh thu vốn đã nằm trong hồ sơ.
- Mỗi rank mở bảng tên/cổng/cosmetic tương ứng; các unlock economy đã nêu phải đọc đúng rank hiện tại, không tính theo ví.
- Tiến độ tới rank tiếp hiển thị trên thang log cho số quá lớn nhưng tooltip luôn có current/target chính xác.

<a id="spec-7.11"></a>

### 7.11. Research: ba nhánh, cấp lặp và các tiện ích

Mỗi node lặp ở cấp hiện tại `n` có giá cấp tiếp theo `10 × (n+1)² RP`, trừ khi bảng ghi one-time. Chi phí lưu theo purchase ledger để respec hoàn đúng số từng tiêu.

| Node ID | Nhánh | Hiệu ứng mỗi cấp | Cap | Unlock |
|---|---|---|---|---|
| `agri_yield` | Agriculture | +5% yield, cộng dồn trong node | Không đặt cap gameplay | Chuyến đầu |
| `agri_weight` | Agriculture | +3% sample/Mega growth weight | Không đặt cap gameplay | agri_yield ≥1 |
| `agri_mutation_value` | Agriculture | +5% giá trị phần mutation của bán lẻ | Không đặt cap gameplay | agri_yield ≥2 |
| `commerce_value` | Commerce | +3% giá bán lẻ | Không đặt cap gameplay | Chuyến đầu |
| `commerce_capacity` | Commerce | +10% cap kệ | Không đặt cap gameplay | commerce_value ≥1 |
| `commerce_throughput` | Commerce | +5% cho cả demand và checkout | Không đặt cap gameplay | commerce_value ≥2 |
| `tech_parallel` | Technology | +5% công suất batch máy/chuồng | Không đặt cap gameplay | Chuyến đầu |
| `tech_offline` | Technology | +2 điểm % hiệu suất offline | 10 cấp: 70→90% | tech_parallel ≥1 |
| `tech_storage` | Technology | +10% cap kho chung | Không đặt cap gameplay | tech_parallel ≥2 |

- Agriculture Yield cấp 1 giá 10 RP và biến yield 4 thành floor(4 ×1,05)=4 trong riêng carrot level 1. Preview phải trung thực: bonus 5% có thể chưa tạo thêm một món ở lô nhỏ.
- Yield chốt floor một lần trên toàn bộ modifier của mỗi cycle; không mang phần lẻ quantity qua vụ khác. Carrot level 1 với bonus 5% vẫn thu 4 mỗi vụ, không tự ra 5 ở vụ thứ năm.
- Preview ghi đúng số trước/sau. Gợi ý Commerce Value cho nghiên cứu đầu, hoặc nâng field tới level 9: base 21, thêm 5% thành floor(22,05)=22. Không hiển thị “4→5” để làm đẹp hiệu ứng.
- `agri_mutation_value` chỉ tăng phần premium: mutation factor mới = `1 + (mutationFactor−1) × (1+0,05n)`. Hàng None không được hưởng node này.
- Weight tăng lượng weight tạo mới; không làm giá sample tăng vì sample price không phụ thuộc weight. Mega hưởng tốc độ tăng cân tương lai, không cộng lại cân của cả vụ.
- Khi tech_offline đạt 10, nút mua chuyển Disabled “Reached 90%”, panel gợi ý tech_parallel. Không lén chuyển RP mua level 11 sang một node khác.
- Commerce Value tăng giá bán lẻ, không vào base Export. Tech Storage nhân kho chung trước hệ số nhà kho phụ.
- Các modifier cùng node cộng dồn; khác node nhân theo pipeline nguyên. Snapshot cycle/machine ngăn respec làm thay output giữa chừng.

| Tiện ích one-time | Giá RP | Điều kiện | Tác dụng |
|---|---:|---|---|
| `agri_presets` | 50 | agri_yield ≥2 | Lưu 3 preset giống theo ô, áp khi ô trống |
| `commerce_forecast` | 50 | Tổng level Commerce ≥3 | Xem dự báo period nhu cầu kế đã xác định |
| `commerce_priority` | 100 | Tổng level Commerce ≥5 | Thêm policy ưu tiên SKU trên Auto Stocker đã mua |
| `tech_queue_presets` | 100 | Tổng level Technology ≥5 | Lưu 3 preset queue/recipe; không mở lại Auto Dispatch |
| `tech_offline_report` | 50 | tech_offline ≥1 | Thêm breakdown điểm dừng; báo cáo cơ bản luôn có |

- Tiện ích không khóa cơ chế cốt lõi: vẫn gieo được khi chưa agri_presets, vẫn Stocker khi chưa commerce_priority, vẫn Auto Dispatch sau 3 chuyến khi chưa tech_queue_presets.
- Preview research có giá, level trước/sau, ảnh hưởng tới entity đang chọn và phần chưa áp dụng cho mẻ đang chạy.
- Chỉ một command `BuyResearch` trừ RP và tăng level. Click nhiều lần với cùng command ID không mua nhiều cấp.
- `RespecResearch` trong giai đoạn cân bằng hoàn toàn bộ RP đã tiêu của nhánh, tắt tiện ích không còn đủ điều kiện, không xóa hàng/đất hoặc hoàn tiền công trình.
- Trước respec, preview tất cả modifier và sức chứa sau đổi. Nếu cap kho mới < free + reserved + locked ordinary, hoặc cap kệ mới < hàng đang bày, từ chối toàn bộ với `CAPACITY_FULL`; không xóa hàng, không hoàn RP một phần rồi báo lỗi.
- Giá trị hoàn RP lấy từ purchase ledger của đúng node/nhánh đã mua, không lấy giá bảng hiện tại nhân level. Xác thực revision, tổng RP đã chi và quyền respec trước khi ghi một transaction reset node + refund + cập nhật derived capacity.
- Các giống và tuyến đã từng mở được giữ bằng cờ unlock vĩnh viễn; respec không thu hồi cây đang trồng, item đã có hoặc khóa lại grape chỉ vì Agriculture Yield vừa giảm. Tiện ích nghiên cứu đã refund có thể tắt cho các thao tác mới; snapshot chu kỳ/mẻ cũ vẫn giữ nguyên.
- Respec khi offline catch-up đang chạy bị khóa cho tới commit kết quả; không thay hiệu suất áp ngược vào thời gian đã xử lý.
- Trước release 1.0, nếu vẫn giữ respec miễn phí, dùng cùng dữ liệu ledger; không tự đổi sang phí mới mà không cập nhật spec và UI.

<a id="spec-7.12"></a>

### 7.12. Galaxy sau tuyến 10 và bảo toàn mục tiêu dài hạn

- Bậc Galaxy `g` bắt đầu từ 1; `Qgalaxy(g)=ceil(10²¹ × (5/4)^g)` cho Standard. Express/Bulk dùng cùng hệ số loại như tuyến thường.
- RP Express Galaxy `g = ceil(100 × (5/4)^g)`; Standard ×4, Bulk ×16. Các bậc đầu: 125, 157, 196, 245, 306 RP Express.
- Payout vẫn 80% actual base value. Không thêm hệ số 80% lần thứ hai vì hợp đồng ở Galaxy.
- Mỗi bậc cần 5 chuyến thành công + milestone ở bậc đó để mở bậc tiếp. Bậc trước vẫn làm lại được.
- Bậc không tự tăng theo doanh thu hoặc thời gian offline; người chơi chọn mục tiêu trước khi rời farm.
- Phương tiện tái dùng hạm đội, đổi palette/background/badge theo nhóm bậc; không tạo asset riêng vô hạn.
- Không tăng số NPC, sprite cây hoặc bản ghi inventory theo Qgalaxy. Số lớn nằm ở quantity và counters.
- Giới hạn an toàn định dạng/import của ứng dụng là giới hạn kỹ thuật chống file hỏng, không được đưa thành “max cấp 1.000” trong gameplay.
- Nếu một giá trị vượt phạm vi renderer/formatter, chuyển sang ký pháp khoa học và cho copy số nguyên; không kẹp số trong simulation.
- Sau 36 crop + 36 animal và tier 9, bảng mục tiêu vẫn đề xuất một trong: tăng supply, tăng retail, tăng máy, tăng Galaxy, nâng mastery hoặc săn record. Không buộc rebirth.

<a id="spec-7.13"></a>

### 7.13. Onboarding V3 và quyền được giữ

Thứ tự dưới đây theo điều kiện thực, không phải timer. [FIRST_30_MINUTES](docs/economy/FIRST_30_MINUTES.md) phân biệt mục tiêu người mới và kết quả mô hình; [ONBOARDING](docs/gameplay/ONBOARDING.md) mô tả recovery.

| Phần | Quest ID ổn định | Điều kiện / hoàn thành V3 | Quyền hoặc thưởng một lần |
|---|---|---|---|
| Khởi đầu | `tut.sow_first` | Plant carrot đầu từ save mới | Dùng quyền gieo miễn phí |
| Khởi đầu | `tut.first_harvest` | Harvest hợp lệ đầu | Giới thiệu StockShelf; không tiền |
| Khởi đầu | `tut.first_sale` | RetailSale đầu | Ghim ô sản xuất thứ hai, mở quyền Rush hướng dẫn |
| Family | `tut.buy_plot_3` | Mua ô sản xuất thứ hai, giá 150 | Mở potato và quyền Golden hướng dẫn; ID giữ để trace legacy |
| Family | `tut.lucky_sample` | Thu carrot hợp lệ đầu sau bước đất | Thay một món thường bằng Golden, vào archive |
| Family | `tut.store_2` | Bán ít nhất 8 món, trả 200 để lên T2 | Mở tomato/apple chuẩn |
| Family | `tut.mega_sow` | Đã bán và có ô sản xuất thứ hai | Một mega_seed, ghi grant trước gieo |
| Family | `tut.sprinkler` | Mua Sprinkler 100 | Không cấp tiền |
| Family | `tut.apple_gift` | T2 + hai ô; nhận ở xe hoặc shop | Một apple sapling + ba apple reserved cho recipe |
| Family | `tut.rush_1` | Có hàng, xác nhận gọi, hết Running | Báo cáo số bán; không quà tiền riêng |
| Family | `tut.restaurant` | Giao 8 carrot vào quest riêng | Chicken kit +20 feed, mở wheat; không cần Export |
| Family | `tut.mega_lift` | Đủ work, HarvestMega + ResolveMega | Record; chỉ trả tiền khi người chơi chọn bán |
| Family | `tut.juice_1` | Đặt juicer, chạy mẻ, nhận juice | Chuyển reserve ba apple sang máy một lần khi bắt đầu |
| Family | `tut.weather_rain` | Có juice, chưa thấy mưa | Một event Rain hướng dẫn bằng profile thật |
| Family | `tut.harvester` | Có Planter +30 cycles, trả giá Harvester | Mở cấu hình tool; hoàn thành theo sự kiện thật |
| Expansion 1 | `tut.store_4` | Grand Opening hoàn tất | T4 trong gói expansion; không mua tier lần hai |
| Sau expansion 1 | `tut.vip_1` | T4, một nguồn đủ hai món thường cùng SKU, không bận | Xem/nhận/từ chối VIP; không chặn Export |
| Sau expansion 1 | `tut.export_1` | T4 và ba retail SKU; giao đơn tutorial | 80% base value +10 RP |
| Sau chuyến đầu | `tut.research_1` | Mua research bằng RP thật | Hiện đơn kế và cấu hình trước khi rời |

Golden, apple, Mega seed, Rain và Rush có cờ offered/granted/completed riêng; mở hoặc đóng panel không cấp lại quà. Người chơi làm trước thì ghi nhận sự kiện, không bắt làm lại. Bỏ hướng dẫn chỉ ẩn chỉ dẫn; shop/journal vẫn phục hồi được quyền còn thiếu. Kit gà dư được giữ, không đổi thành tiền ngầm. Mưa không reset crop progress.

T3 (20 món, 800 tiền) và Auto Planter (12 cycles, 400 tiền) vẫn hiện trong checklist giữa các bước dù không có popup riêng. Tối đa một mục tiêu chính và một nhánh phụ; lúc Rush ưu tiên thao tác tiếp hàng. First 30 tập trung Family và preview expansion. VIP/Export/Research theo sau Grand Opening; người tối ưu có thể đến sớm hơn, không ép ở phút 30 hay khóa bằng timer.

<a id="spec-7.14"></a>

### 7.14. Mô hình kinh tế tham chiếu V3

Chạy `node tools/economy/run.mjs sync` để sinh [ECONOMY_MODEL_REPORT](docs/economy/ECONOMY_MODEL_REPORT.md) và JSON kết quả từ config. `check` chạy lại để phát hiện drift. Test đối soát tiền và mỗi SKU tại mọi bước một giây, kiểm kho nhỏ/pending và các catalog lỗi.

Controller chủ động thao tác tức thì, không tính đi bộ/đọc UI/sai thao tác. Có các nhánh có/không Rush, kho nhỏ, không mua tool và đầu tư Store Level sớm. Các nhánh Store Level dùng đúng giá và công thức công khai, không giảm giá để ép mốc. Đường không nâng throughput mở Grand Opening khoảng 47–55 phút; chiến lược throughput có thể nhanh hơn đáng kể. Mốc 45–90 phút chỉ là mục tiêu trải nghiệm người mới chưa được playtest, không khoảng thời gian đã chứng minh cho mọi chiến lược.

Model có seed/feed/đất/tool/recipe/retail/expansion/export cơ bản và ledger, nhưng không phải production event engine. Không dùng nó chứng minh exact offline RNG, IndexedDB, FPS, retention hoặc timing trung bình của người thật. Great Ranch/T9/Galaxy chưa được mô hình đầy đủ. Báo cáo và known issues phải nêu các giới hạn này. Trace V2 21.944 coin và Research phút 30 đã bị thay thế, không còn là acceptance V3.

<a id="mfm-8"></a>

<a id="spec-8"></a>

## 8. Bản đồ, điều khiển, màn hình và hướng dẫn

Các kích thước, ngưỡng thao tác và cách bố trí trong chương này là quyết định triển khai web V3. Có thể tinh chỉnh sau khi chơi thử trên thiết bị thật; khi đổi phải sửa cùng dữ liệu layout và kịch bản nghiệm thu. Giá, lượng thưởng, thời lượng kinh tế và điều kiện mở khóa lấy duy nhất từ chương 5–7.

<a id="spec-8.1"></a>

### 8.1. Map IDs, lưới và tọa độ

Nguồn geometry là [WORLD_DESIGN](docs/design/WORLD_DESIGN.md) và [world-layout.v3.json](docs/design/world-layout.v3.json). Dùng 16 native pixel/tile, lưới chữ nhật orthographic; gốc trên trái, x sang phải, y xuống. Rectangles có biên phải/dưới loại trừ.

| Map/kind | Kích thước tile | Kích thước native pixel | Production grid |
|---|---|---|---|
| `farm_home` family | 64×56 | 1024×896 | Tập 12 ô ở r0..2/c0..3, ban đầu r0c0 |
| `farm_home` mixed/crop | 96×80 | 1536×1280 | 6×6, 36 ô |
| `ranch` | 96×80 | 1536×1280 | 6×6, 36 ô |
| `market` | 128×112 | 2048×1792 | Không production plot; retail/service zones riêng |

Grid sản xuất bắt đầu (8,16), mỗi footprint 6×6 tile, bước lặp 8 tile. Khoảng giữa dành đường đi; entity/cycle ID độc lập tọa độ. Cửa hàng Family nằm service lot (8,4,14,8); máy ở 12 bay 4×4 phía bắc. Market retail neo (8,16), kho (94,16,24,24), processing (94,44,24,24), export (94,76,24,20), parking (8,76,72,24). Không hardcode lại những rect này trong UI; đọc layout source.

Chỉ map đã mở được mount. Chuyển map có asset sẵn mục tiêu 200–400 ms, không reload trang hoặc reset sim. Mỗi map lưu camera/zoom/selection như view preference; notification trỏ entity ID và resolve placement hiện tại. Business Overview và panel từ xa giảm việc chuyển map lặp để tiếp hàng/chọn recipe.

<a id="spec-8.2"></a>

### 8.2. Footprint, collision và relocation

Crop/pen dùng một production plot. Máy/kho/retail dùng service bay, Mega và crane có khu riêng ngoài grid. Collider, visual bounds, sorting anchor và điểm đứng là những dữ liệu khác nhau. [World layout validator](tools/assets/README.md) kiểm bounds, overlap và reachability theo dữ liệu layout; sprites phải theo footprint đã chốt.

Family T1–T3 là sạp/cửa hàng mặt tiền mở, có forecourt và queue ngoài footprint nhỏ. Market T4+ có interior, kệ và checkout/lane theo blueprint. Ordinary shelf có collider 2×1 và visual bounds 2×2; checkout T2+ collider 2×2, queue dành trước mặt 2×4. T1 dùng counter nhỏ 2×1. Xem geometry nguồn cho orientation và cách tiếp cận, không tự biến toàn visual bounds thành collider.

Dời thường giữ ID/cycle/pending, kiểm destination hợp lệ. Cất thường chỉ khi trống và ngừng; expansion có protocol riêng, chuyển cả nguồn đang hoạt động. Grand Opening dời service entities; Great Ranch dời mọi deployed pen theo entity ID tới ranch row-major, giữ đất home và cấp ranch đủ sức chứa. Không nhầm PackBuilding với transaction chuyển business stage.

<a id="spec-8.3"></a>

### 8.3. Đi lại và tương tác từ xa

- Nhân vật đi 5 tile/giây ở tốc độ cơ bản; đây là tốc độ hình ảnh/đi lại, không phải hệ số sản xuất. Không bán nâng tốc độ đi để sửa nhịp kinh tế.
- Tìm đường 4 hướng trên lưới tile; không cắt góc xuyên collider. Nén các đoạn thẳng để vẽ chuyển động mượt.
- Click nền đi được: đặt đích đến và hủy đích cũ. Click đối tượng: chọn điểm đứng khả dụng gần nhất rồi xếp một ý định tương tác với ID đối tượng.
- Trong phạm vi 1.25 tile từ điểm thao tác và có đường nhìn không qua collider, thực hiện tương tác ngay.
- Nếu đang xa, hiển thị vòng đích và dòng nhỏ “Walking to the field”; khi tới, đọc lại trạng thái hiện tại trước khi gửi lệnh.
- Ý định tương tác lưu `targetId` và loại hành động, không lưu giá, sản lượng hoặc `cycleId` cũ làm kết quả mặc định. Nếu chu kỳ đã đổi, mở panel hoặc báo “Already harvested”.
- Tối đa một ý định di chuyển và một tương tác chờ. Click mới/WASD/Esc hủy ý định trước; không chạy hàng đợi 20 click mua/thu.
- Khi điểm đến bị chặn, tìm lại đường một lần sau thay đổi collider. Nếu vẫn không thể đến, dừng, giữ vị trí an toàn và hiện “No path to this location”.
- Mở bảng quản lý bằng HUD không cần nhân vật đi tới công trình. Các hành động quản lý như đổi recipe, chia hàng, xem research có thể làm từ bảng đó sau khi mở khóa.
- Tưới, thu và gieo trực tiếp dùng tương tác tại ruộng; công cụ tự động dùng command chuẩn mà không cần một nhân vật chạy đến từng ô.
- Khi cửa sổ mất focus hoặc mở input chữ, xóa trạng thái phím đang giữ để tránh nhân vật đi mãi.

<a id="spec-8.4"></a>

### 8.4. Quy tắc input chung

| Input desktop | Điều kiện | Hành động | Chặn xung đột |
|---|---|---|---|
| PC, WASD hoặc phím mũi tên | Không gõ input, không có modal chặn | Đi theo hướng đang giữ | Hủy click-to-move trước đó |
| PC, E | Có mục tiêu hợp lệ gần nhất | Mở/thu/tưới theo action chính hiển thị | Không chọn mục tiêu ở sau panel |
| PC, click trái | Pointer-up chưa vượt ngưỡng kéo | Đi hoặc chọn đối tượng | Chỉ một hành động trên một pointer sequence |
| PC, kéo nút giữa | Con trỏ ở world | Pan camera | Không đặt đích đi |
| PC, cuộn | Con trỏ ở world, không cuộn panel | Zoom quanh vị trí con trỏ | Ngăn trang web cuộn chỉ trong vùng world |
| PC, Esc | Có panel/preview/đích chờ | Đóng lớp gần nhất → hủy preview → hủy đi | Không đóng cả ứng dụng |
| PC, rê chuột trái | Di chuyển >8 CSS px từ điểm nhấn | Hủy click, chỉ kéo đối tượng trong mode cho phép | Không tự mua hay thu khi thả |
| PC, pointer capture | Khi kéo từ world | Theo dõi đến lúc thả | pointercancel, mất capture, blur hoặc resize hủy thao tác và xóa phím đang giữ |
| PC, hover hoặc focus | Mục có chi tiết | Mở tooltip bằng chuột hoặc phím | Không tự mua hay bán |
| PC, click nút hành động | Mục tiêu đang chọn | Thực hiện action hiện nhãn | Không xuyên vào world |
| PC, 1/2/3 | Map đã mở, ngoài input và modal | Đổi tab map tương ứng | Không đổi khi đang nhập số |
| Keyboard, Tab/Shift+Tab | Trong UI | Chuyển focus theo thứ tự đọc | World không ăn sự kiện khi đang focus nút |
| Keyboard, Enter/Space | Nút đang focus | Kích hoạt một lần | Key repeat không gửi lại giao dịch |

Chuyển CSS→world bằng ma trận camera ở pointer-up. Click trái đi tối đa 8 CSS px, sau khi hủy phải nhấn mới. Panel giữ ưu tiên cuộn. Resize giữ selection hợp lệ, cập nhật bounds và hit-test trước input kế tiếp.

<a id="spec-8.5"></a>

### 8.5. Camera và khả năng đọc

Camera transform dùng cùng world units cho render/hit-test; camera thuộc view preference per map. [PIXEL_ART_RULES](docs/design/PIXEL_ART_RULES.md) và [WORLD_DESIGN](docs/design/WORLD_DESIGN.md) sở hữu zoom stops, fit-map, snapping và viewport bounds. Không giữ dải zoom làm mờ từ bản demo nếu xung đột native pixel grid.

Pan tay tạm ngưng follow; nút Follow Player khôi phục follow. Nút Center Map trả về landmark của map đang xem, giữ zoom hợp lệ; nút Fit Map fit bounds ngoài HUD. Khi map đổi dùng camera/zoom đã lưu và clamp theo viewport mới. Notification không tự bay camera; nút View chuyển đúng map/entity khi người chơi chọn.

Hoạt cảnh Mega/expansion có Skip và trả camera hợp lệ sau cảnh. Thông số kinh tế đã commit trước animation. Mái/tán che nhân vật dùng occlusion của rendering spec; chân/outline và icon quan trọng vẫn rõ. Mega vượt mức hình ảnh tối đa giữ silhouette có cap, tăng nhãn record; không tự zoom đến mức không đọc farm.

Coin pop gộp theo cửa sổ và budget của [GAME_FEEL](docs/design/GAME_FEEL.md); HUD đọc state ngay. Asset/WebGL lỗi giữ state và mở đường recovery, không thay bằng farm trắng.

<a id="spec-8.6"></a>

### 8.6. Khung giao diện và trạng thái chung

UI là HTML/CSS trên world renderer. Một `UIStore` chỉ giữ panel mở, tab, bộ lọc, preview và pending command; state kinh tế nằm trong simulation. Query DTO chứa revision để UI biết dữ liệu hiển thị đã cũ.

| Vùng | Desktop rộng từ 1280 CSS px | Cửa sổ desktop thu gọn dưới 1280 CSS px |
|---|---|---|
| HUD trên | Tiền, RP, mục tiêu, trạng thái lưu | Hai dòng tối đa; tiền và RP không bị cắt chữ số quan trọng |
| Thanh chức năng | Cạnh dưới hoặc trái, icon kèm nhãn | Farm, Inventory, Build, More với focus rõ |
| Panel đối tượng | Cột phải 384 px | Cột phải ≤40% chiều rộng, cuộn bên trong |
| Panel quản lý lớn | Modal tối đa 960×720 px | Theo cửa sổ, giữ header và action, cuộn nội dung |
| Mục tiêu ghim | Góc trên trái, một mục tiêu chính | Một thẻ gọn, click hoặc Enter mở nhật ký |
| Thông báo | Tối đa ba toast góc ngoài đường đi | Một toast phía trên thanh dưới; hàng đợi gộp |
| Thanh chọn số lượng | Cùng hàng input và tổng tiền | Nút 1/10/100/Max và input riêng, không tràn ngang |
| Mép cửa sổ | Padding 16 px | Giữ focus ring và nút đóng trong viewport |

- Mục tiêu kích thước vùng click là ít nhất 44×44 CSS px; nút nhỏ về hình ảnh vẫn có hit area đủ lớn.
- Font nội dung tối thiểu 14 CSS px. Font pixel chỉ cho tiêu đề và số ngắn nếu vẫn đọc rõ tiếng Anh.
- Không yêu cầu hover để biết giá, điều kiện, tỷ lệ mutation hoặc cách sửa lỗi. Tooltip phải mở được bằng focus/click.
- Một modal chính tại một thời điểm. Mở chi tiết từ modal dùng đường quay lại trong cùng khung, không chồng ba lớp panel.
- Dialog xác nhận khóa focus vào các điều khiển của nó; đóng xong trả focus về nút đã mở. Nền không nhận phím di chuyển khi dialog hoạt động.
- Panel quản lý không tự dừng kinh tế. Những giá trị có thể đổi được cập nhật từ query; giao dịch vẫn kiểm tra lại lúc người chơi xác nhận.
- Chỉ rõ khi “Saving”, “Saved”, “Save failed” và “Read-only tab”; không dùng cùng một biểu tượng cho bốn trạng thái.
- Pending command khóa đúng nút đang xử lý, không làm toàn bộ game mất phản hồi. Có spinner sau 150 ms; lỗi giữ panel và lựa chọn để sửa.
- Nếu `STALE_STATE`, làm mới preview và hiện phần thay đổi; không tự mua bằng giá/số lượng khác mà chưa cho người chơi thấy.
- Mở game lần đầu hoặc sau migration không hiện cùng lúc tutorial, offline report, festival và patch notes. Thứ tự ưu tiên: lỗi lưu → khôi phục/cần lựa chọn bắt buộc → offline report → mục tiêu tutorial → thông báo thường.

<a id="spec-8.7"></a>

### 8.7. Hiển thị số lớn và giá trị dự đoán

- Số lượng gửi command là chuỗi chữ số thập phân; input dùng dạng text với bàn phím số, không qua `parseFloat` hoặc một input làm tròn số lớn.
- Màn hình gọn dùng K/M/B/T rồi ký pháp khoa học khi cần. Nhấn vào số hiển thị giá trị nguyên đầy đủ, có nút sao chép.
- Hai giá trị rút gọn bằng nhau nhưng khác ở phần bị ẩn vẫn được so sánh chính xác. Nút “Affordable” dựa vào query boolean, không so chuỗi “1.2M”.
- Nhãn lượng hàng phân biệt “Trong kho”, “Available”, “On the shelf”, “Reserved for orders”, “Protected items” và “Pending collection”. Không cộng các tập đã giao nhau.
- ETA được gắn nhãn “Estimate”; hiện giả định tỷ lệ chia, công suất và nguồn còn bật. ETA bằng 0 khi đã đủ; không có nguồn thì “Cannot complete yet” kèm nguyên nhân.
- Khi sản lượng vượt phần hiển thị, dùng cùng một icon bó hàng với số lượng; không đẻ thêm một sprite cho mỗi món.
- Preview nâng cấp tách “Capacity increase” và “Projected revenue increase”. Nếu quầy đang nghẽn, không hứa doanh thu tăng theo phần trăm ruộng.

<a id="spec-8.8"></a>

### 8.8. HUD và bảng mục tiêu

HUD thường trực hiển thị tiền, RP sau khi mở, tier cửa hàng, một mục tiêu chính, nút kho và chỉ báo lưu. Khi chưa mở RP, dành chỗ cho tiền; không vẽ 20 tài nguyên bị khóa.

| Thành phần | Nội dung | Thao tác | Trường hợp đặc biệt |
|---|---|---|---|
| Tiền | Số dư hiện tại | Mở phân tích thu/chi gần đây | Tiền tăng do quà có nhãn khác doanh thu |
| RP | Số dư và icon Research | Mở Research nếu đã mở | Trước chuyến đầu chỉ hiện ở phần thưởng xem trước |
| Mục tiêu chính | Tên việc, tiến độ, nút đến | Chọn đúng đối tượng hoặc mở đúng panel | Hoàn thành trước thì tự ghi nhận, không ép làm lại |
| Cảnh báo điểm nghẽn | Một vấn đề ưu tiên | Mở panel có cách khắc phục | Không đẩy lỗi lưu ra khỏi vị trí ưu tiên |
| Sự kiện | Icon, còn bao lâu | Xem điều kiện và giá thực | Có tối đa hai biểu tượng gọn, phần còn lại trong lịch |
| Lưu | Đã lưu/đang lưu/lỗi | Mở dữ liệu & sao lưu | Lỗi tồn tại thì không tự biến mất sau toast |

Không cho thông báo “Upgrade now!” che thao tác thu lứa đầu. Sau một lần thất bại do thiếu tiền, thông tin thiếu được đặt tại nút mua thay vì lặp toast mỗi lần query chạy.

<a id="spec-8.9"></a>

### 8.9. Panel ruộng và cây lâu năm

- Header: tên ô, giống hiện tại, level, biểu tượng tự động hóa đang bật. Có nút đổi tên ô tùy chọn, không dùng tên này làm ID.
- `Empty`: nút Gieo; danh sách giống đủ điều kiện; số hạt và chi phí mua thiếu được hiện riêng. Gieo không âm thầm mua hạt nếu auto-buy chưa bật.
- `Growing`: tiến độ, thời gian còn lại, sản lượng dự kiến và nút Tưới nếu còn quyền tưới. Phân biệt thời gian nền với phần giảm nhờ tưới.
- `Ready`: nút Thu toàn ruộng; preview “N items, possibly including a special sample”. Không tiết lộ RNG chưa chốt bằng mở/đóng panel.
- `OutputBlocked`: vụ đã thu và đã chốt Lucky, nhưng một phần hàng nằm ở `field.pendingOutput`; hiện lượng chờ, chỗ kho và nút mở kho/quầy. Không roll lại khi nhận phần còn lại và không bắt đầu vụ mới trước khi pending về 0.
- Cây lâu năm: thêm nhãn “Regrows without replanting”. Đổi giống cần xác nhận hủy cây hiện tại và hiển thị chính xác cái mất theo luật chương 6.
- Nút nâng ruộng hiển thị level sau mua, số lượng/vụ, thời gian/vụ, tổng giá và tác động dự báo; dùng query chung với bảng upgrade.
- Tắt Auto Planter không làm mất hạt đã chi cho vụ đang lớn. Tắt Harvester giữ cây ở trạng thái chín vào cuối vụ.
- Khi một món được tách thành mẫu, kết quả thu hiển thị “3 standard + 1 Golden”, không hiển thị “4 standard + 1 Golden” nếu tổng gốc là 4.
- Lệnh thu nhiều bằng công cụ gửi danh sách mục tiêu hợp lệ; UI nhận kết quả từng ô và ghi rõ ô nào chưa thu được.

<a id="spec-8.10"></a>

### 8.10. Kho, đồ khóa và hàng chờ nhận

Các tab chính: **Hàng thường / Mẫu vật / Nguyên liệu / Hạt & công cụ / Công trình đã cất / Chờ nhận**. Tab là bộ lọc trên các vị trí dữ liệu thực, không tạo bản sao món hàng.

| Trạng thái hoặc vùng | Nội dung bắt buộc | Hành động cho phép |
|---|---|---|
| Kho trống | “Harvest to get stock”, nút về ruộng gần chín | Xem giống, xem sức chứa |
| Hàng thường | Icon, tên, qty có thể dùng, giá cơ bản | Đưa lên kệ, giữ cho máy, cấp cho đơn |
| Hàng đã giữ | Số lượng, máy/đơn sử dụng, trạng thái | Mở đối tượng đích; không bán trực tiếp |
| Mẫu vật khóa | Size, mutation, cân nặng, nguồn, icon khóa | Xem, trưng bày, chủ động mở khóa |
| Gần đầy | Lượng dùng/tổng, ETA đầy nếu tính được | Bán/bổ sung kệ/nâng kho |
| Đầy | Nguồn đang dừng, vị trí chờ đầu ra | Mở cảnh báo điểm nghẽn, giải phóng chỗ |
| Chờ nhận | Lý do: hủy đơn/hoàn hàng/đầu ra đang chờ | Nhận phần vừa chỗ hoặc tất cả nếu đủ |
| Công trình đã cất | Loại, level, ID, cấu hình giữ, không hoạt động | Xây trở lại vào ô trống; không hiện nút mua lại |
| Không có kết quả lọc | Bộ lọc đang áp dụng | Xóa bộ lọc; không báo “You lost stock” |

Chọn nhiều SKU thường có preview tổng số lượng và sức chứa kệ. Nếu chỉ một phần vừa, nút nói “Move N items”; không hiển thị “All” khi thực tế chỉ chuyển được một phần. Đồ khóa và đồ trưng bày không được chọn mặc định trong thao tác hàng loạt.

<a id="spec-8.11"></a>

### 8.11. Quầy hàng, kệ và bảng quản lý cửa hàng

- Header: tier, tên cửa hàng, lượng trên kệ/tổng sức chứa, tốc độ bán hiện tại và doanh thu/phút đo theo cửa sổ gần đây.
- Tab Kệ: hàng theo SKU; qty trên kệ; qty sẵn trong kho; giá lúc này; biểu tượng nhu cầu và thời điểm hết buff.
- Tab Nâng cấp: tier kế tiếp và các nhánh Store Level; không gộp tier ngoại hình với cấp công suất thành một con số khó hiểu.
- Tab Tự động: Auto Stocker bật/tắt; ưu tiên SKU; mức giữ kho; chỉ những tính năng đã mở mới được chỉnh.
- Tab Phân tích: sản xuất/phút, tiêu thụ cho máy, xuất khẩu, bán lẻ, lượng tồn thay đổi; mỗi dòng có cùng đơn vị/phút.
- Nút “Quick restock” chuyển hàng thường theo chính sách ưu tiên hiện tại, giới hạn sức chứa; không lấy hàng dành cho máy, hợp đồng, hoặc mẫu được bảo vệ.
- Kệ trống có biểu tượng rỗng, biển “Restock needed” và nút lấy từ kho. Nếu kho cũng trống, dẫn tới ruộng gần chín hoặc nguồn ngừng.
- NPC lấy hàng chỉ là minh họa. Biên lai kinh tế quyết định kệ vơi, số tiền và tiến độ tutorial.
- Biên lai mở rộng gồm SKU, lượng, giá cơ bản, hệ số áp dụng, tiền nhận; tách nhu cầu thị trường khỏi combo Rush.
- Sau Rush hiện đúng một báo cáo: món bán, doanh thu, thời gian kệ trống, phần chưa bán và một gợi ý. Đóng báo cáo không cộng tiền lần nữa.
- Nếu nâng cấp không làm tăng throughput vì nghẽn khác, hiện nhãn “Low stock” hoặc “Checkout bottleneck” bên cạnh preview.

<a id="spec-8.12"></a>

### 8.12. Xây dựng, nâng cấp và cửa hàng mua vật tư

- Danh mục xây dựng chia Ruộng/Vườn, Chuồng, Máy, Kho phụ, Trang trí; mỗi thẻ có footprint, giá, nguồn đầu ra và điều kiện mở.
- Công trình chưa triển khai trong phase không có thẻ mua hoạt động. Tính năng đã triển khai nhưng chưa mở có điều kiện cụ thể, không dùng “Coming soon” để che một luồng thiếu.
- Mua đất mở preview ô mới và giá theo số ô đang sở hữu. Nếu một thao tác khác đã mở đất, giá được tính lại trước xác nhận.
- Panel upgrade dùng cùng hàng điều khiển **1 / 10 / 100 / Tối đa**. Tổng giá phải bằng tổng các cấp liên tiếp, không lấy giá cấp đầu nhân số cấp.
- “Max” hiển thị số cấp và tiền còn lại trước khi mua. Nếu không mua được một cấp, nút bị khóa và hiển thị số tiền thiếu.
- Seed Shop có tab Giống cơ bản luôn còn, Danh sách luân phiên và Quà hướng dẫn. Thẻ ưu đãi ghi giá, lượng còn theo giống và thời gian đổi kỳ, mã kỳ chỉ hiện khi debug. Hết ưu đãi thì khóa mua ở thẻ này và cho mở danh mục giá chuẩn riêng.
- Mua sát lúc đổi kỳ nếu offer cũ hết hạn phải làm mới thẻ và hỏi chọn lại; không tự chuyển sang món mới ở cùng vị trí.
- Equipment Shop giải thích từng công cụ tác động việc nào, cần đầu vào gì, bật ở đâu; công cụ mua xong có nút “Settings”.
- Animal Shop hiển thị loài, sản phẩm, chu kỳ, thức ăn và chuồng cần dùng. Có nút mua thức ăn chuẩn ngay cả khi chưa mở nguồn tự sản xuất tương ứng.
- Mua/vật tư dùng confirmation gọn khi tổng giá đáng kể hoặc vật phẩm quý; các lần mua hạt thường dùng một click với tổng giá rõ trước nút.
- Giá không tăng theo tiền đang có. UI không tự tính thuật toán giá riêng từ rank hoặc số dư.
- Panel công trình có nút Cất trong menu quản lý. Nếu đang hoạt động, nút giải thích cần dừng/thu/nhận hết output trước; không tự hủy vụ hoặc mẻ để cất cho tiện.
- Khi xây từ depot, header ghi “Rebuild for free”, giữ level trước đó và cho xem vị trí mới; sau đặt hiện lời nhắc bật automation nếu muốn tiếp tục chạy.

<a id="spec-8.13"></a>

### 8.13. Máy chế biến và chuồng vật nuôi

| Trạng thái | Dòng chính | Thanh phụ | Hành động tiếp theo |
|---|---|---|---|
| Chưa chọn công thức | “Choose a product” | Các recipe đã mở | Chọn recipe và xem input/output |
| Có thể chạy | “Ready for N batches” | Nguyên liệu sẽ tiêu, đầu ra sẽ có | Bắt đầu/bật tự động |
| Đang chạy | Recipe, số mẻ, thời gian còn | Đầu vào đã dùng, đầu ra dự kiến | Xem/nâng cấp/dời; không hoàn tiền giả |
| Thiếu nguyên liệu | “You need 2 more apples.” | Nguồn có thể bổ sung | Về ruộng/mở kho/đổi recipe kế tiếp |
| Đầu ra kẹt | “N items waiting for space” | Kho còn/tổng | Chuyển hàng hoặc nâng kho |
| Thiếu thức ăn | “Pen paused” | Loại thức ăn, số chu kỳ hỗ trợ | Mua/nạp thức ăn |
| Tắt tự động | “Automatic restart off” | Mẻ hiện tại vẫn hoàn tất nếu đã bắt đầu | Bật lại hoặc chọn thao tác tay |

Máy có hai vùng tách biệt “Current batch” và “Next recipe”. Đổi recipe khi máy đang chạy chỉ đổi mẻ tiếp; muốn thêm hủy mẻ phải thiết kế riêng, không tự hoàn nguyên đầu vào. Chuồng không hiển thị thú chết/đói sắp chết: thiếu thức ăn chỉ dừng sản xuất. Đổi số lượng mẻ song song luôn preview tổng nguyên liệu, không hứa cấp máy cao tự sinh đầu vào.

<a id="spec-8.14"></a>

### 8.14. Mega Crop và bộ sưu tập

- Bệ trống: nút gieo, giống Mega được phép, chi phí và thời gian cơ bản tới ngưỡng cẩu; quà đầu tiên là entitlement đã lưu.
- Đang lớn: cân hiện tại, kỷ lục, ngưỡng cẩu, buff tưới, nguồn dinh dưỡng đã dùng. Nút tưới nói rõ thời gian tác dụng và cooldown.
- Bón/cho hấp thụ: danh sách hàng thường có thể dùng, số lượng, lợi ích dự kiến và tổng hàng bị tiêu. Không chọn sẵn mẫu quý, đồ khóa, hàng trên kệ hoặc hàng đang giữ.
- Đủ nhổ: hai nút “Call crane” và “Keep growing”. Không tự nhổ chỉ vì đã tới ngưỡng hoặc người chơi offline.
- Sau `HarvestMega` thành công, mở hoạt cảnh rồi `ResolveMega`. Nếu bỏ qua hoạt cảnh, cùng một màn lựa chọn bán hoặc lưu mẫu xuất hiện.
- Lựa chọn đang chờ được ghim trong HUD sau reload. Không cho gieo cây thứ hai để bỏ qua trạng thái này.
- Giá bán xem trước được ghi theo snapshot thu hoạch. Chọn bán xong mẫu biến mất khỏi nơi sở hữu; chọn trưng bày giữ một ID, không tạo bản sao phần thưởng.
- Collection Index có tab Giống / Size / Mutation / Kỷ lục / Trưng bày. Ô chưa sở hữu hiện bóng và điều kiện nguồn, không tiết lộ thông tin sai về xác suất.
- Thẻ mẫu: icon, giống, size, mutation, trọng lượng, vụ nguồn, ngày nhận, giá cơ bản/giá bán xem trước, trạng thái khóa và vị trí hiện tại.
- So sánh mẫu mới với kỷ lục cũ dùng cùng đơn vị và quy tắc so sánh; không gắn “Record” chỉ vì sprite to hơn.
- Bán mẫu được bảo vệ cần mở khóa chủ động rồi xác nhận bán mẫu cụ thể. Bán hàng loạt không được gom vào một nút “Sell all” mơ hồ.
- Khi cất khỏi showcase, xóa tham chiếu trưng bày; mẫu quay về vị trí hợp lệ theo state. Không cộng một món mới vào tổng hàng.
- Bộ sưu tập lớn dùng phân trang/virtual list; giữ vị trí cuộn khi quay từ chi tiết, không dựng hàng nghìn card cùng lúc.
- Lô mẫu hiếm gộp offline hiển thị giống/size/mutation, tổng số món, khoảng cân đã ghi và mẫu tốt nhất còn giữ. Không có nút “Open batch” dựng lại cân nặng từng món chưa được lưu.
- Bán một phần lô gộp dùng qty chính xác; trưng bày chỉ chọn mẫu tốt nhất có bản ghi chính xác hoặc mẫu được đặt tên. Giá không tự nhân thêm cân nặng ngoài công thức size/mutation/Double Money ở chương 6.

<a id="spec-8.15"></a>

### 8.15. VIP và các đề nghị mua đặc biệt

- Khi quyền hướng dẫn đã mở mà thiếu hàng, gợi ý “Keep at least 2 identical items in storage or on the same shelf.” kèm lối mở kho. Chưa hiện đồng hồ hoặc nút giao. Thẻ VIP khi phát có tên khách hư cấu, SKU, số lượng, giá đề nghị, giá cơ bản và giá quầy để so, thời hạn và nút nhận/từ chối.
- Mở preview với nguồn đủ lượng, ưu tiên kho thường. Người chơi có thể chọn riêng kệ hợp lệ nếu offer cho phép. Hiện rõ location và qty trước khi xác nhận. Không tự đổi nguồn, rút đồ khóa hoặc lấy đồ đang giữ.
- Đề nghị hướng dẫn chỉ dùng hàng thường. Nếu một đề nghị đặc biệt khác yêu cầu mẫu, người chơi phải chọn mẫu cụ thể. Không tự chọn mẫu trưng bày.
- Hết hạn trong khi panel đang mở chuyển sang thẻ hết hạn; chấp nhận cũ trả `EXPIRED_OFFER`, không cấp tiền và không lấy hàng.
- Khách đặc biệt không cướp focus hoặc đứng chặn điểm tương tác. Có thể bỏ qua và tiếp tục loop chính.
- Nút từ chối không làm giảm progression và không cắt nguồn hàng cơ bản. Lưu kết quả đã xử lý để reload không phục hồi cùng offer.

<a id="spec-8.16"></a>

### 8.16. Export: từ chọn đơn đến lặp tự động

Panel có bốn tab **Đơn có sẵn / Đơn đang chạy / Tuyến / Tự giao**. Header luôn hiện tuyến đang chọn và số chỗ đơn hoạt động; tab Research có lối tắt sau chuyến đầu.

| Màn/trạng thái | Dữ liệu bắt buộc | Điều khiển | Lỗi/ngoại lệ phải xử lý |
|---|---|---|---|
| Chưa mở bến | Tier hiện tại, số SKU đã bán, điều kiện còn thiếu | Mở cửa hàng hoặc nguồn SKU còn thiếu | Không chỉ ghi “Reach a higher level” |
| Danh sách ba offer | SKU, lượng, tiền, RP, loại, ETA, thời hạn nếu có | Chọn xem chi tiết, nhận một đơn | Offer thay đổi phải làm mới snapshot trước nhận |
| Xem trước nhận | Lượng cần, lượng có thể dùng, tỷ lệ chia, các nguồn | Nhận đơn, quay lại | Không lấy hàng khi chỉ xem preview |
| Active | Mỗi SKU đã giữ/cần, ETA từng dòng và cả đơn | 0/25/50/75/100%, nạp hàng có sẵn, hủy | Hàng đang trong recipe không được tính hai lần |
| Không có nguồn | Dòng đỏ tên nguyên nhân cụ thể | Bật nguồn/đổi recipe/tăng tỷ lệ | ETA là “No supply”, không là 999 năm |
| Ready | Tất cả dòng đủ, tiền/RP chốt | Giao; hủy trước giao | Không thay giá theo demand lúc bấm |
| Ready, xe chưa về | “Order ready. The vehicle returns in {time}.” | Xem hàng; hủy nếu muốn | Giao bị khóa tới mốc vehicle availability |
| Delivering UI | Receipt đã ghi; hoạt cảnh đại diện | Bỏ qua | Lưu lỗi trước receipt thì giữ đơn Ready |
| Delivered | Tiền/RP đã nhận, tuyến tiến độ mới | Research, nhận tiếp | Đóng/mở báo cáo không trả thưởng thêm |
| Cancel preview | Hàng hoàn từng SKU, phần vào kho/chờ nhận | Xác nhận hủy hoặc quay lại | Không RP; không mất hàng nếu kho đầy |
| Hàng đợi | Tối đa ba đơn/mẫu theo luật | Đổi thứ tự, bỏ mục, bật lặp | Không nhận sự kiện và không đổi tuyến ngầm |

- Nút tỷ lệ chia là năm lựa chọn rõ; dưới chúng hiện “Export X/min · Y/min left for retail” theo nguồn hiện tại, kèm nguyên liệu đã giữ.
- Nạp hàng có sẵn vào đơn dùng lượng có thể dùng sau khóa/dự trữ; có preview. Chỉnh tỷ lệ không tự rút ngược hàng đã ký gửi.
- Khi đơn thiếu ít hơn phần được chia, UI cho thấy lượng dư trở về dòng bán lẻ/kho. Tổng hàng trước và sau phải giải thích được.
- Auto Dispatch mở sau đủ số chuyến trong chương 7; trước đó thẻ có tiến độ cụ thể. Khi đã mở, bật/tắt miễn phí, không đặt yêu cầu Research khác để khóa lại.
- Thiết lập lặp nói rõ “Repeat on this route. Each shipment gets a new ID.”. Nếu nguồn không còn khả dụng, giữ trạng thái và lý do dừng, không đổi sang đơn khó hơn.
- Màn Tuyến hiển thị năm chuyến và đơn mốc riêng; không cộng một chuyến thường vừa đủ năm thành đơn mốc nếu chưa giao đúng hợp đồng đó.
- Sau tuyến 10, nút Galaxy hiện bậc, hệ số khối lượng, RP và ETA dự kiến; vẫn có đường quay về tuyến thấp hơn.
- Thời gian quay đầu xe là quyết định `WEB_BALANCE_V3`: tutorial đầu 0, Express 60 giây, Standard/đơn mốc 180 giây, Bulk 600 giây trên đồng hồ sản xuất. Tiền/RP vẫn trả ngay khi Dispatch thành công; có thể nhận và gom đơn kế tiếp trong lúc xe quay đầu.
- ETA giao được là thời điểm muộn hơn giữa đủ hàng và xe sẵn sàng. Countdown xe được đổi sang thời gian thực theo hiệu suất đang áp dụng; không ghi “60 seconds in real time” cho khoảng offline đang chạy 70%.

<a id="spec-8.17"></a>

### 8.17. Research, mastery, rank và kế hoạch trước khi rời game

- Research ba cột khi rộng, ba tab khi thu gọn. Mỗi node có level, hiệu ứng hiện tại, hiệu ứng sau mua, giá RP và điều kiện.
- Node chạm trần hiện “Maximum level reached” cùng lựa chọn công suất thay thế theo chương 7. Không tiếp tục thu RP cho level không có hiệu ứng.
- Preview không nói “Increase income by 5%” nếu node chỉ tăng sản lượng. Hiển thị đúng chỉ số và cảnh báo nghẽn đang có.
- Mua research cập nhật ví/RP/node trong cùng receipt; animation ánh sáng chỉ phản ánh kết quả đó.
- Mastery cho từng giống hiển thị tiến độ từ vụ hợp lệ, mốc đã mở và mốc tiếp. Bán/chia lô không tăng số vụ.
- Rank hiển thị doanh thu trọn đời riêng với tiền đang có. Tiêu tiền không làm thanh rank giảm.
- Kế hoạch trước khi rời game là panel tự chọn, không chặn đóng trang. Nó tóm tắt nguồn bật, hạt/thức ăn, kho, đơn lặp và điểm dừng sớm nhất.
- Panel cho xem kết quả dự đoán ở 1/4/8 giờ theo cùng mô phỏng query; ghi rõ là dự đoán, không cộng thưởng trước.
- Nếu không có Harvester, panel nói “Stops when the crop is ripe”. Nếu tự mua giống tắt/hết ngân sách, hiện số chu kỳ còn đủ.
- Nút sửa đưa tới đúng cấu hình, sau đó quay lại panel với dự báo mới. Không tự bật một công cụ hoặc tự chi tiền dưới danh nghĩa tối ưu.

<a id="spec-8.18"></a>

### 8.18. Báo cáo quay lại, lưu dữ liệu và cài đặt

| Màn | Nội dung chính | Nút chính | Quy tắc an toàn |
|---|---|---|---|
| Đang tính offline | Giờ vắng, đoạn đã tính, trạng thái tiến trình | Tạm dừng sau checkpoint; tiếp tục tính | Không cho thao tác kinh tế cho tới khi xử lý xong khoảng vắng |
| Báo cáo quay lại | Tiền ròng, chi phí giống/thức ăn, RP, chuyến, sản lượng, mẫu nổi bật, thời gian ngừng | Tiếp tục; sửa điểm nghẽn | Đóng chỉ ẩn; thưởng đã commit trước khi mở |
| Tiếp tục | Tên farm, thời gian lưu, build/schema nếu cần | Tiếp tục | Không chọn backup âm thầm thay current hợp lệ |
| Xuất save | Tên file, ngày lưu, phiên bản | Tải JSON | Không gửi save lên dịch vụ khác |
| Nhập save preview | Farm, tiền, thời gian, version, cảnh báo ghi đè | Xác nhận nhập hoặc hủy | Parse/validate trước; backup bản cũ; không merge hai ví |
| Khôi phục backup | Mốc backup và dữ liệu chính | Khôi phục có xác nhận | Giữ bản lỗi để xuất phục vụ sửa |
| Lỗi lưu | Nguyên nhân đọc được, lần lưu thành công cuối | Thử lại, xuất bản đang có | Không báo “Saved” nếu write thất bại |
| Tab chỉ xem | Farm hiện tại và quyền ghi đang ở tab khác | Đọc lại, yêu cầu nhận quyền khi hợp lệ | Các nút mua/claim/giao bị khóa |
| Farm mới/reset | Việc sẽ mất, lựa chọn xuất save | Xuất trước; xác nhận reset | Không gán reset cho một lần bấm nhầm ở HUD |

Cài đặt gồm nhạc/SFX/ambience riêng, tổng âm lượng, chất lượng, giảm chuyển động, tắt nháy, hiện số đầy đủ/rút gọn, cách điều khiển, tiếng Anh cố định (en-US, không có bộ chọn ngôn ngữ), tên farm và dữ liệu. Nút trợ giúp giải thích lưu trên trình duyệt này và cách chuyển máy bằng JSON. Không hứa cloud save hoặc máy chủ chạy 24/7.

<a id="spec-8.19"></a>

### 8.19. Bảng lỗi và lời nhắc cho người chơi

| Mã từ command | Câu hiển thị mặc định (English) | Cách xử lý UI |
|---|---|---|
| `STALE_STATE` | “Things have changed. Review the details before confirming.” | Refresh preview, giữ panel, yêu cầu bấm lại |
| `NOT_ENOUGH_MONEY` | “You need {amount} more coins.” | Highlight tổng giá và cách kiếm thông thường |
| `NOT_ENOUGH_ITEMS` | “Still needed: {qty} {item}.” | Link nguồn hoặc kho, không rút từ đồ khóa |
| `CAPACITY_FULL` | “There is not enough storage space.” | Hiện vị trí đầy và nút giải phóng/nâng kho |
| `LOCKED_ITEM` | “This item is protected.” | Mở chi tiết món, không tự mở khóa |
| `NOT_UNLOCKED` | “Complete {requirement} first.” | Link đúng mục tiêu còn thiếu |
| `INVALID_PLACEMENT` | “You cannot place that here. {reason}” | Giữ preview tại chỗ, tô vùng sai |
| `NOT_READY` | “Not ready yet. {remainingOrReason}” | Cập nhật trạng thái và action hiện tại |
| `TRANSPORT_BUSY` | “Order ready. The vehicle returns in {time}.” | Giữ đơn Ready, đếm tới mốc xe sẵn sàng |
| `ALREADY_APPLIED` | Không toast đỏ; hiển thị kết quả đã có | Dừng pending, không phát thưởng mới |
| `EXPIRED_OFFER` | “This offer has ended.” | Đổi sang danh sách hiện tại |
| `INVALID_PAYLOAD` | “That selection is invalid. Choose again.” | Giữ giá trị an toàn, ghi log kỹ thuật cục bộ |
| `READ_ONLY_TAB` | “This tab is read-only.” | Mở hướng dẫn nhận quyền ghi |
| `SAVE_FAILED` | “We could not save this change.” | Giữ receipt chưa thành công; hiện sao lưu/khôi phục |

Không đưa stack trace, IndexedDB transaction code hoặc tên nội bộ dài vào toast người chơi. Chi tiết kỹ thuật chỉ nằm trong màn hỗ trợ có nút sao chép và bản log người dùng chủ động xuất.

<a id="spec-8.20"></a>

### 8.20. Hướng dẫn theo hành động và đường phục hồi

`tutorial.completedFlags`, `grantReceipts` và trạng thái kinh tế là ba khái niệm riêng. Bỏ hướng dẫn chỉ ẩn lời nhắc; không xóa grant, không hoàn lại tiền và không khóa chức năng đã mở. Khi bước đã hoàn thành trước lúc được ghim, ghi nhận ngay từ state/event, không bắt làm lần hai.

| ID bước | Mục tiêu hiển thị (English) | Sự kiện hoàn thành | Hỗ trợ khi bị kẹt |
|---|---|---|---|
| `tut.sow_first` | Plant your first carrots | Vụ đầu được tạo thành công | Tô ruộng, hiện quyền gieo miễn phí một lần |
| `tut.first_harvest` | Harvest the ripe carrots | `Harvest` thành công trên vụ hợp lệ | Giữ nút Thu nổi ở ruộng; chỉ ETA nếu chưa chín |
| `tut.first_sale` | Stock the shelf and wait for your first sale | Biên lai bán lẻ đầu có qty>0 | Tô quầy, nút tiếp hàng; không coi thu hoạch là bán |
| `tut.buy_plot_3` | Unlock a second production plot | Số ô sản xuất sở hữu đạt ít nhất hai | Hiện giá 150 và tiến độ tiền từ nguồn thường; ID legacy giữ nguyên |
| `tut.lucky_sample` | Inspect your first Golden sample | Mẫu hướng dẫn đã được cấp một lần | Mở thẻ Khóa/Bán; không ép bán để đi tiếp |
| `tut.store_2` | Upgrade your stand to a Wooden Market Stall | Tier cửa hàng đạt ít nhất hai | Mở upgrade và số tiền còn thiếu |
| `tut.mega_sow` | Plant a Mega Crop | Mega cycle đầu được tạo | Dẫn tới bệ, giữ entitlement nếu chưa dùng |
| `tut.sprinkler` | Unlock automatic watering | Công cụ được mua/mở và thấy cấu hình | Hiện ô áp dụng, không đòi đứng nhìn đủ chu kỳ |
| `tut.apple_gift` | Claim the apple starter pack | Grant chung xe/shop được claim | Xe vắng thì cùng quà xuất hiện tại Seed Shop |
| `tut.rush_1` | Get ready for the Tourist Bus | Rush đầu kết thúc và báo cáo tồn tại | Nếu trước khi bắt đầu hết hàng thì giữ lượt |
| `tut.restaurant` | Deliver 8 carrots to the restaurant | Đơn riêng hoàn tất, kit chuồng và thức ăn cấp một lần | Không yêu cầu mở Export; chỉ hàng thường |
| `tut.mega_lift` | Call the crane and decide what to do with your first Mega Crop | Mega receipt có kết quả bán/trưng bày | Reload trở lại lựa chọn chờ, không gieo cây mới |
| `tut.juice_1` | Make and stock apple juice | Nước táo đầu được sản xuất; hướng dẫn bán tiếp nếu chưa bán | Ba táo hướng dẫn được giữ cho recipe; đã dùng thì trồng tiếp |
| `tut.weather_rain` | See how rain affects your farm | Đã thấy thẻ thời tiết sau khi sự kiện hợp lệ bắt đầu | Mưa hướng dẫn một lần nếu chưa gặp tự nhiên |
| `tut.harvester` | Set up automatic harvesting | Công cụ đã mở; một auto harvest hợp lệ được quan sát | Hiện công cụ tắt hoặc kho đầy nếu chưa tự thu |
| `tut.store_4` | Open the Town Supermarket | Tier cửa hàng đạt ít nhất bốn | Nêu tiền/điều kiện thiếu, không khóa bằng phút 20 |
| `tut.vip_1` | Review a VIP offer | Đã xem rồi nhận, từ chối hoặc hết hạn. Chưa xem mà hết hạn thì có thể gọi lại | Không bắt phải chấp nhận để mở bến |
| `tut.export_1` | Send your first export shipment | `DispatchOrder` tạo receipt hợp lệ | Dẫn tỷ lệ chia, nêu nguồn bị thiếu |
| `tut.research_1` | Buy your first research upgrade | `BuyResearch` thành công | Đưa ba lựa chọn đủ RP, giải thích hiệu ứng |

Thứ tự ghim dùng đường chính từ gieo → bán → đất → cửa hàng → dây chuyền → bến → nghiên cứu. Mega, Lucky, xe hàng, VIP và thời tiết là nhánh phụ; chỉ ghim một nhánh phụ khi nó có thể làm ngay và không giành chỗ mục tiêu chính. Nâng tier 3, Auto Planter và các bước cần cho dây chuyền vẫn có mục tiêu hệ thống dù không cần thêm một quà tutorial riêng.

Golden bảo đảm xét ở lần thu cà rốt hợp lệ đầu tiên sau khi đã mua ô sản xuất thứ hai; không dùng số lần thu cố định khiến nhiều ruộng làm lệch nhịp. Lượt Rush đầu có nút gọi khi đã bán và có hàng; gợi ý gọi sau tier 3 hoặc gói táo, không tự ép một mốc phút. Sau nước ép đầu, nếu chưa từng gặp mưa, nhánh thời tiết cho nút xem mưa hướng dẫn một lần.

<a id="spec-8.21"></a>

### 8.21. Quy tắc chống kẹt hướng dẫn

- Hết tiền, hết hạt và không còn tài sản/hàng/đầu ra có thể tạo thu nhập: query cứu trợ cho biết có đủ điều kiện hay không; nút nhận dùng grant chuẩn, không chạy vòng cấp tiền.
- Người chơi đem bán quà táo: giải thích giống lâu năm và đường trồng lại; không cấp lại ba táo bằng reload hoặc mở lại nhiệm vụ.
- Hết chỗ đặt chuồng: kit chờ trong kho công cụ, chưa tính là đã đặt. Ghim mục tiêu mua/dời ô hợp lệ; không tự ghi đè ruộng.
- Bỏ lỡ Mystery Truck: gói táo dùng cùng grant ID ở shop, không bị mất và không nhận hai nơi.
- Không mua quầy tier 3 trước Rush: vẫn cho xem Rush khi hợp lệ, báo công suất thật; tutorial không bịa doanh thu để bù.
- Rời game trong lúc Rush: tiếp tục theo đồng hồ/simulation đã lưu, báo cáo lúc quay lại; không tạo Rush thứ hai vì chưa thấy cutscene kết thúc.
- Giao đơn đầu trước khi panel Research được giới thiệu: RP và unlock đã có; mở lại chỉ hướng dẫn, không cấp thêm RP.
- Đã mở automation trước lời nhắc: kiểm tra bật/tắt và nguồn, không yêu cầu mua lại công cụ.
- Không phục vụ VIP hoặc không trưng bày Golden: không chặn Export; đó là lựa chọn của người chơi.
- Chọn bỏ hướng dẫn từ đầu: các điều kiện mở khóa vẫn đọc được trong Nhật ký; quyền quà thiết yếu còn hiển thị tại nguồn tương ứng.

<a id="mfm-9"></a>

<a id="spec-9"></a>

## 9. Mỹ thuật, âm thanh, sự kiện và quan sát

<a id="spec-9.1"></a>

### 9.1. Art direction đã chốt

[ART_DIRECTION](docs/design/ART_DIRECTION.md), [VISUAL_TARGET](docs/design/VISUAL_TARGET.md), [PIXEL_ART_RULES](docs/design/PIXEL_ART_RULES.md) và hai PNG thật trong references/approved là chuẩn về style. Asset nguyên bản, low-resolution pixel art có chủ đích, tile nền 16×16, nhân vật nhỏ, emerald/lime green, teal shadow, turquoise water, nắng/gỗ ấm và UI navy/ivory/gold.

Camera orthographic top-down, lưới ngang/dọc, thấy mái và mặt trước; không isometric diamond, perspective, painterly/vector, studs 3D hoặc pixel density tùy ý. Dùng nearest sampling, cluster và HEX ramp thống nhất. Light/shadow/water/bloom theo preset nhưng giữ pixel rõ; HTML UI nằm ngoài world post-processing.

Hai ảnh chỉ duyệt style, không quyết định plot count, layout, currency hoặc UI text. Ảnh đã được mở/xem không đồng nghĩa có sprite sheet/native grid đo được. Chưa render V3 và xem capture thì chưa có visual verification của game.

<a id="spec-9.2"></a>

### 9.2. Asset production và manifest

[ASSET_PIPELINE](docs/design/ASSET_PIPELINE.md), [ASSET_MANIFEST](docs/design/ASSET_MANIFEST.md), manifest JSON và validator quy định ID, source/export, native size, pivot, frame/state, collider/bounds, sorting, palette, shadow, atlas, license/origin, usage và approval.

Tạo asset riêng cho terrain/autotile, đường, nước/bờ, cây/cỏ, buildings, fixtures, crops, animals, characters, machines, vehicles, UI, lights và VFX. Không dùng một concept lớn làm toàn background rồi đặt nút trong suốt. Kiểm pixel grid, padding/extrusion, alpha, atlas và kích thước thật. Record PLANNED không phải asset file đã tồn tại; release gate cần byte/frame/dimension và nguồn gốc/approval hợp lệ.

[P16 Visual Vertical Slice](docs/design/VISUAL_VERTICAL_SLICE.md) phải được xem ảnh/chuyển động và review trước sản xuất hàng loạt. Thiếu asset bắt buộc là lỗi có hành động sửa; không âm thầm dùng rectangle, emoji, chữ hoặc texture nước phẳng ở preset yêu cầu shader.

<a id="spec-9.3"></a>

### 9.3. Layers, sorting và bounds

Pipeline pass, render target và layer order chính thức ở [RENDERING_ARCHITECTURE](docs/design/RENDERING_ARCHITECTURE.md). World gồm terrain, nước dưới cầu, ground/contact shadow, nhóm object theo chân, occlusion mái/tán, light/emissive, VFX/thời tiết, post có kiểm soát và world labels. HTML UI render riêng, không bị grade/bloom của world.

`sortY` lấy từ chân/sorting anchor, không đỉnh sprite. Footprint logical độc lập visual bounds và hit target. Bridge shadow chỉ tác động nước ở mask phù hợp; nhân vật trước xe vẫn ở đúng layer. Mọi bounds native transform qua camera thống nhất. Required rendering effects và Low fallback phải giữ cùng gameplay visibility/readability.

<a id="spec-9.4"></a>

### 9.4. Animation có hợp đồng trạng thái

| Animation | Số frame/thời lượng đề xuất | Kích hoạt | Được phép bỏ qua? |
|---|---|---|---|
| Nhân vật đi | 4 frame/hướng, 100–140 ms/frame | Vận tốc view khác 0 | Có, thay bằng pose nếu reduced |
| Tưới | 4–6 frame, tổng 450–650 ms | Receipt tưới hợp lệ | Có, buff không phụ thuộc frame cuối |
| Thu ruộng | 4–6 frame + bó hàng, 400–600 ms | Receipt Harvest | Có, inventory đã chốt |
| Khách mua | 3–4 pose, 600–1.000 ms | Biên lai bán đã có | Có, có thể gộp nhiều món trong một pose |
| Máy chạy | 2–6 frame lặp, 150–250 ms/frame | Máy đang có mẻ | Có, giữ icon running |
| Nâng tier | 600–900 ms | Upgrade receipt | Có, ngoại hình mới vẫn đổi |
| Xe đến/rời | 1.200–2.000 ms | Lịch/view event | Có, điểm đỗ không chiếm đường đi |
| Cẩu Mega | 4–7 giây, các đoạn state rõ | HarvestMega receipt | Luôn có nút Bỏ qua |
| Mẫu kỷ lục | 800–1.200 ms | Record mới đã ghi | Có, thay bằng thẻ tĩnh |
| Chuyển ngày đêm | Blend liên tục, không nháy | Trạng thái lịch | Có, preset thấp dùng màu tĩnh từng đoạn |

Không dùng “animation complete” để cấp tiền, sản phẩm, RP hay đặt cờ nhiệm vụ. Reload giữa animation được phép kết thúc phần hình ảnh và dựng state cuối đã có. Âm thanh không quyết định thời điểm giao dịch.

<a id="spec-9.5"></a>

### 9.5. Visual progression theo map và business

Family đổi từ sạp gỗ tới grocery nhỏ, chuỗi crop/animal/processor cùng đọc được. Grand Opening chuyển retail sang building riêng với kệ, lane, crew, parking và warehouse; khu sạp cũ thành plaza. Mixed Farm giữ địa hình quen, mở 36 ô dùng chung và automation. Great Ranch đưa động vật/pen đến đồng cỏ với barn/pond/silo, home chuyên crop.

Tier 7–9 tăng diện tích retail, department, checkout, warehouse và export center. Không chỉ tăng một con số hoặc chồng tầng trên một ô. Field/Factory/Animal levels và mastery có asset milestones, badge và silhouette hữu hạn; không tạo asset vô hạn hay một actor cho mỗi unit kinh tế. Bảng chín tier trong [SUPERMARKET_DESIGN](docs/gameplay/SUPERMARKET_DESIGN.md) nối visual assets, animation và lợi ích thật.

<a id="spec-9.6"></a>

### 9.6. Rendering và bốn graphics presets

[RENDERING_ARCHITECTURE](docs/design/RENDERING_ARCHITECTURE.md), [LIGHTING](docs/design/LIGHTING.md), [SHADOWS](docs/design/SHADOWS.md), [WATER_SHADER](docs/design/WATER_SHADER.md), [POST_PROCESSING](docs/design/POST_PROCESSING.md) định nghĩa implementation/assets/uniforms/order, chi phí, tần suất cập nhật, preset/fallback và cách kiểm từng effect.

[GRAPHICS_PRESETS](docs/design/GRAPHICS_PRESETS.md) chốt Low/Medium/High/Ultra về shadow, water, reflection, bloom, particle, light, animation, NPC, resolution và shader. Low dùng fallback được thiết kế rõ. High/Ultra không được tự bỏ pass bắt buộc; khi thiếu capability phải thông báo và cho chọn preset hỗ trợ.

Chỉ active map render/animate/VFX/audio/cosmetic pathfinding. Shared assets có reference count; map bundles lazy-load, prewarm có budget, inactive GPU resources được giải phóng; render texture/object pools hữu hạn, chunk/cull/batch và context recovery có test. [PERFORMANCE_BUDGET](docs/design/PERFORMANCE_BUDGET.md) là target chưa benchmark. Không xóa hiệu ứng bắt buộc để gọi một kết quả FPS là đạt.

<a id="spec-9.7"></a>

### 9.7. Âm thanh gốc và phân lớp âm lượng

Khi đến phase làm âm thanh, dùng Sound plugin `audiogen:generate-audio` mặc định cho nhạc và âm thanh gốc. Prompt mô tả cảm giác, nhịp, nhạc cụ và độ dài; không yêu cầu dựng lại giai điệu, hook hoặc đoạn nhạc có bản quyền. Không tải nhạc thương mại từ bên ngoài. Nguồn do người dùng cung cấp có thể được biên tập theo phạm vi được phép.

| Audio ID | Mục đích | Độ dài/loop dự kiến | Giới hạn phát |
|---|---|---|---|
| `music.farm_day` | Nền thư giãn ban ngày | Loop 60–120 giây | Một music voice |
| `music.market_rush` | Rush sôi động hơn | Loop 30–60 giây | Crossfade từ nền, không cộng hai track lớn |
| `music.farm_night` | Nền đêm dịu | Loop 60–120 giây | Cùng music bus |
| `ambience.field` | Gió/côn trùng nhẹ | Loop | Tối đa hai ambience voice |
| `ambience.rain` | Mưa | Loop | Fade theo cường độ view, không đổi buff |
| `ui.click` / `ui.error` | Phản hồi thao tác | <250 ms | Debounce, không phát mỗi frame |
| `farm.plant` / `farm.water` | Gieo/tưới | 200–600 ms | Theo receipt và khoảng cách |
| `farm.harvest` | Thu hoạch | 300–700 ms | Gộp nhiều ô, tối đa ba voice |
| `market.sale` | Khách thanh toán | 150–400 ms | Một âm/gộp 250 ms, không 250 âm/giây |
| `market.rush_arrive` | Xe khách tới | 1–2 giây | Một lần mỗi event receipt |
| `truck.arrive` | Xe Mystery tới | 1 giây | Không đè lên thông báo quan trọng |
| `machine.loop` | Máy đang chạy | Loop ngắn | Chỉ máy gần camera, tối đa ba voice |
| `export.dispatch` | Xe xuất đi | 1–2 giây | Một lần; offline nhiều chuyến phát một đại diện |
| `mega.crane` / `mega.record` | Cẩu/kỷ lục | 1–4 giây | Có setting giảm âm hiệu ứng |
| `research.unlock` | Nghiên cứu thành công | <1 giây | Sau durable receipt |

Mặc định tổng 70%, nhạc 35%, SFX 65%, ambience 30% là điểm bắt đầu để chỉnh nghe; lưu preference. Audio chỉ khởi động sau thao tác người dùng được trình duyệt chấp nhận. Khi tab ẩn thì dừng/fade âm, không phát lại hàng trăm tiếng khi trở về. Tắt âm không làm mất thông tin: sự kiện, lỗi, kỷ lục và giao hàng đều có nhãn/icon thay thế.

<a id="spec-9.8"></a>

### 9.8. Phân biệt ba loại phương tiện

| Phương tiện | Vai trò gameplay | Ngoại hình nhận diện | CTA trong UI | Kinh tế |
|---|---|---|---|---|
| Mystery Truck | Bán hàng cho người chơi | Xe có thùng hàng và biển giá | “View stock” | Tiền ra, vật tư vào; có grant đầu theo cờ |
| Tourist Bus | Chở khách mua tại quầy | Xe buýt có cửa bên và icon nhóm người | “Stock shelves/Call bus” | Chỉ tăng tiền khi bán được hàng thật |
| Export Vehicle | Chở đơn đã gom đi | Hàng niêm phong, icon tuyến | “View order/Deliver” | Trả phần thưởng của hợp đồng một lần |

Không tái dùng cùng một icon xe cho cả ba nguồn trên HUD. Xe đến không chiếm camera tự động. Nếu cả ba cùng hoạt động, ưu tiên khung tương tác người chơi đang mở; các xe còn lại xếp thông báo nhỏ, không nối ba cutscene.

<a id="spec-9.9"></a>

### 9.9. Thời tiết và lịch sự kiện

- Nguồn sự thật là scheduler ở chương 3/6 với hằng số lịch tại 9.14; view đọc `eventId`, trạng thái và thời gian còn lại. Chỉnh bộ lọc ngày đêm hoặc tắt mưa hình ảnh không được sửa lịch kinh tế.
- Thẻ thời tiết hiện tên, hiệu ứng cụ thể và thời gian còn. Chỉ nói “Frozen may appear” nếu config đang bật nguồn đó; không hứa mutation chắc chắn.
- Thời tiết bắt đầu/đổi không đóng panel đang chỉnh. Một toast gọn xuất hiện tối đa một lần mỗi event ID.
- Khi buff hết ở giữa vụ, tiến độ và mutation dùng luật snapshot/tích phân được chốt ở chương 3/6; UI diễn đạt đúng luật đó, không viết lời quảng cáo khác với simulation.
- Mưa hướng dẫn dùng event ID riêng, chỉ một lần, không đổi seed toàn bộ lịch tự nhiên. Nó không làm người chơi được nhận quà tutorial bằng cách chờ mưa thêm lần nữa.
- Mystery Truck 5 phút/90 giây dùng lịch riêng; khi Rush trùng xe, quà táo đầu có nguồn shop thay thế. Không kéo dài mọi món hàng thường chỉ vì người chơi đang bận.
- Black Friday hiển thị công suất thanh toán tăng trong thời gian còn lại; không tự nhân giá bán nếu event chỉ thay tốc độ.
- Night Market hiển thị các đề nghị mua mẫu, nguồn hàng người chơi chọn và giá; không tự bán mẫu đang khóa hoặc đang trưng bày.
- Harvest Festival là mục tiêu cá nhân theo năng lực đã snapshot khi nhận. Người chơi bấm đóng góp lượng hàng cụ thể; không tự trừ vào farm qua tick.
- Festival/đơn sự kiện có deadline rõ từ trước khi nhận. Hết hạn hoàn hàng đã giữ theo luồng hủy, không mất toàn bộ vì người chơi không mở tab.
- Bỏ lỡ sự kiện không khóa giống cốt lõi, máy cần cho recipe chính, Research hoặc tuyến bắt buộc. Phần thưởng thời vụ ưu tiên trang trí, danh hiệu hoặc nguồn thay thế có thể trở lại.
- Thông báo ngày/tuần cho biết thời điểm kỳ đổi theo giờ địa phương hiển thị, nhưng ID kỳ theo đồng hồ chuẩn trong chương 4; đổi timezone hiển thị không nhận lại thưởng.
- Lịch có tab “Active” và “Upcoming”; chỉ hiển thị dự báo đã được thiết kế để biết, không cho UI tự đọc RNG tương lai.
- Qua nhiều kỳ offline, báo cáo gộp kết quả có thật. Không mở hàng loạt popup cho từng trận mưa và mỗi lần xe đi ngang.

<a id="spec-9.10"></a>

### 9.10. Nhiệm vụ ngày, tuần và thành tích cá nhân

- Mỗi nhiệm vụ có ID kỳ, điều kiện, tiến độ, phần thưởng và trạng thái chưa nhận/đã nhận. UI không suy “claimed” từ việc ví tăng gần đó.
- Tiến độ thu/bán/giao lấy từ sự kiện hợp lệ; chuyển hàng kho↔kệ không tăng nhiệm vụ bán.
- Đổi ngày/tuần không xóa doanh thu trọn đời, Collection, mastery, rank, nghiên cứu hoặc kỷ lục tốt nhất.
- Bảng thành tích có nhãn “Your farm”; các cột là kỷ lục tuần, tuần trước và trọn đời, không có tên người chơi bịa để tạo cảm giác multiplayer.
- Thành tựu chưa đạt ghi điều kiện cụ thể; thành tựu bí mật chỉ giấu mô tả khi đó là lựa chọn thiết kế đã khai báo trong content.
- Nhận thưởng một lần dùng `ClaimGrant`; khi mạng local storage lỗi, giữ nút pending/error theo receipt, không phát hiệu ứng thành công giả.
- Nhiệm vụ không thể làm trong nội dung build hiện tại không được sinh. Nếu content thay đổi, migration phải có quy tắc thay/nới mục tiêu và giữ phần tiến độ hợp lệ.
- Mục tiêu chính tutorial luôn đứng trên nhiệm vụ ngày trong ưu tiên HUD cho tới khi người chơi hoàn tất hoặc bỏ hướng dẫn.

<a id="spec-9.11"></a>

### 9.11. Quan sát và số liệu dùng để chỉnh game

Số liệu mặc định nằm trên thiết bị của người chơi. Trong giai đoạn làm game, màn hỗ trợ cho xuất log JSON do người dùng chủ động chọn. Không đặt analytics bên ngoài hoặc yêu cầu đăng nhập để chơi bản single-player.

| Event cục bộ | Dữ liệu tối thiểu | Câu hỏi nó trả lời |
|---|---|---|
| `first_control_ready` | Build, save mới/cũ, thời điểm | Tính mốc bắt đầu phiên đúng |
| `first_harvest` / `first_sale` | Elapsed active time, SKU, qty | Loop đầu có đến đúng nhịp không |
| `plot_purchased` / `tier_upgraded` | Số ô/tier, chi phí, tiền còn | Có đủ tiền để thấy bước tiến không |
| `tutorial_step_completed` | Step ID, active elapsed, nguồn hoàn thành | Bước nào người chơi hiểu/chưa hiểu |
| `rush_finished` | Qty, revenue, emptyShelfMs, restockCount | Rush có tạo việc đáng làm không |
| `mega_resolved` | Cycle index, sale/showcase, weight, seedNextDelay | Có muốn tự lặp cây thứ hai không |
| `automation_state_changed` | Tool, bật/tắt, lý do thất bại nếu có | Công cụ mua xong có được dùng không |
| `machine_blocked` | Machine type, reason, duration | Thiếu nguồn hay UI không giải thích |
| `export_accepted` / `delivered` | Route/type, ETA lúc nhận, thời gian thật, RP | ETA và chỉ tiêu có hợp lý không |
| `research_purchased` | Node, level, RP cost | Người chơi có dùng điểm mới nhận không |
| `offline_summary` | Khoảng vắng, efficiency, income, blocked times | Farm có công việc rõ trước lúc rời không |
| `save_failure` / `recovery` | Error class, schema, build | Có rủi ro mất tiến độ cần ưu tiên không |

Không ghi tên thật, email, vị trí hoặc nội dung không liên quan. Bản log dùng các ID kỹ thuật và chỉ số trong game; bounded history theo chính sách lưu chương 4. Hộp xuất có preview loại dữ liệu để người dùng biết đang gửi gì nếu họ tự chia sẻ.

<a id="spec-9.12"></a>

### 9.12. Cách dùng số liệu để sửa balance

1. Đo phiên điều khiển thực tế riêng với thời gian mô phỏng. Người đã thoát không được tính là hoàn thành bước phút 30 chỉ vì game tiếp tục offline.
2. Nhịp đầu chậm: kiểm tra thời gian đi lại, khả năng nhìn nút và số lần người chơi chờ thiếu hàng trước khi đổi giá.
3. Rush kệ trống: tách thiếu công suất sản xuất, chưa biết tiếp kệ và giới hạn sức chứa; mỗi nguyên nhân cần chỉnh khác nhau.
4. Mega đầu được nhổ nhưng không gieo tiếp: kiểm tra giá gieo, lý do nuôi tiếp, đường đến bệ và sự rõ ràng của reward; không tự tăng tần suất popup.
5. Export không được nhận: phân biệt chưa đủ tier/SKU, chưa hiểu tỷ lệ chia và ETA quá dài. Không gọi tất cả là “người chơi thiếu động lực”.
6. Nâng cấp không tạo thu nhập: kiểm tra bottleneck query trước khi tăng mọi hệ số kinh tế.
7. Mỗi lần sửa tham số lưu `balanceVersion`, tham số trước/sau và fixture ảnh hưởng. Đo lại cùng kịch bản, không so hai save ở level khác nhau.
8. Một hoặc vài phiên nội bộ chỉ chứng minh luồng hoạt động và nhịp mẫu. Không suy giữ chân ngày1/ngày7 của cộng đồng từ một hồ sơ thử.

<a id="spec-9.13"></a>

### 9.13. Tài liệu kỹ thuật để triển khai UX

Đã đối chiếu tài liệu công khai ngày 29/12/2026. Đây là tài liệu nền cho API và khả năng truy cập, không phải bằng chứng game đã được triển khai hoặc kiểm định đạt chuẩn.

| Nguồn | Dùng cho | Phạm vi áp dụng |
|---|---|---|
| [MDN: Pointer events](https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events) | Sự kiện chuột, capture và hủy pointer | Triển khai bộ phân loại click/drag/wheel của chương 8 |
| [MDN: prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion) | Đọc lựa chọn giảm chuyển động từ hệ điều hành | Giá trị mặc định giảm motion; người chơi vẫn có setting rõ |
| [MDN: Web Audio API best practices](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Best_practices) | Khởi động audio, quyền kiểm soát của người dùng | Không giả định nhạc tự phát được trước thao tác đầu |
| [W3C: Target Size Enhanced](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html) | Mốc tham chiếu 44×44 CSS px | Dự án chọn mốc này cho các nút chính; không tự tuyên bố đạt toàn bộ WCAG |


<a id="spec-9.14"></a>

### 9.14. Lịch và mục tiêu định kỳ — các mặc định chốt của WEB_BALANCE_V3

Các hằng số dưới đây bổ sung phần lịch còn khái quát của GDD. Đây là thông số triển khai để đo ở P12–P14, chưa phải cân bằng đã playtest. Chỉ clock simulation quyết định hiệu lực; đổi chất lượng hình ảnh hoặc timezone hiển thị không đổi kỳ.

**A. Ngày đêm và thời tiết**

| Lịch | ID / offset theo UTC | Quy tắc cố định |
|---|---|---|
| Ngày đêm | `visualDayId=floor(utcMs/1200000)` | Chu kỳ 20 phút, chỉ ảnh hưởng ánh sáng |
| Các đoạn ngày đêm | Offset trong kỳ 0–1.200 s | 0–540: ngày; 540–600: hoàng hôn; 600–1.140: đêm; 1.140–1.200: bình minh |
| Thời tiết | `weatherPeriodId=floor(utcMs/720000)` | Một kỳ 12 phút; 9 phút đầu Clear, 3 phút cuối thời tiết đã roll |
| Roll thời tiết | Một lần theo save seed + weatherPeriodId | Dùng stream weather; không dùng RNG sprite/NPC |
| Mưa tutorial | `event.tut.rain`, chỉ một lần | 120 giây thực, không sửa seed hoặc kỳ mưa tự nhiên |

| Profile | Weight bps | Gate của build/tiến độ |
|---|---:|---|
| Rain | 4.000 | Weather system đã enabled |
| Snow | 1.800 | Profile đã enabled |
| Thunder | 1.300 | Profile đã enabled |
| Rainbow | 1.200 | Profile đã enabled |
| Meteor | 800 | Profile đã enabled |
| Aurora | 700 | Profile đã enabled; mutation chưa enabled chuyển weight về None theo 6.4 |
| Galaxy Storm | 200 | P11 và đã mở tuyến 8 tại đầu kỳ weather |
| **Tổng** | **10.000** | |

- Profile roll trúng nhưng chưa đủ gate chuyển thành Clear trong 3 phút cuối; không reroll hoặc phân bổ lại odds. Gate được snapshot tại đầu kỳ, không đổi giữa kỳ khi mở tuyến.
- Rain tăng tốc work của ruộng và Mega đúng ×1,2 trong đoạn có hiệu lực; không tăng tốc chuồng, máy hoặc checkout. Các weather khác không tăng tốc sản xuất trong 1.0.
- Mưa tutorial và mưa tự nhiên trùng nhau chỉ có một modifier ×1,2. Nếu tutorial đang chạy, profile thời tiết hiệu lực là Rain; sau đó trở lại lịch tự nhiên còn hiệu lực.
- Mutation dùng bảng 6.4 và ưu tiên profile đã nêu ở đó; Festival có thể đổi mutation profile trong khi modifier Rain ×1,2 vẫn hoạt động. UI hiển thị riêng hai tác dụng này.
- Không áp odds thời tiết hiện tại cho crop đã Ready hoặc cho tất cả vụ trong đêm. Offline chia khoảng tại offset 9 phút, 12 phút và các biên tutorial rain.

**B. Bốn sự kiện quảng trường luân phiên**

- `calendarPeriodId=floor(utcMs/900000)`. Mỗi kỳ 15 phút; offset `[0,300000)` là Active, 10 phút còn lại là nghỉ. Deadline là đầu kỳ +300.000 ms, không kéo dài theo lúc mở panel.
- `calendarPeriodId % 4`: 0 Black Friday, 1 Night Market, 2 Harvest Festival, 3 Bus Visit. Vì vậy mỗi loại trở lại sau 60 phút thực; Mystery Truck vẫn có lịch 5 phút/90 giây riêng.
- Event ID gồm loại + period ID. Một event không chạy lại vì lùi đồng hồ, đổi timezone, mở tab mới hoặc reload.

| Sự kiện | Tác dụng / giới hạn | Kết thúc kỳ |
|---|---|---|
| Black Friday | Checkout ×2; không nhân giá, demand hoặc sản lượng | Gỡ modifier ở đúng deadline |
| Night Market | Tối đa 3 offer mua sample đang sở hữu, mỗi offer 1 món, voluntary | Offer chưa bán hết hạn, không lấy hàng |
| Harvest Festival | Một mục tiêu raw crop cá nhân; góp từng phần bằng tay | Chưa đủ thì hoàn cargo; đủ trước deadline thì giữ quyền nhận thưởng |
| Bus Visit | Một nút nhận 1 rush_ticket miễn phí cho period này | Chưa bấm thì hết cơ hội kỳ đó; vé đã nhận giữ vô thời hạn |

- Các multiplier **sự kiện** của demand và checkout đều cap ×10 sau khi kết hợp: Rush ×10 cùng Black Friday ×2 vẫn cho checkout ×10. Cap không áp vào tier hoặc upgrade lâu dài.
- Black Friday tự có hiệu lực trong khoảng lịch, kể cả phần offline hợp lệ; Night Market, Festival và Bus Visit không tự mua/bán/góp/claim khi offline.
- Night Market tạo danh sách ở lần mở panel đầu tiên trong Active; chọn tối đa 3 economic key khác nhau đang có ở free inventory hoặc protected archive, theo giá quality giảm dần rồi ID ổn định. Showcase không nằm trong pool.
- Night Market snapshot SKU, size, mutation, Double Money, quantity 1, exact source/item ID và giá. Giá = floor(`basePrice × sizeBps × mutationBps × doubleFactor × 15000 / 10000³`); không nhân Market Demand, Commerce hoặc VIP.
- Offer có protected/locked phải hiển thị xác nhận cụ thể mẫu nào bị bán. `AcceptNightOffer` consume mẫu + trả tiền + đánh dấu offer đã dùng trong một transaction; không cần chuyển qua kho trung gian, không có automation đi đường này.
- Nếu mẫu đã mất/đổi location không còn hợp lệ, offer báo unavailable; không lấy mẫu khác thay thế hoặc roll lại cả bảng. Mua/bán tối đa ba offer đó trong kỳ.
- Festival chọn một raw crop đang có nguồn, ưu tiên crop có tốc độ sản xuất baseline cao nhất; phá hòa bằng crop ID. Không chọn feed, seed, Mega, sample hoặc thành phẩm.
- Khi người chơi nhận Festival, snapshot rate trước event/RNG, quota `max(8,ceil(rawUnitsPerMinute × 3 × 2500/10000))`, base price và deadline hiện tại. Nâng cấp sau đó không tăng quota.
- Festival hiển thị lượng free đang có, thời gian còn và khả năng hoàn thành; rate 0 không tạo quota 0. Người chơi có thể bỏ qua hoặc sửa nguồn, không bắt đóng góp để tiến tutorial/tuyến.
- `ContributeFestival(qty)` lấy đúng raw unlocked free inventory, tối đa quota còn thiếu. Không tự lấy hàng ở kệ, machine reserve, Export cargo hoặc archive.
- Khi đủ trước deadline, consume cargo đúng một lần và tạo entitlement thưởng: `floor(contributedQty × acceptedBasePrice ×11000/10000)` tiền +2 fertilizer_basic, không RP. Toàn bộ tiền này là **grant**, không tăng Farm Rank hoặc thống kê doanh thu bán.
- Festival chưa đủ khi deadline đến: hoàn toàn bộ cargo về kho/pending return, không có thưởng một phần. Nếu đã đủ và tạo entitlement trước deadline, quyền nhận thưởng còn nguyên sau khi event kết thúc.
- Bus Visit claim dùng `grant.bus_visit.<periodId>` một lần khi Active; không cần đang rảnh Rush để nhận vé, nhưng không tự gọi Rush ngay sau claim. Offline bỏ lỡ không tạo vé hoặc hàng đợi claim.

**C. Nhịp VIP**

- Chỉ kiểm tra VIP thường khi tab active và đã mở VIP. Mỗi mốc UTC 60 giây có `vipMinuteId`; odds `min(2000,100+25×marketingLevel)` bps, tối thiểu 100 bps khi đã unlock.
- Mỗi `vipMinuteId` chỉ xét tối đa một lần. Chỉ mốc phút UTC đi qua khi tab hoạt động sau khi tính bù xong mới tạo lượt kiểm tra. Mở lại tab hoặc hoàn tất tính bù không tự sinh lượt. Bỏ qua mọi phút đã lỡ khi ẩn, đóng hoặc đang tính bù.
- Khi có VIP hoặc Rush `Announced`/`Running` (Warning/Active trong P05), giữ tối đa một ID phút hợp lệ đầu tiên chưa xét. Bỏ qua các mốc bận tiếp theo. Khi hết bận, xét ID chờ đúng một lần tại giờ hiện tại. Nếu trùng mốc phút mới, chỉ xử lý ID chờ và bỏ mốc trùng.
- Lúc xét VIP thường, nếu không có nguồn đủ hàng theo §6.11 thì bỏ lượt, không tích lũy. Nếu đủ và roll thành công, chốt SKU, lượng, giá khi phát. Mọi offer VIP có `issuedAt=currentUtc`, `expiresAt=issuedAt+90000`, chỉ nhận khi `now < expiresAt`. Không lùi thời điểm phát về phút đã chờ.
- Nếu tab ẩn/đóng trước lúc xử lý check chờ, bỏ check chờ; offer đã thực sự phát thì giữ deadline thật và có thể hết hạn offline. Không giữ một queue VIP chưa phát để claim về sau.
- VIP hướng dẫn có quyền riêng, không roll và không phải chờ mốc phút. Khi hết bận và đủ điều kiện §6.11, ưu tiên phát hướng dẫn trước VIP thường. Nếu quyền gọi lại đang chờ người chơi thì chỉ phát lại theo yêu cầu. Trong khi đó vẫn áp giới hạn một lượt thường chờ. Từ chối hoặc hết hạn không khóa Export, không thêm thưởng khi đã hoàn thành.

**D. Nhiệm vụ ngày và tuần: đúng ba slot mỗi bảng**

- Journal định kỳ mở sau first sale. Lần đầu active trong một kỳ tạo đúng 3 slot của kỳ đó; thời gian target/reward được snapshot ở lần tạo, không tăng vì người chơi vừa upgrade.
- `dayId=floor(utcMs/86400000)`. `weekId=floor((utcMs−345600000)/604800000)`, tuần bắt đầu thứ Hai 00:00 UTC. Countdown hiển thị theo timezone người chơi chọn, ID vẫn UTC.
- Chỉ event từ lúc instance được tạo đến cuối kỳ mới tăng progress. Không dùng toàn bộ số bán/mastery lịch sử để nhận nhiệm vụ vừa tạo.

| Slot | Mục tiêu chính xác | Reward khi claim |
|---|---|---|
| Daily 1 `daily.harvest` | Thu 12 crop cycles hợp lệ, mỗi cycle tính 1 bất kể yield | 150 tiền +1 fertilizer_basic |
| Daily 2 `daily.retail` | Quầy thanh toán 40 món, gồm Rush; không tính Export/Mega/di chuyển hàng | 200 tiền +10 feed_basic |
| Daily 3 khi Export đã mở lúc tạo | Giao 2 đơn thường Express/Standard/Bulk; không tính tutorial, milestone, Festival | 10 RP |
| Daily 3 fallback trước Export | Bán tại quầy 3 SKU khác nhau trong kỳ; size/mutation không tạo SKU mới | 300 tiền +1 fertilizer_basic |
| Weekly 1 khi Mega đã gieo ít nhất 1 lần lúc tạo | Nhổ và ResolveMega thành công 2 vụ khác nhau trong kỳ, bán hoặc trưng bày đều tính | 1.000 tiền +3 fertilizer_basic |
| Weekly 1 fallback chưa gieo Mega | Thu 40 crop cycles hợp lệ | Cùng reward Weekly 1 |
| Weekly 2 khi Export đã mở lúc tạo | Giao 10 đơn thường hợp lệ theo quy tắc Daily 3 | 50 RP +20 feed_basic |
| Weekly 2 fallback trước Export | Quầy thanh toán 500 món trong kỳ | 1.500 tiền +30 feed_basic |
| Weekly 3 `weekly.variety` | Bán tại quầy `min(5,max(1,unlockedSellableSkuCountAtCreation))` SKU khác nhau | 500 tiền +1 fertilizer_basic |

- Hàng fallback là biến thể của cùng slot, không tạo slot thứ tư. Mở Export/Mega giữa kỳ không reset progress hoặc đổi fallback thành một reward RP mới; kỳ sau chọn nhánh mới.
- Các reward này là grant, không tăng Rank. Không có reward RP trước Export: trường hợp migration khôi phục entitlement RP nhưng unlock chưa hợp lệ thì giữ entitlement khóa tới khi Export mở, không đổi thành cash hoặc xóa quyền.
- Bán 100 món trong một transaction tăng Daily retail đúng 100 nhưng chỉ complete một lần. Harvest nhiều field là nhiều cycle riêng; replay cùng cycle/transaction ID không tăng thêm.
- Offline chỉ cập nhật các instance đã có trước lúc rời, trong khoảng còn hiệu lực. Qua ngày/tuần, không tự tạo các bộ nhiệm vụ đã bỏ lỡ; khi active lại chỉ tạo bộ của kỳ hiện tại chưa có.
- Nhiệm vụ hoàn thành trước rollover chuyển thành earned entitlement giữ nguyên reward snapshot, kể cả chưa claim. Rollover chỉ archive nhiệm vụ chưa hoàn thành; không xóa tiền/RP/vật tư đã kiếm quyền nhận.
- `ClaimGrant` dùng ID kỳ + slot + version, kiểm trạng thái claim và ghi payout trong một transaction. Không claim lại bằng mở tab, đổi giờ hoặc đổi locale trình duyệt.
- Bảng claim cũ gộp các reward chưa nhận thành một lần xác nhận theo danh sách grant ID; không tạo một grant mới không truy vết được. Không xóa earned grant để đáp ứng giới hạn history UI.

**E. Thành tích cosmetic tối thiểu, không cần asset mới**

| Achievement ID | Điều kiện một lần | Cosmetic dùng lại từ bộ hiện có |
|---|---|---|
| `ach.first_week` | Hoàn thành đủ 3 slot Weekly cùng week ID | Khung profile màu đồng bằng CSS + icon Journal có sẵn |
| `ach.mega_tonne` | Một Mega đã nhổ đạt ít nhất 1.000 kg | Badge dùng lại icon Mega, tint vàng, số 1.000 kg |
| `ach.export_100` | 100 Delivered thường trọn đời | Badge dùng icon xe Export và số 100 |

- Cosmetic chỉ mở cờ, không cộng tốc độ, cash, RP hoặc xác suất. Nếu đã có cờ thì không nhận vật phẩm thay thế.
- Manifest tham chiếu icon Journal/Mega/Export đã bắt buộc ở các chương UI; không yêu cầu vẽ ba bộ mới hoặc dùng asset chưa có nguồn. Không giấu điều kiện của ba achievement này.

<a id="mfm-10"></a>

<a id="spec-10"></a>

## 10. Lộ trình V3 theo dependency

[v3-model.json](tools/validation/v3-model.json) là nguồn cho 20 phase và 268 task. [Phase Index](docs/phases/PHASE_INDEX.md), các trang TASKS/ACCEPTANCE/TEST_PLAN/REVIEW và [traceability](docs/REQUIREMENTS_TRACEABILITY.md) được sinh bằng `node tools/validation/run.mjs sync`. Giữ đủ 208 task ID cũ, bổ sung 60 task mới. Không duy trì một bảng task thứ hai cạnh tranh với canonical source.

<a id="spec-10.0"></a>

### 10.0. Cách thực hiện một phase

Chọn task đủ dependency bằng status/context. Đọc intent, expected experience, implementation, hard constraints, forbidden shortcuts, acceptance, counterfactual, regression và evidence. Triển khai, test và review; chỉ VERIFIED khi có bằng chứng thật. Task bị chặn phải ghi reason/retry rồi chọn việc độc lập. Không dùng thứ tự số để bỏ qua P15–P19 được chèn vào sớm.

| Thứ tự chính | Phase | Milestone |
|---|---|---|
|1|P00|Audit/bootstrap/strict stack, build and validation foundation|
|2|P01|Exact simulation, map-compatible state, save/lease/recovery|
|3|P15|Asset pipeline, reference/manifest, pixel renderer and lighting foundation|
|4|P02|World/input/camera and map view lifecycle|
|5|P03|Real grow→harvest→stock→sale loop, persisted receipts|
|6|P16|Reviewed visual vertical slice with real machine/save/water/light/feedback|
|7|P04|Family land/shops/T1–3, first meaningful progression|
|8|P05|Shopping Rush and Mega Crop|
|9|P06|Lucky/quality/collection/Mystery Truck|
|10|P07|Animal/processor/warehouse/basic automation systems|
|11|P17|Grand Opening, Mixed Farm and operational standalone supermarket|
|12|P08|First export/RP/VIP and stage-aware onboarding|
|13|P09|Midgame levels/mastery/research/routes/content|
|14|P18|Great Ranch, specialized crop/ranch, migration proof|
|15|P10|Exact uncapped offline/catch-up/report across whole business|
|16|P11|Complete17crops/7species/6machines/T7–9/10routes/72productionplots|
|17|P12|Weather/calendar/quests/achievements|
|18|P19|Advanced graphics, four presets, switching/context/memory proof|
|19|P13|Visual/audio/game-feel/desktop polish|
|20|P14|Independent release audit, real balance/performance/playtest, deploy only under authorized release scope|

<a id="spec-10.1"></a>

### 10.1. Task ownership và mapping

[V2_TO_V3_MAPPING](docs/V2_TO_V3_MAPPING.md) liệt kê từng task cũ, trạng thái retained/updated/split, lý do và dependency mới. Graph có thể cho chạy các nhánh độc lập ngoài chuỗi chính. P03.13 chuẩn bị promotion artifact; P16.12 sở hữu cutover sau visual review. P18 chuyển ranch nhưng giữ T6; P11.02 kiểm T7–9 sau khi route content P11.08 có thật.

Mỗi lần generation phải ổn định khi chạy lại. Validator chặn stale outputs, refs thiếu, ID trùng, cycle, topology cũ, migration/visual thiếu và VERIFIED không có evidence. [CLI guide](tools/validation/README.md) mô tả sync/check/status/context/audit. Revision tài liệu không chuyển task gameplay sang IMPLEMENTED/VERIFIED.

<a id="mfm-11"></a>

<a id="spec-11"></a>

## 11. Ma trận nghiệm thu và chất lượng

<a id="spec-11.1"></a>

### 11.1. Cách đọc chương kiểm thử

Chương này là yêu cầu nghiệm thu cho những phase sẽ được code. Chưa có kết quả chơi thử hoặc benchmark nào được suy ra từ việc viết tài liệu. Người triển khai chỉ đánh dấu đạt khi có kết quả thực tế gắn với commit/build cụ thể.

- Unit test tập trung vào bất biến kinh tế, thời gian, số lớn, RNG và migration; không viết một test cho mỗi dòng config chỉ để tăng số lượng.
- Integration test dùng command/scheduler/save adapter thật với đồng hồ giả, rồi so state và ledger. Renderer không nằm trong phép tính kinh tế.
- E2E tập trung đường đi người chơi có nguy cơ hỏng qua nhiều hệ thống: vòng bán đầu, import, giao đơn, tiếp tục offline và input bàn phím và chuột.
- Kiểm tra hình ảnh thủ công dùng cùng seed, camera và viewport để so bố cục/khả năng đọc; không coi hai ảnh khác particle là lỗi kinh tế.
- Kịch bản kinh tế phải chạy được không có may mắn ngoài phần tutorial được thiết kế bảo đảm. Dùng lucky thuận lợi chỉ để kiểm riêng phần thưởng, không để chứng minh progression nền.
- Khi sửa lỗi, thêm regression test tái hiện nguyên nhân nếu lỗi ảnh hưởng dữ liệu/luồng chính. Không mở rộng toàn bộ test suite vì một thay đổi màu nút.
- Test giai đoạn nào áp dụng cho build có hệ thống đó; feature chưa triển khai phải ghi “Chưa tới phase”, không ghi pass do UI chưa xuất hiện.
- Không dùng dev menu trong buổi nghiệm thu 30 phút của người chơi. Fixture và fake clock chỉ dùng để dựng tình huống hồi quy hoặc benchmark đã ghi rõ.

<a id="spec-11.2"></a>

### 11.2. Bộ fixture chuẩn

| Fixture ID | Trạng thái dựng | Dùng cho | Điều không được giấu |
|---|---|---|---|
| `F00_NEW` | Family Farm mới, ví 0, một ô sản xuất, sạp ngoài grid, quyền gieo đầu miễn phí | Onboarding và chống kẹt | Không có 1.250 tiền demo |
| `F01_EARLY_STORE` | Cà rốt, quầy tier 1, kho/kệ gần đầy | Bảo toàn hàng, bán lẻ, tiếp kệ | Lucky thuận lợi tắt trừ lần tutorial cố định |
| `F02_RUSH_READY` | Tier 3, lượng hàng đã khai báo, một vé tutorial | Rush và báo cáo | Không bơm hàng mới lúc bắt đầu event |
| `F03_MEGA_PENDING` | Mega đã nhổ, chưa chọn bán/trưng bày | Khôi phục lựa chọn | Không có cây Mega thứ hai |
| `F04_FIRST_EXPORT` | Tier 4, ba SKU đã bán, đủ chuỗi sản xuất | Hợp đồng tutorial và RP đầu | Quota theo source snapshot, không 1.000 cứng |
| `F10_MIDGAME` | 24 ô, tier 6, ba loài, ba máy, ba tuyến, năm công cụ | Bottleneck, research, lặp đơn | Ghi rõ mức level và automation bật |
| `F20_FULL_FARM` | Growing Business, 36 ô shared home, store T6, processor service bays và hàng đợi hợp lệ | Hiệu năng view/sim | Đủ lượng hàng cho sự kiện chồng, không chỉ cảnh trống |
| `F21_HUGE_NUMBERS` | Ví≥10²⁴, lô/đơn≥10²¹, level 1.000 và 5.000 | BigInt, upgrade nhiều cấp, UI | Không ép qua Number trong fixture loader |
| `F22_PROTECTED_PILES` | Named specimens + lô hiếm gộp có qty lớn | Khóa, bán một phần, showcase | Ghi rõ record cân nào tồn tại chính xác |
| `F30_OFFLINE_CONTINUOUS` | Nguồn/input đủ, không RNG/buff, toàn chuỗi đã bật | Đối chiếu hiệu suất offline | Không vướng kho đầy ngoài ý định fixture |
| `F31_OFFLINE_BLOCKED` | Hết hạt/thức ăn từng thời điểm, kệ vẫn bán, đơn ready | Chuyển trạng thái nhiều ngày | Ghi lịch input và điểm ngừng kỳ vọng |
| `F32_CALENDAR_BOUNDARY` | Buff/offer/kỳ ngày sắp hết | Lịch thật tách productive time | Timestamp UTC cố định, không dùng giờ máy chạy test |
| `F40_SAVE_VERSIONS` | Mỗi schema thật đã phát hành + bản hỏng có chủ đích | Migration/khôi phục/import | Giữ bản gốc, không tạo schema “cũ” chưa từng có |
| `F41_SAVE_FAULTS` | Adapter fail quota/transaction/ownership | Không mất hoặc nhân dữ liệu | Lỗi xảy ra đúng thời điểm đã ghi |

Mỗi fixture có `fixtureVersion`, `contentVersion`, seed, t 0 UTC, command log, expected invariants và lý do tồn tại. Fixture thông số lớn có thể tạo bằng hàm builder, nhưng kết quả được validate bằng cùng schema import. Không lưu save cá nhân của người chơi trong repository công khai.

<a id="spec-11.3"></a>

### 11.3. Bất biến kinh tế và simulation

| Test ID | Thiết lập và thao tác | Kết quả bắt buộc | Gate |
|---|---|---|---|
| `SIM-01` | Cùng seed/commands, render 30/60/120 FPS | Ví, hàng, đơn, record và RNG giống nhau | P01, mọi lần sửa scheduler |
| `SIM-02` | Advance một lần vs nhiều chunk đến cùng timestamp | State kinh tế giống nhau; không trả thưởng lại ở biên | P01/P10 |
| `SIM-03` | Buff hết, vụ chín, đơn đủ cùng timestamp | Thứ tự sự kiện đúng chương 3; kết quả ổn định | P05/P08/P10 |
| `CMD-01` | Gửi lặp cùng commandId sau receipt | Không thay state lần hai; trả kết quả đã áp dụng | P01 |
| `CMD-02` | Hai command revision cũ cùng tiêu một số dư | Chỉ giao dịch hợp lệ đầu tiên thành công | P01 |
| `NUM-01` | Ví 10²⁴, trừ 1 rồi export/import | Còn đúng 10²⁴−1 | P01/P09 |
| `NUM-02` | Mua 10/100/Max cấp so với mua từng cấp | Tổng giá, level và tiền dư bằng nhau | P09 |
| `NUM-03` | Đi qua mọi mốc yield và sau level 1.000 | Yield tăng đơn điệu, đúng mốc neo, không 0/NaN | P09/P11 |
| `INV-01` | Mua/tạo/chuyển/bán/giao trong một log | Theo SKU: nguồn+số đầu=số cuối+tiêu+hàng ra; recipe có ledger input/output riêng | P03/P07/P08 |
| `INV-02` | Khóa mẫu rồi bật mọi automation | Mẫu vẫn ở vị trí bảo vệ, không bán/ép/giao | P06/P11 |
| `INV-03` | Đầu ra đầy kho rồi giải phóng chỗ | Hàng chờ được nhận đúng một lần; không mất qty | P07 |
| `BUILD-01` | Cất máy đang chạy/ruộng có vụ/pending | Từ chối, giữ nguyên vật phẩm, progress và vị trí | P04/P07 |
| `BUILD-02` | Cất kho phụ khi cap mới nhỏ hơn hoặc bằng used | Nhỏ hơn thì từ chối; bằng thì hợp lệ, không mất hàng khóa | P09 |
| `BUILD-03` | Cất công trình hợp lệ rồi đặt lại | Cùng ID/level, không hoàn hoặc trừ tiền, automation để tắt | P04/P07 |
| `FARM-01` | Manual Harvest và Harvester cùng cycleId | Một lô, một lần Lucky, một lượt mastery | P03/P07 |
| `FARM-02` | Chia stack/chuyển kho nhiều lần sau thu | Không thêm roll hoặc mẫu mới | P06 |
| `FARM-03` | Golden tutorial sau ô sản xuất thứ hai, reload trước/sau claim | Một mẫu thay một món thường; grant chỉ một lần | P06 |
| `LUCK-01` | RNG ép vào đầu/cuối từng khoảng trọng số | Đúng nhánh, bảng tổng 10.000, không khoảng trống/chồng | P06 |
| `LUCK-02` | Đổi chế độ full/reduced-quality | Distribution và state kinh tế không đổi | P06/P13 |
| `SHOP-01` | Rush có 0 hàng |0 món bán, 0 doanh thu; combo không tự cấp tiền | P05 |
| `SHOP-02` | Kệ có 3 món, reload sau bán 1 | Chỉ 2 món còn; đúng tiền của 1 món đã bán | P03 |
| `SHOP-03` | Cùng hàng và elapsed, 8 hoặc 16 NPC hiển thị | Doanh thu và qty bán bằng nhau | P03/P13 |
| `MACH-01` | Máy ép bắt đầu 3 táo → 1 nước, dời giữa mẻ | Đầu vào chỉ trừ một lần; đầu ra đúng một | P07 |
| `MACH-02` | Đổi recipe khi mẻ đang chạy | Mẻ cũ hoàn tất theo snapshot; chỉ mẻ sau đổi | P07 |
| `MACH-03` | Factory Level tăng batch nhưng đầu vào thiếu | Chỉ chạy lượng mẻ đủ nguyên liệu; không tạo phần thiếu | P09 |
| `MEGA-01` | Reload sau nhổ trước Resolve | Đúng một lựa chọn chờ, không có tiền/mẫu mới | P05 |
| `MEGA-02` | Resolve bán lặp/Resolve trưng bày sau đã bán | Chỉ một kết quả sở hữu cuối | P05/P06 |
| `MEGA-03` | Feed khi kho có hàng khóa/kệ/hàng giữ | Chỉ hàng thường khả dụng bị tiêu | P05 |
| `PROG-01` | Chi tiêu lớn, hoàn tiền, nhận quà | Rank doanh thu không giảm; quà/refund không làm rank tăng | P09 |
| `PROG-02` | Bán/chia lại hàng đã thu | Không tăng mastery vụ | P09 |

<a id="spec-11.4"></a>

### 11.4. Hợp đồng, chia hàng và nghiên cứu

| Test ID | Thiết lập và thao tác | Kết quả bắt buộc | Gate |
|---|---|---|---|
| `EXP-01` | Bốn lô 1 món, export 25% | Đúng 1 món ký gửi nhờ phần dư;3 món còn nơi khác | P08 |
| `ALLOC-BLOCK-01` | 100 món, xuất25%, kho/kệ đầy; nhận dần75pending qua nhiều tick | Xe luôn25, phần thường75; không chia lại pending hoặc toàn kho free | P08/P10 |
| `EXP-02` |120 táo, giữ 20 cho máy, export 25%, đơn thiếu 10 |20 giữ máy+10 đơn+90 quầy/kho=120 | P08 |
| `EXP-03` | Chuyển tỷ lệ 0/25/50/75/100% | Không tạo/mất hàng, phần đã ký gửi không tự rút ngược | P08 |
| `EXP-04` | Hủy và giao cùng lúc lúc Ready | Một trạng thái cuối; hoặc hoàn hàng hoặc thưởng, không cả hai | P08 |
| `EXP-05` | Hủy Active khi kho đầy | Toàn bộ hàng trở lại kho+chờ nhận;0 RP | P08 |
| `EXP-06` | Nhận đơn, nâng năng suất rồi giao | Quota/thưởng giữ nguyên, ETA có thể giảm | P08/P09 |
| `EXP-07` | Đơn táo+nước táo dùng chung nguồn | ETA xét táo bị tiêu làm nước; không dùng cùng một táo hai lần | P09 |
| `EXP-08` | Đơn thường qua 24 h; event hết hạn ở biên | Thường vẫn Active; event hoàn hàng theo luật đúng timestamp | P09/P12 |
| `EXP-09` | Reload sau Dispatch trước hoạt cảnh | Tiền/RP có đúng một lần; không hồi sinh kho hợp đồng | P08 |
| `EXP-10` | Một Express Ready và nguồn mới đủ đơn kế trong 30 giây; bật lặp Express | Mỗi chuyến mới ID, không vượt cooldown 60 giây sản xuất/chuyến | P09 |
| `EXP-11` | Ready khi xe chưa về; bấm giao liên tục | Không giao sớm; UI giữ Ready và countdown; không mất hàng | P09 |
| `EXP-12` | Nhận/fill đơn kế khi xe quay đầu | Được gom hàng; ETA=max(đủ hàng, xe sẵn sàng) | P09 |
| `EXP-13` | Tutorial dùng cooldown 0 rồi lặp | Chỉ lượt tutorial 0; mẫu lặp thường chịu cooldown phù hợp | P08/P09 |
| `EXP-14` | Hoàn 5 chuyến thường, chưa làm đơn mốc | Tuyến kế vẫn khóa; thẻ chỉ rõ đơn mốc còn thiếu | P09/P11 |
| `EXP-15` | Galaxy nâng bậc rồi chọn tuyến cũ | Quota đơn đang chạy không đổi; tuyến cũ vẫn chơi được | P11 |
| `RES-01` | Chuyến đầu xong, mua node 10 RP | Một research có hiệu ứng rõ, RP trừ đúng | P08 |
| `RES-02` | Hiệu suất offline đạt 90%, mua tiếp nhánh | Không vượt trần; lựa chọn công suất đúng content | P09 |
| `RES-03` | Bật Auto Dispatch sau 3 chuyến | Không bị khóa thêm bởi Research chưa mua | P09 |
| `EVENT-CAP-01` | Black Friday trùng Rush | Checkout event multiplier ×10, không ×20; giá không bị BF nhân | P12 |
| `NIGHT-01` | Offer snapshot mẫu đã khóa; đổi nguồn rồi bấm nhận | Yêu cầu xác nhận đúng mẫu; nguồn không còn hợp lệ thì fail, không thay mẫu/reroll | P12 |
| `FEST-01` | Cargo chưa đủ tại deadline hoặc hoàn thành trước deadline | Chưa đủ hoàn cargo; hoàn thành giữ entitlement grant 110% base +2 phân, không RP/Rank | P12 |
| `VIP-OFF-01` | Hai lần thử độc lập với VIP thường. A ẩn 60 phút giữa Rush. B ẩn ngắn rồi quay lại trước khi Rush kết thúc, đi qua mốc phút UTC khi đã active | A Rush cũ kết thúc, không bù 60 lượt. B chờ tối đa một lượt mới, xét một lần khi hết Rush hoặc bỏ nếu ẩn lại. Offer có đủ 90 giây thực từ lúc phát | P12 |
| `QUEST-ROLL-01` | Complete chưa claim rồi rollover ngày/tuần | Reward snapshot còn; fallback không đổi giữa kỳ và chưa Export không cấp RP | P12 |

<a id="spec-11.5"></a>

### 11.5. Offline, lưu và khôi phục

| Test ID | Thiết lập và thao tác | Kết quả bắt buộc | Gate |
|---|---|---|---|
| `OFF-01` | F30, 8 giờ offline 70%, không RNG/buff | Bằng 5 giờ 36 phút sản xuất chuẩn 100%; không nhân 70% từng máy | P10 |
| `OFF-02` |8 giờ, buff chỉ sống 2 giờ thực | Buff không kéo dài thành 2/0.7 giờ; không áp hồi tố cả đêm | P10 |
| `OFF-03` | Không Harvester, vắng 1 ngày | Ruộng chín rồi dừng; không tự có nhiều vụ | P10 |
| `OFF-04` | Máy thiếu input rồi được nguồn khác cung cấp | Chạy tiếp đúng thời điểm có input/chỗ; không đợi cả kỳ offline kết thúc | P10 |
| `OFF-05` | Auto-buy có budget, vắng 7 ngày | Chi không vượt ngân sách đã đặt; dừng đúng khi không đủ | P10 |
| `OFF-06` | Full chain+lặp đơn, 1/7/30 ngày | Không cắt thời gian im lặng; báo blocked times và hàng còn hợp lệ | P10/P14 |
| `OFF-07` | Reload liên tiếp sau báo cáo | Không cộng tiền/RP/sản lượng thêm | P10 |
| `OFF-08` | Đóng tab giữa worker/chunk/commit | Khôi phục từ checkpoint hợp lệ, không tính trùng khoảng | P10 |
| `OFF-09` | Clock lùi rồi tiến lại | Không giảm watermark, không nhận lại grant/kỳ | P10/P12 |
| `OFF-10` | Mutation pile lớn sau nhiều ngày | Tất cả qty được bảo vệ; record exact không bịa cân từng món | P10/P11 |
| `SAVE-01` | Hai tab cùng mở farm | Một writer; tab kia chỉ xem, revision cũ không ghi đè | P01 |
| `SAVE-02` | Tab writer bị đóng khi tab khác chờ | Quyền ghi chuyển theo lease/lock; đọc state mới trước lệnh | P01 |
| `SAVE-03` | Inject fail trước/sau transaction quan trọng | Nhận state trước hoặc sau trọn vẹn; không ví mới+đơn cũ | P01/P08 |
| `SAVE-04` | Import JSON lỗi/số âm/ID lạ/quá lớn | Save cũ giữ nguyên; lỗi nói rõ nhóm vấn đề | P01 |
| `SAVE-05` | Import schema mới hơn app | Từ chối sửa; cho xuất/giữ bản gốc; không reset | P01/P14 |
| `SAVE-06` | Migration mọi schema đã phát hành | Dữ liệu kinh tế/ID giữ đúng, backup trước migration | P14 |
| `SAVE-07` | Current hỏng, backup hợp lệ | Cho preview khôi phục và giữ bản lỗi để xuất | P01/P14 |
| `SAVE-08` | Quota lưu hết hoặc quyền ghi mất | Lỗi nhìn thấy, không báo đã lưu; có đường xuất save | P01 |
| `SAVE-09` | Export/import số 10²⁴+đơn+sample+RNG | Round-trip khớp các trường authoritative | P01/P14 |
| `SAVE-10` | Rollback app khi schema mới đã ghi | Không cho app cũ ghi đè; dùng hotfix tương thích hoặc app đọc schema mới | P14 |

<a id="spec-11.6"></a>

### 11.6. Kiểm tra content trước build

Validator đọc chính content sẽ ship, không đọc một bản bảng rút gọn riêng trong test. Báo lỗi bằng `file/id/field` và dừng build khi sai các điều kiện dưới đây.

- ID duy nhất; mọi tham chiếu crop/product/recipe/tool/research/unlock đều tồn tại.
- Có đủ 17 giống, 9 tier, 6 size, 9 mutation, 6 máy và tuyến đã bật ở milestone tương ứng; bản trung gian chỉ bắt số lượng thuộc phase.
- Mọi recipe có nguồn đầu vào khả dụng theo graph unlock; không có vòng “cần phô mai để mở máy làm phô mai” không có đường gỡ.
- Giá, qty, time, basis point và giới hạn đều thuộc miền hợp lệ; không âm, không chia 0, không có chu kỳ 0. Mỗi nhóm giống tham gia Seed Shop có hạn mức ưu đãi rõ theo §5.4, không dùng mặc định ngầm khi thiếu nhóm.
- Mọi bảng phân phối loại trừ nhau cộng đúng 10.000; các odds có điều kiện không bị cộng thẳng như tỷ lệ độc lập.
- Công suất/yield/giá nâng tăng theo quy tắc dự kiến; mọi mốc neo level giữ đúng.
- Mỗi SKU đã mở có tên, icon, nguồn, giá và chỗ hiển thị; mỗi công trình có footprint/điểm thao tác hợp lệ.
- Mỗi asset ID tồn tại trong manifest; không có đường dẫn tuyệt đối `/assets/...` làm hỏng base path.
- Tutorial grant có ID duy nhất và đường phục hồi; truck/shop cùng quà táo trỏ cùng entitlement.
- Hệ số offline không vượt 90%; VIP/size/mutation không vượt miền xác suất hợp lệ.
- Đơn thường không có deadline ngẫu nhiên; event có deadline và chính sách hoàn hàng rõ.
- Không có tên “test”, “placeholder” hoặc texture tạm trong danh mục được đánh dấu release 1.0, trừ danh sách ngoại lệ đã được công bố.

<a id="spec-11.7"></a>

### 11.7. Buổi chơi mới và hành trình qua expansion

Dùng build production WEB_BALANCE_V3, đúng base path, profile trắng và UI thật. Bắt giờ khi đã điều khiển được. Không import fixture giàu hoặc dev grant để chứng minh first session. Ghi thao tác, chỗ người chơi hỏi, mức hiểu và thời gian thực; không hướng dẫn từng click thay cho UI.

| Phần | Hành vi cần quan sát | Bằng chứng |
|---|---|---|
| Phút đầu | Gieo, thu 4 carrot, bày, giao dịch đầu | 0 tiền ở lúc chỉ thu; receipt mới cộng tiền |
| Family ban đầu | Mua ô sản xuất thứ hai giá 150, T2/T3 | Tiền/đất/gate đúng; Golden sau đất chỉ thay một món |
| Chuỗi hàng | Táo/juicer, nhà hàng/chicken, một tool | Input trừ thật, output giữ khi đầy, không phát lại grant |
| Nhịp bất ngờ | Chuẩn bị/gọi Rush, Mega, xe hoặc shop | Bỏ qua vẫn tiến được; summary lấy sales receipt |
| Mốc 5/10/15/30 | Đất, tier, automation, lựa chọn, bottleneck | Ghi cả chưa đạt; không ép Research trước phút 30 |
| Expansion preview | Hiểu giá 20.000, điều kiện và bản đồ trước/sau | Không yêu cầu occupancy/layout/loài cố định |
| Grand Opening | Confirm, Skip hoặc xem, quay lại home | Một debit, một stage change, đủ tài sản; T4 không charge lại |
| Export/Research | Chọn25%, nhận/giao tutorial, mua research | Quota snapshot, cargo, RP thật, không tăng khi đổi map |
| Trước rời | Bật policy hợp lệ rồi quay lại | Báo cáo đúng, không nhận tiền/quà lần hai |
| Great Ranch (phiên riêng) | Mixed nhiều pen, preview/confirm, đổi ba map | Giữ đất home, ranch đủ ô, pen/cycle/contract không mất |

45–90 phút là mục tiêu người mới cho Grand Opening, không là minimum hoặc acceptance ép mọi chiến lược. Store Level sớm có thể làm nhanh hơn; [model report](docs/economy/ECONOMY_MODEL_REPORT.md) ghi kết quả thật và thiếu sót. Great Ranch 8–16 giờ chưa được mô hình dài hạn/playtest xác minh. Phải có buổi của người mới; một controller tức thì hoặc người đã thuộc game không đại diện nhóm đó.

<a id="spec-11.8"></a>

### 11.8. Các nhánh người chơi phải thử

1. Bỏ hướng dẫn ngay từ đầu nhưng vẫn mở được quà thiết yếu, máy ép, bến và Research qua điều kiện được giải thích.
2. Mua đất/nâng ruộng trước quầy: loop vẫn có thu nhập, mục tiêu chỉ rõ quầy đang hạn chế; không khóa mềm.
3. Bỏ qua xe Mystery, sau đó nhận táo tại shop; quay lại xe không nhận thêm grant.
4. Bán hết hàng thường trước Rush: lượt hướng dẫn chờ có hàng hoặc báo không đủ điều kiện; không chạy một cutscene trả tiền rỗng.
5. Dùng hết táo ngoài recipe đầu: có đường trồng táo tiếp; không phát nguyên liệu vô hạn.
6. Không phục vụ VIP, không bán Golden, chọn trưng bày Mega: vẫn có đường tiền thường mở tiến độ chính.
7. Đóng tab lúc Mega đang cẩu, lúc đơn vừa Ready và lúc vừa Dispatch: mỗi lần trở về có một kết quả rõ.
8. Tắt Auto Planter/Harvester/Stocker từng cái: bảng điểm nghẽn chỉ đúng bước ngừng; bật lại tiếp tục được.
9. Đặt export 100% rồi hết kệ: UI giải thích hàng đi đâu và đổi tỷ lệ được, không coi là mất hàng.
10. Để kho đầy rồi hủy đơn: hàng chờ nhận tồn tại, có thể lấy dần; không phải reset farm.
11. Dùng lệnh mua Max ở số tiền cực lớn: UI không treo vì render một dòng cho mỗi cấp.
12. Đổi ngày/tuần khi đang mở nhiệm vụ: nhận thưởng đúng kỳ, không mất tiến độ trọn đời.

<a id="spec-11.9"></a>

### 11.9. E2E web và input tối thiểu

| Test ID | Các bước ngoài trình duyệt thật/automation | Tiêu chí đạt |
|---|---|---|
| `WEB-01` | Mở `/My-Farm-Market/`, refresh, mở preview và asset | JS/font/atlas/worker/audio không 404; không dùng base path nhầm |
| `WEB-02` | NewGame → gieo → thu → kệ → sale → reload | Tiếp tục cùng save, đúng qty/tiền và objective |
| `WEB-03` | Xuất save → chơi thêm → import bản trước có preview | Dữ liệu thay sau xác nhận; backup bản mới còn theo policy |
| `WEB-04` | Hai tab mở, bấm mua ở tab chỉ xem | Không ghi; nhận quyền sau đúng quy trình rồi mua được |
| `UI-01` | Click ruộng, kéo camera, cuộn zoom, blur hoặc resize giữa lúc kéo rồi click lại | Không mua/thu nhầm từ drag đã hủy, click tiếp theo chỉ gửi một lần |
| `UI-02` | Zoom 0.5/1/2/4, pan, resize rồi chọn cùng ô | Hit đúng ID ô; panel hiện đúng đối tượng |
| `UI-03` | Mở input số rồi giữ W/E/Space | Không đi/tương tác world; không gửi nhiều giao dịch do repeat |
| `UI-04` | Tab tới nút, mở modal, đóng Esc | Focus không mất và quay đúng nút; không click xuyên |
| `UI-05` | Mở export ở 1024 × 768, qty 10²¹ và tên dài | Không tràn ngang, đầy đủ CTA, xem được số nguyên đầy đủ |
| `UI-06` | Cuộn kho dài khi world phía sau | Panel cuộn, camera không zoom/pan theo |
| `UI-07` | Tắt âm/giảm chuyển động rồi Rush/Mega/kỷ lục | Mọi thông tin và phần thưởng vẫn đủ; hình không nháy mạnh |
| `UI-08` | Kệ trống/máy thiếu hàng/kho đầy/xe chưa về | Mỗi trạng thái có lý do và một action sửa được |
| `AUDIO-01` | Mở trang chưa tương tác, sau đó Play, ẩn/hiện tab | Không lỗi khởi động; tôn trọng setting; không dồn âm offline |
| `VIEW-01` | Mất và khôi phục WebGL context trong fixture | State giữ, có panel xử lý; không sinh farm mới |
| `VIEW-02` | Spawn/destroy NPC/particles liên tục 30 phút | Không tăng đối tượng sống vô hạn; ngân sách render giữ giới hạn |

Ưu tiên automation cho WEB-01..04 và UI-01..06 khi ổn định. Kiểm thủ công âm thanh, chữ tiếng Anh, focus, menu dài và độ chính xác của chuột sau resize.

<a id="spec-11.10"></a>

### 11.10. Ma trận thiết bị và viewport

| Nhóm | Viewport mục tiêu | Cách kiểm tra | Cần lưu trong biên bản |
|---|---|---|---|
| Desktop nhỏ |1366 × 768| Chuột+keyboard, panel cạnh phải | OS, browser/version, DPR, quality |
| Desktop phổ biến |1920 × 1080| Camera/toàn farm, số lớn, các modal | GPU nếu đo performance |
| Desktop thu gọn |1024 × 768| Menu dài, cuộn trong panel, Tab/Shift+Tab, Enter/Space, Esc | CTA, lỗi, focus và số đầy đủ |
| Desktop resize |1920 × 1080 → 1024 × 768 → 1366 × 768| Đang kéo, nhập số, mở modal và đổi map | Selection, focus, hit-test, command count |
| Desktop breakpoint |1279 ↔ 1280 CSS px| Zoom trình duyệt, đổi DPR và canvas bounds | Ghi viewport CSS thực và clipping |
| Desktop locale |en-US và vi-VN trên cùng save| UI, tên, tutorial, dialog, lỗi và accessibility đều tiếng Anh | Bảng đối chiếu copy và ảnh đã mở |
| Browser engines |Chromium, Firefox, WebKit| Smoke và luồng lưu trên phiên bản đã pin | Ghi phiên bản thực, không ghi “mọi browser” |
| PC tham chiếu |1366 × 768 và 1920 × 1080| Gameplay, render, audio và soak theo budget | CPU, GPU, preset, thermal và giới hạn đo |

Thiếu cấu hình hoặc engine phải ghi chưa kiểm. Không suy kết quả phần cứng khác từ một lần chạy, viewport giả lập hoặc log build.

<a id="spec-11.11"></a>

### 11.11. Ngân sách và đo hiệu năng

[PERFORMANCE_BUDGET](docs/design/PERFORMANCE_BUDGET.md), [GRAPHICS_PRESETS](docs/design/GRAPHICS_PRESETS.md) và [PERFORMANCE test plan](docs/testing/PERFORMANCE.md) sở hữu budget hiện hành. Desktop mục tiêu 60 FPS, frame time p95 ≤16.7 ms; chỉ báo đạt khi có build/thiết bị/preset/timeline và trace thật.

Dùng F20 cho Mixed Farm 36 ô và F53 cho Empire 36 crop +36 animal. Kịch bản đầy đủ gồm retail T9, all automation, nhiều animal, machines, Rush+mưa/VFX, mở panel lớn và đổi map liên tục. Chỉ active map render; simulation toàn business phải đúng ngay cả khi renderer tắt. Chạy frame capture, phiên dài và 100 map switches; đo stabilization của memory/listener/texture/RT/audio/worker, asset unloading và WebGL context recovery.

Catch-up chạy các fixture vắng 1/7/30/365 ngày ở state có lý do ngừng thật và state thông lượng lớn. Không cắt ngày, giảm công thức hoặc bỏ RNG để đạt thời gian. Ghi slow path/progress/resume. Thử 30/60/120 FPS, mọi preset và map chưa load asset với cùng timeline để chứng minh parity kinh tế. Test specification này chưa phải kết quả benchmark.

<a id="spec-11.12"></a>

### 11.12. Bằng chứng bàn giao mỗi phase

Mỗi phase hoàn tất có một đoạn bằng chứng ngắn trong `docs/PHASE_STATUS.md`; không cần viết báo cáo dài cho mỗi commit nhỏ. Những trường dưới đây đủ để phiên sau biết phần nào đã làm thật.

| Trường | Nội dung cần ghi |
|---|---|
| Phase/status | Planned / InProgress / Blocked / Verified; không dùng Done khi mới code |
| Commit/build | SHA hoặc ID build cụ thể và ngày theo UTC |
| Scope | Các tính năng người chơi đã dùng được trong phase |
| Smoke steps |3–8 bước thử thực tế từ trạng thái được nêu |
| Automated checks | Lệnh đã chạy, kết quả, test ID liên quan |
| Manual checks | Viewport/thiết bị, tình huống, kết quả/ảnh nếu cần |
| Save impact | Schema đổi hay không, migration, backup/recovery |
| Balance changes | Parameter ID, trước/sau, lý do, fixture ảnh hưởng |
| Known gaps | Chưa test/chưa triển khai/bị quyền chặn, diễn đạt chính xác |
| Next action | Công việc đầu tiên và input cần ở phase kế |

Không coi lệnh build thành công là Pages đã deploy. Bằng chứng deploy cần workflow thành công và build ID tại URL thật; nếu chưa truy cập được thì ghi “Chưa xác minh bản live”. Không sửa checkbox trong tài liệu thành đã xong chỉ vì agent kế tiếp đọc được tên file code.

<a id="spec-11.13"></a>

### 11.13. Điều kiện chặn release 1.0

- Bất kỳ đường nào làm mất save, nhân tiền/RP, âm hàng, tự tiêu đồ khóa, hoặc kẹt tiến độ không thể hồi phục đều chặn release.
- Không có route/template/sản phẩm cốt lõi được hiển thị là khả dụng nhưng thiếu nguồn mở hoặc recipe.
- Đủ đường chơi thường từ F00 tới Research đầu; không cần nạp tiền, may mắn hiếm, file fixture hoặc sửa save.
- Save từ các schema đã phát hành mở được hoặc có cơ chế hỗ trợ được thử; không phát release ghi schema mà bản rollback duy nhất không đọc được.
- Bản build đúng base path, input bàn phím và chuột đủ dùng, lỗi lưu nhìn thấy, export/import hoạt động.
- Có một kịch bản midgame và full farm chứng minh đã kín đất vẫn có nâng cấp/tuyến/mục tiêu tiếp mà không reset thành quả.
- Có báo cáo đo offline 1/7/30 ngày, performance trên cấu hình tham chiếu và danh sách thiết bị chưa kiểm.
- Asset tạm không còn trong nội dung release; nhạc/âm thanh có nguồn sử dụng rõ; setting mute/reduced motion hoạt động.
- Các giới hạn còn chấp nhận được, nếu có, được ghi trong release notes; không giấu dưới trạng thái “đã test hết”.

<a id="mfm-12"></a>

<a id="spec-12"></a>

## 12. Quy trình tiếp tục code, bàn giao và quản lý thay đổi

<a id="spec-12.1"></a>

### 12.1. Sổ tiến độ và checkpoint

[docs/progress.json](docs/progress.json) là sổ canonical; [docs/progress.md](docs/progress.md) và PHASE_STATUS được generate. Sổ đã tồn tại trước P00 để phục vụ điều phối; P00.01 vẫn phải kiểm checkout mới. Không sửa Markdown sinh sẵn hoặc đánh dấu hoàn thành dựa trên tài liệu.

Trạng thái: PLANNED → IN_PROGRESS → IMPLEMENTED → IN_REVIEW → VERIFIED; DEPLOYED cần release/live evidence, BLOCKED có reason/retry. VERIFIED không đồng nghĩa DEPLOYED. Các cổng dependency phải hợp lệ ở cả task và phase.

Checkpoint ghi identity/commit/build/content/schema, phase/task, files thay đổi, quyết định, kết quả, lỗi, phần còn thiếu, bước tiếp và tài liệu cần đọc. Evidence gắn input/fixture, check/counterfactual/regression, save impact, ảnh đã xem nếu liên quan visual và review thật. [CLI README](tools/validation/README.md) cùng [DoD](docs/rules/DEFINITION_OF_DONE.md) định nghĩa schema cụ thể; không duy trì template sổ thứ hai dễ bị lệch.

<a id="spec-12.2"></a>

### 12.2. Quy trình mở một phiên làm việc

1. Đọc yêu cầu mới nhất và `AGENTS.md` thực tế trong repo; kiểm tra nhánh, HEAD và diff đang có.
2. Đọc progress, các quyết định còn hiệu lực, schema/content version và lỗi chặn phase.
3. Xác định task tiếp theo từ mục 10; đọc mục đặc tả liên quan trước khi sửa code.
4. Kiểm tra module tương đương đã tồn tại chưa. Nếu đã có, mở rộng đúng chỗ thay vì tạo một implementation thứ hai.
5. Ghi đường thực hiện ngắn: command/state nào đổi, UI nào nối, save có cần migration, fixture nào đủ chứng minh.
6. Triển khai các phần đã được giao. Thông báo tiến độ bằng tính năng/nguyên nhân/rủi ro cụ thể, không liệt kê mọi lệnh terminal.
7. Chạy kiểm tra cần thiết cho thay đổi; sửa lỗi có thể tự xử lý trong phạm vi.
8. Cập nhật progress bằng bằng chứng; chốt commit và deploy khi thuộc phạm vi được cho phép.
9. Bàn giao kết quả và một bước tiếp tục cụ thể nếu công việc chưa kết thúc.

Nếu người dùng đã giao làm toàn bộ hoặc nhiều phase, tiếp tục qua phase kế khi cổng nghiệm thu đã đạt. Không tự dừng sau một skeleton rồi hỏi lại cùng một quyền đã được cho. Nếu người dùng chỉ giao một phase, hoàn thành đầy đủ phase đó.

<a id="spec-12.3"></a>

### 12.3. Prompt bắt đầu và resume duy nhất

Dùng nguyên [MASTER_EXECUTION_PROMPT.md](MASTER_EXECUTION_PROMPT.md) cho lệnh triển khai toàn game. Khi bị ngắt, dùng nguyên [RESUME_PROMPT.md](RESUME_PROMPT.md). Hai file ở root là nguồn prompt chính thức, tránh chép một bản cũ vào chương này.

Prompt bắt đầu yêu cầu kiểm repo thật, đọc skill/contract theo task, thực hiện dependency 20 phase, visual slice sớm, command/sim/save/UI đầy đủ, test phản chứng, independent review và evidence. Prompt resume phải đối chiếu checkpoint với HEAD/diff/build/save/map/revision, không bắt đầu lại hoặc tin trạng thái chưa xác minh. File prompt không thể tự chạy agent sau khi session đã kết thúc. Commit/push/deploy theo phạm vi đang được giao; revision 3.1.0 giữ nguyên pipeline tự động, không triển khai thủ công.

<a id="spec-12.4"></a>

### 12.4. Mẫu bàn giao một phase

~~~md
## Pxx · Tên phase

Trạng thái: implemented / verified / deployed
Commit:
Build ID:
URL:

### Người chơi làm được gì
- Hành động cụ thể và kết quả nhìn thấy.

### Cách thử trong 60–120 giây
1. Save/setup cần dùng.
2. Click/di chuyển/lựa chọn cụ thể.
3. Kết quả đúng phải quan sát.

### Bằng chứng kỹ thuật
- Test/fixture quan trọng và kết quả.
- Kiểm tra bảo toàn hàng/tiền nếu luật kinh tế đổi.
- Browser, viewport, thiết bị thực tế.

### Save và balance
- Schema cũ → mới, migration, backup.
- Content/config thay đổi và lý do.
- Kết quả trước/sau; phần chưa được playtest.

### Còn thiếu
- Task ID, mức độ, bước tái hiện.

### Bước tiếp theo
- Task ID, file và kết quả cần đạt.
~~~

<a id="spec-12.5"></a>

### 12.5. Quản lý thay đổi kinh tế và nội dung

Mọi tham số bán/thu/giao nằm trong content version, không rải literal ở UI. Sửa balance tạo diff có tên tham số, giá trị trước/sau và hệ thống chịu tác động. Không thay thời gian, giá và điều kiện mở của cùng một feature trong nhiều file không có nguồn chung.

| Loại thay đổi | Dữ liệu đang chạy phải giữ | Cách áp dụng |
|---|---|---|
| Giá bán lẻ cơ bản | Biên lai đã có không sửa | Giao dịch sau thời điểm cập nhật theo content đang hiệu lực |
| Giá hạt/công trình/upgrade | Lịch sử mua và tiền đã tiêu | Preview tính lại trước confirm; không trừ theo giá cũ UI |
| Yield/duration vụ | Snapshot vụ đã start | Vụ mới dùng config mới, hoặc migration minh bạch nếu có lý do đặc biệt |
| Recipe/cost máy | Input đã tiêu, output đã chốt | Mẻ hiện tại hoàn thành theo snapshot; mẻ sau dùng version mới |
| Order quota/reward | Hợp đồng đã nhận và escrow | Giữ nguyên; offer mới dùng version mới |
| Probability table | Roll đã chốt, RNG version và pending sample | Không reroll đồ cũ; dùng version mới cho cycle mới theo quy tắc |
| Unlock mới | Quyền đã có của người chơi | Không khóa lại đồ đã sở hữu chỉ vì tăng điều kiện |
| Xóa/đổi content ID | Tất cả tham chiếu save | Migration mapping rõ; không tự bỏ item lạ |
| Capacity thấp hơn | Hàng thật đang tồn | Không xóa phần vượt; giữ trạng thái over-cap có kiểm soát đến khi giải phóng |
| Nâng schema | Backup trước chuyển | Validate/migrate/validate/commit; future schema mở read-only/phục hồi |

Nếu lần cập nhật thay rule offline trong khoảng người chơi vắng, chọn một chính sách có version và ghi trong release notes. Mặc định: xử lý khoảng vắng bằng balance/schedule pack tương thích với save cũ theo mục 4.7, commit xong mới chuyển cấu hình cho các tác vụ tương lai. Snapshot vụ, mẻ và đơn đã nhận vẫn giữ kết quả đã chốt. Nếu thiếu pack tương thích, chặn cập nhật và cung cấp bản app/hotfix phù hợp; không đoán lại lịch sử bằng giá mới.

<a id="spec-12.6"></a>

### 12.6. Cách đọc số liệu cân bằng

- Tách thu nhập gộp, tiền ròng và doanh thu trọn đời. Mua hạt/feed là chi phí; chuyển hàng vào đơn chưa phải doanh thu.
- Tách tỷ lệ sản xuất có thể đạt và lượng thực sự đã tạo khi bị nghẽn. Không ghi “120/phút” nếu ruộng dừng vì kho đầy gần cả phút.
- Tách thời gian đổ đầy hợp đồng, chờ phương tiện và khoảng thao tác; ETA phải giải thích được từng phần.
- Phiên 30 phút đầu cần đường không may mắn: Lucky thường, không trúng mutation giá trị cao, không bắt bán Mega/Golden, không cần thị trường × 5.
- Cũng chạy đường chủ động tốt để đo mức cao. Không lấy đường tối ưu biết sẵn mọi click làm đại diện duy nhất của người mới.
- Cập nhật chỉ một nhóm tham số chính mỗi lần đo để xác định nguyên nhân; không thay cả giá, yield và unlock rồi kết luận chung chung.
- Không suy ra retention D 1/D 7 hoặc “game chắc chắn vui” từ mô phỏng. Phần này cần người chơi quay lại thực tế.

<a id="spec-12.7"></a>

### 12.7. Các đầu việc có thể song song và điểm cần đồng bộ

| Có thể tách làm song song | Phải thống nhất trước | Chỗ tích hợp |
|---|---|---|
| Art từng cây/máy | Content ID, sprite state, kích thước/pivot | Manifest và renderer |
| Panel UI và simulation | Command/result/selector contract | App composition |
| Unit simulation và dựng map | State schema, thời gian, location IDs | P03 walkthrough |
| Recipe/crop catalog và export UI | Đơn vị, SKU, quota/reward snapshot | P08/P09 |
| Offline engine và browser lifecycle | Clock semantics, save ownership, commit boundary | P10 |
| QA và cân bằng | Build/version/fixture seed, phạm vi thử | P14 |

Hai người/agent không cùng sửa một file tích hợp nếu chưa phân vùng. Reviewer phải đọc dữ liệu cuối, không chỉ tên commit. Cần ưu tiên phát hiện xung đột luật hơn tăng số task song song.

<a id="spec-12.8"></a>

### 12.8. Checklist chống “làm xong giả”

- [ ] Nút có command thật, lỗi thật và state thật; không chỉ toast “thành công”.
- [ ] Cây chín có hàng; hàng lên kệ phải rời kho; sale làm mất hàng và tăng tiền đúng.
- [ ] Xuất khẩu giao đúng quota và nhận RP một lần; nút Claim không gọi cộng lại.
- [ ] Nghiên cứu/upgrade đổi chỉ số thực, không chỉ chữ trên UI.
- [ ] Mẫu khóa thật sự bị loại khỏi mọi nguồn tự động.
- [ ] Offline có xử lý tiến trình và lưu watermark; báo cáo không là số ngẫu nhiên.
- [ ] Reload khôi phục được trạng thái khó, không chỉ farm trắng.
- [ ] Game dùng được dưới URL Pages thật, không chỉ localhost.
- [ ] Mỗi nội dung trong phạm vi 1.0 có nguồn mở, chức năng, UI và asset.
- [ ] Điều chưa kiểm tra được ghi đúng là chưa kiểm tra.

<a id="spec-12.9"></a>

### 12.9. Nguồn và căn cứ sử dụng

**Nguồn thiết kế của dự án**

1. [GDD V3 trong repository](MY_FARM_MARKET_GDD.md): ba business stage, map, retail, art, progression và các hệ thống được giữ. GDD V2.1 ở lịch sử Git là nguồn gốc, không là luật web hiện hành.
2. Master plan v1.0 ngày 29/12/2026: quyết định web single-player, stack, 20 phase theo dependency và bảng kiểm tra ban đầu. Bản 2.0 thay thế file này.
3. [Mã nguồn demo](https://github.com/Dreagont/My-Farm-Market/blob/main/index.html): tham khảo bố cục/màu/cảm giác của bản hiện tại; không lấy số dư demo làm cân bằng.

**Tài liệu kỹ thuật chính thức đã đối chiếu ngày 29/12/2026**

| Tài liệu | Điểm dùng trong kế hoạch |
|---|---|
| [Vite · Deploying a Static Site](https://vite.dev/guide/static-deploy.html) | Build ra dist, base theo đường dẫn repo, triển khai GitHub Pages bằng artifact |
| [PixiJS v8 · Application](https://pixijs.com/8.x/guides/components/application) | Khởi tạo Application bất đồng bộ, renderer/canvas/resize lifecycle |
| [MDN · Using IndexedDB](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API/Using_IndexedDB) | Transactions, mở/nâng version, lỗi khi đóng browser và phối hợp tab |
| [MDN · Page Visibility API](https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API) | Đọc trạng thái hiển thị để chuyển chế độ runtime |
| [MDN · Web Locks API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Locks_API) | Phối hợp quyền xử lý giữa các context khi API khả dụng |
| [MDN · Using Web Workers](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Using_web_workers) | Tách tính bù dài khỏi luồng giao diện |

Tài liệu chính thức dùng để kiểm tra API và giới hạn nền tảng. Các giá, phần thưởng, tỷ lệ mới, tọa độ map, ngưỡng UI, target hiệu năng và chi phí nâng cấp trong bản này là quyết định thiết kế của My Farm Market, không phải khuyến nghị được trích từ các nguồn trên.

<a id="spec-12.10"></a>

### 12.10. Điểm bắt đầu cụ thể

**Nếu repo vẫn chỉ có demo và tài liệu:** bắt đầu P00.01, ghi baseline, tạo project và preview; sau đó P01. Không bắt đầu bằng viết toàn bộ game trong một file index.html hoặc vẽ mọi panel trước khi có state.

**Nếu repo đã được code sau thời điểm tài liệu này:** đối chiếu HEAD/progress với task IDs, kiểm tra một vertical slice đang chạy và lỗi save hiện có; tiếp tục ở task thiếu đầu tiên. Không xóa code đã làm chỉ để cấu trúc giống hệt tên file gợi ý.

**Điều kiện kết thúc dự án 1.0:** toàn bộ 20 phase theo dependency và các cổng nghiệm thu tương ứng đã đạt, các giới hạn thực tế được ghi trong release notes, người chơi có thể tạo farm → phát triển → đóng game → quay lại → tiếp tục tiến trình dài hạn.
