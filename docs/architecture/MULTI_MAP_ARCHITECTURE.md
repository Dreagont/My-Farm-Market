# Kiến trúc nhiều map · V3.0

Đây là hợp đồng triển khai, chưa phải bằng chứng game đã chạy. [World Progression](../gameplay/WORLD_PROGRESSION.md) quyết định stage và quyền mở; [World Design](../design/WORLD_DESIGN.md) quyết định hình học; [Map Migration](MAP_MIGRATION.md) quyết định giao dịch mở rộng. Một hồ sơ có **một SimulationHost, một đồng hồ, một Wallet và một inventory**. Đổi map chỉ đổi nơi quan sát và nhập liệu.

## 1. Map identity và quyền sản xuất

| Business stage | Map đang tồn tại | Loại của `farm_home` | Sức chứa sản xuất tối đa | Giới hạn store |
|---|---|---|---|---|
| 1 · Family Farm | `farm_home` | `family` | 12 ô dùng chung crop/pen | Tier 1–3 |
| 2 · Growing Business | `farm_home`, `market` | `mixed` | 36 ô dùng chung crop/pen | Tier 4–6 |
| 3 · Agricultural Empire | `farm_home`, `market`, `ranch` | `crop` | 36 crop tại home + 36 pen tại ranch = 72 | Tier 6 giữ lúc mở; nâng riêng lên 7–9 |

`farm_home` không bị xóa rồi tạo lại khi đổi tên. `market` và `ranch` chỉ được tạo bởi giao dịch expansion hợp lệ. Một tab khóa của map tương lai không phải map đang mô phỏng. Supermarket, processing bays, kho, Mega pedestal và dịch vụ có footprint riêng, không chiếm quota production. Owned khác unlocked: được phép mua một ô không đồng nghĩa đã sở hữu ô đó.

Base tile = 16 world pixel. Home có bounds 64 × 56 tile ở Stage 1 và 96 × 80 ở Stage 2/3; market 128 × 112; ranch 96 × 80. Home/ranch có potential grid 6 × 6, mỗi ô 6 × 6 tile, pitch 8, góc trên trái `(8+8c,16+8r)`. Stage 1 chỉ cho mua `r=0..2,c=0..3`; save mới sở hữu `r0c0`. Mở rộng home giữ nguyên mọi tọa độ ô cũ. Các vùng dịch vụ, cửa và collider lấy từ WORLD_DESIGN, không tính từ pixel trong ảnh reference.

## 2. State có một chủ sở hữu

| Nhánh state | Trường cần lưu | Ý nghĩa và bất biến |
|---|---|---|
| `header` | Version, revision, sequence, simulatedThroughUtc, workQ | Dùng chung mọi map; không có đồng hồ theo map |
| `world` | businessStage, layoutRevision, completedExpansions | Stage tăng qua giao dịch; layoutRevision tăng khi ownership/placement/topology đổi |
| `world.maps[mapId]` | kind, layoutVersion, ownedPlotIds, placements, serviceBayAssignments | Map không giữ thêm Wallet hay inventory |
| Entity registries | fields, pens/animals, machines, warehouses, store, employees, Mega | Entity ID độc lập vị trí, mỗi entity có đúng một location hoặc depot |
| `warehouse` / `store.shelves` / `export` | Stacks, reserves, escrow, pending, shelf assignment, service remainder | Là các location của một ledger toàn doanh nghiệp, không phải bản sao mỗi map |
| `progression` / `collection` / `schedules` | Research, rank, discovery, achievements, contracts, buffs, quests | Chuyển map không reset kỳ, bộ đếm, RNG hay lịch |
| `settings.device.mapViews` | lastActiveMapId; camera, zoom, selectionId, followMode từng map | Preference trình bày; thiếu/hỏng có default an toàn, không sửa kinh tế |

Hợp đồng kiểu tối thiểu để triển khai, không phải source gameplay đã được thêm:

```ts
type MapId = 'farm_home' | 'market' | 'ranch';
type MapKind = 'family' | 'mixed' | 'crop' | 'supermarket' | 'animal';
type BusinessStage = 'family' | 'growing' | 'empire';
type EntityLocation =
  | { kind: 'production_plot'; mapId: MapId; plotId: string }
  | { kind: 'service_bay'; mapId: MapId; bayId: string }
  | { kind: 'depot' };
interface WorldState {
  businessStage: BusinessStage;
  layoutRevision: bigint;
  maps: Partial<Record<MapId, MapState>>;
  completedExpansions: Partial<Record<'grand_opening' | 'great_ranch', ExpansionReceipt>>;
}
```

`MapState` và `ExpansionReceipt` phải được định nghĩa đầy đủ theo các bảng ở đây và MAP_MIGRATION trước khi code P01/P17. Stage 1/2/3 là nhãn thứ tự hiển thị của `family`/`growing`/`empire`, không phải enum lưu trữ thứ hai. Không dùng `Partial` để bỏ kiểm sự hiện diện: runtime schema phải enforce tập map đúng stage. Plot key có namespace, ví dụ `plot:farm_home:0:0`, `plot:ranch:0:0`; entity, production cycle, animal specimen và batch IDs không đổi khi chuyển location. ID map/plot không lấy từ tên hiển thị. Nếu về sau cần nhập schema cũ có `plot:r:c`, dùng alias version cụ thể; repo hiện tại chưa có production save public để tự bịa migration lịch sử.

## 3. Module và API nối nhau

| Module đề xuất | Trách nhiệm | Không được làm |
|---|---|---|
| `content/world` | Stage map catalog, bounds, service bays, loại placement, adjacency | Điều chỉnh giá theo camera hoặc lượng asset đã tải |
| `sim/world` | Ownership, valid placement, kiểm tham chiếu, stage queries | Khởi tạo Pixi scene |
| `sim/expansion` | Requirements, quote, preview plan, draft chuyển trạng thái | Đợi animation hoặc sửa GPU texture |
| `sim/queries` | `WorldOverview`, `MapSummary`, `PreviewExpansion`, `EntityLocation`, `ProductionOverview` | Tiêu RNG, nhận quà hoặc tạo map trong lúc đọc |
| `platform/save` | CAS commit cả hồ sơ, backup và report | Lưu từng map vào các transaction độc lập |
| `view/maps` | MapViewController, scene factory, renderer lifecycle, camera preferences | Giữ inventory mirror có quyền ghi |
| `view/assets` | Bundle/refcount, preload, eviction, context recovery | Cấp quyền mở map chỉ vì tải bundle xong |
| `ui/navigation` | Tabs, deep links, warnings, keyboard focus and mouse routing | Thay businessStage trực tiếp |

Không thêm worker riêng cho mỗi map. Scheduler duy nhất lập sự kiện cho **mọi entity đủ quyền**, dùng timestamp, priority và stable entity ID. Event sản xuất tham chiếu entity ID; lookup location lúc hiển thị để thông báo theo đúng nơi sau migration. Queue dựng lại từ state không được nhân event cùng operationId.

## 4. Active/inactive là hai chế độ view

| Hoạt động | Map active | Map inactive |
|---|---|---|
| Crop/animal growth, production, retail, automation, export, timed mechanics | Cùng engine | Cùng engine, cùng hiệu suất online nếu tab đang active |
| Authoritative layout reachability, employee capacity, shelf assignment | Có | Có; layout invalid không được hợp thức hóa bằng unload |
| Sprite animation, cosmetic NPC A*, particles, lights, water, ambience | Theo preset và culling | Không chạy |
| Inventory, balances, RNG, contracts | Đọc global state | Không có bản sao |
| Asset references | Shared + active map + preload hữu hạn | Chỉ cache CPU/bundle cần thiết theo ngân sách |

**Inactive map không phải offline gameplay.** Tab hiện vẫn dùng online work rate trên cả ba map. Chỉ visibility/lifecycle toàn ứng dụng quyết định online/offline. Nếu tab ẩn thì cả doanh nghiệp chuyển cùng mode, áp hiệu suất offline một lần vào work clock; thời gian vắng không bị chặn số ngày.

Điều kiện tương đương: cùng initial economic state, seed/version, command log và mode timeline thì `EconomicProjection(finalState)` phải bằng nhau bit-for-bit dù đổi active map, FPS, preset, tắt animation hoặc chưa tải asset. Projection loại camera/audio/selection, diagnostic timings và số lần flush kỹ thuật; giữ mọi qty, coin, RP, cycle, snapshot, RNG cursor, remainder, grant, ownership, ledger và simulatedThroughUtc. Không so một đoạn offline 70% với online 100% rồi yêu cầu cùng sản lượng; đối chứng offline phải dùng cùng mode hoặc work tương đương đã nêu trong fixture.

## 5. Chuyển map và xử lý thao tác đang chạy

`switchTo(mapId, focusTarget?)` là view intent, không phải economic command. Flow:

1. Đọc stage và map availability từ host. Map chưa mở trả thông tin expansion; không mount scene rỗng và không tạo state.
2. Ghi camera/zoom/selection hiện tại vào settings; tăng generation token của controller. Hủy drag, placement ghost chưa xác nhận, phím đang giữ và local walk intent chưa dispatch. Lệnh kinh tế đã dispatch vẫn hoàn tất và nhận receipt toàn cục.
3. Đảm bảo bundle shared và bundle map đích. Khi load chậm, hiện tiến độ, cho hủy và giữ snapshot hiện tại; host vẫn tiến thời gian. Warm path nhắm 200–400 ms; cold load báo riêng, không hứa thời gian trước benchmark.
4. Mount scene mới chỉ khi token vẫn là request mới nhất. Một request A→B→C có kết quả B về trễ phải release reference của B, không thay active map thành B. Không hủy dữ liệu mô phỏng của B.
5. Chuyển render owner duy nhất. Dừng ticker, listener, audio, particle và path jobs của scene cũ; có thể dùng ảnh chụp tĩnh ngắn trong transition, không chạy hai map đầy đủ.
6. Khôi phục camera đã clamp vào bounds mới và vùng nhìn sau HUD. Selection tồn tại nhưng đã đổi map thì resolve location mới; selection đã kết thúc chuyển sang source panel hoặc bỏ chọn có thông báo nhẹ.
7. Release map-specific GPU resources không còn reference, pool render textures theo ngân sách. Shared atlas không được destroy do một map rời đi. Settings debounce không được đưa wallet vào transaction thứ hai.

Trong lúc thu hoạch/bán/chế biến/Rush/mutation, map switch không thêm, hủy hoặc thực hiện lại giao dịch. Feedback của event đã xảy ra ở map cũ được gộp thành toast/chỉ báo theo policy, không replay toàn bộ queue animation khi quay lại. Receipt `replayed=true` không phát SFX/confetti lần hai.

## 6. Input, quản lý từ xa và điều hướng tới lỗi

Desktop dùng map bar; phím `1/2/3` chọn tab đang hiện theo thứ tự business navigation, không xử lý khi input hoặc modal giữ focus. Stage 1 chỉ có Family Farm; Stage 2 Supermarket/Mixed Farm; Stage 3 Supermarket/Crop Farm/Animal Farm. Khi resize vẫn giữ thứ tự focus, thao tác chuột và hit area theo UI_DESIGN_SYSTEM. Thứ tự tab UI không đổi map ID.

Walk-to trước hành động tại chỗ là input presentation. Khi dispatch, command mang stable target/cycle và engine kiểm quyền, trạng thái, tồn và tiền; không đọc camera/activeMapId/sprite position. Remote management sau khi mở quyền gọi cùng command và cùng lỗi. UI không cấp automation bằng cách gọi lặp Harvest từ map summary. Công cụ chưa mua vẫn chưa hoạt động khi xem remote overview.

Global overview cho phép đổi phân bổ, recipe kế, reserve, ngân sách, automation, shelf priorities, nhận/dispatch order và research theo quyền đã mở. Manual harvest/plant từ xa chỉ xuất hiện khi tool tương ứng cho phép; thiếu tool thì nút đi đến nguồn. Không buộc chuyển map để xác nhận từng thành phẩm của automation.

Notification gồm eventId, sourceEntityId hoặc orderId, severity, createdAtUtc và action. Query resolve map lúc bấm. Các nhóm: thiếu hàng supermarket; mutation cần bảo vệ; feed hết; order Ready; máy blocked; Mega threshold. Một source giữ một cảnh báo cùng loại và cập nhật số lượng; capping danh sách UI không xóa authoritative pending/quyền thưởng. Hết điều kiện thì đóng cảnh báo, không thay kinh tế. Keyboard focus chuyển tới panel có heading và có nút trở lại.

## 7. Load, unload và recovery

Asset bundles theo `shared`, `family`, `mixed/crop`, `market-tier-group`, `animal`, optional FX/audio. Shared textures được tham chiếu theo owners; cache CPU metadata có thể giữ, GPU texture của map khác chỉ giữ khi nằm trong ngân sách/preload policy. Tách scene-owned disposable resources và application-owned renderer/asset registry. Dispose idempotent để gọi lại không crash.

Context loss chỉ làm hỏng view. Host vẫn giữ save/ownership và clock; dừng render, hiện recovery shell, tải lại bundle active map và dựng từ latest snapshot. Nếu không phục hồi, giữ xuất save và quản lý lỗi; không gọi NewGame. Bị lỗi asset của market sau Grand Opening vẫn giữ Stage 2 đã commit; người chơi được xem home/global overview và retry market, không hoàn fee rồi chạy expansion lần nữa.

Memory/resource acceptance: MAP-01 lặp 100 lần, đếm listeners/subscriptions/tickers/audio sources/map containers/textures/pools trước và sau warm-up. Bộ nhớ phải ổn định trong budget đã đo, không chỉ tổng JS heap một lần. Pending async tải về sau dispose phải bị token check. Kiểm unload/context loss trong PERF-V3 của [Performance](../testing/PERFORMANCE.md).

## 8. Bàn giao và phản chứng

P01 đặt state tương thích multi-map trước nội dung; P15/P02 dựng asset/render lifecycle; P16 chứng minh slice; P17 tích hợp market/Mixed Farm; P18 tích hợp split ranch; P10 tính bù cả doanh nghiệp. [V3 test cases](../testing/V3_TEST_CASES.md) giữ MAP-01..10 và SIM-MAP-01..09.

Chặn nghiệm thu nếu tắt map làm ngừng bán, có hai warehouse authority, chuyển tab tạo draw mới, scene cũ giữ listener hoặc map mới không thể khôi phục sau reload. Bằng chứng gồm command log, economic projection diff, resource counts, browser trace và ảnh đã xem. Tài liệu này không tự cấp kết quả gameplay, Visual QA hay FPS.
