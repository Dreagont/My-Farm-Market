# Rendering Architecture V3 — PixiJS v8

## 1. Trạng thái và API đã đối chiếu

Đây là kiến trúc triển khai, chưa là shader đã compile hoặc số đo GPU. Tài liệu chính thức được mở ngày 2026-12-29. P00/P15 phải pin phiên bản PixiJS v8 trong lockfile và chạy API smoke test của đúng phiên bản đó trước khi viết shader. Không dùng signature v7 hoặc API private chỉ vì ví dụ cũ chạy được.

| Nguồn chính thức | Điều được xác minh | Quyết định dự án |
|---|---|---|
| [Rendering guide](https://pixijs.com/8.x/guides/components/renderers) | WebGL là đường production được khuyến nghị; WebGPU/Canvas có giới hạn thử nghiệm | Bản 1.0 mặc định WebGL; không tự chọn backend chưa được kiểm |
| [Filter API v8.24.0](https://pixijs.download/v8.24.0/docs/filters.Filter.html) và [Filters guide](https://pixijs.com/8.x/guides/components/filters) | Custom Filter nhận program tương ứng backend; thiếu program có thể bỏ hiệu ứng | Kiểm capability trước mount; không coi silent skip là fallback hợp lệ |
| [Textures](https://pixijs.com/8.x/guides/components/textures) | Texture là view của TextureSource; sampling và GPU residency thuộc source | Atlas chung được quản ownership/refcount; nearest cho pixel sprites |
| [Assets manifests](https://pixijs.com/8.x/guides/components/assets/manifest) | Assets hỗ trợ manifest và bundle | Bundle shared + active-map + content-unlock, không tải cả game mỗi lần đổi map |
| [Garbage collection](https://pixijs.com/8.x/guides/concepts/garbage-collection) | GPU resource cần lifecycle riêng; source có thể unload khỏi GPU | Teardown chủ động, không chờ JavaScript GC |
| [Performance tips](https://pixijs.com/8.x/guides/concepts/performance-tips) | Batching/filter area/culling cần profile theo cảnh | Culling theo chunk và bounds, ít filter nhóm, không filter mỗi cây |

WebGPU chỉ được bật tùy chọn sau khi có `GpuProgram`/WGSL tương đương, backend parity screenshots, shader compile checks, context/device-loss tests và benchmark. WebGL dùng `GlProgram`; `Filter` truyền options object với typed uniform resources. Không nhập plugin filter bên thứ ba nếu chưa kiểm tương thích v8, quyền và chi phí. Không yêu cầu WebGPU để chơi.

## 2. Ranh giới

`Simulation → immutable RenderSnapshot + committed PresentationEvents → ActiveMapView → Pixi renderer`. HTML UI đọc selector DTO, gửi command về authoritative dispatcher. Renderer không giữ wallet/inventory RNG, không sản xuất hàng, không tính khách mua hoặc commit expansion. Cosmetic RNG có stream riêng, không được gọi gameplay RNG.

Snapshot chứa map kind, geometry revision, entity states, production phase, stock ratios, weather/day state và activity counters. Presentation event có receipt ID, entity ID, amount đã chốt và simulation timestamp. View đã xem receipt không được phát thưởng lần nữa; event bị bỏ do cap/pause chỉ mất hình tạm, không mất dữ liệu. Sau load view dựng trạng thái cuối; không replay toàn bộ lịch sử offline.

| Module dự kiến | Sở hữu / trách nhiệm | Không sở hữu |
|---|---|---|
| `MapViewController` | Map generation token, active view, camera preferences, transition | Tiến trình business stage hoặc save revision |
| `MapAssetManager` | Bundle leases, CPU cache, GPU residency, upload queue | Quyền mở map, cấp vật phẩm |
| `WorldScene` | Tile chunks, Y-sorted actors, fixture views, labels | Production clock, queue thanh toán authoritative |
| `LightingPass` | Lightmap/emission targets và uniforms | Buff ngày/đêm hoặc RNG thời tiết |
| `WaterPass` | Water ROI, depth/mask/flow data, reflection sample | Collision sông, thời gian sản xuất |
| `FxScheduler` | Pool, caps, priorities, reduced motion, dedup receipts | Quest/achievement completion |
| `MapAudio` | Ambience/music crossfade theo active map | Lịch economy hoặc reward |
| `DiagnosticsOverlay` | Draw calls, pass size, GPU byte estimate, live object counts | Giả định FPS trên thiết bị chưa đo |

## 3. Pass graph và thứ tự

1. **CPU preparation:** lấy snapshot tại revision đã commit; giải cosmetic poses, cull visible chunks, cập nhật stable sort khi object đổi hàng. Không đọc asset size để quyết định collider.
2. **Static terrain:** grass/soil/path/floor, tileset atlas; chunk 16×16 tile. Cache geometry/sprite batches, không raster cả map vào ảnh nền gameplay.
3. **Water inputs:** low-resolution authored depth/mask + visible riverbed; High/Ultra capture eligible reflected silhouettes trong ROI riêng. Không capture HUD, particles hay water vào chính reflection.
4. **Water surface:** masked quad/mesh trên vùng nước, depth color/refraction/caustic/glint; bridge luôn render sau nước.
5. **Ground shading:** baked contact/AO, cast shadow masks và selection ground marker.
6. **Bodies:** crop/pen/building/customer/employee/vehicle theo sort chân. Roof/canopy là split layer, fade khi che selection/player.
7. **Light composition:** lightmap multiply cho world, additive emissive mask; directional highlights và local lights có hạn. Hình base không bị blur. Lightmap mềm là texture riêng.
8. **Feedback/weather:** output, coin, rain, sun shafts, pollen; effect có thể nằm dưới light composite nếu cần nhận ánh sáng theo manifest. World labels đặt sau grading, không bị giảm tương phản.
9. **Optional selective bloom:** chỉ mask emissive, không lấy toàn scene bright-pass. Blur mask nhỏ, composite nhẹ. Không blur/copy HTML UI.
10. **HTML:** HUD/panels/focus/error/toast độc lập canvas và world post effects.

Offscreen render targets giới hạn viewport/ROI, không bằng toàn map 2048×1792 chỉ vì map lớn. `renderer.render({container,target,clear})` là kiểu gọi v8; framebuffers giữ size theo preset, resize pooled theo bucket. Filter area khai báo rõ để không đo toàn cây scene mỗi frame. Shadow/reflection/water targets tách để không đọc/ghi cùng texture trong một pass.

## 4. Pixel presentation

`texture.source.scaleMode='nearest'`; world anti-alias off. Mipmap pixel sprites tắt. Resolution/DPR cap theo [presets](GRAPHICS_PRESETS.md); texture source resolution và camera zoom là hai khái niệm riêng. Camera transform snap ở render boundary; authoritative coordinates không bị làm tròn. HTML chữ không raster vào lightmap. Alpha premultiplication theo loại data/color texture và backend, kiểm alpha-edge bằng ảnh trên nền sáng/tối; không tự trộn straight/premultiplied data.

Base world vẽ crisp trực tiếp; post color transform không sampling lân cận. Các pass có sampling mềm chỉ xử lý light/emission/reflection data. Khi zoom overview, crop LOD là cluster do artist làm, không blur atlas. World labels giữ kích thước CSS tối thiểu và gom theo source.

## 5. Lifecycle chuyển map

State máy view: `Absent → Loading → Ready → Active → Suspending → Released`, với `Failed` có Retry. Chỉ một `ActiveMapView`; simulation của mọi map đã mở sống độc lập.

1. Đọc map target đã unlock từ selector; giữ selection/camera map cũ. Tăng `viewGeneration`; tạo bundle lease theo manifest.
2. Load bundle cần thiết, giữ world cũ và UI dùng được. Overlay chỉ nói đang mở map; không biến lỗi mạng thành mất save. Navigation click mới hủy request cũ về mặt quyền mount.
3. Sau load, kiểm generation còn mới và map vẫn hợp lệ. Upload GPU có budget, dựng view từ snapshot **mới nhất**, không snapshot lúc bắt đầu tải.
4. Atomic view swap: tháo tickers/listeners/audio của map cũ, mount map mới, restore/clamp camera và selection, fade 200–400 ms nếu asset sẵn sàng. Không await fade để commit dữ liệu.
5. Release view cũ: particles/actors/light targets/reflection targets trả pool hoặc destroy; map-only textures unload GPU; refcount shared atlas giảm nhưng chỉ unload khi không còn user. Cache CPU theo budget.
6. Request cũ hoàn tất sau khi đổi sang map khác chỉ release lease; không remount hoặc tạo listener mồ côi. Load thất bại giữ map cũ, Retry/Return, simulation tiếp tục đúng.

Không giữ ticker, animated sprite, cosmetic pathfinding, light/water update hoặc ambience trên inactive map. Global worker vẫn chạy crop/pen/processing/retail/export/timed events. Active map không là tham số của deterministic transition. 100 map switches phải giữ một input bridge, một active view và lượng pooled resources ổn định sau warm-up.

## 6. Bundle và memory ownership

- `shared.core`: terrain chung, avatar, icons nhỏ, UI fonts; leased khi app đang chạy.
- `map.home`: home/mixed/crop visual layers và content cần cho save; `map.market`: retail modules/tier; `map.ranch`: pens/loài.
- `content.<group>`: crop/animal/machine unlocked; không tải atlas endgame chỉ để vẽ locked silhouette.
- `fx.<preset>`: water/light/weather/emission assets; preset thay có transaction view-level và rebind đầy đủ.
- Sprite destroy không được destroy TextureSource chung. `Assets.unload` hoặc source GPU unload chỉ do asset manager sau lease 0; scene không gọi riêng.
- CPU decoded image có thể giữ cho back-navigation trong byte budget; GPU không giữ mọi atlas cả ba map. Cache policy LRU theo bytes, không theo “ba map nhỏ chắc ổn”.

## 7. Context loss và tính khả thi

WebGL context loss: giữ current save/simulation, dừng submission renderer, hiện panel khôi phục. Khi restore, tạo lại targets/programs và upload từ manifest/cache, dựng active view từ latest snapshot; không reset clock/RNG hoặc trả grant. Nếu restore thất bại, cho Retry/reload và xuất save; không thay farm bằng ảnh tĩnh rồi báo đã chơi được. Backend capability không đủ yêu cầu preset thì báo preset khả dụng và sự khác biệt rõ; không tắt shader bắt buộc âm thầm.

P15 kiểm cơ sở API/asset/pixel/lifecycle. P16 có directional/contact shadows, water shader cơ bản, selective bloom và loop/save thật trong một vùng nhỏ. P19 nâng reflection/refraction/caustics/weather/quality presets. P14 kiểm context recovery, device matrix và ledger parity. Không cần shader 3D PBR/normal maps toàn bộ asset để đạt mục tiêu; chọn authored masks + bounded GPU passes.
