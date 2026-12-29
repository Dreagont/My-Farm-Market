# Business expansion và an toàn dữ liệu · V3.0

[Business Expansion](../gameplay/BUSINESS_EXPANSION.md) sở hữu điều kiện, giá và trải nghiệm. Trang này sở hữu thao tác dữ liệu cho `grand_opening` (Stage 1→2) và `great_ranch` (Stage 2→3). Đây là đặc tả cần triển khai ở P17/P18; chưa có production migration trong repository hiện tại.

## 1. Các bất biến không thương lượng

1. Một expansion hoặc hoàn toàn chưa xảy ra, hoặc hoàn toàn đã commit. Không có save hợp lệ chứa nửa cửa hàng ở home và nửa ở market.
2. Chỉ trừ fee được quote, không bán/tháo/thu hoạch vật thể thay người chơi. Cùng expansionId không thu tiền hai lần, kể cả commandId mới hoặc receipt cũ đã bị loại khỏi cache.
3. Giữ stable entity, animal/specimen, production cycle, batch, pending operation, reservation, contract/order, employee và research IDs. Đổi vị trí không seed lại RNG.
4. Money/RP, inventory/quality/lock, pending, upgrades, progress/remainders, collection/mutation records, active contracts, automation/budgets, buffs/deadlines, quests, stats và achievements giữ nguyên, trừ thay đổi được liệt kê trong expansion delta.
5. Simulation tiến tới cùng mốc xác nhận trước khi dựng bản chuyển. Thời gian và sự kiện sau đó chỉ chạy từ mốc mới; hoạt cảnh không quyết định hoàn tất hay thưởng.
6. Không ép người chơi thu hoạch, bán động vật, dừng mẻ hoặc dọn kho. Business migration là thao tác riêng, không gọi PackBuilding vốn chỉ nhận nguồn idle.

## 2. Điều kiện và quote

| Expansion | Kiểm tại thời điểm xác nhận | Delta có quyền thực hiện |
|---|---|---|
| `grand_opening` | Stage 1, T3, ≥10 owned trong 12, ≥250 retail units đã bán, ≥3 SKU đã bán, ≥40.000 recognized revenue, ≥20.000 coin | Trừ 20.000; Stage 2; tạo market; home.kind=mixed và bounds 96 × 80; mở quyền mua đủ 36; store lênT4 cùng entity; dời retail/processing/warehouse service assignments |
| `great_ranch` | Stage 2, T6, ≥30 owned trong 36, ≥6 SKU đã bán, route 3 mở, ≥5.000.000 recognized revenue, ≥2.000.000 coin | Trừ 2.000.000; Stage 3; tạo ranch; home.kind=crop; dời deployed pens/animals; grant ranch land theo quy tắc dưới; T6 giữ nguyên, T7 là nâng cấp riêng |

Recognized revenue là doanh thu bán/giao thật theo ECONOMY_FORMULAS, không phải số dư, quà hay hoàn tiền. Không kiểm occupancy hiện tại, số loài đang nuôi hoặc employee level; chuyên canh/trang trại đã đổi layout vẫn mở rộng được. Quyền mua một ô khác với ô owned. Lịch sử bán không bị giảm khi dùng hết SKU.

Preview chứa expansionId, fromStage/toStage, content/balance version, quoteId, revision tại lúc đọc, layoutRevision, fee breakdown, từng requirement progress, before/after map capacities, placement plan, granted plot IDs, preserved asset counts và warnings. Query không giữ tiền, không claim grant và không đổi state.

Quote được vô hiệu khi stage, giá/version hoặc topology/ownership cần chuyển đổi thay đổi. Một lượt bán tự động tăng revision tổng/ví/revenue không buộc preview lặp vô hạn: confirm revalidate dữ liệu mới, giữ quote nếu fee/placement và điều khoản vẫn đúng. Khi bấm confirm, UI đọc revision tổng mới nhất để gửi `expectedRevision`; `expectedLayoutRevision` và `expectedBalanceVersion` vẫn lấy từ quote đang được chấp nhận. Host không coi một sale xảy ra giữa lần đọc đó và dispatch là lý do hủy quote. Nếu layout hoặc balance version thay đổi, trả `STALE_STATE` với preview mới và yêu cầu xác nhận lại. Không silently chấp nhận một placement plan khác với người chơi đã xem. `quoteId` ràng buộc nội dung đã preview, không phải khóa số dư hoặc revision toàn profile.

## 3. Kế hoạch bố trí xác định

### Grand Opening

- Giữ toàn bộ ownedPlotIds, crop/pen placements, cycle và footprint ở `farm_home`; 12 ô khả dụng Stage 1 là subset của 36 ô Stage 2, cùng namespace/coordinates.
- Tạo `market` từ layout catalog. Cửa hàng chính giữ store entity ID, tier/stat levels, shelves và economic keys, service remainder, employees, priorities, reputation và retail statistics. T4 là một phần của package 20.000, không charge thêm giáT4 ở bước phụ.
- Dời các máy đang deployed và auxiliary warehouse từ service bays của home sang utility bays tương ứng trong market; không đổi recipe, in-process inputs, pending outputs, owner reservations, capacities hay enabled state. Utility area phải đủ mọi service bay có thể mở trước Stage 2. Validation catalog kiểm điều kiện đó trước build.
- Sort deployed processors theo stable entity ID ordinal rồi gán lần lượt vào compatible market.proc bays tăng dần chỉ số. Layout hiện có 12 home processing bays và 36 market bays nên mọi máy Stage 1 đều vừa; preview lưu mapping sourceBayId/entityId/destinationBayId. Kho phụ theo cùng nguyên tắc trong warehouse service pads riêng. Nếu không thể đặt đủ, preview báo `MIGRATION_CAPACITY` và không trừ tiền; đây là lỗi catalog phải sửa, không phải lý do ép người chơi bán máy.
- Building trong depot vẫn ở depot với ID/cấu hình cũ. Home service lot được giải phóng thành sân logistics/trang trí theo layout, không tự biến thành production plot thứ 37. Seed/animal/equipment/research access còn khả dụng theo stage và remote management.
- Dời các NPC service kiosks seed/equipment/animal khỏi các vùng thuộc future production grid sang east service district theo WORLD_DESIGN trước khi expose các ô Stage 2. Giữ shop IDs, kỳ offer, stock, grant flags và interaction permissions; đây là relocation access point, không tạo hay chuyển hàng. Mega pedestal và crane ở west strip giữ nguyên vị trí/ID/cycle.
- Kệ và kho là cùng physical locations trong global ledger; đổi map của công trình không gọi moveItems cho từng món và không tăng capacity ngoài quyềnT4 đã công bố.

### The Great Ranch

- Giữ toàn bộ đất owned tại home. Crop fields giữ vị trí, level, cycle, loot snapshot, pending và RNG. Không nén lại crop layout để lấp chỗ pen vừa rời.
- Lấy deployed pen entities tại home, sort theo stable entity ID bằng ordinal code-point order, không locale. Mỗi pen chiếm một production plot V3; tổng footprint count `N` nằm 0..36. Animal instances và rare variants thuộc pen đi theo cùng ID.
- Ranch slots có thứ tự row-major `(r,c)`, r trước c. Đặt pen thứ i vào slot thứ i; thứ tự không phụ thuộc thời điểm asset load hoặc Map iteration trong JS. Đây là placement mới đã hiện trong preview, không tạo pen mới.
- Grant owned ranch slots là prefix row-major dài `max(6,N)`; đây là quyền di dời nằm trong fee, không phải coin refund. 36 pen hợp lệ tạo 36 ranch owned; không có pen vẫn tạo 6 ô trống. Những ô ranch còn khóa được mua bằng bảng giá ranch theo owned count; không mua lại ô đã grant.
- Ô home từng có pen trở thành owned empty crop slot. Giữ level quyền đất nếu đã có; không sinh vụ trồng, seed hoặc sản phẩm. Những nâng cấp riêng pen đi với pen, không chuyển thành Field Level miễn phí.
- Packed pen trong depot giữ nguyên, không tự đặt và không làm tăng N. Khi đặt lại sau expansion chỉ nhận ranch owned/trống; có thể cần mở thêm đất bằng gameplay bình thường. Animal entities không bị xóa để giảm N.
- Feeder và collector là thành phần của pen, giữ nguyên settings/levels khi pen chuyển. Silo/depot là access point của kho/feed global, không tạo inventory hay capacity thứ hai. Bản1.0 không có animal-service building đặt độc lập cần thêm ô; habitat ở trong footprint pen. Buff/global tool levels chỉ giữ một bản. Dữ liệu extension của schema tương lai cần compatibility mapping rõ, không tự bỏ hoặc hứa chuyển được trường chưa biết.

**Ví dụ chống mất đất:** Mixed Farm có 36 owned, 34 pen +2 crop. Sau chuyển: home vẫn 36 owned với 2 crop nguyên trạng và 34 empty; ranch có 34 owned với 34 pen. Tổng owned production 70, max 72; không cần trả thêm phí di dời. Với 36 pen, home 36 trống+ranch 36 pen. Với 30 owned và 0 pen, home 30 crop-capable+ranch 6 trống. Không có yêu cầu giữ một pen chỉ để mở ranch.

## 4. Preservation manifest

Trước khi commit, xuất manifest kiểm nội bộ từ state tại `tConfirm`. Không phải UI lưu bản copy tài sản.

| Nhóm | So trước/sau |
|---|---|
| Wallet/ledger | Coin sau = coin trước − fee; RP, doanh thu lịch sử không đổi; spending tăng đúng fee |
| Physical inventory | Qty theo SKU+quality+lock+specimenId+location bằng nhau; shelf location chỉ đổi liên kết building, không nhân stack |
| Crops/animals/machines | Cùng tập entity/cycle/batch/animal IDs, levels, feed, habitat, mastery, progressQ/requiredQ, snapshots và output |
| Reserves/pending | Cùng owner, allocationBatchId, đã xét export, phần từng kênh, số còn; không phân bổ lại lô cũ |
| Contracts/orders | ID, requirements/rewards đã nhận, escrow, deadline, Ready/Active, cooldown, repeat và remainder giữ nguyên |
| Global progression | Research, rank, mastery, collection/discovery, records, quests, grants, achievements, statistics giữ nguyên |
| Schedules/automation | Buff expiry, budget hour/cost, policies, enabled, tool levels, RNG words/cursors giữ nguyên |
| Ownership/location | Chỉ thay các location trong plan và thêm đúng map/land entitlement; không duplicate reference |

Entity ID duy nhất phải trỏ đến một placement hoặc depot, và mọi placement phải có entity ngược lại. Inventory conservation so theo economic key; một sản phẩm dự kiến trong mẻ chưa phải tồn kho. Report ghi trước/sau và exceptions rõ, không dùng tổng số object làm thay thế phép đối chiếu.

## 5. Commit protocol

1. Host nhận `ExpandBusiness{commandId,expansionId,quoteId,expectedRevision,expectedLayoutRevision,expectedBalanceVersion}` theo queue lệnh chung. Nếu expansionId đã terminal, trả receipt/report đã commit hoặc `ALREADY_APPLIED`; không xem lại điều kiện stage cũ rồi trừ phí lần hai.
2. Kiểm writer token. `advanceTo(tConfirm,currentMode)` xử lý toàn doanh nghiệp và mọi event đến hạn. Capture `baseCommittedRevision`, ownerId/epoch và state trước expansion ở tConfirm. Không có command khác xen vào draft trong host.
3. Revalidate gate/quote trên state hiện tại: expected layout/balance phải khớp điều khoản quote, còn expectedRevision chỉ giúp nhận diện view cũ; ordinary retail income không hủy một quote vẫn đúng. Dựng placement và state mới thuần deterministic. Không clock/RNG, fetch hoặc UI callback bên trong transform. Validate capacities, references, snapshots và preservation manifest. Grand Opening thêm duy nhất entitlement `grant.grand_opening_rush`, không lịch event.
4. Mở transaction IndexedDB `readwrite` ngắn trên `ownership`, `profiles`, `backups`, `reports` và mọi store đang chứa receipt của schema thực tế. Đọc ownership và profile revision trong transaction; phải khớp token và baseCommittedRevision. Nếu lease đã được tab khác thay, abort và đọc current.
5. Trong cùng transaction, ghi backup nguyên state tại tConfirm trước trừ fee với key `before_business_expansion:<expansionId>`; ghi post-state, revision mới, completedExpansions marker, command receipt, reportId và mô phỏng watermark. Không ghi từng map qua các transaction riêng.
6. Chờ `transaction.complete`, không coi riêng `put().success` là thành công. Sau complete mới publish snapshot/domain event `BusinessExpanded`, mở navigation, cập nhật camera và chạy celebration. Failure hủy draft chưa xác nhận; current/backup cũ không bị ghi nửa chừng.
7. Sau commit, engine tiếp tục từ tConfirm tới thời gian hiện tại theo clock. Celebration có thể bị skip, tab hide hoặc asset fail mà không đảo giao dịch. Marker xem celebration/report chỉ tác động trình bày, không grant lại tài sản.

Backup trước expansion khác `before_migration` dành cho schema upgrade và `before_import`; không ghi đè lẫn nhau. Nếu không đủ quota cho snapshot+backup+report, toàn transaction thất bại và giữ stage cũ. Dọn chỉ disposable cache/diagnostics theo policy, cho export và retry có cùng intent ID; không xóa save/locked items để lấy chỗ.

IndexedDB transaction có scope store cố định và các write transaction scope chồng nhau được phân xử; transaction có thể tự kết thúc khi không còn request. Vì vậy draft/asset load làm trước transaction, còn storage requests được chain trong transaction đang active. Tham chiếu [IndexedDB transaction lifecycle](https://w3c.github.io/IndexedDB/#transaction-lifecycle), kiểm 29/12/2026. Chờ complete là tiêu chuẩn thành công ứng dụng; vẫn cần backup/export vì không có lời hứa chống mọi lỗi phần cứng, theo [MDN IDBTransaction](https://developer.mozilla.org/en-US/docs/Web/API/IDBTransaction), kiểm 29/12/2026.

## 6. Crash, reload và nhiều tab

| Điểm gián đoạn | Trạng thái hợp lệ khi mở lại | Hành vi bắt buộc |
|---|---|---|
| Preview hoặc draft chưa commit | Stage cũ, fee chưa trừ | Đọc current, tạo preview mới khi cần; không tự xác nhận |
| Sau backup request/put nhưng trước transaction complete | Toàn bộ transaction abort hoặc toàn bộ commit | Đọc current+expansion marker để phân biệt; không suy theo toast cũ |
| Commit xong nhưng chưa nhận callback UI | Stage mới, fee đã trừ một lần | Idempotency marker thắng; hiện report chưa đọc, không chạy expansion lại |
| Trong animation/khánh thành | Stage mới | Skip hoặc xem lại presentation không tạo tiền/land/Rush thứ hai |
| Tab B lấy epoch trong lúc A chuẩn bị | Bản của writer hợp lệ | CAS của A thất bại; không merge hai draft |
| Reload map mới chưa có asset | Stage mới, dữ liệu giữ nguyên | Tải/retry view hoặc quay map đã mở; không rollback kinh tế tự động |
| Quota/I/O lỗi | Current trước giao dịch còn hợp lệ | SAVE_FAILED/SaveBlocked, xuất snapshot committed và thử lại |

UI confirm disabled khi request đang chờ, nhưng đó không phải chống double-click duy nhất. Hai command IDs cùng expansionId vẫn chỉ một marker terminal. Mỗi stage chỉ mở một lần, marker tồn tại lâu hơn 512 receipt cache. Không cho khôi phục backup rồi cộng tài sản vào save mới; Restore là thay hồ sơ theo flow SAVE_SYSTEM, có preview và xác nhận.

## 7. Celebration và báo cáo

Grand Opening: vận chuyển store/máy trong presentation, chuyển tới market, mở cửa và wave khách chỉ phản ánh giao dịch thật. Store đã ở market sau commit. Expansion transaction chỉ cấp một entitlement bền vững `grant.grand_opening_rush`; không tự tạo lịch Rush, start/end time, Announced hoặc Running. Nếu có hàng thường bán được trong kệ/kho và không có Rush Announced/Running, UI đề nghị dùng entitlement. Người chơi xác nhận một command Rush riêng; command này revalidate, tiêu entitlement và ghi lịch 30 giây warning/60 giây Running trong cùng commit theo EVENTS. Thiếu hàng, xung đột event, bỏ qua celebration, reload hoặc chuyển map đều giữ entitlement chưa dùng. Không đổi/ghi đè entitlement tutorial, không stack thêm ×10, không kéo dài Rush cũ và không tạo hàng/tiền để làm wave có vẻ đông.

The Great Ranch: xe động vật, map reveal và camera focus theo placement report. Không reset feed/habitat/chu kỳ cho đẹp animation. Skip giữ economic state và lịch như chạy đủ. Reduced motion dùng title card ngắn, outline các vùng đã chuyển và report tĩnh.

Report gồm phí, stage, maps mới, tier thay đổi, owned/maximum plots trước/sau, số crop/pen/machine/warehouse/employee giữ, số entity đổi vị trí, pending/locked items giữ, lỗi view nếu có và link tới mỗi map. Không có nút claim coin; dữ liệu đã commit. Notification sau migration resolve target location mới.

## 8. Cổng kiểm thử

[V3 test cases](../testing/V3_TEST_CASES.md) MIG-01..18 bao gồm cả hai stage, thiếu gate/tiền, double-click, mọi ranh giới crash, quota, full inventory, pending, contracts, locked/rare, active production,36 pen và multi-tab. Mỗi ca ghi tConfirm, before/after revision+epoch, expansionId, fee, manifest diff, backup/readback và command retry.

Không đánh dấu VERIFIED vì đã có handler hoặc hoạt cảnh. P17/P18 phải chứng minh current sau fault luôn bằng pre-state hoặc post-state hợp lệ, và thành công giữ toàn bộ preservation set ngoài delta cho phép. P14 chạy lại trên IndexedDB trình duyệt thật cùng schema release.

Preserve the saved parcels version, variant, unlock links, all home origins, Seed Book, discovery counts, RNG cursor and outstanding reveal IDs through both transactions. Row-major denotes logical suffix order only. Cross-check [World Design](../design/WORLD_DESIGN.md) before any placement.
