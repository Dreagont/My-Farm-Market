# P02 · Test plan

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.1](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

## Setup

Authoritative map registry → activeMapId → acquire bundle → mount one scene → camera/input → command. Inactive maps remain in the one simulation; presentation leases do not own gameplay. Load parcels v2 before rendering. Resolve links independently of geometry. Fit, then pan and select by a shared inverse transform.

Camera và path tạm không tạo giao dịch. Mất context không reset save hoặc nhân lệnh pending.

Dùng [F00_NEW](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2770) · [F57_DISTRICTS](../../testing/V3_TEST_CASES.md#L107) · [F50_STAGE1_READY](../../testing/V3_TEST_CASES.md#L15) · [F51_STAGE2_MIXED](../../testing/V3_TEST_CASES.md#L16) · [F52_STAGE2_ALL_ANIMALS](../../testing/V3_TEST_CASES.md#L17) · [F53_STAGE3_EMPIRE](../../testing/V3_TEST_CASES.md#L18) · [F54_MIGRATION_FAULTS](../../testing/V3_TEST_CASES.md#L19) · [F55_MAP_SWITCH_RACE](../../testing/V3_TEST_CASES.md#L20); nếu chưa có fixture thực thi thì dựng qua builder hợp lệ và ghi rõ. Fixture trong đặc tả chưa phải test đã chạy.

## Required cases

| ID | Hợp đồng nguồn | Cổng nguồn |
|---|---|---|
| [VIEW-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2958) |  Mất và khôi phục WebGL context trong fixture  /  State giữ, có panel xử lý; không sinh farm mới  | — |
| [UI-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2950) |  Zoom 0.5/1/2/4, pan, resize rồi chọn cùng ô  /  Hit đúng ID ô; panel hiện đúng đối tượng  | — |
| [SIM-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2793) |  Cùng seed/commands, render 30/60/120 FPS  /  Ví, hàng, đơn, record và RNG giống nhau  /  P01, mọi lần sửa scheduler  | P01 |
| [UI-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2951) |  Mở input số rồi giữ W/E/Space  /  Không đi/tương tác world; không gửi nhiều giao dịch do repeat  | — |
| [UI-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2949) |  Click ruộng, kéo camera, cuộn zoom, blur hoặc resize giữa lúc kéo rồi click lại  /  Không mua/thu nhầm từ drag đã hủy, click tiếp theo chỉ gửi một lần  | — |
| [CMD-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2797) |  Hai command revision cũ cùng tiêu một số dư  /  Chỉ giao dịch hợp lệ đầu tiên thành công  /  P01  | P01 |
| [UI-04](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2952) |  Tab tới nút, mở modal, đóng Esc  /  Focus không mất và quay đúng nút; không click xuyên  | — |
| [UI-06](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2954) |  Cuộn kho dài khi world phía sau  /  Panel cuộn, camera không zoom/pan theo  | — |
| [MAP-BEDS-01](../../testing/V3_TEST_CASES.md#L116) |  F57, expand/reload, remove graph edge, obstruct bridge, collide with service, isolate last pen  /  Reject invalid layouts. Preserve 12→36 eligible home positions and independent ranch. Show walkable purchase frontier and quiet glades  /  P02/P04/P16/P17/P18  | P02 · P04 · P16 · P17 · P18 |
| [MAP-ZOOM-01](../../testing/V3_TEST_CASES.md#L117) |  F57, wheel around pointer, Fit and detail to 4×, desktop DPR 1/1.25/1.5/2, drag cancellation, resize, scroll inside panel  /  Same ID under inverse transform, no click leakage. Trace 60 s p95, submissions, bytes and culling parity  /  P02/P16/P17/P18/P13/P14  | P02 · P16 · P17 · P18 · P13 · P14 |
| [COPY-EN-02](../../testing/V3_TEST_CASES.md#L98) |  Danh mục và màn chơi đã mở, tên dài, 10²¹, biến thể, tutorial và command bị từ chối  /  Đối chiếu key, literal, accessible name và ảnh desktop đã mở với bản tiếng Anh đã duyệt. Thử thiếu key và đổi locale trình duyệt  /  Chỉ có tiếng Anh cho UI, cây, vật phẩm, dialog, hướng dẫn, thông báo và lý do lỗi. Không lộ key hoặc placeholder. Thiếu bản dịch phải làm test thất bại, giữ số chính xác và state  /  P02 P03 P16 P08 P11 P13 P14  | P02 · P03 · P16 · P08 · P11 · P13 · P14 |
| [SIM-MAP-03](../../testing/V3_TEST_CASES.md#L68) |  F53, cùng commands/mode  /  Chạy headless và renderer đầy đủ  /  EconomicProjection bằng nhau; NPC không đi tới quầy cũng không hủy transaction  /  P01 P17 P18  | P01 · P17 · P18 |
| [SIM-MAP-08](../../testing/V3_TEST_CASES.md#L73) |  Market/ranch state hợp lệ nhưng chưa tải bundle  /  Advance/query/remote manage qua command đúng quyền  /  Vẫn sản xuất/bán/giao; query không đợi GPU; load sau dựng view từ state hiện tại, không replay sản lượng cũ  /  P17 P18  | P17 · P18 |
| [SIM-MAP-09](../../testing/V3_TEST_CASES.md#L74) |  Máy/pen/shelf chạy, source event đến ở giây 10  /  Unload map giây 9, dựng lại giây 11; control không unload  /  Event giây 10 xử lý một lần; unload không xóa scheduler/receiver; view mới không start lại cycle  /  P17 P18 P19  | P17 · P18 · P19 |
| [MAP-08](../../testing/V3_TEST_CASES.md#L35) |  Ba camera/zoom/selection khác nhau, desktop 1920×1080 → 1024×768 → 1366×768  /  Switch quay lại, resize, focus notification đến entity đã migration  /  Khôi phục từng map, clamp bounds/zoom; selection resolve bằng ID; hit test dùng cùng matrix với ảnh; focus không nằm sau panel  /  P02 P17 P18  | P02 · P17 · P18 |
| [MAP-09](../../testing/V3_TEST_CASES.md#L36) |  Đếm global/scene handlers, panel subscriptions và dispatch calls  /  Mount/dispose cùng map 20 lần; mỗi lần mở/đóng panel 5 lần; click một nút  /  Một ý định/command; disposed scene không giữ listener/ticker/audio/path job; unsubscribe idempotent  /  P02 P17 P18 P19  | P02 · P17 · P18 · P19 |
| [SIM-MAP-02](../../testing/V3_TEST_CASES.md#L67) |  Cùng timeline 600 giây và command timestamps  /  Render 30/60/120 FPS, thêm frame jitter  /  Qty/coin/RP/work/RNG/remainders bằng nhau; không dùng delta frame cho economic update  /  P01 P02 P18  | P01 · P02 · P18 |

## Counterfactuals

| Task | Thay điều kiện và so kết quả |
|---|---|
| [P02.01](TASKS.md#task-p02-01) | Chuyển fixture sang Stage 1 khi market chưa mở → switch bị từ chối; đổi footprint ra ngoài bounds → validator bắt lỗi. |
| [P02.02](TASKS.md#task-p02-02) | Đi từ sau ra trước tán → đổi thứ tự vẽ theo chân, HUD luôn trên. |
| [P02.03](TASKS.md#task-p02-03) | Remove a link but keep the same coordinates. The trail and purchase option must disappear. |
| [P02.04](TASKS.md#task-p02-04) | Đi và đứng yên cùng elapsed → kinh tế như nhau. |
| [P02.05](TASKS.md#task-p02-05) | Click bờ bên kia rồi đổi đích giữa đường → bỏ path cũ và chỉ qua cầu. |
| [P02.06](TASKS.md#task-p02-06) | Gõ W/E trong textbox → player đứng yên. |
| [P02.07](TASKS.md#task-p02-07) | Resize khi kéo hoặc mất capture → thả chuột không phát lệnh, click mới chỉ thực hiện một lần. |
| [P02.08](TASKS.md#task-p02-08) | Đổi map rồi resize → camera riêng được phục hồi và target world đúng; camera không phát giao dịch. |
| [P02.09](TASKS.md#task-p02-09) | Xóa mục tiêu lúc đang đi → không thực hiện lệnh tới ID cũ. |
| [P02.10](TASKS.md#task-p02-10) | Cuộn modal trên vị trí ruộng → không zoom hoặc tương tác world. |
| [P02.11](TASKS.md#task-p02-11) | Mờ mái và hiện mái tại cùng điểm click → hitbox không đổi. |
| [P02.12](TASKS.md#task-p02-12) | Mất context khi pan → khôi phục camera và state, không tạo farm mới. |

## Regression and recording

Thử click, kéo nút giữa, wheel zoom, modal, textbox, resize. So Y-sort, hitbox và điểm đứng tại cầu, shop, bến.

Profile culling khi zoom, DPR, bounds và khi đổi scene. Không giảm tốc di chuyển để giả khoảng cách.

Giữ build/schema/content/seed/timeline; so toàn bộ authoritative state, không chỉ số ví. Lưu lỗi, ảnh đã mở, kết quả đã chạy và phần chưa kiểm; xem [V3 matrix](../../testing/V3_TEST_MATRIX.md).
