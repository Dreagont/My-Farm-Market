# P15 · Test plan

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.0](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

## Setup

Đọc hợp đồng docs/design/ASSET_PIPELINE.md → triển khai qua đúng module → kiểm đối chứng → ghi bằng chứng → review độc lập.

Giữ một writer/revision và toàn bộ authoritative state; rendering/animation không quyết định giao dịch. Snapshot và save được kiểm trước/sau mọi thay đổi có tác động.

Dùng —; nếu chưa có fixture thực thi thì dựng qua builder hợp lệ và ghi rõ. Fixture trong đặc tả chưa phải test đã chạy.

## Required cases

| ID | Hợp đồng nguồn | Cổng nguồn |
|---|---|---|
| [VIS-V3-01](../../testing/VISUAL_QA.md#L25) |  Start a clean Family save; frame the one owned crop plot, family stall, avatar, river and Mega landmark; complete the vertical-slice loop.  /  Original pixel assets, clear first action, correct 16 px grid and tiny character scale; real plant → water → grow → harvest → stock → sale feedback; UI, water, light and shadow meet the approved direction; save/load restores the same authoritative result.  /  P16  | P16 |
| [VIS-V3-16](../../testing/VISUAL_QA.md#L40) |  Pan slowly and exercise every allowed zoom at DPR 1, 1.25, 1.5 and 2; inspect atlas borders, water, UI and moving character feet.  /  Pixel sampling remains crisp at native/integer scales; intentional fractional zoom is stable and documented; no atlas bleeding, texture seams, one-pixel camera jitter or blurry DOM text; nearest sampling is verified on real textures.  /  P15  | P15 |
| [VIS-V3-15](../../testing/VISUAL_QA.md#L39) |  Review all 29 screen specifications with empty, loading, ready, pending, disabled, error and read-only states; include enormous quantities and long English strings.  /  Every state explains the available action; exact numeric detail is accessible; focus is visible; text remains readable without relying on color alone; amount fields and errors use authoritative command results.  /  P13  | P13 |
| [WEB-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2957) |  Mở `/My-Farm-Market/`, refresh, mở preview và asset  /  JS/font/atlas/worker/audio không 404; không dùng base path nhầm  | — |
| [VIEW-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2970) |  Mất và khôi phục WebGL context trong fixture  /  State giữ, có panel xử lý; không sinh farm mới  | — |
| [PERF-V3-10](../../testing/PERFORMANCE.md#L32) |  Leave each map while its characters, particles, audio, loading promises and pooled targets are active; inspect ownership after disposal.  /  Inactive view owns no scene, input listener, ticker, active sound, pathfinding or unleased GPU target; shared textures are not destroyed while another consumer owns them; simulation of the unloaded map continues.  /  P15  | P15 |
| [VIS-V3-08](../../testing/VISUAL_QA.md#L32) |  Capture the same farm and market at day, dusk and night with emissive windows, lamps and water; toggle bloom and reduced flashes.  /  Night remains playable; UI contrast stays stable; local light and emission are distinct; bloom is confined to bright emission and does not soften all pixel edges; cast shadows follow the defined directional model.  /  P19  | P19 |
| [PERF-V3-05](../../testing/PERFORMANCE.md#L27) |  Combine night lighting, water, heavy rain, rush, mutations and concurrent rewards; compare Low through Ultra and reduced motion.  /  Particle, light, render-target and texture limits match each preset; selective bloom and water costs are individually visible in traces; no per-frame allocation growth; complete fallback visuals remain available.  /  P19  | P19 |
| [UI-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2963) |  Mở input số rồi giữ W/E/Space  /  Không đi/tương tác world; không gửi nhiều giao dịch do repeat  | — |
| [UI-04](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2964) |  Tab tới nút, mở modal, đóng Esc  /  Focus không mất và quay đúng nút; không click xuyên  | — |
| [COPY-EN-01](../../testing/V3_TEST_CASES.md#L97) |  Preview profile mới, tên “Đồi xanh”, bản lưu tốt và bản sao lỗi tách biệt  /  Mở, tạo, lưu, reload, tiếp tục, từ chối import và vào recovery. So browser suite với live smoke cùng build  /  lang=en, nhãn và lỗi tiếng Anh, định dạng en-US. Unicode giữ nguyên. Không đổi schema, namespace, ID, dữ liệu hợp lệ hoặc ledger  /  P15 P16 P13 P14  | P15 · P16 · P13 · P14 |
| [MAP-01](../../testing/V3_TEST_CASES.md#L28) |  F53, warm đủ 3 bundles, resource baseline sau 10 switch đầu  /  Chuyển 100 lần home→market→ranch cách nhau 0,4 giây; advance cùng 120 giây ở nhánh control  /  Cùng economy; chỉ 1 active scene/ticker; listeners/subscriptions về baseline; retained resources không tăng theo số switch; heap/GPU trong budget đã đo  /  P17 P18 P19 P14  | P17 · P18 · P19 · P14 |
| [PERF-V3-11](../../testing/PERFORMANCE.md#L33) |  Induce WebGL context loss/restoration in development, background/resume, device resize and renderer initialization failure; test fallback and retry.  /  Authoritative state survives; a clear recoverable UI appears; resources rebuild once from the asset registry; no doubled listeners or rewards; shader capability failure selects the declared complete fallback.  /  P19  | P19 |
| [VIS-V3-14](../../testing/VISUAL_QA.md#L38) |  Capture identical camera/seed/weather in Low, Medium, High and Ultra; change preset during a water/lighting scene.  /  All four are complete and coherent; Low retains original art, readable depth and four-frame water; High/Ultra expose specified shaders; no blank surfaces, stale targets, unexpected blur or missing gameplay indicator.  /  P19  | P19 |
| [MAP-10](../../testing/V3_TEST_CASES.md#L37) |  F55 và fault bundle market; Stage 2/3 đã commit  /  Request home→market→ranch, cho market load về sau; thử cancel/retry  /  Ranch thắng token; late bundle được release; lỗi asset không rollback stage/fee; host tiếp tục sim, không tạo MapState giả  /  P15 P17 P18 P19  | P15 · P17 · P18 · P19 |

## Counterfactuals

| Task | Thay điều kiện và so kết quả |
|---|---|
| [P15.01](TASKS.md#task-p15-01) | Change the concept layout while preserving pixel grammar: style can remain valid. Remove a reference: report the missing source rather than fabricating approval. |
| [P15.02](TASKS.md#task-p15-02) | Insert one sprite with twice the intended pixel density: review and dimension checks identify its asset ID. |
| [P15.03](TASKS.md#task-p15-03) | Remove a required ready frame or change native dimensions: validation fails before packing. |
| [P15.04](TASKS.md#task-p15-04) | Replace runtime sprites with one concept backdrop: the manifest and visual review reject the substitution. |
| [P15.05](TASKS.md#task-p15-05) | Repack to different UV positions: all IDs still resolve, with no neighbor colors bleeding through edges. |
| [P15.06](TASKS.md#task-p15-06) | Disable a required capability: select the documented fallback with a reason, rather than silently omitting an effect. |
| [P15.07](TASKS.md#task-p15-07) | Disable world post-processing: UI bounds and text stay identical while canopy occlusion remains correct. |
| [P15.08](TASKS.md#task-p15-08) | Change sunlight direction: shadows move consistently while collision, hit tests and economic state stay unchanged. |
| [P15.09](TASKS.md#task-p15-09) | Change zoom, camera and quality: shore masks remain aligned and fallback behavior matches the preset contract. |
| [P15.10](TASKS.md#task-p15-10) | Open a panel and type W or E: the player remains still; a disabled command explains its actual reason. Switch browser preferences to vi-VN. All game copy stays English and a Unicode farm name survives reload. |
| [P15.11](TASKS.md#task-p15-11) | Acquire a shared atlas twice and release once: it remains valid. Release the final lease: eviction follows the documented policy. |
| [P15.12](TASKS.md#task-p15-12) | Switch sampling from nearest to linear in an isolated fixture: visible blur must fail the visual gate. |

## Regression and recording

Kiểm desktop PC, loading/error/disabled/reduced-motion; thao tác và thông báo dẫn đúng map/entity.

Đo trên fixture/version/thiết bị ghi rõ; giữ budgets đã định nghĩa và không giảm độ chính xác hoặc xóa hiệu ứng bắt buộc.

Giữ build/schema/content/seed/timeline; so toàn bộ authoritative state, không chỉ số ví. Lưu lỗi, ảnh đã mở, kết quả đã chạy và phần chưa kiểm; xem [V3 matrix](../../testing/V3_TEST_MATRIX.md).
