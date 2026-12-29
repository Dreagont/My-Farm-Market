# My Farm Market V3.0 — Báo cáo revision

Historical revision record. [WEB 3.1.1](decisions.md#scope-311) supersedes the seed, grid, timing and handoff assumptions below. Preserve these observations for comparison.

> Báo cáo lưu mốc V3.0. [V3.1.0 sau P01](decisions.md#scope-310) thay phạm vi ngôn ngữ và nền tảng. Xem [tiến độ hiện hành](progress.md) để tiếp tục.

**Ngày:** 29/12/2026. **Baseline:** `e9fab5b`, repository [Dreagont/My-Farm-Market](https://github.com/Dreagont/My-Farm-Market). **Phạm vi:** tài liệu, thiết kế, kiến trúc, workflow, skills, hệ thống reference, validator và mô hình kinh tế độc lập. Revision này không triển khai gameplay chính thức hoặc deploy.

## 1. Kết quả thiết kế

My Farm Market phát triển từ một ô ruộng và sạp rau thành doanh nghiệp có ba khu vực. Mỗi bước mở rộng có lợi ích, chi phí, thay đổi hình ảnh và giao dịch save rõ ràng. Thiết kế giữ exact simulation, inventory conservation, offline không giới hạn số ngày, nội dung sưu tập và progression vô hạn. Các khu vực dùng chung inventory và nền kinh tế.

| Business Stage | Map state | Đất sản xuất | Retail |
|---|---|---|---|
| Family Farm | `farm_home/family` | Tối đa 12 ô crop/pen dùng chung; sở hữu 1 ô đầu | T1–3 trên service lot |
| Growing Business | `farm_home/mixed` + `market` | Tối đa 36 ô crop/pen dùng chung | T4–6 ở khu thương mại riêng |
| Agricultural Empire | `farm_home/crop` + `market` + `ranch` | 36 ô crop + 36 ô animal = tối đa 72 ô | Giữ T6 khi mở ranch; mua T7–9 theo gate riêng |

Store, warehouse, processors, Mega và đường đi không chiếm production plot. Store có footprint lớn dần; service bay có sức chứa hữu hạn và visual budget riêng. Đất được phép mua, đất đã sở hữu và ô đang sử dụng là ba khái niệm khác nhau.

[GDD](../MY_FARM_MARKET_GDD.md) và [Master Plan](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md) đã được cập nhật cùng V3. Chi tiết triển khai nằm trong [WORLD_PROGRESSION](gameplay/WORLD_PROGRESSION.md), [BUSINESS_EXPANSION](gameplay/BUSINESS_EXPANSION.md), [SUPERMARKET_DESIGN](gameplay/SUPERMARKET_DESIGN.md), [CROP_FARM_DESIGN](gameplay/CROP_FARM_DESIGN.md) và [ANIMAL_FARM_DESIGN](gameplay/ANIMAL_FARM_DESIGN.md).

## 2. Quy mô, layout và điều hướng

Tile gốc có kích thước 16 × 16 px, camera orthographic top-down và lưới ngang/dọc. Production grid có 6 × 6 ô, bắt đầu tại `(8, 16)`; footprint mỗi plot là 6 × 6 tile, với pitch 8 tile. Family cho phép tập con `r0..2/c0..3` và bắt đầu tại `r0c0`. Các tọa độ trong [world-layout.v3.json](design/world-layout.v3.json) được kiểm tra bounds, collider và đường tiếp cận.

| Khu vực | Kích thước theo tile | Kích thước pixel gốc | Tổ chức chính |
|---|---|---|---|
| Family | 64 × 56 | 1024 × 896 | 12 eligible plots; sạp, service, seed shop, Mega, sông và cầu |
| Mixed/Crop | 96 × 80 | 1536 × 1280 | 36 plots; giữ địa hình và landmark của home, service access và tractor |
| Animal Farm | 96 × 80 | 1536 × 1280 | 36 pens; pasture, barn, pond, feeder/collector và animal shop |
| Supermarket | 128 × 112 | 2048 × 1792 | Retail neo tại `(8, 16)`; kho, processing và export ở phía đông; parking phía nam |

Retail footprint của market từ T4 đến T9 lần lượt là 18 × 16, 26 × 20, 34 × 26, 46 × 32, 62 × 40 và 78 × 48 tile. Usable interior tương ứng là 14 × 10, 22 × 14, 30 × 20, 42 × 26, 58 × 34 và 74 × 42. Family T1–T3 dùng mặt tiền mở; sạp 4 × 3 không phải chứa một interior và hàng chờ lớn.

Kệ thường có collider 2 × 1 và visual 2 × 2. Checkout từ T2 có footprint 2 × 2, với vùng hàng chờ dành riêng 2 × 4. T1 dùng counter nhỏ 2 × 1; Family có hàng chờ ở forecourt. T4 đã có một chilled fixture để bán milk/cheese; T5 mở department lớn hơn. Asset manifest và geometry cùng phản ánh quy tắc này.

Map bar hỗ trợ chuyển bằng một click, phím 1/2/3 khi không focus input và điều hướng bằng bàn phím. Camera, zoom và selection được giữ theo map. Deep link theo entity ID, global overview và remote policies giúp quản lý toàn doanh nghiệp. Warm switch 200–400 ms là target cần đo. Chuyển map không reload trang, reset simulation hoặc tự tạo state khi asset tải xong.

## 3. Hai expansion và an toàn tài sản

| Gate | Grand Opening | The Great Ranch |
|---|---|---|
| Stage/Tier | Family/T3 | Growing/T6 |
| Đất home đã sở hữu | 10 | 30 |
| Retail history | 250 units, 3 SKU khác nhau | 6 SKU khác nhau |
| Recognized lifetime revenue | 40.000 | 5.000.000 |
| Route | Không yêu cầu | Route 3 đã mở |
| Fee | 20.000 | 2.000.000 |
| Breakdown | 9.000 land + 8.000 store + 3.000 relocation | 1.400.000 land + 400.000 infrastructure + 200.000 relocation |
| Được nhận | Market/T4, 36 eligible plots tại home và navigation | Ranch, home chuyên crop và đủ ranch owned plots để nhận pen |

Expansion không gate bằng timer, occupancy, một layout duy nhất hoặc yêu cầu mua nhân viên/loài cho đủ. Grand Opening đã trả T4 trong một fee. Great Ranch giữ T6; T7 cần Empire, route 4 và khoản chi riêng 50 triệu.

Khi tách ranch, mọi đất home đã mua được giữ nguyên. Ranch được cấp `max(6, deployedPenCount)` ô, tối đa 36. Không có pen thì nhận 6 ô trống; 9 pen nhận 9 ô với chính 9 entity đó; 36 pen nhận 36 ô ranch và vẫn giữ 36 ô home. Packed pen trong depot không tăng grant. Level của pen không trở thành level của crop mới.

Preview hiển thị chi phí, lợi ích, trạng thái trước/sau, quyền sở hữu và blockers. `ExpandBusiness` dùng `commandId`, `expansionId`, `quoteId`, `expectedRevision`, `expectedLayoutRevision` và `expectedBalanceVersion`. Simulation advance tới thời điểm confirm. Ordinary sale không làm quote hết hiệu lực; thay đổi layout hoặc balance yêu cầu preview lại. Atomic transaction ghi backup, current state, report và marker cùng nhau, rồi đợi complete. Asset load không được await trong transaction.

Migration giữ wallet, inventory ở mọi location, ID của crop/pen/machine, cycle, batch, work, pending, reserve, locked/rare items, collection, employee training, contracts, research, automation, buff, quest, stats và achievements. Sau reload/crash chỉ được thấy trạng thái pre hoặc post hợp lệ. Idempotency phải tồn tại lâu hơn receipt ring ngắn. Animation chạy sau commit và có Skip. Grand Opening cấp một entitlement Rush chưa dùng; expansion không tự start hoặc chồng event. Lỗi tải asset sau commit không hoàn phí hay chuyển lại state cũ.

Schema, protocol và field conservation được quy định trong [MAP_MIGRATION](architecture/MAP_MIGRATION.md), [MULTI_MAP_ARCHITECTURE](architecture/MULTI_MAP_ARCHITECTURE.md) và [SHARED_ECONOMY](architecture/SHARED_ECONOMY.md).

## 4. Kinh tế và progression

[WEB_BALANCE_V3](economy/WEB_BALANCE_V3.md) được sinh từ [JSON](economy/web-balance-v3.json), gồm bảng 17 crops, 7 species cùng variant, 6 recipes, 9 tiers, land, tools, crew, expansion và công thức/ROI. Các thông số crop, input và recipe cũ được giữ khi chưa có bằng chứng cần đổi. Land, retail, crew và expansion được điều chỉnh theo cơ chế mới; không nhân đồng loạt mọi giá lên 2 lần.

| Tier | Tổng sức chứa kệ | Demand/checkout nền, món/giây | Checkout | Staff slots / crew gồm sẵn | Giá |
|---|---:|---:|---:|---:|---:|
| 1 | 10 | 1/5 | 1 | 0/0 | Khởi đầu |
| 2 | 30 | 1/4 | 1 | 0/0 | 200 |
| 3 | 100 | 1/3 | 1 | 0/0 | 800 |
| 4 | 600 | 1 | 2 | 6/3 | 20.000 cho cả expansion |
| 5 | 2.000 | 3 | 3 | 10/5 | 120.000 |
| 6 | 8.000 | 8 | 4 | 14/7 | 2.500.000 |
| 7 | 30.000 | 20 | 6 | 20/10 | 50.000.000 |
| 8 | 100.000 | 75 | 8 | 28/14 | 2.000.000.000 |
| 9 | 300.000 | 250 | 12 | 36/20 | 1.000.000.000.000 |

Demand và checkout không tự tạo sale: cửa hàng còn cần stock, access, assignment và restock capacity. Baseline restocker productivity tăng theo tier bằng rate rational; toàn bộ crew gồm sẵn đủ duy trì base checkout khi có hàng. Training/hire hỗ trợ relief cashier, department và Rush; chúng không tạo sản phẩm hoặc tiền. Mẫu số dùng headcount cố định trong catalog, nên sa thải người không tăng tốc người còn lại. Từ T4, Auto Stocker phải tiêu chung service credit của staff; router nguồn không được bypass giới hạn này.

Chicken, cow, bee, sheep, duck, goat và Golden Hen được giữ; pig/truffle được thêm. Premium feed dùng 2 lần input cho 1,25 lần output, có floor. Habitat 0–3 và mastery từng loài tạo thêm lựa chọn. V1.0 không có offline happiness decay, breeding hoặc genetics. Crop, animal, machine và store levels, RP/research, mastery/rank, 10 routes và Galaxy tiếp tục sau khi kín đất.

| Mốc | Trải nghiệm mục tiêu |
|---|---|
| 1 phút | Trồng, thu, bày và bán lần đầu; phân biệt harvest với thu nhập |
| 5 phút | Thêm đất/T2–3 và một quyết định nâng cấp |
| 10 phút | Automation cơ bản, juice hoặc egg; bắt đầu đọc supply chain |
| 15 phút | So sánh nâng nguồn với checkout/kho; hiểu bottleneck |
| 30 phút | Family phát triển, có expansion preview; không bắt Research đã xong |
| Giờ đầu | Có thể Grand Opening; làm quen market và navigation |
| Midgame | Mixed 36, T4–6, routes 1–3, research và automation |
| Great Ranch | Mục tiêu 8–16 giờ chưa xác minh; gate bằng thành quả và fee |
| Late/endgame | 36 crop + 36 animal, T7–9, routes 4–10, chain, mastery và collection |
| Infinite | Vertical levels, Galaxy, specialization và records; không rebirth/cash cap |

### Kết quả mô hình thật và phát hiện của reviewer

Mô hình `V3_REFERENCE_1S` chạy 90 phút trong 6 scenarios, đối soát tiền và từng SKU ở mỗi bước. Baseline không mua Store Level mở Grand Opening ở 46:58; bỏ Rush thì ở 54:31. Controller thao tác tức thì, chưa tính thời gian di chuyển hoặc đọc UI. Đây là reference model, chưa phải production simulation hoặc playtest.

Reviewer tìm được chiến lược hợp lệ mua 9 cặp flow + checkout với tổng giá 3.356 coin, đạt `R = 25/4` và mở Grand Opening ở 14:01 cả khi có Rush lẫn không có Rush. Scenario này đã được đưa vào report và test. Giá/gate được giữ nguyên. Vì vậy, 45–90 phút là novice target chưa hiệu chỉnh, chưa phải khoảng thời gian đã được chứng minh cho mọi chiến lược hoặc minimum timer.

Review đã sửa công thức floor crop hai bước để wheat L2 với bonus 10% cho 7 thay vì 8; sửa restock baseline T9 vốn chỉ đạt 16 món/giây so với checkout 250 món/giây; thêm 10 catalog fault mutations; và giữ output pending khi kho tắc. [ECONOMY_MODEL_REPORT](economy/ECONOMY_MODEL_REPORT.md) công bố ledger, kết quả và giả định. Model chưa bao phủ đầy đủ ranch, T9, Galaxy, employee runtime hoặc phân phối thời gian của người chơi.

## 5. Art, rendering và asset workflow

Hai ảnh gốc thật nằm trong [references/approved](../references/approved/README.md), có provenance ghi filename, dimensions và hash. Cả hai đã được mở và phân tích. Chúng duyệt style; layout, plot count, giá và chữ vẫn theo spec. [VISUAL_TARGET](design/VISUAL_TARGET.md) phân tích density, proportion, palette, light, shadow, water, UI, readability và giới hạn suy luận từ ảnh.

Định hướng là handcrafted pixel art nguyên bản, tile 16 × 16, nhân vật nhỏ, camera trên lưới chữ nhật và nearest scaling. Palette dùng emerald/lime, teal shadow, turquoise water, carrot orange, apple red, wheat gold, warm wood/sunlight và navy/ivory/gold UI. Không sao chép sprite của Tiny Terraces; vector, painterly art và screenshot background không thay thế game assets.

PixiJS v8 WebGL là production default; API đã được đối chiếu với official docs. Rendering phân rõ baked, sprite, shader, render target, CPU và GPU, cùng inputs, uniforms, order, cost, frequency, preset, fallback và acceptance. Spec bao gồm directional sunlight, local point lights, cast/contact shadows, water depth, ripple, reflection, refraction, caustics, foam, glint, wind, rain, môi trường, selective bloom và color grade. HTML UI nằm ngoài world post-processing. WebGPU cần capability và parity riêng; GLSL filter không được giả định tự chạy trên mọi backend.

Low, Medium, High và Ultra có budget cho NPC, particles, lights, shadow, water, render targets và resolution. Chỉ active map render; các map khác tiếp tục simulation. Bundles, refcount, preload, eviction, render-target pool, culling, atlas và context recovery đều có lifecycle và test. FPS/memory budget chưa phải benchmark đã đo.

Manifest hiện có **248 planned runtime assets và 0 approved runtime assets**. Hai ảnh style không được tính vào approved runtime assets. Bộ asset validator có **35 test cases**, kiểm metadata, source, export, dimension, frame, pivot, collider, palette, license và approval. Release gate phải từ chối required assets chưa có thật; không tạo PNG giả để qua test. Visual Vertical Slice P16 phải có family, character, crop, store, customer, machine, HUD, panel, light, shadow, water, bloom, feedback và save thật. Ảnh và motion của slice phải được review trước khi sản xuất assets hàng loạt.

## 6. Skills và workflow

Có 12 skills trong `.agents/skills/<name>/SKILL.md`. Mỗi skill ghi purpose, trigger, inputs, knowledge, workflow, errors/anti-patterns, quality, verification, outputs, project references và ví dụ USE/SKIP:

1. game-art-director
2. pixel-art-production
3. pixijs-rendering
4. pixijs-shader-engineering
5. game-ui-designer
6. environment-design
7. game-feel
8. visual-quality-review
9. gameplay-design-review
10. economy-simulation
11. performance-optimization
12. save-and-migration-validation

Official structure và discovery đã được kiểm tra. Skills được lưu tại project, không cài vào personal config. Auto-activation trong phiên ChatGPT web chưa được xác minh; AGENTS hướng dẫn mở `SKILL.md` thủ công. [PROJECT_SKILLS](PROJECT_SKILLS.md) hướng dẫn chọn skill theo công việc.

Workflow có 20 phases và 268 tasks, gồm 208 IDs cũ cùng 60 tasks mới. Thứ tự chính: P00 → P01 → P15 → P02 → P03 → P16 → P04 → P05 → P06 → P07 → P17 → P08 → P09 → P18 → P10 → P11 → P12 → P19 → P13 → P14.

| Phase mới | Phạm vi, mỗi phase có 12 tasks |
|---|---|
| P15 | Reference, asset manifest, pixel renderer, light và resource foundation |
| P16 | Visual Vertical Slice từ loop thật, review và root cutover |
| P17 | Grand Opening, market, mixed farm, retail, staff và layout |
| P18 | Great Ranch, pen migration và crop/ranch specialization |
| P19 | Advanced graphics, 4 presets, memory, context và parity |

[Mapping](V2_TO_V3_MAPPING.md) ghi từng task được retained, updated hoặc split và lý do; yêu cầu cũ không liên quan vẫn được giữ. Canonical JSON thay parser dùng pinned SHA và số dòng. Generator sinh 5 trang cho mỗi phase, cùng index, trace, mapping, matrix và status. Mỗi task có 9 trường chất lượng bắt buộc. P03.13 chuẩn bị artifact; P16.12 thực hiện root cutover sau independent review. P18 giữ T6. P11 cho phép component tests dùng fixture hợp lệ, còn campaign integration phải qua route/tier gate thật.

## 7. Audit và validation

Baseline trước sửa có 149 Markdown files, 15 phases, 208 tasks, 89 tests và 29 fixtures; full check cùng 7 workflow test groups đều pass. Revision giữ 89 tests và 29 fixtures cũ, thêm 41 architecture cases và 27 visual/performance cases. Tổng cộng **157 runtime cases và 35 fixtures được đặc tả**; con số này không có nghĩa runtime tests đã được chạy.

Các kiểm tra bao gồm link/anchor, capacity/stage/map giữa các nguồn, task/dependency/cycle, acceptance, migration/visual requirements, evidence/independent review và generated drift. Asset/world geometry, catalog invariants và model ledger cũng được kiểm tra. Negative fixtures cố ý chèn lỗi để chứng minh validator từ chối dữ liệu sai.

**Kết quả cuối:** xem [V3_REVISION_VALIDATION.md](evidence/V3_REVISION_VALIDATION.md). Báo cáo đó ghi commands, runtime, test counts và phạm vi của lần chạy cuối sau khi source đã đồng bộ. Tài liệu hoặc tool pass không làm gameplay task được đánh dấu VERIFIED.

Reviewer độc lập đã đọc yêu cầu gốc cùng implementation/spec thực tế. Các lỗi được sửa gồm giả định một map hoặc bắt đầu với hai plots; thiếu goat; thu phí T4 hai lần; vòng gate T7/ranch; land grant không đủ 36 pens; quote bị ordinary retail revision làm hết hiệu lực; Rush tự start; shelf/counter geometry không vừa; T4 thiếu tủ lạnh; source links theo số dòng cũ; trace path của generator; fixture ID bị bỏ qua; thiếu incoming phase edges; thiếu review metadata; và bỏ sót chiến lược kinh tế sớm. [Decisions](decisions.md) ghi lý do và tác động của các quyết định.

## 8. Giới hạn và việc tiếp theo

Gameplay trong `index.html` chưa được thay đổi. Chưa có runtime multi-map, IDB/migration/simulation production, V3 game captures, benchmark thiết bị, human playtest, shader parity thực tế hoặc final runtime assets. Static geometry tools và fixture tests chưa chứng minh UX/pathfinding trong game. Economy reference chưa phải offline reference engine; restock formula đã được chốt nhưng employee runtime chưa được triển khai.

Revision này không có backend hoặc deployment. Chưa có bằng chứng để tuyên bố skill auto-activation, gameplay completion, visual approval, FPS đạt budget hoặc retention tốt. [KNOWN_ISSUES](KNOWN_ISSUES.md) ghi rõ phase cần đo và xác minh. Theo ledger, P00.01 là điểm vào hiện tại; state/simulation/save foundation và asset/render foundation phải có trước visual slice.

## 9. Hai mươi concept references tiếp theo

[REFERENCE_GENERATION_PROMPTS.md](design/REFERENCE_GENERATION_PROMPTS.md) chứa 20 prompts chi tiết, đồng bộ style, camera, composition, scale, assets, UI và negative constraints:

| # | Hình | # | Hình |
|---|---|---|---|
| 1 | Family Farm — New Game | 11 | Shopping Rush |
| 2 | Family Farm — Fully Developed | 12 | Night Environment |
| 3 | Supermarket — Tier 4 | 13 | Rain Environment |
| 4 | Supermarket — Tier 6 | 14 | Character Reference Sheet |
| 5 | Supermarket — Tier 9 | 15 | Crop Reference Sheet |
| 6 | Mixed Farm — 36 plots | 16 | Animal Reference Sheet |
| 7 | Crop Farm — Endgame | 17 | Machine Reference Sheet |
| 8 | Animal Farm — Endgame | 18 | UI Component Reference |
| 9 | Export Center | 19 | Inventory |
| 10 | Mega Crop | 20 | Upgrade and Research |

Revision chưa generate 20 ảnh này. Hai ảnh style gốc đã có; concept mới vẫn nằm trong backlog. Production assets phải được tách thành từng sprite/tile.

## 10. Prompt bắt đầu và resume

Toàn bộ nội dung prompt được giữ trong các file sau:

- [MASTER_EXECUTION_PROMPT.md](../MASTER_EXECUTION_PROMPT.md): giao triển khai toàn game qua 20 phases, causal implementation, visual slice evidence, review/test/fix và release gate.
- [RESUME_PROMPT.md](../RESUME_PROMPT.md): đối chiếu repo thật, checkpoint, build, save, map và revision; bảo vệ diff và tiếp tục phần thiếu đã đủ dependency.

[START_HERE.md](../START_HERE.md) hướng dẫn đọc tài liệu, chạy check, xem status và quản lý context. Prompt file không thể tự khởi động agent hoặc tiếp tục session đã hết quota. Quyền trong đợt revision hiện tại bao gồm commit/push sau khi đủ bằng chứng; không bao gồm deploy.
