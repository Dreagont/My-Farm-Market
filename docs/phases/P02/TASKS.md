# P02 · Task contracts V3

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.1](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

Mọi thẻ có chín trường chất lượng bắt buộc. Source of truth là [v3-model.json](../../../tools/validation/v3-model.json). Không sửa trang sinh bằng tay hoặc thay acceptance để hợp thức hóa implementation.

<a id="task-p02-01"></a>

### P02.01 · `src/content/world.ts`

**Dependencies:** —; cần các cổng phase [P01](../P01/OVERVIEW.md) · [P15](../P15/OVERVIEW.md).

**Source:** [WORLD_DESIGN](../../design/WORLD_DESIGN.md) · **V2→V3:** updated — Thay giả định V2 không phù hợp với một plot khởi đầu, ba business stages, shared economy hoặc 72 ô; giữ ID để truy vết.

**Design intent:** Bảo đảm stage 1 chỉ có Family Farm; registry hỗ trợ 12/36/36+36 đúng stage, retail không chiếm production slot.

**Expected experience:** Người chơi nhận biết Family Farm, di chuyển và điều khiển map đang xem trên desktop PC.

**Required implementation:** Định nghĩa farm_home(family/mixed/crop), market, ranch theo WORLD_DESIGN; footprint/collision/routes/camera bounds cho từng map.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không giữ giả định một farm cố định hoặc cửa hàng một ô sau Grand Opening.
- Không làm sai phép đối chứng: Chuyển fixture sang Stage 1 khi market chưa mở → switch bị từ chối; đổi footprint ra ngoài bounds → validator bắt lỗi.

**Acceptance criteria:** Stage 1 chỉ có Family Farm; registry hỗ trợ 12/36/36+36 đúng stage, retail không chiếm production slot. Load both authored home variants and ranch as permitted. Check stable ID links, glades, full occupancy, paths and endpoints.

**Counterfactual tests · CF-P02.01:** Chuyển fixture sang Stage 1 khi market chưa mở → switch bị từ chối; đổi footprint ra ngoài bounds → validator bắt lỗi.

**Regression tests:** [§11.6](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2884) · [MAP-BEDS-01](../../testing/V3_TEST_CASES.md#L116)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P02.01 và ca hồi quy.
- MAP-BEDS-01 — record actual state and observed results for implemented scope. Keep later integration open.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p02-02"></a>

### P02.02 · `src/view/world/WorldScene.ts`

**Dependencies:** [P02.01](TASKS.md#task-p02-01); cần các cổng phase [P01](../P01/OVERVIEW.md) · [P15](../P15/OVERVIEW.md).

**Source:** [RENDERING_ARCHITECTURE](../../design/RENDERING_ARCHITECTURE.md) · **V2→V3:** updated — Thay giả định V2 không phù hợp với một plot khởi đầu, ba business stages, shared economy hoặc 72 ô; giữ ID để truy vết.

**Design intent:** Bảo đảm uI nằm ngoài post-processing; background-only scene không được coi là map có state.

**Expected experience:** Người chơi nhận biết Family Farm, di chuyển và điều khiển map đang xem trên desktop PC.

**Required implementation:** Dựng scene graph pixel layers và material passes từ P15; một active scene, shared asset leases và Y-sort theo chân.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không giữ giả định một farm cố định hoặc cửa hàng một ô sau Grand Opening.
- Không làm sai phép đối chứng: Đi từ sau ra trước tán → đổi thứ tự vẽ theo chân, HUD luôn trên.

**Acceptance criteria:** UI nằm ngoài post-processing; background-only scene không được coi là map có state.

**Counterfactual tests · CF-P02.02:** Đi từ sau ra trước tán → đổi thứ tự vẽ theo chân, HUD luôn trên.

**Regression tests:** [VIEW-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2958)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P02.02 và ca hồi quy.
- Screenshot thật đã mở và nhận xét ở cửa sổ desktop rộng và thu gọn, kiểm chữ tiếng Anh và focus khi có UI; animation cần quan sát chuyển động, không chỉ ảnh tĩnh.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p02-03"></a>

### P02.03 · `PlotLayer.ts`

**Dependencies:** [P02.01](TASKS.md#task-p02-01) · [P02.02](TASKS.md#task-p02-02); cần các cổng phase [P01](../P01/OVERVIEW.md) · [P15](../P15/OVERVIEW.md).

**Source:** [WORLD_DESIGN](../../design/WORLD_DESIGN.md) · **V2→V3:** updated — D311-A/B replaces obsolete seed or layout semantics. Retain the ID and unrelated checks.

**Design intent:** Distinguish a buyable footprint and its access walk at Fit and detail.

**Expected experience:** Người chơi nhận biết Family Farm, di chuyển và điều khiển map đang xem trên desktop PC.

**Required implementation:** Show purchased, eligible, locked and scenic land with trail markers. Read parcels v2 links.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Remove a link but keep the same coordinates. The trail and purchase option must disappear.

**Acceptance criteria:** Distinguish a buyable footprint and its access walk at Fit and detail. Load both authored home variants and ranch as permitted. Check stable ID links, glades, full occupancy, paths and endpoints.

**Counterfactual tests · CF-P02.03:** Remove a link but keep the same coordinates. The trail and purchase option must disappear.

**Regression tests:** [UI-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2950) · [MAP-BEDS-01](../../testing/V3_TEST_CASES.md#L116)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P02.03 và ca hồi quy.
- MAP-BEDS-01 — record actual state and observed results for implemented scope. Keep later integration open.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p02-04"></a>

### P02.04 · `src/view/player/`

**Dependencies:** [P02.01](TASKS.md#task-p02-01); cần các cổng phase [P01](../P01/OVERVIEW.md) · [P15](../P15/OVERVIEW.md).

**Source:** [WORLD_DESIGN](../../design/WORLD_DESIGN.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Tạo player presentation và input state; tách vị trí nhìn thấy khỏi giao dịch để bảo vệ trải nghiệm của P02.

**Expected experience:** Người chơi nhận biết Family Farm, di chuyển và điều khiển map đang xem trên desktop PC.

**Required implementation:** Tạo player presentation và input state; tách vị trí nhìn thấy khỏi giao dịch

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Đi và đứng yên cùng elapsed → kinh tế như nhau.

**Acceptance criteria:** Đi không cộng tiền hoặc tăng sản xuất

**Counterfactual tests · CF-P02.04:** Đi và đứng yên cùng elapsed → kinh tế như nhau.

**Regression tests:** [SIM-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2793)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P02.04 và ca hồi quy.
- Screenshot thật đã mở và nhận xét ở cửa sổ desktop rộng và thu gọn, kiểm chữ tiếng Anh và focus khi có UI; animation cần quan sát chuyển động, không chỉ ảnh tĩnh.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p02-05"></a>

### P02.05 · `src/view/navigation/`

**Dependencies:** [P02.01](TASKS.md#task-p02-01) · [P02.04](TASKS.md#task-p02-04); cần các cổng phase [P01](../P01/OVERVIEW.md) · [P15](../P15/OVERVIEW.md).

**Source:** [WORLD_DESIGN](../../design/WORLD_DESIGN.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Walkability grid, A*, path endpoint tương tác và hủy đường cũ để bảo vệ trải nghiệm của P02.

**Expected experience:** Người chơi nhận biết Family Farm, di chuyển và điều khiển map đang xem trên desktop PC.

**Required implementation:** Walkability grid, A*, path endpoint tương tác và hủy đường cũ

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Click bờ bên kia rồi đổi đích giữa đường → bỏ path cũ và chỉ qua cầu.

**Acceptance criteria:** Không xuyên sông; đi tới cạnh mục tiêu thay vì tâm nhà Load both authored home variants and ranch as permitted. Check stable ID links, glades, full occupancy, paths and endpoints.

**Counterfactual tests · CF-P02.05:** Click bờ bên kia rồi đổi đích giữa đường → bỏ path cũ và chỉ qua cầu.

**Regression tests:** [UI-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2950) · [MAP-BEDS-01](../../testing/V3_TEST_CASES.md#L116)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P02.05 và ca hồi quy.
- Screenshot thật đã mở và nhận xét ở cửa sổ desktop rộng và thu gọn, kiểm chữ tiếng Anh và focus khi có UI; animation cần quan sát chuyển động, không chỉ ảnh tĩnh.
- MAP-BEDS-01 — record actual state and observed results for implemented scope. Keep later integration open.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p02-06"></a>

### P02.06 · `src/platform/input/keyboard.ts`

**Dependencies:** [P02.04](TASKS.md#task-p02-04); cần các cổng phase [P01](../P01/OVERVIEW.md) · [P15](../P15/OVERVIEW.md).

**Source:** [UI_DESIGN_SYSTEM](../../design/UI_DESIGN_SYSTEM.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện PC: WASD, click đi, E, Esc, cuộn zoom; xử lý focus trong textbox để bảo vệ trải nghiệm của P02.

**Expected experience:** Người chơi nhận biết Family Farm, di chuyển và điều khiển map đang xem trên desktop PC.

**Required implementation:** PC: WASD, click đi, E, Esc, cuộn zoom; xử lý focus trong textbox

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Gõ W/E trong textbox → player đứng yên.

**Acceptance criteria:** Gõ tên farm không điều khiển nhân vật Verify smooth anchored wheel zoom, Fit Map, pan and the same hit ID at min/max and after resize. Profile culling under desktop budgets.

**Counterfactual tests · CF-P02.06:** Gõ W/E trong textbox → player đứng yên.

**Regression tests:** [UI-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2951) · [MAP-ZOOM-01](../../testing/V3_TEST_CASES.md#L117)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P02.06 và ca hồi quy.
- Screenshot thật đã mở và nhận xét ở cửa sổ desktop rộng và thu gọn, kiểm chữ tiếng Anh và focus khi có UI; animation cần quan sát chuyển động, không chỉ ảnh tĩnh.
- MAP-ZOOM-01 — record actual state and observed results for implemented scope. Keep later integration open.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p02-07"></a>

### P02.07 · `src/platform/input/pointer.ts`

**Dependencies:** [P02.04](TASKS.md#task-p02-04); cần các cổng phase [P01](../P01/OVERVIEW.md) · [P15](../P15/OVERVIEW.md).

**Source:** [UI_DESIGN_SYSTEM](../../design/UI_DESIGN_SYSTEM.md) · **V2→V3:** updated — WEB 3.1.0 · Chuyển hợp đồng input sang phân loại click, kéo và hủy chuột trên PC.

**Design intent:** Thực hiện Phân biệt click trái, kéo nút giữa và wheel zoom theo §8, capture chuột và hủy khi blur/resize để bảo vệ trải nghiệm của P02.

**Expected experience:** Người chơi nhận biết Family Farm, di chuyển và điều khiển map đang xem trên desktop PC.

**Required implementation:** Phân biệt click trái, kéo nút giữa và wheel zoom theo §8, capture chuột và hủy khi blur/resize

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Resize khi kéo hoặc mất capture → thả chuột không phát lệnh, click mới chỉ thực hiện một lần.

**Acceptance criteria:** Kéo map không mua đất hoặc thu nhầm Verify smooth anchored wheel zoom, Fit Map, pan and the same hit ID at min/max and after resize. Profile culling under desktop budgets.

**Counterfactual tests · CF-P02.07:** Resize khi kéo hoặc mất capture → thả chuột không phát lệnh, click mới chỉ thực hiện một lần.

**Regression tests:** [UI-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2949) · [MAP-ZOOM-01](../../testing/V3_TEST_CASES.md#L117)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P02.07 và ca hồi quy.
- Screenshot thật đã mở và nhận xét ở cửa sổ desktop rộng và thu gọn, kiểm chữ tiếng Anh và focus khi có UI; animation cần quan sát chuyển động, không chỉ ảnh tĩnh.
- MAP-ZOOM-01 — record actual state and observed results for implemented scope. Keep later integration open.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p02-08"></a>

### P02.08 · `src/view/CameraController.ts`

**Dependencies:** [P02.02](TASKS.md#task-p02-02); cần các cổng phase [P01](../P01/OVERVIEW.md) · [P15](../P15/OVERVIEW.md).

**Source:** [MULTI_MAP_ARCHITECTURE](../../architecture/MULTI_MAP_ARCHITECTURE.md) · **V2→V3:** updated — Thay giả định V2 không phù hợp với một plot khởi đầu, ba business stages, shared economy hoặc 72 ô; giữ ID để truy vết.

**Design intent:** Bảo đảm quay lại map khôi phục camera/zoom/selection hợp lệ mà không reset simulation.

**Expected experience:** Người chơi nhận biết Family Farm, di chuyển và điều khiển map đang xem trên desktop PC.

**Required implementation:** Camera follow/free-pan/smooth pointer zoom and snapped inverse transform và camera snapshot theo map; screen↔world sau resize/DPR.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không giữ giả định một farm cố định hoặc cửa hàng một ô sau Grand Opening.
- Không làm sai phép đối chứng: Đổi map rồi resize → camera riêng được phục hồi và target world đúng; camera không phát giao dịch.

**Acceptance criteria:** Quay lại map khôi phục camera/zoom/selection hợp lệ mà không reset simulation. Verify smooth anchored wheel zoom, Fit Map, pan and the same hit ID at min/max and after resize. Profile culling under desktop budgets.

**Counterfactual tests · CF-P02.08:** Đổi map rồi resize → camera riêng được phục hồi và target world đúng; camera không phát giao dịch.

**Regression tests:** [UI-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2950) · [MAP-ZOOM-01](../../testing/V3_TEST_CASES.md#L117)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P02.08 và ca hồi quy.
- Screenshot thật đã mở và nhận xét ở cửa sổ desktop rộng và thu gọn, kiểm chữ tiếng Anh và focus khi có UI; animation cần quan sát chuyển động, không chỉ ảnh tĩnh.
- MAP-ZOOM-01 — record actual state and observed results for implemented scope. Keep later integration open.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p02-09"></a>

### P02.09 · `InteractionController.ts`

**Dependencies:** [P02.05](TASKS.md#task-p02-05) · [P02.08](TASKS.md#task-p02-08); cần các cổng phase [P01](../P01/OVERVIEW.md) · [P15](../P15/OVERVIEW.md).

**Source:** [WORLD_DESIGN](../../design/WORLD_DESIGN.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Interaction target registry, highlight, prompt và kiểm tra lại khi tới nơi để bảo vệ trải nghiệm của P02.

**Expected experience:** Người chơi nhận biết Family Farm, di chuyển và điều khiển map đang xem trên desktop PC.

**Required implementation:** Interaction target registry, highlight, prompt và kiểm tra lại khi tới nơi

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Xóa mục tiêu lúc đang đi → không thực hiện lệnh tới ID cũ.

**Acceptance criteria:** Mục tiêu đổi/đã hết hàng trong lúc đi không giao dịch với dữ liệu cũ Verify smooth anchored wheel zoom, Fit Map, pan and the same hit ID at min/max and after resize. Profile culling under desktop budgets.

**Counterfactual tests · CF-P02.09:** Xóa mục tiêu lúc đang đi → không thực hiện lệnh tới ID cũ.

**Regression tests:** [CMD-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2797) · [MAP-ZOOM-01](../../testing/V3_TEST_CASES.md#L117)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P02.09 và ca hồi quy.
- MAP-ZOOM-01 — record actual state and observed results for implemented scope. Keep later integration open.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p02-10"></a>

### P02.10 · `src/ui/Hud.ts`, `PanelManager.ts`

**Dependencies:** [P02.06](TASKS.md#task-p02-06) · [P02.07](TASKS.md#task-p02-07); cần các cổng phase [P01](../P01/OVERVIEW.md) · [P15](../P15/OVERVIEW.md).

**Source:** [UI_DESIGN_SYSTEM](../../design/UI_DESIGN_SYSTEM.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện HUD shell: tiền, mục tiêu, kho, xây, thiết lập; panel stack HTML để bảo vệ trải nghiệm của P02.

**Expected experience:** Người chơi nhận biết Family Farm, di chuyển và điều khiển map đang xem trên desktop PC.

**Required implementation:** HUD shell: tiền, mục tiêu, kho, xây, thiết lập; panel stack HTML. Review English HUD, shortcut hints, tooltips and accessible names.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Cuộn modal trên vị trí ruộng → không zoom hoặc tương tác world.

**Acceptance criteria:** Canvas không nhận click phía sau panel. Mouse and keyboard reach readable English controls after resize.

**Counterfactual tests · CF-P02.10:** Cuộn modal trên vị trí ruộng → không zoom hoặc tương tác world.

**Regression tests:** [UI-04](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2952) · [UI-06](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2954) · [COPY-EN-02](../../testing/V3_TEST_CASES.md#L98)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P02.10 và ca hồi quy.
- Screenshot thật đã mở và nhận xét ở cửa sổ desktop rộng và thu gọn, kiểm chữ tiếng Anh và focus khi có UI; animation cần quan sát chuyển động, không chỉ ảnh tĩnh.
- Record COPY-EN-02 on the applicable surfaces, including locale, desktop viewport, expected labels and actual results.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p02-11"></a>

### P02.11 · `OcclusionSystem.ts`

**Dependencies:** [P02.02](TASKS.md#task-p02-02) · [P02.04](TASKS.md#task-p02-04); cần các cổng phase [P01](../P01/OVERVIEW.md) · [P15](../P15/OVERVIEW.md).

**Source:** [WORLD_DESIGN](../../design/WORLD_DESIGN.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Chế độ che khuất: mờ mái/cây khi player phía sau, hitbox không thay đổi để bảo vệ trải nghiệm của P02.

**Expected experience:** Người chơi nhận biết Family Farm, di chuyển và điều khiển map đang xem trên desktop PC.

**Required implementation:** Chế độ che khuất: mờ mái/cây khi player phía sau, hitbox không thay đổi

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Mờ mái và hiện mái tại cùng điểm click → hitbox không đổi.

**Acceptance criteria:** Nhân vật thấy được, không nhấp xuyên sai đối tượng

**Counterfactual tests · CF-P02.11:** Mờ mái và hiện mái tại cùng điểm click → hitbox không đổi.

**Regression tests:** [UI-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2950)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P02.11 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p02-12"></a>

### P02.12 · Renderer bootstrap

**Dependencies:** [P02.02](TASKS.md#task-p02-02) · [P02.08](TASKS.md#task-p02-08); cần các cổng phase [P01](../P01/OVERVIEW.md) · [P15](../P15/OVERVIEW.md).

**Source:** [MULTI_MAP_ARCHITECTURE](../../architecture/MULTI_MAP_ARCHITECTURE.md) · **V2→V3:** updated — Thay giả định V2 không phù hợp với một plot khởi đầu, ba business stages, shared economy hoặc 72 ô; giữ ID để truy vết.

**Design intent:** Bảo đảm unload map dừng animation/pathfinding/audio cosmetic; simulation vẫn tiếp tục, khôi phục không NewGame.

**Expected experience:** Người chơi nhận biết Family Farm, di chuyển và điều khiển map đang xem trên desktop PC.

**Required implementation:** Render lifecycle active/inactive, ref-count bundles, context loss/recovery, culling và memory counters.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không giữ giả định một farm cố định hoặc cửa hàng một ô sau Grand Opening.
- Không làm sai phép đối chứng: Mất context khi pan → khôi phục camera và state, không tạo farm mới.

**Acceptance criteria:** Unload map dừng animation/pathfinding/audio cosmetic; simulation vẫn tiếp tục, khôi phục không NewGame. Verify smooth anchored wheel zoom, Fit Map, pan and the same hit ID at min/max and after resize. Profile culling under desktop budgets.

**Counterfactual tests · CF-P02.12:** Mất context khi pan → khôi phục camera và state, không tạo farm mới.

**Regression tests:** [VIEW-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2958) · [SIM-MAP-03](../../testing/V3_TEST_CASES.md#L68) · [SIM-MAP-08](../../testing/V3_TEST_CASES.md#L73) · [SIM-MAP-09](../../testing/V3_TEST_CASES.md#L74) · [MAP-ZOOM-01](../../testing/V3_TEST_CASES.md#L117)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P02.12 và ca hồi quy.
- Screenshot thật đã mở và nhận xét ở cửa sổ desktop rộng và thu gọn, kiểm chữ tiếng Anh và focus khi có UI; animation cần quan sát chuyển động, không chỉ ảnh tĩnh.
- MAP-ZOOM-01 — record actual state and observed results for implemented scope. Keep later integration open.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.
