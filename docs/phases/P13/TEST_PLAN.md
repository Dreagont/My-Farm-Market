# P13 · Test plan

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.1](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

## Setup

Kiểm tra manifest, layer, pool và accessibility. State/receipt → atlas, pose, feedback, audio → trả actor về pool.

Setting âm, reduced motion và lựa chọn quan trọng tồn tại qua reload. So state trước và sau tắt shader/FX.

Dùng [F00_NEW](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2770) · [F01_EARLY_STORE](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2771) · [F02_RUSH_READY](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2772) · [F03_MEGA_PENDING](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2773) · [F10_MIDGAME](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2775) · [F20_FULL_FARM](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2776) · [F56_SEED_BOOK](../../testing/V3_TEST_CASES.md#L106) · [F57_DISTRICTS](../../testing/V3_TEST_CASES.md#L107); nếu chưa có fixture thực thi thì dựng qua builder hợp lệ và ghi rõ. Fixture trong đặc tả chưa phải test đã chạy.

## Required cases

| ID | Hợp đồng nguồn | Cổng nguồn |
|---|---|---|
| [UI-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2950) |  Zoom 0.5/1/2/4, pan, resize rồi chọn cùng ô  /  Hit đúng ID ô; panel hiện đúng đối tượng  | — |
| [LUCK-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2811) |  Đổi chế độ full/reduced-quality  /  Distribution và state kinh tế không đổi  /  P06/P13  | P06 · P13 |
| [VIEW-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2959) |  Spawn/destroy NPC/particles liên tục 30 phút  /  Không tăng đối tượng sống vô hạn; ngân sách render giữ giới hạn  | — |
| [UI-08](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2956) |  Kệ trống/máy thiếu hàng/kho đầy/xe chưa về  /  Mỗi trạng thái có lý do và một action sửa được  | — |
| [SIM-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2793) |  Cùng seed/commands, render 30/60/120 FPS  /  Ví, hàng, đơn, record và RNG giống nhau  /  P01, mọi lần sửa scheduler  | P01 |
| [AUDIO-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2957) |  Mở trang chưa tương tác, sau đó Play, ẩn/hiện tab  /  Không lỗi khởi động; tôn trọng setting; không dồn âm offline  | — |
| [UI-05](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2953) |  Mở export ở 1024 × 768, qty 10²¹ và tên dài  /  Không tràn ngang, đầy đủ CTA, xem được số nguyên đầy đủ  | — |
| [UI-06](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2954) |  Cuộn kho dài khi world phía sau  /  Panel cuộn, camera không zoom/pan theo  | — |
| [UI-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2951) |  Mở input số rồi giữ W/E/Space  /  Không đi/tương tác world; không gửi nhiều giao dịch do repeat  | — |
| [UI-04](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2952) |  Tab tới nút, mở modal, đóng Esc  /  Focus không mất và quay đúng nút; không click xuyên  | — |
| [UI-07](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2955) |  Tắt âm/giảm chuyển động rồi Rush/Mega/kỷ lục  /  Mọi thông tin và phần thưởng vẫn đủ; hình không nháy mạnh  | — |
| [VIEW-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2958) |  Mất và khôi phục WebGL context trong fixture  /  State giữ, có panel xử lý; không sinh farm mới  | — |
| [SHOP-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2814) |  Cùng hàng và elapsed, 8 hoặc 16 NPC hiển thị  /  Doanh thu và qty bán bằng nhau  /  P03/P13  | P03 · P13 |
| [CHEST-04](../../testing/V3_TEST_CASES.md#L114) |  Rare in row 10, keyboard only, mute, reduce motion, Skip twice, reload mid-flight  /  One readable list, no duplicate feedback grants, visible focus and same end state  /  P04/P13/P14  | P04 · P13 · P14 |
| [VIS-V3-12](../../testing/VISUAL_QA.md#L36) |  Resize 1920×1080 → 1024×768 → 1366×768 with each management panel open. Cross the 1280 px breakpoint with a field focused.  /  Menus scroll internally. Confirm/cancel, exact quantities, errors and map switcher stay reachable by mouse and keyboard. No clipping, lost focus, document overflow or world click-through.  /  P13  | P13 |
| [VIS-V3-13](../../testing/VISUAL_QA.md#L37) |  Review 1366×768 and 1920×1080 desktop windows; inspect HUD, side panels, floor editing and overview.  /  Panel width and density are deliberate; the world retains enough actionable space; long labels and large values fit; keyboard navigation and focus order match the screen specification.  /  P13  | P13 |
| [MAP-ZOOM-01](../../testing/V3_TEST_CASES.md#L117) |  F57, wheel around pointer, Fit and detail to 4×, desktop DPR 1/1.25/1.5/2, drag cancellation, resize, scroll inside panel  /  Same ID under inverse transform, no click leakage. Trace 60 s p95, submissions, bytes and culling parity  /  P02/P16/P17/P18/P13/P14  | P02 · P16 · P17 · P18 · P13 · P14 |
| [COPY-EN-01](../../testing/V3_TEST_CASES.md#L97) |  Preview profile mới, tên “Đồi xanh”, bản lưu tốt và bản sao lỗi tách biệt  /  Mở, tạo, lưu, reload, tiếp tục, từ chối import và vào recovery. So browser suite với live smoke cùng build  /  lang=en, nhãn và lỗi tiếng Anh, định dạng en-US. Unicode giữ nguyên. Không đổi schema, namespace, ID, dữ liệu hợp lệ hoặc ledger  /  P15 P16 P13 P14  | P15 · P16 · P13 · P14 |
| [COPY-EN-02](../../testing/V3_TEST_CASES.md#L98) |  Danh mục và màn chơi đã mở, tên dài, 10²¹, biến thể, tutorial và command bị từ chối  /  Đối chiếu key, literal, accessible name và ảnh desktop đã mở với bản tiếng Anh đã duyệt. Thử thiếu key và đổi locale trình duyệt  /  Chỉ có tiếng Anh cho UI, cây, vật phẩm, dialog, hướng dẫn, thông báo và lý do lỗi. Không lộ key hoặc placeholder. Thiếu bản dịch phải làm test thất bại, giữ số chính xác và state  /  P02 P03 P16 P08 P11 P13 P14  | P02 · P03 · P16 · P08 · P11 · P13 · P14 |
| [VIS-V3-15](../../testing/VISUAL_QA.md#L39) |  Review all 29 screen specifications with empty, loading, ready, pending, disabled, error and read-only states; include enormous quantities and long English strings.  /  Every state explains the available action; exact numeric detail is accessible; focus is visible; text remains readable without relying on color alone; amount fields and errors use authoritative command results.  /  P13  | P13 |
| [SIM-MAP-07](../../testing/V3_TEST_CASES.md#L72) |  F53, cùng timeline  /  Low/Medium/High/Ultra, NPC visual density khác  /  Cùng sales/outputs; chỉ graphics budget đổi; thiếu effect preset phải báo QA, không sửa balance  /  P19 P13 P14  | P19 · P13 · P14 |
| [VIS-V3-10](../../testing/VISUAL_QA.md#L34) |  Trigger Shopping Rush and open checkout/shelf management while customers, replenishment, parking and export activity are visible.  /  Bounded cosmetic actors show demand and queues; sales totals match receipts; no infinite queue growth, hidden checkout controls or stack of unreadable coins; rush animation ends cleanly.  /  P13  | P13 |
| [VIS-V3-11](../../testing/VISUAL_QA.md#L35) |  Combine harvest, mutation, animal product, machine completion, delivery, weather, achievement and map notification in one controlled fixture.  /  Priority and pooling rules preserve the selected action and critical error; banners queue, particles cap and audio limits hold; reduced motion removes shake; effects never award resources or change timer results.  /  P13  | P13 |
| [PERF-V3-02](../../testing/PERFORMANCE.md#L24) |  Run Tier 9 retail and Shopping Rush with maximum economic demand; record actors, queue tokens, checkout effects and frame traces in all presets.  /  Customer actors stay within 8/16/32/48 preset caps; employees within 4/8/12/16; economic sales remain identical; customer pooling and queue display stay bounded without omitting authoritative sales.  /  P13  | P13 |
| [PERF-V3-04](../../testing/PERFORMANCE.md#L26) |  Enable planting, feeding, collection, transport and retail automation across all maps; switch active views and compare the same command log.  /  Render, camera and pathfinding do not change simulation results; receipt coalescing remains bounded; automation is profiled without skipping economy work or precision; list virtualization handles large job histories.  /  P13  | P13 |
| [PERF-V3-06](../../testing/PERFORMANCE.md#L28) |  Traverse the densest farm and Tier 9 market for 60 seconds, repeatedly opening warehouse, research and export panels with very large quantities.  /  Desktop p95 ≤16.7 ms and local input acknowledgment ≤100 ms are evaluated on recorded hardware; virtual lists have bounded DOM; large-number formatting stays exact; culling does not hide actionable objects.  /  P13  | P13 |

## Counterfactuals

| Task | Thay điều kiện và so kết quả |
|---|---|
| [P13.01](TASKS.md#task-p13-01) | Xóa một frame ready khỏi manifest thử → phát hiện đúng contentId và state. |
| [P13.02](TASKS.md#task-p13-02) | Pan ở các zoom qua bờ sông và cầu → không hở đường ghép, hit vẫn đúng. |
| [P13.03](TASKS.md#task-p13-03) | Đổi sản lượng và preset cùng cây hiếm → giữ dấu chín, tối đa 49 cây minh họa mỗi ruộng gần. |
| [P13.04](TASKS.md#task-p13-04) | Bỏ nhãn màu và đối chiếu từng tier/máy/loài → còn phân biệt bằng hình và icon. |
| [P13.05](TASKS.md#task-p13-05) | Sau 100 lượt, về cảnh nhẹ → actor/pool không tăng vô hạn. |
| [P13.06](TASKS.md#task-p13-06) | Chuyển starved↔blocked với màu bị loại → đọc được bằng biểu tượng và lý do. |
| [P13.07](TASKS.md#task-p13-07) | Tắt shader trong mưa và ban đêm → vẫn đọc world, cùng tiến trình thu. |
| [P13.08](TASKS.md#task-p13-08) | Mute rồi ẩn/hiện tab → không dồn âm và còn feedback bằng hình. |
| [P13.09](TASKS.md#task-p13-09) | Bỏ chứng từ nguồn một track thử → không đưa track đó vào artifact. |
| [P13.10](TASKS.md#task-p13-10) | Resize khi đang gõ ở panel dài → còn CTA, giữ focus, cuộn không zoom world. |
| [P13.11](TASKS.md#task-p13-11) | Dùng phím và tắt tiếng/chuyển động → vẫn hoàn thành loop, focus trở về. Remove an English label in an isolated fixture. Coverage must fail even if the UI falls back silently. |
| [P13.12](TASKS.md#task-p13-12) | Cho Rush, record và VIP trùng lúc → không mất hoặc che lựa chọn. |
| [P13.13](TASKS.md#task-p13-13) | Giữ seed/camera khi đổi viewport và preset → đọc ảnh mới, ghi clipping và chụp lại sau sửa. |
| [P13.14](TASKS.md#task-p13-14) | Dùng production bundle từ profile sạch → không mở được debug/grant từ UI. |

## Regression and recording

Chụp mới, giữa, cuối, mưa, đêm và Rush. So menu khi resize, chữ tiếng Anh, focus bàn phím, chuột, nhận biết khi mute.

Đo sau 100 lượt và 30 phút. Tối ưu atlas/culling theo profile, không xóa nội dung hoặc làm sai feedback.

Giữ build/schema/content/seed/timeline; so toàn bộ authoritative state, không chỉ số ví. Lưu lỗi, ảnh đã mở, kết quả đã chạy và phần chưa kiểm; xem [V3 matrix](../../testing/V3_TEST_MATRIX.md).
