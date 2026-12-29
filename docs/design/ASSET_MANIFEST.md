# Asset Manifest V3

Nguồn máy đọc: [manifest.v3.json](../../references/assets/manifest.v3.json). Schema version 3; `paletteIds` lists the permitted palette identifiers. Đây là **production backlog**, không phải runtime asset đã hoàn tất. `planned` giữ đầy đủ metadata thiết kế nhưng không tạo file ảnh giả. Approved style images có provenance riêng trong [Visual target](VISUAL_TARGET.md).

| Field | Kiểu / quy tắc | Kiểm bắt buộc |
|---|---|---|
| `assetId` | Unique lowercase dot/digit/underscore/hyphen ID | Duplicate/empty fail |
| `category` | terrain/environment/building/fixture/crop/animal/character/machine/vehicle/ui/fx | Phù hợp atlas/usage |
| `sourcePath` | Repo-relative editable source | Không absolute/traversal; produced file tồn tại |
| `exportPath` | Repo-relative raw PNG sheet | PNG dimensions khớp nativeResolution |
| `nativeResolution` | `[sheetWidth,sheetHeight]` integer>0 | Chia hết frame dimensions |
| `pivot` | `[x,y]` native px trong frame | Anchor không ngoài bounds |
| `frameDimensions` | `[width,height]` native px | Không scale theo CSS/DPR |
| `animationStates` | `{name,frames,fps,loop}[]` | Names unique; frame indices trong sheet; fps>0 |
| `collisionFootprint` | `[x,y,width,height]` theo tile; zero cho noncollider | Không âm; entity/layout owns final placement |
| `visualBounds` | `[x,y,width,height]` relative frame origin | Trong native frame; effects có padding riêng |
| `sortingAnchor` | `[x,y]` native px | Tại chân/base, được kiểm với pivot |
| `palette` | Palette name trong ART_DIRECTION | Không tự lấy màu ngoài source ramp |
| `shadowBehavior` | none/contact/cast/canopy/emissive | Required mask nếu runtime uses cast |
| `atlasGroup` | shared/map/content group | Không unload shared source khi còn leases |
| `licenseOrigin` | type, owner, license, source/evidence nếu có | Planned không giả quyền đã xác minh; approved có provenance evidence |
| `usageLocations` | Map/content/state references | Ít nhất một nơi dùng, ngược catalog→asset hoàn chỉnh |
| `approvalStatus` | planned/draft/in_review/approved/rejected | Approved cần `review` và source/export thật |
| `requiredForRelease` | boolean | Release fail khi required chưa approved |
| `review` | reviewer/date/artifact/evidence, chỉ sau review | Không điền trước khi đã xem file |

## Hợp đồng trạng thái

Crop một vụ: seed/sprout/growing/mature/ready. Perennial thêm fruit_regrow/fruit_ready/harvested; riêng icon sản phẩm. Animal: idle/walk/feed/rest/output_ready; pen: idle/running/starved/blocked/ready; golden_hen giữ species gà nhưng body variant riêng. Machine: idle/running/starved/blocked/ready. Character có bốn hướng idle/walk/work/carry. Store module có empty/low/medium/full state cho display; actual stock quyết định state, không random.

Source sheets ở native density; bảng frame indices mô tả plan. P15 artists được sửa layout frame khi giữ state contract và cập nhật manifest/version/review, không đổi IDs khiến save phụ thuộc texture. Atlas runtime được sinh từ raw exports, không chỉnh JSON packed bằng tay rồi để pack lần sau ghi đè.

## Coverage và độ hoàn thiện

Manifest bao phủ 17 cây, bảy họ động vật (bao gồm goat cũ và pig/truffle mới), golden_hen, sáu máy, chín store tier, shelf/checkout/cart/warehouse components, các công cụ, export routes và UI/VFX. Nó không cấp scope mới như fishing, breeding hoặc Magic Cow. Chất lượng còn phải chứng minh tại P16/P19/P13; số entry không là bằng chứng đạt.

Validator kiểm cấu trúc, kích thước, decode PNG đã duyệt và đối chiếu digest, không tự đánh giá style. Review người/agent phải mở ảnh thực; không dùng checksum/dimensions thay mắt nhìn. Approved review artifact/evidence paths must exist as repository files; provenance evidence must be an existing file or a valid HTTPS source.

Runtime manifest chỉ được build khi asset enable đủ dữ liệu và approval; `planned` không được load vào game dưới dạng hình khối dự phòng.

## Required content coverage

`requiredAssetIds` is the explicit release requirement list. Removing an asset entry while its ID is still required fails validation. Each required asset must also retain `requiredForRelease: true`; final release requires approval and real source/export/review evidence. The semantic state checks require five crop growth states, animal idle/walk/feed/rest/output-ready states, machine idle/running/starved/blocked/ready states, four-direction character states and separate player planting/watering/harvesting poses. Artists may change frame packing while preserving these names and updating metadata.

The P15 backlog contains 226 planned entries and 22 native samples approved by self-review for the technical study. The digest binds each approved record to source and export bytes. The reference images remain outside this manifest. `node --test tools/assets/asset-validation.test.mjs` exercises valid metadata and deliberate missing asset/state/file/dimension/pivot/geometry failures; it does not render or approve artwork.
