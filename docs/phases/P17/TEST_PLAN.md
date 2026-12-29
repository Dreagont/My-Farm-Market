# P17 · Test plan

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.0](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

## Setup

Đọc hợp đồng docs/gameplay/BUSINESS_EXPANSION.md → triển khai qua đúng module → kiểm đối chứng → ghi bằng chứng → review độc lập.

Giữ một writer/revision và toàn bộ authoritative state; rendering/animation không quyết định giao dịch. Snapshot và save được kiểm trước/sau mọi thay đổi có tác động.

Dùng [F50_STAGE1_READY](../../testing/V3_TEST_CASES.md#L15) · [F51_STAGE2_MIXED](../../testing/V3_TEST_CASES.md#L16) · [F52_STAGE2_ALL_ANIMALS](../../testing/V3_TEST_CASES.md#L17) · [F53_STAGE3_EMPIRE](../../testing/V3_TEST_CASES.md#L18) · [F54_MIGRATION_FAULTS](../../testing/V3_TEST_CASES.md#L19) · [F55_MAP_SWITCH_RACE](../../testing/V3_TEST_CASES.md#L20); nếu chưa có fixture thực thi thì dựng qua builder hợp lệ và ghi rõ. Fixture trong đặc tả chưa phải test đã chạy.

## Required cases

| ID | Hợp đồng nguồn | Cổng nguồn |
|---|---|---|
| [MIG-03](../../testing/V3_TEST_CASES.md#L45) |  Hai fixture đủ gate, coin = fee−1 và coin = fee  /  Confirm từng bản ở mốc không có event khác  /  Bản thiếu trả NOT_ENOUGH_MONEY thiếu 1, không có business delta; bản đủ commit coin 0; không Number rounding  /  P17 P18  | P17 · P18 |
| [MIG-04](../../testing/V3_TEST_CASES.md#L46) |  Clone F50/F51; mỗi lần giảm duy nhất một requirement xuống ngưỡng−1  /  Query/confirm; thêm biến thể đủ gate nhưng occupancy/employee/animal bằng 0  /  Thiếu gate bị NOT_UNLOCKED chỉ đúng điều kiện. Occupancy, animal, employee không phải gate; không đợi timer  /  P17 P18  | P17 · P18 |
| [MIG-01](../../testing/V3_TEST_CASES.md#L43) |  F50, quote đúng layout/balance; biến thể có hàng, không có hàng, hoặc Rush khác Announced/Running  /  Confirm Grand Opening rồi đọc IDB current/backup/report; khi đủ hàng và hết xung đột, chủ động dùng opening entitlement  /  Stage 2, market, home mixed, T4; một fee 20.000; giữ 10 owned và entity/pending/employee levels; grant.grand_opening_rush cấp một lần nhưng expansion không tạo lịch Rush; chỉ confirm Rush riêng tiêu grant và tạo 30 s warning/60 s Running; không xung đột tutorial grant  /  P17  | P17 |
| [MIG-05](../../testing/V3_TEST_CASES.md#L47) |  Đủ gate, hai click cùng quote  /  Gửi cùng command ID hai lần, rồi hai IDs khác cùng expansion ID; lặp sau receipt cache eviction; retry command dùng Rush grant riêng  /  Một terminal marker, một fee, một land grant; Grand Opening có một durable Rush entitlement, không tự activation; dùng grant riêng tối đa một lần; Great Ranch không cấp thêm Rush; không mất/nhân tài sản  /  P17 P18  | P17 · P18 |
| [MIG-06](../../testing/V3_TEST_CASES.md#L48) |  F54 trước transaction, preview đã mở  /  Reload khi đang dựng draft  /  Current ở stage cũ, fee chưa trừ; preview không khóa tiền; confirm lại chỉ áp một lần  /  P17 P18  | P17 · P18 |
| [MIG-10](../../testing/V3_TEST_CASES.md#L52) |  Warehouse used = cap, kệ đầy, escrow có hàng  /  Mở rộng trong lúc kho đầy  /  Không cần chỗ tạm để chuyển; free/reserved/locked/shelf/escrow bằng trước; không hủy tài nguyên ẩn  /  P17 P18  | P17 · P18 |
| [MIG-11](../../testing/V3_TEST_CASES.md#L53) |  Pending 100 carrot đã export 25, còn 75 thường; animal/machine pending  /  Migrate, sau đó giải phóng chỗ nhiều lần  /  Operation/allocation ID giữ; xe 25, thường 75; không chia export lại; cycle sau chưa start khi pending chưa hết  /  P17 P18  | P17 · P18 |
| [MIG-12](../../testing/V3_TEST_CASES.md#L54) |  Một Active và một Ready order; cooldown xe, buff, deadline, ratio remainder  /  Expand không trùng deadline, rồi dispatch/cancel  /  Quota/reward snapshot, cargo, IDs, status, cooldown/deadline giữ; mỗi terminal chỉ một kết quả; source resolve map mới bằng ID  /  P17 P18  | P17 · P18 |
| [MIG-07](../../testing/V3_TEST_CASES.md#L49) |  F54 sau backup.put/sau profile.put/trước complete  /  Abort hoặc đóng browser tại từng hook; mở lại profile biệt lập  /  Current toàn pre hoặc toàn post; backup/report/marker đồng nhất; không coi put.success là commit  /  P17 P18 P14  | P17 · P18 · P14 |
| [MIG-08](../../testing/V3_TEST_CASES.md#L50) |  F54 sau complete trước UI, opening Rush entitlement chưa dùng  /  Kill/reload, sau đó skip/replay celebration  /  Stage mới; fee/moves đã commit không lặp; report còn xem được; entitlement còn một lần và chưa có lịch Rush; skip/replay không tự dùng hoặc cấp lại grant  /  P17 P18  | P17 · P18 |
| [MIG-09](../../testing/V3_TEST_CASES.md#L51) |  QuotaExceededError hoặc I/O abort trong transaction  /  Confirm; retry sau khi chỉ dọn disposable cache  /  SAVE_FAILED; main/old backups nguyên; không xóa hàng/save; retry cùng intent thành công chỉ một fee  /  P17 P18 P14  | P17 · P18 · P14 |
| [MAP-01](../../testing/V3_TEST_CASES.md#L28) |  F53, warm đủ 3 bundles, resource baseline sau 10 switch đầu  /  Chuyển 100 lần home→market→ranch cách nhau 0,4 giây; advance cùng 120 giây ở nhánh control  /  Cùng economy; chỉ 1 active scene/ticker; listeners/subscriptions về baseline; retained resources không tăng theo số switch; heap/GPU trong budget đã đo  /  P17 P18 P19 P14  | P17 · P18 · P19 · P14 |
| [MAP-07](../../testing/V3_TEST_CASES.md#L34) |  Mỗi map có asset/save hợp lệ, camera/selection khác nhau  /  Save/reload lần lượt ở home, market, ranch  /  Phục hồi map cuối nếu đã mở; stage/owned/entity/ledger giữ nguyên. Setting lỗi chỉ về view hợp lệ, không NewGame  /  P17 P18 P14  | P17 · P18 · P14 |
| [MAP-08](../../testing/V3_TEST_CASES.md#L35) |  Ba camera/zoom/selection khác nhau, desktop 1920×1080 → 1024×768 → 1366×768  /  Switch quay lại, resize, focus notification đến entity đã migration  /  Khôi phục từng map, clamp bounds/zoom; selection resolve bằng ID; hit test dùng cùng matrix với ảnh; focus không nằm sau panel  /  P02 P17 P18  | P02 · P17 · P18 |
| [SIM-MAP-01](../../testing/V3_TEST_CASES.md#L66) |  F53, cùng seed/commands/mode trong 120 giây  /  Ba nhánh view home/market/ranch và một nhánh đổi map  /  EconomicProjection bằng tuyệt đối; event order không phụ thuộc map iteration/mount order  /  P01 P17 P18  | P01 · P17 · P18 |
| [LOG-01](../../testing/V3_TEST_CASES.md#L80) |  120 apple từ home, reserve 20 cho market, export 25%, quota còn 10  /  Router trong cả ba active views; consumer xuyên map  /  reserve 20 + escrow 10 + free/shelf 90 = 120; mỗi món một physical owner; không copy inventory theo map  /  P07 P17 P18  | P07 · P17 · P18 |
| [LOG-02](../../testing/V3_TEST_CASES.md#L81) |  A: 100 carrot, export 25%, kho/kệ đầy. B riêng: T4, Auto Stocker bật, 1 restocker nền 2 unit/s, credit 0, kho 10 carrot, source tạo 10 tại t=1 s, kệ trống, checkout/export tắt  /  A: nhận 75 pending từng phần, switch/đổi order. B: advance 1 work second để direct output và warehouse restock tranh cùng credit; tắt worker 1 s rồi bật lại 1 s  /  A: xe cũ 25, thường 75, không chia lại. B: chỉ 2 trên kệ +18 trong kho; tắt worker vẫn 2+18; bật lại thành 4+16. Không dùng credit hai lần, bypass staff, bank credit khi tắt hoặc mất hàng; đổi map không đổi kết quả  /  P08 P17 P18  | P08 · P17 · P18 |
| [SHOP-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2825) |  Kệ có 3 món, reload sau bán 1  /  Chỉ 2 món còn; đúng tiền của 1 món đã bán  /  P03  | P03 |
| [SHOP-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2826) |  Cùng hàng và elapsed, 8 hoặc 16 NPC hiển thị  /  Doanh thu và qty bán bằng nhau  /  P03/P13  | P03 · P13 |
| [LOG-04](../../testing/V3_TEST_CASES.md#L83) |  Shelf/warehouse rỗng, production tắt, Rush và NPC visual cao  /  Advance 5 phút online rồi switch/skip FX  /  Bán 0, retail revenue 0; không tiền từ NPC/event/truck animation; HUD nêu thiếu hàng và nguồn sửa thực  /  P03 P05 P17 P18  | P03 · P05 · P17 · P18 |
| [MIG-13](../../testing/V3_TEST_CASES.md#L55) |  Locked normal stacks, protected rare, showcase, Golden Hen variant, animals có habitat/feed/mastery  /  Expand/save/reload rồi chạy automation  /  Economic/protection keys và IDs giữ; không tự tiêu đồ khóa; rare animal giữ rarity, không roll lại  /  P17 P18  | P17 · P18 |
| [MAP-02](../../testing/V3_TEST_CASES.md#L29) |  Crop Ready cycle C, kho còn chỗ; Harvest đã dispatch  /  Chuyển map ngay trước/sau commit rồi gửi lại cùng command ID  /  Một yield/Lucky/mastery; receipt có replay; không phát thưởng lại. Pending walk chưa dispatch bị hủy rõ  /  P17 P18  | P17 · P18 |
| [MAP-03](../../testing/V3_TEST_CASES.md#L30) |  Stage2 hợp lệ, shelf4 carrot, ghi unit price và retail rate từ WEB_BALANCE_V3; tắt nguồn tiếp hàng  /  Chuyển active view quanh bốn sale đầu, so nhánh không switch cùng mốc; expected timeline tính tay từ rate đã ghi  /  Đúng4 món bán và4×unitPrice coin; cùng receipt times/remainders giữa hai nhánh; không sửa tier/rate production để dựng fixture  /  P03 P17  | P03 · P17 |
| [MAP-04](../../testing/V3_TEST_CASES.md#L31) |  Máy đã tiêu 3 apple, output 1 juice, 30 giây work; kho đầy  /  Switch ở giây 15, complete rồi unload/reload map  /  Cùng batch ID/progress; apple không bị trừ lần hai; chỉ 1 juice pending; chỉ nguồn đó dừng  /  P07 P17 P18  | P07 · P17 · P18 |
| [MAP-05](../../testing/V3_TEST_CASES.md#L32) |  Shopping Rush đã commit với start/end UTC, shelf có hàng  /  Switch mỗi 5 giây, reload giữa Rush; so cùng timeline  /  Lịch Rush không reset/stack lại; sales cap/tồn/coin bằng control; animation khách không quyết định sale  /  P05 P17 P18  | P05 · P17 · P18 |
| [SHOP-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2824) |  Rush có 0 hàng  / 0 món bán, 0 doanh thu; combo không tự cấp tiền  /  P05  | P05 |
| [MIG-18](../../testing/V3_TEST_CASES.md#L60) |  Tách nhánh từ preview hợp lệ: retail sale thường; thay layout/ownership; thay balance version; catalog thiếu bay đích  /  Confirm đủ sáu trường envelope với revision tổng mới nhất; thêm sale giữa đọc revision và dispatch; thử quote/layout/balance cũ; preflight thiếu bay  /  Sale/revision tổng tăng vẫn dùng quote cũ nếu fee/placement/gate còn đúng; layout/balance đổi bị STALE_STATE kèm preview mới; quoteId sai bị từ chối; thiếu bay bị MIGRATION_CAPACITY; không fee/asset loss; CAS vẫn chặn writer stale  /  P17 P18  | P17 · P18 |
| [MAP-06](../../testing/V3_TEST_CASES.md#L33) |  Vụ chín đã snapshot mutation table; chưa Harvest  /  Nhận notification, switch, đổi weather, thu rồi quay lại  /  Cùng table/cycle/draw; deep link tới đúng source; mở panel không reroll; protected sample không tự bán  /  P06 P17 P18  | P06 · P17 · P18 |
| [MAP-09](../../testing/V3_TEST_CASES.md#L36) |  Đếm global/scene handlers, panel subscriptions và dispatch calls  /  Mount/dispose cùng map 20 lần; mỗi lần mở/đóng panel 5 lần; click một nút  /  Một ý định/command; disposed scene không giữ listener/ticker/audio/path job; unsubscribe idempotent  /  P02 P17 P18 P19  | P02 · P17 · P18 · P19 |
| [MAP-10](../../testing/V3_TEST_CASES.md#L37) |  F55 và fault bundle market; Stage 2/3 đã commit  /  Request home→market→ranch, cho market load về sau; thử cancel/retry  /  Ranch thắng token; late bundle được release; lỗi asset không rollback stage/fee; host tiếp tục sim, không tạo MapState giả  /  P15 P17 P18 P19  | P15 · P17 · P18 · P19 |
| [MIG-14](../../testing/V3_TEST_CASES.md#L56) |  Crop growing/ripe, machine working, pen working ở các progressQ khác nhau  /  Confirm giữa cycle/batch; so state tại tConfirm  /  Không cần thu/cất trước; progressQ/requiredQ/feed/input/output/levels/RNG cursor giữ; thời gian tiếp theo tính đúng một lần  /  P17 P18  | P17 · P18 |
| [MIG-17](../../testing/V3_TEST_CASES.md#L59) |  A epoch 1 lập draft, B epoch 2 đã lấy quyền; broadcast tắt  /  A commit, B confirm hoặc quan sát  /  A CAS bị từ chối READ_ONLY_TAB/STALE_STATE; không ghi đè B; writer thắng đọc current và chỉ một expansion  /  P17 P18 P14  | P17 · P18 · P14 |
| [SIM-MAP-03](../../testing/V3_TEST_CASES.md#L68) |  F53, cùng commands/mode  /  Chạy headless và renderer đầy đủ  /  EconomicProjection bằng nhau; NPC không đi tới quầy cũng không hủy transaction  /  P01 P17 P18  | P01 · P17 · P18 |
| [SIM-MAP-06](../../testing/V3_TEST_CASES.md#L71) |  Cùng input có harvest/Rush/upgrade/expansion  /  Bật/tắt animation, reduced motion, skip celebration  /  Cùng kinh tế; không reward từ animation complete; cosmetic RNG không tiêu gameplay draw  /  P16 P17 P18  | P16 · P17 · P18 |
| [SIM-MAP-08](../../testing/V3_TEST_CASES.md#L73) |  Market/ranch state hợp lệ nhưng chưa tải bundle  /  Advance/query/remote manage qua command đúng quyền  /  Vẫn sản xuất/bán/giao; query không đợi GPU; load sau dựng view từ state hiện tại, không replay sản lượng cũ  /  P17 P18  | P17 · P18 |
| [SIM-MAP-09](../../testing/V3_TEST_CASES.md#L74) |  Máy/pen/shelf chạy, source event đến ở giây 10  /  Unload map giây 9, dựng lại giây 11; control không unload  /  Event giây 10 xử lý một lần; unload không xóa scheduler/receiver; view mới không start lại cycle  /  P17 P18 P19  | P17 · P18 · P19 |
| [LOG-03](../../testing/V3_TEST_CASES.md#L82) |  Ranch tạo milk tại t 10; cheese machine đủ input khác và policy bật  /  Advance qua t 10 khi xem từng map; pause truck animation  /  Milk đổi location tại t 10, không internal travel delay; recipe tiêu một lần; export cooldown giữ riêng  /  P07 P17 P18  | P07 · P17 · P18 |
| [VIS-V3-03](../../testing/VISUAL_QA.md#L27) |  Apply the first expansion from its preview and open the Tier 4 market; inspect the complete building and 14×10 interior.  /  The 18×16 building fits the market; 8 shelf fixtures, 2 checkouts, queues, door and public aisles are readable; transferred entity identities and stock agree with the preview; processing and warehouse are in their service areas.  /  P17  | P17 |
| [VIS-V3-05](../../testing/VISUAL_QA.md#L29) |  Load Mixed Farm with 36 cells using varied crops and pens; pan across the retained original coordinates and expanded east/south terrain.  /  The former Family landmarks remain recognizable; relocated kiosks are accessible; crops and pens have distinct silhouettes; locked/owned/ready states are legible; all 36 cells fit without shrinking assets.  /  P17  | P17 |

## Counterfactuals

| Task | Thay điều kiện và so kết quả |
|---|---|
| [P17.01](TASKS.md#task-p17-01) | Wait beyond 90 minutes without meeting requirements: expansion stays locked. Meet all conditions earlier: a quote becomes available. |
| [P17.02](TASKS.md#task-p17-02) | Change an entity or the wallet after preview: confirmation revalidates or requests a fresh quote. |
| [P17.03](TASKS.md#task-p17-03) | Double-click and reload at each injected boundary: recovery is a valid before-state or after-state with conserved assets. |
| [P17.04](TASKS.md#task-p17-04) | Move a machine after its 3 apples were consumed while juice is pending: it remains one batch with no reset or reminted output. |
| [P17.05](TASKS.md#task-p17-05) | Inject a quota error during commit: wallet, stage and assets all remain before-state; retrying the same ID commits once. |
| [P17.06](TASKS.md#task-p17-06) | Switch 100 times on the same timeline: authoritative state matches a fixed-view run and counters/listeners stabilize. |
| [P17.07](TASKS.md#task-p17-07) | Prioritize a shelf whose stock is reserved or locked: the stocker cannot take it and the panel explains why. |
| [P17.08](TASKS.md#task-p17-08) | Increase demand while checkout is saturated: sales cannot exceed checkout capacity; changing visual pool size preserves totals. |
| [P17.09](TASKS.md#task-p17-09) | Disable the relevant employee policy in a fixture: its benefit disappears from the correct bottleneck rather than remaining hidden. |
| [P17.10](TASKS.md#task-p17-10) | Follow an old notification after its entity moved: focus the current location or report staleness, without creating a duplicate. |
| [P17.11](TASKS.md#task-p17-11) | Skip twice and reload: fees, stage and stock match the full presentation and only one opening ticket exists. |
| [P17.12](TASKS.md#task-p17-12) | Remove one asset class from a migration plan: conservation validation fails even when the wallet total still matches. |

## Regression and recording

Kiểm desktop PC, loading/error/disabled/reduced-motion; thao tác và thông báo dẫn đúng map/entity.

Đo trên fixture/version/thiết bị ghi rõ; giữ budgets đã định nghĩa và không giảm độ chính xác hoặc xóa hiệu ứng bắt buộc.

Giữ build/schema/content/seed/timeline; so toàn bộ authoritative state, không chỉ số ví. Lưu lỗi, ảnh đã mở, kết quả đã chạy và phần chưa kiểm; xem [V3 matrix](../../testing/V3_TEST_MATRIX.md).
