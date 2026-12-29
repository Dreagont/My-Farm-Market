# Sổ quyết định · My Farm Market V3.0

Ngày revision: 29/12/2026. Baseline được audit là `e9fab5b`: GDD 2.1, Master 2.0.1, 15 phases và 208 tasks. [GDD V3](../MY_FARM_MARKET_GDD.md), [Master §0.2](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-0.2) và các nguồn chuyên trách sở hữu luật hiện hành. Bảng dưới ghi quyết định, lý do và tác động. Các mốc thời gian/hiệu năng chưa đo vẫn là target.

## Quyết định cũ được giữ

| ID | Luật tiếp tục có hiệu lực | Điều chỉnh V3 nếu có |
|---|---|---|
| D01 | Có bộ default đủ cụ thể để triển khai; không đẩy mọi quyết định sang phase sau | WEB_BALANCE_V3 JSON và bảng sinh thay nguồn balance V2 |
| D02 | Offline 8 giờ chỉ là fixture; không giới hạn số ngày vắng | Thêm fixture 365 ngày, bao phủ toàn doanh nghiệp nhiều map |
| D03 | Xây sản phẩm đầy đủ; P14 là release gate cuối | Chèn P15–P19 theo dependency |
| D04 | Dùng BigInt và batch; visual object count hữu hạn | Tối đa 72 nguồn sản xuất; chỉ active map render |
| D05 | Rush/export chỉ trả từ ledger thật; combo chỉ là phản hồi | Crew, retail và expansion cũng theo causal contract |
| D06 | Tool mở chức năng cơ bản; research nâng policy/capacity, không khóa trùng | Global tool entitlement không cần mua lại theo map |
| D07 | Quota/giá được snapshot khi nhận đơn; nâng máy chỉ rút ETA | Không reroll khi đổi map hoặc migration |
| D08 | Hủy đơn khi đầy kho đưa hàng vào `reclaim.pending`, không xóa | Inventory vẫn là một bản chung |
| D09 | Cycle/RNG/receipt chốt trước animation; reload không roll lại | Áp dụng cả celebration và rare reveal sau chuyển map |
| D10 | Giữ stable task IDs, ledger, acceptance và start/resume prompts | Canonical workflow có 20 phases, 268 tasks và 12 project skills |
| D11 | Cooldown export theo work clock ngăn dispatch vô hạn cùng timestamp | Internal logistics có zero latency vẫn giữ cooldown export |
| D12 | Depot giữ ID/level khi cất nguồn trống và ngừng; đặt lại miễn phí | Expansion dùng migration riêng, được chuyển nguồn đang chạy |

## SPEC-01–03 tiếp tục giữ

| ID | Luật | Nguồn và kiểm tra |
|---|---|---|
| SPEC-01 | Mỗi giống Legendary đã mở và được chọn có 1 gói giảm 10% mỗi kỳ 5 phút. Giá thường vẫn mua riêng; counter theo giống/kỳ, reload không reset | [Catalog](economy/CONTENT_CATALOG.md), Master §5.4; P04.07/P09.01/P11.03 |
| SPEC-02 | VIP hướng dẫn từ T4, đợi ít nhất 2 món thường cùng SKU ở một nguồn hợp lệ và hết bận; 90 giây chỉ tính từ lúc phát offer | [Customers](gameplay/CUSTOMERS.md), Master §6.11; P08.12 |
| SPEC-03 | VIP thường chỉ xét mốc phút active; lượt pending không đi qua absence. VIP-OFF-01 có hai nhánh vắng dài/ngắn độc lập | [Integration Tests](testing/INTEGRATION_TESTS.md#vip-off-01), Master §9.14; P10.03/P12.04/P14.01 |

Chưa có production schema phát hành để giả định migration save của người chơi thật. Khi triển khai, phải lưu grant, offer, stock snapshot và deadline rõ ràng. Demo money không trở thành tài sản của người chơi.

## Quyết định V3

| ID | Quyết định | Lý do, trade-off và kiểm chứng |
|---|---|---|
| V3-01 | Web 2D, single-player, TypeScript strict, Vite, PixiJS 8, HTML, IndexedDB và Pages; không backend/rebirth | Giữ yêu cầu khóa của người dùng. Roblox, 6 servers, studs và Robux chỉ còn trong lịch sử Git |
| V3-02 | Stable map IDs là `farm_home`, `market` và `ranch`; home đổi kind từ family → mixed → crop | Giữ cảm giác vùng đất cũ cùng stable entity/cycle/location references; kiểm bằng MAP/SIM-MAP cases |
| V3-03 | 12 shared plots → 36 shared plots → 36 crop + 36 animal; bắt đầu với 1 owned plot | Tách eligible, owned và occupied. Validator kiểm các nguồn cùng tuân thủ mô hình |
| V3-04 | Store/processor/warehouse dùng service zones riêng; crop/pen dùng production plots | Retail có quy mô thật mà không tiêu diện tích trồng. Service bays hữu hạn tạo giới hạn riêng |
| V3-05 | Home 64 × 56 → 96 × 80, ranch 96 × 80, market 128 × 112; tile 16 px, footprint plot 6 × 6, pitch 8 | Có geometry, đường đi, landmarks và khả năng cull cụ thể. [World JSON](design/world-layout.v3.json) kiểm overlap/reachability |
| V3-06 | Grand Opening cần T3, 10 đất home, 250 retail units, 3 SKU, 40.000 recognized revenue và fee 20.000 | Không circular Export gate, không bắt lấp đầy layout hoặc mua nhân viên. Fee đã bao gồm T4; kiểm bằng MIG cases |
| V3-07 | Great Ranch cần T6, 30 đất home, 6 SKU, route 3, 5 triệu revenue và fee 2 triệu; giữ T6 | Không đòi T7/route 4 trước ranch. Route 4 và T7 là mục tiêu tiếp theo, không được grant miễn phí |
| V3-08 | Ranch cấp `max(6, deployedPenCount)` đất và giữ mọi đất home; packed pens không tăng grant | Chuyển đủ 36 pens mà không ép bán vật nuôi; giải phóng đất crop thật. Có fixtures cho 0/9/36 pens |
| V3-09 | Expansion là atomic save transaction với quote, layout/balance guards, revision/epoch CAS, backup, report và idempotency | Animation sau commit, có Skip. Ordinary sale không vô hiệu quote; confirm dùng latest `expectedRevision`. Asset error không rollback kinh tế |
| V3-10 | Một global inventory, wallet và clock; internal transport có zero latency | Không sao chép stock để diễn xe; giảm click giữa map. Cooldown của phương tiện export vẫn giữ |
| V3-11 | Map switch là view intent; warm target 200–400 ms; map nền chỉ chạy simulation | Không reload/reset. Camera/zoom theo map, token hủy load cũ, cleanup/refcount; có tests cho 100 switches, context và memory |
| V3-12 | Retail có 9 tiers với floor, capacity, fixtures, lanes và crew riêng; giữ Store Levels | Layout, assignment và stock thật quyết định sale. Cosmetic NPC không tính tiền; logical reachability vẫn hiệu lực khi map unload |
| V3-13 | Hiring trả một lần, không payroll khi offline; training cap 10, nhưng cấp hệ thống không cap | Quản lý vừa sức và giữ uncapped absence. Nhân viên có ID, role và actual work counters |
| V3-14 | Restocker tier rate là `max(2, tierRate/catalogBaselineRestockers)`, nhân `R(checkoutLevel)` và training đúng một lần | Fixed rate 2 món/giây khiến crew T9 chỉ đạt 16 món/giây so với checkout 250. Rate rational theo tier đủ base throughput; mẫu số không dùng headcount hiện tại. Rush không tăng staff speed, nên vẫn cần tích hàng |
| V3-15 | Giữ 6 species cũ cùng Golden Hen; thêm pig/truffle, feed quality, habitat và mastery trong V1.0 | Goat được giữ. Premium feed có cost/floor trade-off; comfort không decay khi vắng. Breeding, genetics và random traits được hoãn |
| V3-16 | Giữ 17 crops, 6 recipes và công thức số cũ; đổi land, store và expansion riêng | Không nhân đồng loạt cost lên 2 lần. Giữ hai bước floor crop: wheat L2 với bonus 10% phải cho 7, không phải 8. Có versioned regression |
| V3-17 | First 30 tập trung Family và preview; Export/Research sau Grand Opening | Giảm overload, giữ đủ 19 tutorial IDs/quyền. `tut.buy_plot_3` đổi semantics sang production plot 2; `tut.store_4` hoàn qua expansion |
| V3-18 | Expansion 1 có mục tiêu 45–90 phút cho người mới; không minimum timer hoặc giới hạn nhịp | Baseline model đạt 47–55 phút; chiến lược flow + checkout sớm hợp lệ đạt 14:01. Ghi nhận optimized path, không sửa giá để ép target. Great Ranch 8–16 giờ chưa được model/playtest xác minh |
| V3-19 | Pixel art nguyên bản, terrain 16 × 16, camera chữ nhật, palette/ramp theo 2 PNG thật | Ảnh duyệt style; layout, giá và text theo spec. Giữ bytes gốc và provenance, không dùng private Library IDs |
| V3-20 | PixiJS 8 WebGL là production default; light, shadow, water và selective bloom; UI tách world post-processing | API được kiểm theo official docs. WebGPU cần `gpuProgram` và parity riêng. Low có fallback chủ đích; High/Ultra không âm thầm bỏ hiệu ứng |
| V3-21 | Asset manifest tách planned/approved và có source, export, frame, pivot, collision, license đầy đủ | Concept background không thay game assets; không dùng fake files. Required asset thiếu file/approval phải fail release gate. Slice có trước mass production |
| V3-22 | P15 foundation và P16 slice ở đầu workflow; P17 opening, P18 ranch, P19 graphics | Giữ 208 IDs cũ, thêm 60 tasks. P03.13 chuẩn bị artifact; P16.12 cutover, tránh cycle trong graph |
| V3-23 | Canonical `v3-model.json` thay parser dùng pinned SHA/số dòng và 3 file `.txt` nguồn cũ | Generator tạo 5 trang/phase cùng trace, mapping, matrix và status. Hand docs dùng stable anchors; trace dùng dòng hiện thời. Có negative drift tests |
| V3-24 | 12 skills tại `.agents/skills`; AGENTS chọn skill theo công việc | Official discovery đã được kiểm; auto-activation trong ChatGPT web chưa được xác minh. Có fallback đọc thủ công; không cài personal config |
| V3-25 | Tách docs/tool/model checks khỏi gameplay, visual và performance evidence | 268 tasks vẫn PLANNED. Reviewer đọc source/implementation; tools không chứng minh log trung thực. Thay đổi lớn cần independent review |
| V3-26 | T4 có 1 chilled fixture trong 8 kệ; T5 mở department lớn | Milk/cheese mở ở T4 nên phải có fixture phù hợp tại T4. Fixture collider 2 × 1 dùng cùng geometry; asset usage được kiểm |

## Source ownership và thao tác dự án

`tools/validation/v3-model.json` sở hữu task, dependency và mapping; `docs/progress.json` sở hữu trạng thái và evidence. `tools/economy` sinh balance/model report; `tools/assets` kiểm manifest và world geometry. Phải sửa source thay vì sửa output để qua check. Các quyết định OPS-01/03 cũ về pinned source SHA và `tasks.txt` đã được V3-23 thay thế. OPS-02 về source ledger và OPS-04 về IN_REVIEW/evidence thật vẫn giữ.

Đợt revision được phép commit/push sau kiểm tra; không force push, xóa lịch sử, deploy hoặc triển khai gameplay. Project đã thuộc Git nên deliverables được giữ trong repo, tránh tạo bản Library khác dễ lệch.

## Ghi quyết định tiếp theo

Ghi ID, ngày, task, nguồn yêu cầu, vấn đề, lựa chọn, lý do, trade-off, config/schema trước và sau, cùng ảnh hưởng tới vụ, mẻ và đơn đang chạy. Gắn fixture, test, evidence và đường recovery. Target chưa đo phải giữ đúng nhãn; không biến mục tiêu thành số liệu thực.

## P01 · Preview profile

Schema 1 uses a separate my-farm-market-preview database. The release name remains reserved. The first schema has no public predecessor. Strict DTO validation runs at the platform boundary with Zod. Core and simulation stay independent of browser and validation packages. The bounded starter walkthrough uses the catalog and Master §6 clear-weather loot tables to exercise real persisted commands through the existing preview. Future handlers and expansion schemas need explicit compatibility tests. The Pages workflow runs a fresh browser smoke after publication with read-only job permissions and checks the approved artifact's build ID.

<a id="scope-310"></a>

## WEB 3.1.0 · Quyết định chủ dự án sau P01 · 29/12/2026 16:28 ICT

- **V3-28** Chỉ phát hành cho trình duyệt desktop PC. Dùng bàn phím và chuột. Bỏ yêu cầu mobile, tablet, touch, joystick ảo, giao diện dọc/ngang, benchmark và nghiệm thu trên điện thoại. Ca hồi quy cũ vẫn có thể chạy trong CI. Không cần bằng chứng mới cho các nền tảng đã loại, không dùng chúng thay cho kiểm tra desktop.
- **V3-29** Game chỉ dùng tiếng Anh. [UI contract](design/UI_DESIGN_SYSTEM.md#english) quy định locale, chuyển nội dung cũ và kiểm bằng COPY-EN-01/02. Ngôn ngữ tài liệu không ràng buộc bản dịch runtime. Giữ tên do người chơi nhập và dữ liệu cũ.
- Mốc gốc `3664739` có P00/P01 DEPLOYED, 26/268. Giữ tag, ảnh, test, live evidence, schema, WEB_BALANCE_V3 3.0.0, art target và toàn bộ dependency. Sửa hợp đồng trong 242 task chưa xong và các nguồn kiểm thử. P02.07 phụ trách chuột và hủy kéo, P13.10 phụ trách resize, P14.05–06 kiểm trình duyệt và ngân sách desktop. P15.01 là task đủ điều kiện kế tiếp. P02 vẫn phải đợi P15.
- Revision chỉ thay kế hoạch và kiểm tra tài liệu. CI/Pages hiện có vẫn chạy theo push. Bản P01 chưa thực hiện chuyển ngữ. Demo gốc giữ nguyên đến cutover P16.12, sau đó chỉ là tham chiếu lịch sử.

<a id="scope-311"></a>

## WEB 3.1.1 · owner amendment after P15 · 2026-12-29

- **D311-A** replaces SPEC-01, seed stock, auto-buy and rescue sowing with [earned-coin chests](gameplay/SEED_CHESTS.md). Content 3.1.1 keeps WEB_BALANCE_V3 as the family identifier. No change to base yield, prices of produce, harvest odds, land, tiers, expansion gates or field anchors. [Model](economy/ECONOMY_MODEL_REPORT.md) replaces prior timing estimates for the revised rules.
- **D311-B** replaces compact pitch geometry with [parcels v2](design/WORLD_DESIGN.md). Preserve IDs and grants. Author two home variants and a separate ranch, with independent walks and purchase links. P15 remains a technical study.
- **D311-C** retains all 38 historical results at the accepted baseline 2dadf30. [Impact and verification](evidence/OWNER_311.md) govern retests. No runtime signoff for either amendment requirement. No phase started or closed.

## P02 · playable Family Farm · 2026-12-29

- **P02-A** Keep preview schema 1. Materialize the parcels v2 variant from the immutable seed on first read of a version-one map, then persist on the next successful write. Keep the same address, field, crop, pending output and ledger. Reject unknown versions or incompatible variants.
- **P02-B** Resolve ownership through the authored graph. Share it across purchase validation, save reconstruction and the visible frontier. Store camera, selection and avatar cell as optional device preferences by save and map. A cancelled route has no economic effect. Only the simulation host commits.
- **P02-C** Only Family is reachable in the current profile. Later district layouts use the actual registry and renderer in an unpublished test entry. Leave multi-map transactions, the remaining artwork, paid seed chests and hardware approval to their scheduled gates. [Review and measurements](evidence/P02_WORLD.md).

## P03 · First sale · 2026-12-29

- **P03-A** Add compatible snapshot metadata for crop work and retain the most recent 16 paid unit receipts. Older saves keep real aggregate counts. Never reconstruct sales from the last balance. Cancel by cycle ID and explicit confirmation.
- **P03-B** Publish the T1 shopper projection after IndexedDB commit. Only elapsed service consumes shelf stock. Hiding hints, particles or the entire pool leaves the ledger unchanged.
- **P03-C** Stage a separate root candidate in a private copy of dist. Keep the real root demo and preview. Separate databases, broadcast channels and local preferences by entry. Move saves between entries only by confirmed import. See [rehearsal](evidence/P03_LOOP.md).

## Publication evidence · 2026-12-29

- **QA-A** Keep the full runtime and live gate on every uncertain or build-affecting change. Reuse its verified artifact only for a [bounded publication receipt](release.md#evidence-only-publication-closure). Preserve the original build, prior evidence and tag history. No gameplay task credit for tooling.

## P16 · Family Farm review candidate · 2026-12-29

- **P16-A** Keep the existing 16 px layout, endpoint routes and preview save owner. Author original sheets and terrain edges in art/source/family.mjs. Atlas frames, visual density, sound and animation project the same authoritative state. Watering adds a single tenth of frozen crop work.
- **P16-B** A fixture import supplies an installed Juicer and a finite apple allocation. Reserve a whole batch and consume only on start. The scheduler processes its frozen recipe and retries one pending output when space returns. New Farm keeps the permanent starter and receives no machine or apples.
- **P16-C** Hold promotion for [independent review](evidence/P16/REVIEW.md). Keep full CI, Pages, root and preview smoke, explicit import and database isolation for any accepted root change.
- **P16-D** The independent reviewer requested a focused revision to 02e205e. Limit changes to the native art, material and customer rendering, camera framing, HUD and their tests. Retain the authored geometry, economy, saves and receipts. Keep [the revised submission](evidence/P16/REVISION.md) in P16.11 until the reviewer inspects the new identity.

## P05 · Rush windows, Mega ownership and compatibility

- **P05-A** uses the service clock in [Simulation](architecture/SIMULATION.md). Integrate the previous interval through its due checkout. The payment due at the exact end of Warning belongs to Warning. The last payment earned by the active interval counts towards the report. Expiry prevents further acceleration. The 15 groups never constrain throughput.
- **P05-B** keeps the unused tutorial entitlements implicit in monotonic, saved progress. With no committed Rush, a checkout earns the ticket. With no previous Mega cycle, a sale and two plots earn the first seed. Confirmation records consumption atomically. A closed report and the cycle sequence survive receipt eviction.
- **P05-C** keeps recognized Mega sales in lifetime retail revenue and records their subtotal on the pedestal. Checkout counts, price promotions, Rush totals and discovery exclude these sales. Display transfers ownership to a protected inventory list. The last harvest is a read-only record.
- **P05-D** introduces save schema 2, preserving content 3.1.1, WEB_BALANCE_V3, layout 2 and IndexedDB version 1. On an old profile, read the prior shape without generating crops, tickets or RNG draws. Back up the original bytes on first write. A previous binary cannot safely open the new format. Use forward recovery.

## P06 · Harvest ownership and visiting supplies

- **P06-A** uses the field stream for Lucky, size, mutation, weight and an eligible seed index in that order. A tutorial replacement still advances that stream. Rejection sampling may consume more raw words. The cycle watermark survives journal and command receipt eviction.
- **P06-B** keeps specimen identity on the inventory stack. The showcase changes its location. First finds, weight records and journal entries are historical metadata with no spending rights. Explicitly releasing protection for a quoted sale consumes the stated quantity, including from a full archive. Like a pedestal sale, it credits retail revenue once and has a separate subtotal. Only shelf checkout advances shopper, Rush and discovery counts.
- **P06-C** uses the saved seed and UTC schedule for visits, and saves the manifest and spent stock with a transaction. The design specifies a 10% feed discount without a packet size. Two basic feed for 9 coins is the smallest pack that gives that exact discount in whole coins. Five basic fertilizer cost 450 coins. Each offer has one pack. The separate tutorial grant reserves three apples for the first juice recipe.
- **P06-D** introduces schema 3 with the same balance, layout and databases. Preserve schema 1 and 2 inventory and entitlement flags. Do not invent a field, timestamp or weight record for an earlier specimen. Keep the original bytes in the migration backup. Release and preview remain separate.
