# Hợp đồng dữ liệu và đối chiếu kinh tế

Dùng cho P01.01–P01.06, P01.13 và mọi thay đổi schema, giao dịch hoặc định nghĩa vật phẩm. Đọc [kiểu tối thiểu, đơn vị, Wallet và state tree](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-2.4), [quy tắc số và làm tròn](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-3.4), [vị trí, reserve và phân bổ](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-3.5), [nén sưu tập và 12 bất biến](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-3.10). Các kiểu minh họa phải được bổ sung theo gameplay từng phase.

## Kiểu và biên chuyển đổi

| Dữ liệu | Biểu diễn trong simulation | Kiểm ở biên |
|---|---|---|
| Coin, RP, qty, cấp lặp, XP, sequence, revision, workQ | `bigint` | JSON dùng chuỗi thập phân chuẩn theo schema. Thử `NUM_BIGINT_01` và `NUM-01` với 10²⁴ trừ 1 |
| Tỷ lệ bị chặn, tier, ô, UTC và duration ms | Số nguyên an toàn theo miền, 10.000 bps tương ứng 100% | Duration dương, r/c 0–5 theo từng map; Stage 1 chỉ 12 ô eligible, Stage 2 home 36, Stage 3 home 36+ranch 36; tier 1–9. Không dùng kiểm tra truthy để xác định version có tồn tại |
| Hệ số tăng dài hạn | Tử và mẫu `bigint`, mẫu dương | Chỉ chuyển chỉ số sang Number khi đã chứng minh miền bảng nhỏ theo §2.4. Không parse nhãn M/B/T để mua |
| ID | Catalog `snake_case`, ô `plot:<mapId>:r:c` với r và c từ 0 tới 5, entity độc lập vị trí | Phân biệt SKU, crop, recipe, building, cycle và batch. Dời building giữ cùng ID, stream và tiến độ |
| Trạng thái | Union cho vụ và mẻ, snapshot có version, owner rõ | Mọi trường mới phải có chủ sở hữu, mặc định hoặc migration và ca reload giữa chừng |

`F00_NEW` theo [§5.2](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-5.2) có một ô owned `plot:farm_home:0:0` trong 12 ô eligible Stage 1, quầy tier 1 trên service lot riêng, ruộng carrot cấp 1, kho/kệ trống, ví và RP bằng 0, rương Carrot miễn phí và quyền trồng vĩnh viễn. Chỉ lưu state có tác động sau reload. Dựng lại đường A*, cây minh họa, ma trận camera, DTO đã format và thanh tiến độ. Preference camera/zoom/selection mỗi map nằm ở `settings.device.mapViews`, tách khỏi economy và có fallback khi viewport đổi.

## Dữ liệu phải sống qua chuyển trạng thái

| Ranh giới | Chốt trong state | Thử phá giả định |
|---|---|---|
| Plant → chín → Harvest | Seed level, cycle, required work, yield và modifier khi gieo. Lúc chín giữ bảng loot và thời tiết. Lúc thu ghi kết quả, mastery, draw cursor và pending | Nâng cấp giữa vụ rồi đổi thời tiết sau chín. Vụ cũ giữ cam kết. Xem [§6.1–2](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-6.1) |
| StartBatch → output | Trừ input một lần, giữ recipe, số mẻ, đầu vào đã tiêu, đầu ra dự kiến và thời lượng. Khi hoàn tất mới tạo output | Dời máy và đổi recipe, reload khi kho đầy. `MACHINE_01` phải còn đúng một nước ép chờ từ ba táo |
| Accept → Ready → kết thúc | ID đơn, quota, giá và thưởng đã nhận, cargo, dư phân bổ, mốc xe và trạng thái cuối | Tăng năng suất, ETA có thể giảm, quota giữ nguyên. Hủy sát lúc giao chỉ được hoàn hoặc nhận thưởng. [§7.5](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-7.5) |
| Nhổ Mega → lựa chọn | `megaCycleId` cùng kết quả và quyền chọn còn lại | Reload khi đang cẩu. Chọn bán rồi chọn trưng bày lại phải bị chặn, theo `MEGA-01` và `MEGA-02` |

## Chứng minh từng món có đúng một nơi

1. Chuyển hàng bằng `moveItems(source, destination, qty, reason)`. Tổng kho là free + reserved + locked. Chẳng hạn có 80 táo free và 20 táo giữ máy thì kho đang dùng 100. Kệ, escrow và pending có giới hạn riêng. Vượt capacity do migration phải có nguồn version và cờ `overCapacity`. Chặn nhập thêm, vẫn cho chuyển ra hoặc tăng chỗ.
2. Loại đồ khóa, trưng bày và mẫu bảo vệ khỏi automation. Tách reserve của quest ưu tiên 0 và máy mặc định 100, phá hòa bằng ID. Ba táo của `quest:tut.juice_1` chuyển owner cho đúng máy và tiêu ở StartBatch cùng transaction. Nếu người chơi bỏ giữ, trả về free và giữ dấu đã phát.
3. Chia phần còn lại theo cặp SKU và đơn, dùng công thức [§3.7](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-3.7). Khi đổi tỷ lệ, giữ dư của đúng cặp. Khi đơn kết thúc, xóa dư. `ALLOC_01` cho bốn lô một món ở 25% phải xuất lần lượt 0, 0, 0, 1. `ALLOC_02` với 120 táo, giữ 20, xe chỉ thiếu 10 phải còn 90 cho quầy hoặc kho.
4. Sau chia, chuyển sang kệ nếu Stocker đủ điều kiện, rồi kho free, cuối cùng chờ tại nguồn. Ghi `allocationBatchId`, tình trạng đã chia, đơn đã xét và lượng còn theo kênh. Với `ALLOC-BLOCK-01`, nhận dần 75 món chờ từ lô 100 đã xuất 25 thì xe vẫn chỉ có 25. Chỉ chuyển thêm hàng tồn khi có ý định gửi rõ ràng. Chặn lứa kế tới khi nguồn hết pending.
5. Hủy đơn đầy kho trả phần không vừa vào `reclaim.pending`, giữ nguồn. Lệnh khôi phục chỉ chuyển lượng còn lại. Không dùng nơi chờ nhận để biến kho đầy thành chỗ chứa vô hạn.

## Giữ giá trị từng mẫu

Khóa kinh tế gồm SKU, size, mutation và Double Money. Gộp pile còn phải trùng chính sách bảo vệ. Mẫu có `specimenId` mang qty 1. Khi chuyển ra khỏi pile cho showcase phải trừ một đơn vị. Giữ đúng cân và nguồn của mẫu có tên, đã pin hoặc kỷ lục. Phần đã gộp chỉ hiển thị metadata còn lưu. Giới hạn 256 mẫu chi tiết, tương thích dữ liệu cũ vượt ngưỡng và lịch sử 100 kỷ lục gần nhất theo [§3.10](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-3.10) và [§6.5](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-6.5). Bán mẫu làm giảm sở hữu, giữ khám phá và kỷ lục lịch sử. Thử `F22_PROTECTED_PILES` qua lưu, bán một phần và mở lại.

## Kiểm sổ trước khi chấp nhận

Đối chiếu [§3.11](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-3.11) cho từng SKU và ví trên cùng khoảng. Ghi delta thực và ID nguồn vào bằng chứng. Khi một mẻ ép bắt đầu, ba táo là input đã tiêu, nước ép dự kiến chưa phải tồn. Khi hoàn tất mới ghi thêm một nước ép vào SKU tương ứng.

- `tồn đầu + tạo + mua + quà = tồn cuối + bán + giao + tiêu recipe/feed/Mega + tiêu có lý do khác`
- `ví đầu + bán + giao + quà + hoàn tiền = ví cuối + chi`

Rank dùng `lifetimeRetailRevenue` (kệ, VIP, Mega, Night Market) cộng `lifetimeExportRevenue`. Tách quà, hoàn tiền và di chuyển nội bộ. Giữ đúng subtype theo [§7.10](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-7.10). Phân biệt **bất biến** `INV-01` tới `INV-12` ở §3.11 với **test** `INV-01` tới `INV-03` ở [§11.3](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.3). Khi ghi lỗi trùng ID, ghi cả loại và mục.

## V3 · Map identity, placement và expansion record

Đọc shape chi tiết tại [MULTI_MAP_ARCHITECTURE](MULTI_MAP_ARCHITECTURE.md). `world.maps` chứa đúng tập map của businessStage; entity registries dùng stable IDs độc lập vị trí. Plot key có namespace map, còn cycle/batch/animal ID không bị tái cấp khi chuyển địa điểm. `layoutRevision` tăng khi mua đất, đặt/dời hoặc migration; camera và một lượt sale không tăng layoutRevision.

| Trường mới | Quy tắc | Ca phản chứng |
|---|---|---|
| `world.businessStage` | family/growing/empire, nhãn Stage 1/2/3; chỉ ExpandBusiness được tăng | Đổi map không tăng stage; lỗi save giữ stage cũ |
| `world.maps` | Stage 1 chỉ home; Stage 2 home+market; Stage 3 thêm ranch | Import map/ranch ở Stage 1 bị từ chối, không tự mở |
| `EntityLocation` | Production plot, service bay hoặc depot; đúng một nơi | Giữ cùng pen ở home và ranch phải fail invariant |
| `world.completedExpansions` | Hai marker terminal ổn định gồm expansionId, operationId, committedRevision, tConfirm, fee, reportId, grantedPlots và placement mapping | Retry sau 512 receipt vẫn không charge/grant lần hai |
| Service kiosk state | ID, period/stock/offer/grant flags độc lập tọa độ | Dời Seed Chests không đổi pool, receipt hoặc cursor |
| `settings.device.mapViews` | Preference camera/zoom/selection, map đã mở mới chọn được | Setting trỏ map khóa chỉ fallback view; không tạo map/economy |

Luật đất sau Great Ranch: home giữ toàn bộ ownedPlotIds; các ô pen rời đi trở thành crop-capable empty; ranch grant prefix row-major dài max(6, N) với N là deployed pen footprint count. Packed pen không được tự đặt hoặc nhân capacity. Field Level của crop entity không tự được tặng từ Pen Level.

Giới hạn number chỉ dùng cho grid/map/tier hữu hạn. Tổng qty và cấp không phụ thuộc số tile hay số sprite. Migration manifest đối chiếu quality, protection, pending allocation marker, feed, habitat, mastery, employee progression, contracts, research, RNG và remainders; xem [danh sách bảo toàn](MAP_MIGRATION.md#4-preservation-manifest).
