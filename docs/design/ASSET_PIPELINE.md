# Asset Production Pipeline V3

## 1. Trạng thái và nguồn

[Manifest V3](../../references/assets/manifest.v3.json) là danh sách sản xuất có schema thật. Mọi entry ban đầu `planned`: đường nguồn/xuất mô tả đích phải tạo, không chứng nhận file đã tồn tại. Hai approved PNG là **reference style**, nằm ngoài runtime manifest. Không đóng gói reference, ảnh concept, tài liệu, save cá nhân hoặc source làm việc vào bản game.

Cổng P15 tạo pipeline và bộ mẫu; P16 duyệt visual slice trước sản xuất diện rộng. P13 chốt đủ catalog; P14 release validator không chấp nhận planned/draft asset bắt buộc. Revision hiện tại không tạo hàng trăm sprite placeholder để giả tiến độ.

## 2. Quy trình từng asset

1. **Brief:** tra content ID, map, state, footprint, usage và acceptance. Chốt native/frame dimensions, pivot, visual bounds, palette, shadow behavior trước khi vẽ.
2. **Source:** vẽ pixel gốc theo [rules](PIXEL_ART_RULES.md), layer rõ base/highlight/emissive/shadow. Lưu source chỉnh sửa được tại `art/source/<category>/<asset-id>.aseprite` hoặc PNG+layer metadata có lý do. Original hoặc licensed có provenance; không cắt sprite từ concept/game khác.
3. **Animation:** các frame cùng canvas/pivot, hướng cố định; ghi frame indices/FPS/loop. State ready/running/starved/blocked khác rõ. Một file source có thể xuất nhiều sheet, ID không thay theo tên layer ngẫu nhiên.
4. **Raw export:** PNG RGBA không smoothing tại `art/export/<category>/<asset-id>.png`; nativeResolution là kích thước sheet, frameDimensions là kích thước mỗi frame. Chạy dimension/state/path validation trước pack.
5. **Atlas:** pack bằng tool được pin tại P15, deterministic sort theo asset ID; mặc định 1024², page tối đa2048² theo preset; extrude 2 px/gutter 2 px, no frame rotation, giữ orig/trim/pivot. Groups phân theo shared/map/content, không một atlas toàn game.
6. **Runtime mapping:** xuất Pixi spritesheet JSON + PNG tại `public/assets/atlases/<group>.<content-hash>.*`; manifest runtime map alias→sheet/frame/animation. Dùng Vite base URL cho GitHub Pages, không `/assets` tuyệt đối làm hỏng subpath.
7. **Review:** mở raw 1×/2× và runtime cạnh material thật, xem animation, ngày/đêm/mưa/Low/Ultra. Ghi reviewer/build/file/finding, sửa và xem lại. `approved` chỉ sau đúng artifact; source change làm approval cũ stale.
8. **Enable:** catalog enabled phải resolve mọi required state/icon/shadow. Missing asset build fail. Runtime loading lỗi có Retry/Return, không silently dùng rectangle/text/emoji.
9. **Ship:** license/origin rõ, required approved, no debug/fake asset, bundle/memory đã đo. Hash changes invalidates cache; preload only next useful bundle, lease/refcount theo renderer.

## 3. Naming và schema

ID lowercase dot-separated `crop.carrot.growth`, `animal.goat.body`, `building.store_t9.front`, `ui.map.ranch`. Tên source/export dùng ID thay dấu chấm bằng underscore. Không nhét version hoặc resolution ngẫu nhiên vào ID logic; version/hash ở metadata hoặc packed filename. Source path repo-relative, không traversal, không đường máy cá nhân.

Manifest giữ asset ID, source/export, sheet resolution, pivot, frame dimensions, animation states, collision footprint, visual bounds, sorting anchor, palette, shadow, atlas group, license/origin, usage locations, approval và requiredForRelease. Chi tiết ở [Asset manifest](ASSET_MANIFEST.md). Collision field mô tả component collider; building layout authoritative ở WORLD_DESIGN, không lấy transparent bounds thay collider.

## 4. Nhóm sản xuất và bundles

Terrain/autotile/path/water/riverbank; grass/trees/flowers/rocks/fences; modular floor/wall/roof/store fronts; shelves/counters/carts/crates/products; 17 crop growth sheets và product icons; bảy animal families + golden_hen, pens/feed/habitat; sáu machines và products; characters/employees/VIP; vehicles/export routes/tractor; UI icons/borders; light/shadow masks và particle textures.

Autotile có mask index rõ cho edges/corners; path junction không tự suy từ màu. Sprite sheet dùng frame grid cố định, animation names và direction; trim chỉ trên atlas stage. Transparency ngoài sprite alpha 0, không matte trắng. Extrusion dùng màu cạnh, không alpha làm halo. Nearest sampler khi load; no mipmap pixel sheets.

## 5. Validation đang có

~~~sh
node tools/assets/validate-manifest.mjs
node tools/assets/validate-layout.mjs
node --test tools/assets/asset-validation.test.mjs
~~~

`validate-manifest` kiểm ID/schema/path/frames/pivot/bounds/status và kích thước PNG của draft/approved exports có thật. `--release` yêu cầu tất cả required entries approved, source/export tồn tại, review/provenance đầy đủ. Vì còn 226 asset planned, lệnh release hiện **phải fail**; đó là gate đúng, không lỗi cần giảm tiêu chí. Layout validator kiểm caps/dimensions/placements/queues của cả chín tier, route T1–T3 và two-tile aisle topology ở T4–T9. Bộ negative test cố ý phá metadata, file PNG, capacity, overlap và route để kiểm validator từ chối. Các check này không chứng minh browser renderer hoặc chất lượng hình ảnh.

P15 nối validator vào content/build pipeline thật; dữ liệu enabled nhưng thiếu sprite state phải fail cả trong CI. Test sửa path/missing frame/dimension/pivot và duplicate ID phải bị từ chối. Không coi metadata validator là visual QA: PNG đúng size vẫn có thể xấu hoặc sai hình.

## 6. Missing asset và runtime recovery

Boot critical UI/shared assets fail thì hiện panel tải lại với lỗi đọc được. Map bundle fail giữ map cũ, state/sim sống; generation token chặn load cũ mount. Nếu source mới phá compatibility, dừng enable content, không tự xóa feature. Artifact có thể tiếp tục disabled content đang làm nhưng release 1.0 phải bật toàn scope cam kết. Packed atlas unused cần xác minh dynamic alias/state trước khi xóa.

## P15 enabled subset

Run `npm ci` before asset verification. The editable native drawing program is [river.mjs](../../art/source/river.mjs) with material ramps in [palettes.ts](../../src/content/palettes.ts). Each drawing emits one sheet with explicit layers or poses. This preserves the authored pixel stamps and masks without a proprietary editor. `npm run art:export` intentionally resets those reviews. After visual inspection, set the reviewer, UTC date, proof, review note and approved status, then compute each review digest with the exported `fingerprint(asset)` in the validator. Never derive approval from a packing run.

`npm run art:pack` writes six 1024² RGBA pages plus two HTML icon files. Use `npm run art:check` for byte comparison and an in-memory reverse-order repack checking all UVs, two-pixel edge extrusion and alias membership. Both content checks and production builds run it. All sample leases evict immediately at final release. No reference PNG is copied into the artifact. The complete catalog still rejects release.
