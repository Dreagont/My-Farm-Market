# Ma trận nhiều map, expansion và bảo toàn · V3.1.0

Đây là **test specification**, không phải kết quả game đã chạy. Các test phải được xây và chạy ở phase ghi trong cột Gate. Validator tài liệu chỉ kiểm đủ ID, mapping, dependency và bằng chứng; không chứng nhận IndexedDB, gameplay, ảnh hoặc hiệu năng. Các ID baseline SIM/CMD/NUM/INV/BUILD/FARM/SHOP/MACH/EXP/SAVE/OFF vẫn giữ và được chạy lại theo diff.

## Cách chạy và so kết quả

Tạo fixture bằng builder có schema/content/balance version, seed và UTC cố định. Mỗi nhánh clone cùng snapshot sạch. Ghi command sequence/IDs, event timestamps, mode timeline, revision/epoch, RNG words/cursor, workQ, fractional remainders và ledger delta. `EconomicProjection` loại camera, sprite, diagnostic timings và số lần flush; giữ toàn bộ kinh tế, ownership, IDs, snapshots, orders và simulatedThroughUtc.

Không tự sửa giá/yield/odds production để qua test. Fixture ép clock/fault được ghi là simulation/integration test, không phải playtest. Khi so hidden/offline, hai nhánh phải có cùng mode timeline; online 100% và offline 70% không được yêu cầu cùng tiền sau cùng wall time. Bộ ghi evidence giữ build, setup, action, expected, observed, log/ảnh đã đọc và limitations.

## Fixtures V3 cần dựng

| ID | Nội dung nguồn chuẩn | Biến thể và oracle | Gate |
|---|---|---|---|
| `F50_STAGE1_READY` | Stage 1, home 64 × 56, 10 owned trong 12, T3, 250 retail units, 3 sold SKU, 40.000 recognized revenue, 20.000 coin; có crop/pen/máy đang chạy, warehouse free/reserved/locked và output pending | Hai bản cùng snapshot tại UTC 2026-12-29 T00:00:00 Z; đủ gate trước confirm. Sau chỉ khác fee, stage, T4, map/placement và entitlement hợp lệ | P01 P17 |
| `F51_STAGE2_MIXED` | Stage 2, home 96 × 80, 36 owned gồm 22 crop + 14 pen; market T6; 6 sold SKU, route 3 mở, 5.000.000 recognized revenue, 2.000.000 coin; 12 máy service bays, một contract Ready và một Active | Sau Great Ranch: home 36 owned với 22 crop + 14 empty; ranch 14 owned với 14 pen; store T6; coin 0 nếu không có event khác tại mốc confirm | P17 P18 |
| `F52_STAGE2_ALL_ANIMALS` | Stage 2, 36 owned đều có pen; đủ gate Stage 3 từ lịch sử hợp lệ; pen có rare variant, feed, upgrade, pending; không crop đang đặt | Ranch 36 owned/36 pen; home 36 owned/36 empty; không tự tạo/bán animal, không surcharge | P18 |
| `F53_STAGE3_EMPIRE` | Stage 3, home 36 crop + ranch 36 pen, market T9, global inventory/escrow, automation đầy đủ có budget hữu hạn, các source chạm kỳ ở timestamp chung | Replay nhiều activeMap/FPS/preset cùng timeline; output exact, bottleneck có thể khiến source dừng dù có đủ entity | P10 P11 P14 |
| `F54_MIGRATION_FAULTS` | Clone F50/F51, storage adapter có hooks trước transaction, sau backup.put, sau profile.put, trước complete, sau complete nhưng trước UI; quota/ownership faults tách riêng | Current đọc lại bằng pre hoặc post state hợp lệ; không có nửa chuyển. Fault adapter không chạm save cá nhân | P17 P18 P14 |
| `F55_MAP_SWITCH_RACE` | Stage 3 hợp lệ; asset loader trả promise A/B/C theo thứ tự điều khiển; counters cho listeners/tickers/audio/texture owners; per-map camera riêng | Request cuối thắng; load B về muộn được release; cùng economic projection với nhánh không switch | P02 P17 P18 P19 |

Fixture V3 dùng version dữ liệu thử của dự án, không giả danh save từng public. Khi schema game tồn tại, tạo fixture từ schema thật và giữ script builder cùng expected projection. Các counter lịch sử phải được builder chỉ rõ nguồn hoặc precondition; không dùng chúng làm shortcut cho bài chơi từ save mới.

## Multi-map

| ID | Setup | Action | Expected | Gate |
|---|---|---|---|---|
| `MAP-01` | F53, warm đủ 3 bundles, resource baseline sau 10 switch đầu | Chuyển 100 lần home→market→ranch cách nhau 0,4 giây; advance cùng 120 giây ở nhánh control | Cùng economy; chỉ 1 active scene/ticker; listeners/subscriptions về baseline; retained resources không tăng theo số switch; heap/GPU trong budget đã đo | P17 P18 P19 P14 |
| `MAP-02` | Crop Ready cycle C, kho còn chỗ; Harvest đã dispatch | Chuyển map ngay trước/sau commit rồi gửi lại cùng command ID | Một yield/Lucky/mastery; receipt có replay; không phát thưởng lại. Pending walk chưa dispatch bị hủy rõ | P17 P18 |
| `MAP-03` | Stage2 hợp lệ, shelf4 carrot, ghi unit price và retail rate từ WEB_BALANCE_V3; tắt nguồn tiếp hàng | Chuyển active view quanh bốn sale đầu, so nhánh không switch cùng mốc; expected timeline tính tay từ rate đã ghi | Đúng4 món bán và4×unitPrice coin; cùng receipt times/remainders giữa hai nhánh; không sửa tier/rate production để dựng fixture | P03 P17 |
| `MAP-04` | Máy đã tiêu 3 apple, output 1 juice, 30 giây work; kho đầy | Switch ở giây 15, complete rồi unload/reload map | Cùng batch ID/progress; apple không bị trừ lần hai; chỉ 1 juice pending; chỉ nguồn đó dừng | P07 P17 P18 |
| `MAP-05` | Shopping Rush đã commit với start/end UTC, shelf có hàng | Switch mỗi 5 giây, reload giữa Rush; so cùng timeline | Lịch Rush không reset/stack lại; sales cap/tồn/coin bằng control; animation khách không quyết định sale | P05 P17 P18 |
| `MAP-06` | Vụ chín đã snapshot mutation table; chưa Harvest | Nhận notification, switch, đổi weather, thu rồi quay lại | Cùng table/cycle/draw; deep link tới đúng source; mở panel không reroll; protected sample không tự bán | P06 P17 P18 |
| `MAP-07` | Mỗi map có asset/save hợp lệ, camera/selection khác nhau | Save/reload lần lượt ở home, market, ranch | Phục hồi map cuối nếu đã mở; stage/owned/entity/ledger giữ nguyên. Setting lỗi chỉ về view hợp lệ, không NewGame | P17 P18 P14 |
| `MAP-08` | Ba camera/zoom/selection khác nhau, desktop 1920×1080 → 1024×768 → 1366×768 | Switch quay lại, resize, focus notification đến entity đã migration | Khôi phục từng map, clamp bounds/zoom; selection resolve bằng ID; hit test dùng cùng matrix với ảnh; focus không nằm sau panel | P02 P17 P18 |
| `MAP-09` | Đếm global/scene handlers, panel subscriptions và dispatch calls | Mount/dispose cùng map 20 lần; mỗi lần mở/đóng panel 5 lần; click một nút | Một ý định/command; disposed scene không giữ listener/ticker/audio/path job; unsubscribe idempotent | P02 P17 P18 P19 |
| `MAP-10` | F55 và fault bundle market; Stage 2/3 đã commit | Request home→market→ranch, cho market load về sau; thử cancel/retry | Ranch thắng token; late bundle được release; lỗi asset không rollback stage/fee; host tiếp tục sim, không tạo MapState giả | P15 P17 P18 P19 |

## Business expansion và migration

| ID | Setup | Action | Expected | Gate |
|---|---|---|---|---|
| `MIG-01` | F50, quote đúng layout/balance; biến thể có hàng, không có hàng, hoặc Rush khác Announced/Running | Confirm Grand Opening rồi đọc IDB current/backup/report; khi đủ hàng và hết xung đột, chủ động dùng opening entitlement | Stage 2, market, home mixed, T4; một fee 20.000; giữ 10 owned và entity/pending/employee levels; grant.grand_opening_rush cấp một lần nhưng expansion không tạo lịch Rush; chỉ confirm Rush riêng tiêu grant và tạo 30 s warning/60 s Running; không xung đột tutorial grant | P17 |
| `MIG-02` | F51 | Confirm Great Ranch, readback rồi retry | Stage 3, 14 pen chuyển ranch 14 owned; home 36 owned còn 22 crop; store T6 giữ; fee 2.000.000 một lần; report khớp placements | P18 |
| `MIG-03` | Hai fixture đủ gate, coin = fee−1 và coin = fee | Confirm từng bản ở mốc không có event khác | Bản thiếu trả NOT_ENOUGH_MONEY thiếu 1, không có business delta; bản đủ commit coin 0; không Number rounding | P17 P18 |
| `MIG-04` | Clone F50/F51; mỗi lần giảm duy nhất một requirement xuống ngưỡng−1 | Query/confirm; thêm biến thể đủ gate nhưng occupancy/employee/animal bằng 0 | Thiếu gate bị NOT_UNLOCKED chỉ đúng điều kiện. Occupancy, animal, employee không phải gate; không đợi timer | P17 P18 |
| `MIG-05` | Đủ gate, hai click cùng quote | Gửi cùng command ID hai lần, rồi hai IDs khác cùng expansion ID; lặp sau receipt cache eviction; retry command dùng Rush grant riêng | Một terminal marker, một fee, một land grant; Grand Opening có một durable Rush entitlement, không tự activation; dùng grant riêng tối đa một lần; Great Ranch không cấp thêm Rush; không mất/nhân tài sản | P17 P18 |
| `MIG-06` | F54 trước transaction, preview đã mở | Reload khi đang dựng draft | Current ở stage cũ, fee chưa trừ; preview không khóa tiền; confirm lại chỉ áp một lần | P17 P18 |
| `MIG-07` | F54 sau backup.put/sau profile.put/trước complete | Abort hoặc đóng browser tại từng hook; mở lại profile biệt lập | Current toàn pre hoặc toàn post; backup/report/marker đồng nhất; không coi put.success là commit | P17 P18 P14 |
| `MIG-08` | F54 sau complete trước UI, opening Rush entitlement chưa dùng | Kill/reload, sau đó skip/replay celebration | Stage mới; fee/moves đã commit không lặp; report còn xem được; entitlement còn một lần và chưa có lịch Rush; skip/replay không tự dùng hoặc cấp lại grant | P17 P18 |
| `MIG-09` | QuotaExceededError hoặc I/O abort trong transaction | Confirm; retry sau khi chỉ dọn disposable cache | SAVE_FAILED; main/old backups nguyên; không xóa hàng/save; retry cùng intent thành công chỉ một fee | P17 P18 P14 |
| `MIG-10` | Warehouse used = cap, kệ đầy, escrow có hàng | Mở rộng trong lúc kho đầy | Không cần chỗ tạm để chuyển; free/reserved/locked/shelf/escrow bằng trước; không hủy tài nguyên ẩn | P17 P18 |
| `MIG-11` | Pending 100 carrot đã export 25, còn 75 thường; animal/machine pending | Migrate, sau đó giải phóng chỗ nhiều lần | Operation/allocation ID giữ; xe 25, thường 75; không chia export lại; cycle sau chưa start khi pending chưa hết | P17 P18 |
| `MIG-12` | Một Active và một Ready order; cooldown xe, buff, deadline, ratio remainder | Expand không trùng deadline, rồi dispatch/cancel | Quota/reward snapshot, cargo, IDs, status, cooldown/deadline giữ; mỗi terminal chỉ một kết quả; source resolve map mới bằng ID | P17 P18 |
| `MIG-13` | Locked normal stacks, protected rare, showcase, Golden Hen variant, animals có habitat/feed/mastery | Expand/save/reload rồi chạy automation | Economic/protection keys và IDs giữ; không tự tiêu đồ khóa; rare animal giữ rarity, không roll lại | P17 P18 |
| `MIG-14` | Crop growing/ripe, machine working, pen working ở các progressQ khác nhau | Confirm giữa cycle/batch; so state tại tConfirm | Không cần thu/cất trước; progressQ/requiredQ/feed/input/output/levels/RNG cursor giữ; thời gian tiếp theo tính đúng một lần | P17 P18 |
| `MIG-15` | F52 đầy 36 pen | Split ranch rồi query stock, owned và placement | Ranch 36 owned/36 pen, home 36 owned/empty, max 72; không ép bán pen, không surcharge, không pen/animal trùng ID | P18 |
| `MIG-16` | Stage 2 đủ gate, 0 deployed pen, 30 owned; 5 pen ở depot | Split rồi đặt 1 pen; thử đặt pen ở crop map | Ranch 6 owned empty, depot 5 giữ nguyên; đặt đúng ranch chuyển một entity khỏi depot; home chỉ crop; packed pen không cấp thêm land | P18 |
| `MIG-17` | A epoch 1 lập draft, B epoch 2 đã lấy quyền; broadcast tắt | A commit, B confirm hoặc quan sát | A CAS bị từ chối READ_ONLY_TAB/STALE_STATE; không ghi đè B; writer thắng đọc current và chỉ một expansion | P17 P18 P14 |
| `MIG-18` | Tách nhánh từ preview hợp lệ: retail sale thường; thay layout/ownership; thay balance version; catalog thiếu bay đích | Confirm đủ sáu trường envelope với revision tổng mới nhất; thêm sale giữa đọc revision và dispatch; thử quote/layout/balance cũ; preflight thiếu bay | Sale/revision tổng tăng vẫn dùng quote cũ nếu fee/placement/gate còn đúng; layout/balance đổi bị STALE_STATE kèm preview mới; quoteId sai bị từ chối; thiếu bay bị MIGRATION_CAPACITY; không fee/asset loss; CAS vẫn chặn writer stale | P17 P18 |

## Simulation parity

| ID | Setup | Action | Expected | Gate |
|---|---|---|---|---|
| `SIM-MAP-01` | F53, cùng seed/commands/mode trong 120 giây | Ba nhánh view home/market/ranch và một nhánh đổi map | EconomicProjection bằng tuyệt đối; event order không phụ thuộc map iteration/mount order | P01 P17 P18 |
| `SIM-MAP-02` | Cùng timeline 600 giây và command timestamps | Render 30/60/120 FPS, thêm frame jitter | Qty/coin/RP/work/RNG/remainders bằng nhau; không dùng delta frame cho economic update | P01 P02 P18 |
| `SIM-MAP-03` | F53, cùng commands/mode | Chạy headless và renderer đầy đủ | EconomicProjection bằng nhau; NPC không đi tới quầy cũng không hủy transaction | P01 P17 P18 |
| `SIM-MAP-04` | Visible 0–60 s, hidden 60–600 s, visible 600–660 s | Một browser hidden thật, một headless replay; đổi map trước/sau hide | Cùng global work efficiency/economy; inactive view không áp 70% riêng; không bỏ hoặc đếm hai lần đoạn visibility | P10 P18 |
| `SIM-MAP-05` | F53 feed exhausted and discovery threshold crossed mid-interval, quota/budget, UTC rollover; vắng 1/7/30/365 ngày | Reference exact so batched; ngắt/resume checkpoint cùng target | Cùng ledger/RNG/pending/budgets/terminal; không cap ngày; report không claim coin lại; ghi CPU/memory thực | P10 P14 |
| `SIM-MAP-06` | Cùng input có harvest/Rush/upgrade/expansion | Bật/tắt animation, reduced motion, skip celebration | Cùng kinh tế; không reward từ animation complete; cosmetic RNG không tiêu gameplay draw | P16 P17 P18 |
| `SIM-MAP-07` | F53, cùng timeline | Low/Medium/High/Ultra, NPC visual density khác | Cùng sales/outputs; chỉ graphics budget đổi; thiếu effect preset phải báo QA, không sửa balance | P19 P13 P14 |
| `SIM-MAP-08` | Market/ranch state hợp lệ nhưng chưa tải bundle | Advance/query/remote manage qua command đúng quyền | Vẫn sản xuất/bán/giao; query không đợi GPU; load sau dựng view từ state hiện tại, không replay sản lượng cũ | P17 P18 |
| `SIM-MAP-09` | Máy/pen/shelf chạy, source event đến ở giây 10 | Unload map giây 9, dựng lại giây 11; control không unload | Event giây 10 xử lý một lần; unload không xóa scheduler/receiver; view mới không start lại cycle | P17 P18 P19 |

## Global inventory và logistics

| ID | Setup | Action | Expected | Gate |
|---|---|---|---|---|
| `LOG-01` | 120 apple từ home, reserve 20 cho market, export 25%, quota còn 10 | Router trong cả ba active views; consumer xuyên map | reserve 20 + escrow 10 + free/shelf 90 = 120; mỗi món một physical owner; không copy inventory theo map | P07 P17 P18 |
| `LOG-02` | A: 100 carrot, export 25%, kho/kệ đầy. B riêng: T4, Auto Stocker bật, 1 restocker nền 2 unit/s, credit 0, kho 10 carrot, source tạo 10 tại t=1 s, kệ trống, checkout/export tắt | A: nhận 75 pending từng phần, switch/đổi order. B: advance 1 work second để direct output và warehouse restock tranh cùng credit; tắt worker 1 s rồi bật lại 1 s | A: xe cũ 25, thường 75, không chia lại. B: chỉ 2 trên kệ +18 trong kho; tắt worker vẫn 2+18; bật lại thành 4+16. Không dùng credit hai lần, bypass staff, bank credit khi tắt hoặc mất hàng; đổi map không đổi kết quả | P08 P17 P18 |
| `LOG-03` | Ranch tạo milk tại t 10; cheese machine đủ input khác và policy bật | Advance qua t 10 khi xem từng map; pause truck animation | Milk đổi location tại t 10, không internal travel delay; recipe tiêu một lần; export cooldown giữ riêng | P07 P17 P18 |
| `LOG-04` | Shelf/warehouse rỗng, production tắt, Rush và NPC visual cao | Advance 5 phút online rồi switch/skip FX | Bán 0, retail revenue 0; không tiền từ NPC/event/truck animation; HUD nêu thiếu hàng và nguồn sửa thực | P03 P05 P17 P18 |

## Evidence và phủ yêu cầu

Mỗi test có before/after state hoặc diff đọc được, exact oracle, command/event log và kết quả không chỉ PASS. MAP-01/09/10 cần resource counts và lifecycle trace; MIG-06..09/17 phải readback persistent store sau fault, không chỉ mock return. MIG-15 phải so tập animal IDs và land grants, không chỉ count 36. Test UI có screenshot thực đã mở xem; headless không thay Visual QA.

Reviewer độc lập đọc yêu cầu gốc, diff và artifact. Thử bỏ completedExpansions marker, pause inactive simulation, nhân inventory, reset RNG khi đổi map hoặc grant 36 ranch land cho 0 pen trong bản thử; ca tương ứng phải fail. Không commit fault patch vào production. Các fault tests ở đây chạy khi implementation tồn tại; negative tests của validator tài liệu được ghi riêng trong báo cáo revision V3.

## English copy · WEB 3.1.0

Chạy phần đã mở tại từng mốc theo [UI contract](../design/UI_DESIGN_SYSTEM.md#english). Với cùng seed, UTC và save, dùng hai locale trình duyệt en-US và vi-VN. Giữ fixture IDs hiện có. Đến P14 bao phủ tất cả màn và trạng thái.

| ID | Fixture | Thao tác | Kết quả bắt buộc | Gate |
|---|---|---|---|---|
| `COPY-EN-01` | Preview profile mới, tên “Đồi xanh”, bản lưu tốt và bản sao lỗi tách biệt | Mở, tạo, lưu, reload, tiếp tục, từ chối import và vào recovery. So browser suite với live smoke cùng build | lang=en, nhãn và lỗi tiếng Anh, định dạng en-US. Unicode giữ nguyên. Không đổi schema, namespace, ID, dữ liệu hợp lệ hoặc ledger | P15 P16 P13 P14 |
| `COPY-EN-02` | Danh mục và màn chơi đã mở, tên dài, 10²¹, biến thể, tutorial và command bị từ chối | Đối chiếu key, literal, accessible name và ảnh desktop đã mở với bản tiếng Anh đã duyệt. Thử thiếu key và đổi locale trình duyệt | Chỉ có tiếng Anh cho UI, cây, vật phẩm, dialog, hướng dẫn, thông báo và lý do lỗi. Không lộ key hoặc placeholder. Thiếu bản dịch phải làm test thất bại, giữ số chính xác và state | P02 P03 P16 P08 P11 P13 P14 |

## WEB 3.1.1 · planned coverage

The following fixtures and cases are runtime obligations at their assigned gates. The reference controller and layout flood tests only cover model properties.

| Fixture | Construction | Required comparison |
|---|---|---|
| `F56_SEED_BOOK` | F00_NEW plus separate old unspent/spent/growing/blocked exports, exact-price and one-coin-short orders, two writers, capped crop and gated Galaxy | Compare identity, lifetime receipts, crop snapshots, pending reveals, cursor and book, keeping synthetic funds separate from progression |
| `F57_DISTRICTS` | Even/odd first save words, every eligible parcel full, services occupied, 0/1/36 migrating pens, all stages, oversized canopy, HUD and panel | Compare logical IDs, placements, approach paths, hit IDs, culling and untouched economic state |

| Test | Setup and action | Required result | Gate |
|---|---|---|---|
| `CHEST-01` | F56, reload starter, skip tutorial, plant twice at zero across harvest, import both revisions | One permanent Carrot, no second award, no cash before sale, old paid work unaffected | P03/P16/P04 |
| `CHEST-02` | F56, ten mixed and ten identical results, abort before complete, lost acknowledgement, stale epoch, conflicting ID, reload, two tabs, replay after 512 other commands | Either full old state or one debit and ten ordered results, including all levels and exact cursor. No reveal before commit | P04/P10/P17/P18 |
| `CHEST-03` | Exhaust each interval, empty pool, gated Galaxy, missed Truck, expiration, Lucky, event, Planter at zero | One genuine copy per valid opening, no reroll or direct sale, feed budget intact, no mastery windfall | P04/P06/P07/P08/P09/P11/P12 |
| `CHEST-04` | Rare in row 10, keyboard only, mute, reduce motion, Skip twice, reload mid-flight | One readable list, no duplicate feedback grants, visible focus and same end state | P04/P13/P14 |
| `CHEST-05` | Zero funds, 1,000 duplicate outcomes, no favorable bonuses, no-spend control, first 1/5/10/15/30 min | Earn discovery, sell 3 then 6 distinct SKUs. Withhold last sale to block diversity. Verify all other gates separately | P07/P17/P18/P14 |
| `MAP-BEDS-01` | F57, expand/reload, remove graph edge, obstruct bridge, collide with service, isolate last pen | Reject invalid layouts. Preserve 12→36 eligible home positions and independent ranch. Show walkable purchase frontier and quiet glades | P02/P04/P16/P17/P18 |
| `MAP-ZOOM-01` | F57, wheel around pointer, Fit and detail to 4×, desktop DPR 1/1.25/1.5/2, drag cancellation, resize, scroll inside panel | Same ID under inverse transform, no click leakage. Trace 60 s p95, submissions, bytes and culling parity | P02/P16/P17/P18/P13/P14 |
