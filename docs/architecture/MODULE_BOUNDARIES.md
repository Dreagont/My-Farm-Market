# Ranh giới module và cách kiểm tra phụ thuộc

Đọc [§2.2, bảng đường dẫn và trách nhiệm](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-2.2) trước P00.04, P00.05 và mọi lần thêm tầng hoặc API. Kiểm tra đường import theo mã thật, kể cả alias, tệp xuất lại và đường tương đối. Tên như `src/sim/inventory.ts` ở §2.2 và `src/sim/inventory/` ở P01.06 biểu diễn cùng trách nhiệm. Chọn một nơi triển khai và một API công khai.

| Tầng | Đầu vào được phép | Sản phẩm giao cho tầng khác | Dấu hiệu sai cần chặn trong review |
|---|---|---|---|
| `core` | Không phụ thuộc tầng dự án khác | ID, phép tính nguyên, PRNG, UTC/work, hàng đợi | `numeric` đọc ví toàn cục, `time` đọc giờ giữa công thức |
| `content` | `core` | Catalog đã validate, schema, config `WEB_BALANCE_V3`, chuỗi tiếng Việt | Lookup tự thay ID thiếu bằng carrot, dịch thuật chứa điều kiện unlock |
| `sim` | `core` và `content` | State, command, engine, selector chỉ đọc, sự kiện và delta | Import IDB, DOM, Pixi, gọi phát âm thanh hoặc lấy RNG từ particle |
| `platform` | API công khai của sim cho phần liên quan | Clock và lifecycle, codec/save, lease, worker, âm thanh | Ghi save thẳng từ worker, tự điều chỉnh loot trong deserialize |
| `view` | Snapshot, API công khai và ý định người chơi | Pixi scene, camera, điều hướng, đích tương tác, pool | Sprite tự sửa `GameState`, NPC biến mất làm hủy doanh thu |
| `ui` | Query và kết quả lệnh | HUD, panel, focus, lỗi có đường khắc phục | Tính giá lại, sửa số dư, tự tạo quà khi mở tooltip |
| `app` | Các API cần để kết nối tầng | Một host, adapter, routing input, bootstrap và vòng đời | Chứa quy tắc giống cây, giữ thêm ví hay tự viết công thức offline |

## Kiểm tra từ P00

1. Cho lint chạy trên checkout sạch trong CI. Thử import ngược `sim → platform/save` và `content → sim/state` trên bản thử. Phải thấy lỗi trỏ đúng file và import, rồi gỡ vi phạm và chạy lại. Kiểm một đường qua alias nếu repo dùng alias.
2. Giữ interface clock, RNG và storage ở phía gọi hợp lệ. `app` đưa adapter thật vào. Test cấp adapter có thể tái hiện lỗi. Nếu logic chỉ chạy được khi có `window`, canvas hay loa, tách phần thuần để chạy cả trong replay và worker.
3. P00.08 nối validator vào đúng catalog đóng gói. Thử ID trùng, số âm, tham chiếu mồ côi và asset thiếu. Trước khi mở nội dung mới, thêm kiểm tra theo [§11.6](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.6), gồm đồ thị nguồn recipe, mốc cấp, odds và đường nhận entitlement. Báo lỗi đến file, ID và trường. Kiểm tra tài liệu không thay validator content của game.

## Theo dấu một thay đổi

| Thay đổi | Nơi đặt luật | Điểm nối cần kiểm |
|---|---|---|
| Ruộng chín khi đang đi tới | `sim/farming` chốt cycle và loot table | `view/navigation` giữ target, đọc lại trước hành động. Hủy đường cũ thì không tự thu |
| Hết táo khi ép | `sim/production` chốt input và output, `sim/inventory` giữ reservation | `sim/queries` báo thiếu theo free và owner. UI cho đổi recipe kế, không sửa mẻ đang chạy |
| Hủy đơn lúc kho đầy | `sim/export` chọn trạng thái cuối, `inventory` chuyển escrow | Save giữ `reclaim.pending`, UI cho nhận dần. Reload không phát hàng mới |
| Bán giữa kỳ nhu cầu | `sim/schedules` chọn kỳ, `market` dùng giá lúc thanh toán, `progression` đọc doanh thu | HUD và NPC đọc kết quả bán, tooltip không roll lại demand |
| Chuyển tab khi đang tính bù | `platform/ownership` và `platform/save` kiểm epoch và revision | `app` hủy worker cũ, dựng lại từ snapshot mới. Chưa nhận quyền thì UI chỉ xem |

## Hợp tác và kiểm tra tích hợp

Thống nhất ID, đơn vị, union kết quả, selector, schema và người sở hữu file nối trước khi giao song song theo [§12.7](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-12.7). Khi ghép UI với mô phỏng, đọc diff của cả hai, kiểm đường lỗi và hành vi thật. Thử mở panel nhiều lần, thay góc nhìn, hủy thao tác bằng Esc. Số lệnh kinh tế không đổi nếu chưa xác nhận. Với thao tác tại chỗ, kiểm cả điểm đứng và ý định còn hợp lệ theo [§8.3](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-8.3). Với tác vụ quản lý từ HUD hoặc automation đã mở, không bắt người chơi chạy tới từng ô.

## V3 · Các module thêm và điều kiện không phụ thuộc scene

`content/world` chứa map/stage/layout catalogs; `sim/world` kiểm sở hữu và placement; `sim/expansion` tạo quote và transform dữ liệu; `view/maps` chọn/mount/dispose scene. Chữ ký và trách nhiệm đầy đủ ở [Multi-map Architecture](MULTI_MAP_ARCHITECTURE.md#3-module-và-api-nối-nhau). Quy tắc import cũ vẫn áp dụng, không cho `sim/expansion` import assets, IDB hoặc DOM.

Kiểm bằng fault import và headless replay: sim không được đọc activeMapId, renderQuality, visibility của sprite, texture.loaded hoặc danh sách NPC đang hiện. Visibility toàn ứng dụng được clock/lifecycle adapter chuyển thành mode interval công khai, không phải trạng thái của từng map. Layout walkability có tác động placement/retail được tính từ authoritative geometry; cosmetic NPC path không quyết định sale.

Một AssetManager sở hữu shared textures, scene chỉ giữ reference theo scope. Một SaveAdapter commit cả profile, không một saver cho mỗi map. Mọi asynchronous result của scene cần generation token trước khi publish. Vì shared files được nhiều người sửa, thống nhất MapId, EntityLocation, query/result, expansion receipt và disposal interface trước khi làm song song.
