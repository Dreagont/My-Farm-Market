# P16 · Test plan

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.1](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

## Setup

Đọc hợp đồng docs/design/VISUAL_VERTICAL_SLICE.md → triển khai qua đúng module → kiểm đối chứng → ghi bằng chứng → review độc lập.

Giữ một writer/revision và toàn bộ authoritative state; rendering/animation không quyết định giao dịch. Snapshot và save được kiểm trước/sau mọi thay đổi có tác động.

Dùng [F56_SEED_BOOK](../../testing/V3_TEST_CASES.md#L106) · [F57_DISTRICTS](../../testing/V3_TEST_CASES.md#L107); nếu chưa có fixture thực thi thì dựng qua builder hợp lệ và ghi rõ. Fixture trong đặc tả chưa phải test đã chạy.

## Required cases

| ID | Hợp đồng nguồn | Cổng nguồn |
|---|---|---|
| [VIS-V3-01](../../testing/VISUAL_QA.md#L25) |  Start a clean Family save; frame the one owned crop plot, family stall, avatar, river and Mega landmark; complete the vertical-slice loop.  /  Original pixel assets, clear first action, correct 16 px grid and tiny character scale; real plant → water → grow → harvest → stock → sale feedback; UI, water, light and shadow meet the approved direction; save/load restores the same authoritative result.  /  P16  | P16 |
| [SIM-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2793) |  Cùng seed/commands, render 30/60/120 FPS  /  Ví, hàng, đơn, record và RNG giống nhau  /  P01, mọi lần sửa scheduler  | P01 |
| [MAP-BEDS-01](../../testing/V3_TEST_CASES.md#L116) |  F57, expand/reload, remove graph edge, obstruct bridge, collide with service, isolate last pen  /  Reject invalid layouts. Preserve 12→36 eligible home positions and independent ranch. Show walkable purchase frontier and quiet glades  /  P02/P04/P16/P17/P18  | P02 · P04 · P16 · P17 · P18 |
| [UI-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2949) |  Click ruộng, kéo camera, cuộn zoom, blur hoặc resize giữa lúc kéo rồi click lại  /  Không mua/thu nhầm từ drag đã hủy, click tiếp theo chỉ gửi một lần  | — |
| [UI-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2950) |  Zoom 0.5/1/2/4, pan, resize rồi chọn cùng ô  /  Hit đúng ID ô; panel hiện đúng đối tượng  | — |
| [VIS-V3-16](../../testing/VISUAL_QA.md#L40) |  Pan slowly and exercise every allowed zoom at DPR 1, 1.25, 1.5 and 2; inspect atlas borders, water, UI and moving character feet.  /  Pixel sampling remains crisp at native/integer scales; intentional fractional zoom is stable and documented; no atlas bleeding, texture seams, one-pixel camera jitter or blurry DOM text; nearest sampling is verified on real textures.  /  P15  | P15 |
| [SHOP-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2813) |  Kệ có 3 món, reload sau bán 1  /  Chỉ 2 món còn; đúng tiền của 1 món đã bán  /  P03  | P03 |
| [SHOP-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2814) |  Cùng hàng và elapsed, 8 hoặc 16 NPC hiển thị  /  Doanh thu và qty bán bằng nhau  /  P03/P13  | P03 · P13 |
| [FARM-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2807) |  Manual Harvest và Harvester cùng cycleId  /  Một lô, một lần Lucky, một lượt mastery  /  P03/P07  | P03 · P07 |
| [CHEST-01](../../testing/V3_TEST_CASES.md#L111) |  F56, reload starter, skip tutorial, plant twice at zero across harvest, import both revisions  /  One permanent Carrot, no second award, no cash before sale, old paid work unaffected  /  P03/P16/P04  | P03 · P16 · P04 |
| [MACH-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2815) |  Máy ép bắt đầu 3 táo → 1 nước, dời giữa mẻ  /  Đầu vào chỉ trừ một lần; đầu ra đúng một  /  P07  | P07 |
| [MACH-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2816) |  Đổi recipe khi mẻ đang chạy  /  Mẻ cũ hoàn tất theo snapshot; chỉ mẻ sau đổi  /  P07  | P07 |
| [INV-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2803) |  Đầu ra đầy kho rồi giải phóng chỗ  /  Hàng chờ được nhận đúng một lần; không mất qty  /  P07  | P07 |
| [UI-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2951) |  Mở input số rồi giữ W/E/Space  /  Không đi/tương tác world; không gửi nhiều giao dịch do repeat  | — |
| [UI-04](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2952) |  Tab tới nút, mở modal, đóng Esc  /  Focus không mất và quay đúng nút; không click xuyên  | — |
| [UI-05](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2953) |  Mở export ở 1024 × 768, qty 10²¹ và tên dài  /  Không tràn ngang, đầy đủ CTA, xem được số nguyên đầy đủ  | — |
| [VIS-V3-15](../../testing/VISUAL_QA.md#L39) |  Review all 29 screen specifications with empty, loading, ready, pending, disabled, error and read-only states; include enormous quantities and long English strings.  /  Every state explains the available action; exact numeric detail is accessible; focus is visible; text remains readable without relying on color alone; amount fields and errors use authoritative command results.  /  P13  | P13 |
| [COPY-EN-01](../../testing/V3_TEST_CASES.md#L97) |  Preview profile mới, tên “Đồi xanh”, bản lưu tốt và bản sao lỗi tách biệt  /  Mở, tạo, lưu, reload, tiếp tục, từ chối import và vào recovery. So browser suite với live smoke cùng build  /  lang=en, nhãn và lỗi tiếng Anh, định dạng en-US. Unicode giữ nguyên. Không đổi schema, namespace, ID, dữ liệu hợp lệ hoặc ledger  /  P15 P16 P13 P14  | P15 · P16 · P13 · P14 |
| [COPY-EN-02](../../testing/V3_TEST_CASES.md#L98) |  Danh mục và màn chơi đã mở, tên dài, 10²¹, biến thể, tutorial và command bị từ chối  /  Đối chiếu key, literal, accessible name và ảnh desktop đã mở với bản tiếng Anh đã duyệt. Thử thiếu key và đổi locale trình duyệt  /  Chỉ có tiếng Anh cho UI, cây, vật phẩm, dialog, hướng dẫn, thông báo và lý do lỗi. Không lộ key hoặc placeholder. Thiếu bản dịch phải làm test thất bại, giữ số chính xác và state  /  P02 P03 P16 P08 P11 P13 P14  | P02 · P03 · P16 · P08 · P11 · P13 · P14 |
| [MAP-ZOOM-01](../../testing/V3_TEST_CASES.md#L117) |  F57, wheel around pointer, Fit and detail to 4×, desktop DPR 1/1.25/1.5/2, drag cancellation, resize, scroll inside panel  /  Same ID under inverse transform, no click leakage. Trace 60 s p95, submissions, bytes and culling parity  /  P02/P16/P17/P18/P13/P14  | P02 · P16 · P17 · P18 · P13 · P14 |
| [UI-07](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2955) |  Tắt âm/giảm chuyển động rồi Rush/Mega/kỷ lục  /  Mọi thông tin và phần thưởng vẫn đủ; hình không nháy mạnh  | — |
| [LUCK-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2811) |  Đổi chế độ full/reduced-quality  /  Distribution và state kinh tế không đổi  /  P06/P13  | P06 · P13 |
| [VIS-V3-14](../../testing/VISUAL_QA.md#L38) |  Capture identical camera/seed/weather in Low, Medium, High and Ultra; change preset during a water/lighting scene.  /  All four are complete and coherent; Low retains original art, readable depth and four-frame water; High/Ultra expose specified shaders; no blank surfaces, stale targets, unexpected blur or missing gameplay indicator.  /  P19  | P19 |
| [SAVE-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2873) |  Inject fail trước/sau transaction quan trọng  /  Nhận state trước hoặc sau trọn vẹn; không ví mới+đơn cũ  /  P01/P08  | P01 · P08 |
| [SAVE-09](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2879) |  Export/import số 10²⁴+đơn+sample+RNG  /  Round-trip khớp các trường authoritative  /  P01/P14  | P01 · P14 |
| [VIS-V3-12](../../testing/VISUAL_QA.md#L36) |  Resize 1920×1080 → 1024×768 → 1366×768 with each management panel open. Cross the 1280 px breakpoint with a field focused.  /  Menus scroll internally. Confirm/cancel, exact quantities, errors and map switcher stay reachable by mouse and keyboard. No clipping, lost focus, document overflow or world click-through.  /  P13  | P13 |
| [VIS-V3-13](../../testing/VISUAL_QA.md#L37) |  Review 1366×768 and 1920×1080 desktop windows; inspect HUD, side panels, floor editing and overview.  /  Panel width and density are deliberate; the world retains enough actionable space; long labels and large values fit; keyboard navigation and focus order match the screen specification.  /  P13  | P13 |
| [WEB-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2946) |  NewGame → gieo → thu → kệ → sale → reload  /  Tiếp tục cùng save, đúng qty/tiền và objective  | — |
| [WEB-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2945) |  Mở `/My-Farm-Market/`, refresh, mở preview và asset  /  JS/font/atlas/worker/audio không 404; không dùng base path nhầm  | — |
| [SIM-MAP-06](../../testing/V3_TEST_CASES.md#L71) |  Cùng input có harvest/Rush/upgrade/expansion  /  Bật/tắt animation, reduced motion, skip celebration  /  Cùng kinh tế; không reward từ animation complete; cosmetic RNG không tiêu gameplay draw  /  P16 P17 P18  | P16 · P17 · P18 |
| [VIS-V3-02](../../testing/VISUAL_QA.md#L26) |  Load Family with all 12 eligible cells owned, permitted crops/pens, 12 processor bays and both warehouse auxiliary pads occupied; pan the full 64×56 map.  /  Production cells, service bays, shop kiosks and public routes remain distinct; no overlap or blocked access; the family store stays in its service lot; the river, bridge and west landmarks are legible; the next expansion reads clearly.  /  P16  | P16 |

## Counterfactuals

| Task | Thay điều kiện và so kết quả |
|---|---|
| [P16.01](TASKS.md#task-p16-01) | Disable rendering: the same authoritative entities still exist, rather than disappearing with a backdrop image. |
| [P16.02](TASKS.md#task-p16-02) | Skip the final work frame: the command result is unchanged and the pose returns to its correct state. |
| [P16.03](TASKS.md#task-p16-03) | Leave shelves empty across service slots: customers may move, but no revenue receipt is created. |
| [P16.04](TASKS.md#task-p16-04) | Disable harvest effects and harvest the same cycle: the result is still exactly 4 carrots. |
| [P16.05](TASKS.md#task-p16-05) | Block the bridge in a test fixture and target the opposite bank: navigation must not cross water. |
| [P16.06](TASKS.md#task-p16-06) | Fill storage when the batch completes, reload twice, then free one slot: exactly 1 juice is received. |
| [P16.07](TASKS.md#task-p16-07) | Reduce the wallet to one less than a quote: both UI and command handler reject the purchase consistently. |
| [P16.08](TASKS.md#task-p16-08) | Mute audio, reduce motion and skip coin travel: wallet and inventory match the full-effects run. |
| [P16.09](TASKS.md#task-p16-09) | Run the same scene and timeline on Low and Ultra: authoritative snapshots match and only specified presentation features differ. |
| [P16.10](TASKS.md#task-p16-10) | Terminate before and after a sale commit: recovery yields the complete before-state or after-state with no duplicate receipt. |
| [P16.11](TASKS.md#task-p16-11) | Hide a critical button or insert a sprite with the wrong density in an isolated review fixture: the reviewer identifies it and inspects the corrected capture. |
| [P16.12](TASKS.md#task-p16-12) | Remove a required compact desktop capture or its build identity: the gate remains unverified until the correct evidence is inspected. |

## Regression and recording

Kiểm desktop PC, loading/error/disabled/reduced-motion; thao tác và thông báo dẫn đúng map/entity.

Đo trên fixture/version/thiết bị ghi rõ; giữ budgets đã định nghĩa và không giảm độ chính xác hoặc xóa hiệu ứng bắt buộc.

Giữ build/schema/content/seed/timeline; so toàn bộ authoritative state, không chỉ số ví. Lưu lỗi, ảnh đã mở, kết quả đã chạy và phần chưa kiểm; xem [V3 matrix](../../testing/V3_TEST_MATRIX.md).
