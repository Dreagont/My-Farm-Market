# P04 · Task contracts V3

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.1](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

Mọi thẻ có chín trường chất lượng bắt buộc. Source of truth là [v3-model.json](../../../tools/validation/v3-model.json). Không sửa trang sinh bằng tay hoặc thay acceptance để hợp thức hóa implementation.

<a id="task-p04-01"></a>

### P04.01 · `src/sim/building/land.ts`

**Dependencies:** —; cần các cổng phase [P16](../P16/OVERVIEW.md).

**Source:** [WEB_BALANCE_V3](../../economy/WEB_BALANCE_V3.md) · **V2→V3:** updated — Thay giả định V2 không phù hợp với một plot khởi đầu, ba business stages, shared economy hoặc 72 ô; giữ ID để truy vết.

**Design intent:** Bảo đảm adjacency theo graph, giá không phụ thuộc tọa độ; chưa mở stage không mua vượt capacity.

**Expected experience:** Dùng lợi nhuận mở Family Farm và lựa chọn giống/công trình trong 12 ô dùng chung.

**Required implementation:** Bảng giá plot 2–12 Family Farm theo thứ tự mua; Stage 2 unlock trần 36 chung và Stage 3 hai vùng 36 chuyên biệt.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không giữ giả định một farm cố định hoặc cửa hàng một ô sau Grand Opening.
- Không làm sai phép đối chứng: Ở Stage 1 mua plot 13 → từ chối; ở Stage 2 mua cùng ordinal ở tọa độ hợp lệ khác → cùng giá.

**Acceptance criteria:** Explicit plot links, giá không phụ thuộc tọa độ; chưa mở stage không mua vượt capacity. Load both authored home variants and ranch as permitted. Check stable ID links, glades, full occupancy, paths and endpoints.

**Counterfactual tests · CF-P04.01:** Ở Stage 1 mua plot 13 → từ chối; ở Stage 2 mua cùng ordinal ở tọa độ hợp lệ khác → cùng giá.

**Regression tests:** [§11.6](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2884) · [MAP-BEDS-01](../../testing/V3_TEST_CASES.md#L116)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P04.01 và ca hồi quy.
- Screenshot thật đã mở và nhận xét ở cửa sổ desktop rộng và thu gọn, kiểm chữ tiếng Anh và focus khi có UI; animation cần quan sát chuyển động, không chỉ ảnh tĩnh.
- MAP-BEDS-01 — record actual state and observed results for implemented scope. Keep later integration open.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p04-02"></a>

### P04.02 · Build panel/`PurchasePlot`

**Dependencies:** [P04.01](TASKS.md#task-p04-01); cần các cổng phase [P16](../P16/OVERVIEW.md).

**Source:** [SCREEN_SPECIFICATIONS](../../design/SCREEN_SPECIFICATIONS.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Preview ô/giá/số dư, command mua atomic để bảo vệ trải nghiệm của P04.

**Expected experience:** Dùng lợi nhuận mở Family Farm và lựa chọn giống/công trình trong 12 ô dùng chung.

**Required implementation:** Preview ô/giá/số dư, command mua atomic

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Giảm ví sau preview và double-click → không mua theo ví cũ.

**Acceptance criteria:** Double-click chỉ mua một lần, không âm tiền Load both authored home variants and ranch as permitted. Check stable ID links, glades, full occupancy, paths and endpoints.

**Counterfactual tests · CF-P04.02:** Giảm ví sau preview và double-click → không mua theo ví cũ.

**Regression tests:** [CMD-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2797) · [MAP-BEDS-01](../../testing/V3_TEST_CASES.md#L116)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P04.02 và ca hồi quy.
- Screenshot thật đã mở và nhận xét ở cửa sổ desktop rộng và thu gọn, kiểm chữ tiếng Anh và focus khi có UI; animation cần quan sát chuyển động, không chỉ ảnh tĩnh.
- MAP-BEDS-01 — record actual state and observed results for implemented scope. Keep later integration open.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p04-03"></a>

### P04.03 · `PlaceBuilding`, `MoveBuilding`, `PackBuilding`, `PlaceStoredBuilding`

**Dependencies:** [P04.02](TASKS.md#task-p04-02); cần các cổng phase [P16](../P16/OVERVIEW.md).

**Source:** [BUILDING](../../gameplay/BUILDING.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Đặt field/orchard và footprint chung; di chuyển, cất và đặt lại giữ ID/level để bảo vệ trải nghiệm của P04.

**Expected experience:** Dùng lợi nhuận mở Family Farm và lựa chọn giống/công trình trong 12 ô dùng chung.

**Required implementation:** Đặt field/orchard và footprint chung; di chuyển, cất và đặt lại giữ ID/level

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Dời ruộng đang lớn rồi thử cất → giữ vụ khi dời, chặn cất.

**Acceptance criteria:** Mẻ/vụ không reset khi dời; cất chỉ khi nguồn đã trống/ngừng, đặt lại không hoàn tiền hoặc tạo bản sao

**Counterfactual tests · CF-P04.03:** Dời ruộng đang lớn rồi thử cất → giữ vụ khi dời, chặn cất.

**Regression tests:** [BUILD-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2804) · [BUILD-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2806)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P04.03 và ca hồi quy.
- Screenshot thật đã mở và nhận xét ở cửa sổ desktop rộng và thu gọn, kiểm chữ tiếng Anh và focus khi có UI; animation cần quan sát chuyển động, không chỉ ảnh tĩnh.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p04-04"></a>

### P04.04 · Placement validator

**Dependencies:** [P04.03](TASKS.md#task-p04-03); cần các cổng phase [P16](../P16/OVERVIEW.md).

**Source:** [WORLD_DESIGN](../../design/WORLD_DESIGN.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Hủy placement không mất tiền; cấm chồng, ngoài đất, chặn điểm đứng để bảo vệ trải nghiệm của P04.

**Expected experience:** Dùng lợi nhuận mở Family Farm và lựa chọn giống/công trình trong 12 ô dùng chung.

**Required implementation:** Hủy placement không mất tiền; cấm chồng, ngoài đất, chặn điểm đứng

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Chắn điểm tiếp cận cuối rồi Cancel → không mất phí hay kẹt nhân vật.

**Acceptance criteria:** Mọi lỗi có overlay vị trí và lý do

**Counterfactual tests · CF-P04.04:** Chắn điểm tiếp cận cuối rồi Cancel → không mất phí hay kẹt nhân vật.

**Regression tests:** [BUILD-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2804)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P04.04 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p04-05"></a>

### P04.05 · Retail upgrade module

**Dependencies:** —; cần các cổng phase [P16](../P16/OVERVIEW.md).

**Source:** [SUPERMARKET_DESIGN](../../gameplay/SUPERMARKET_DESIGN.md) · **V2→V3:** updated — Thay giả định V2 không phù hợp với một plot khởi đầu, ba business stages, shared economy hoặc 72 ô; giữ ID để truy vết.

**Design intent:** Bảo đảm nâng Tier 2/3 giữ stock; gate tier 4 không bypass business expansion.

**Expected experience:** Dùng lợi nhuận mở Family Farm và lựa chọn giống/công trình trong 12 ô dùng chung.

**Required implementation:** Tier 2–3 trong Family Farm; tier 4 được mua trong transaction Grand Opening P17.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không giữ giả định một farm cố định hoặc cửa hàng một ô sau Grand Opening.
- Không làm sai phép đối chứng: Đủ tiền nhưng chưa Grand Opening → không nâng riêng tier 4; nâng tier 3 đầy kệ vẫn bảo toàn hàng.

**Acceptance criteria:** Nâng Tier 2/3 giữ stock; gate tier 4 không bypass business expansion.

**Counterfactual tests · CF-P04.05:** Đủ tiền nhưng chưa Grand Opening → không nâng riêng tier 4; nâng tier 3 đầy kệ vẫn bảo toàn hàng.

**Regression tests:** [INV-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2801)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P04.05 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p04-06"></a>

### P04.06 · Crop content, Plant handlers

**Dependencies:** [P04.03](TASKS.md#task-p04-03); cần các cổng phase [P16](../P16/OVERVIEW.md).

**Source:** [CONTENT_CATALOG](../../economy/CONTENT_CATALOG.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Thêm dữ liệu apple/wheat và cây lâu năm với yield/cost chính xác; wheat chỉ mở chơi sau `tut.restaurant` ở P07 để bảo vệ trải nghiệm của P04.

**Expected experience:** Dùng lợi nhuận mở Family Farm và lựa chọn giống/công trình trong 12 ô dùng chung.

**Required implementation:** Thêm dữ liệu apple/wheat và cây lâu năm với yield/cost chính xác; wheat chỉ mở chơi sau `tut.restaurant` ở P07

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Chưa có tut.restaurant → wheat chưa mở, apple tái vụ không clone cây.

**Acceptance criteria:** Apple ra lại quả; thay cây có xác nhận mất cây đang trồng; wheat không mở sớm sai điều kiện Test eligible odds, guaranteed discovery, gated Secret, supply-only offers and zero Planter spending at the relevant gate.

**Counterfactual tests · CF-P04.06:** Chưa có tut.restaurant → wheat chưa mở, apple tái vụ không clone cây.

**Regression tests:** [FARM-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2807) · [CHEST-03](../../testing/V3_TEST_CASES.md#L113)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P04.06 và ca hồi quy.
- CHEST-03 — record actual state and observed results for implemented scope. Keep later integration open.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p04-07"></a>

### P04.07 · SeedChestsPanel and supply counter

**Dependencies:** [P04.06](TASKS.md#task-p04-06); cần các cổng phase [P16](../P16/OVERVIEW.md).

**Source:** [SEED_CHESTS](../../gameplay/SEED_CHESTS.md) · **V2→V3:** updated — D311-A/B replaces obsolete seed or layout semantics. Retain the ID and unrelated checks.

**Design intent:** Exact odds and prices, durable debit, ten rolls, saved cursor and automatic level jumps before reveal. No direct seed sale.

**Expected experience:** Dùng lợi nhuận mở Family Farm và lựa chọn giống/công trình trong 12 ô dùng chung.

**Required implementation:** Implement OpenSeedChest 1/10, discovery, ordered results, rare reveal, Skip, accessibility and a supply-only 300 s rotation.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Race two tabs, reload after commit before reveal, retry and skip twice. Recover exactly one order. Reject stale supply quotes and prevent quota refill across rollback.

**Acceptance criteria:** Exact odds and prices, durable debit, ten rolls, saved cursor and automatic level jumps before reveal. No direct seed sale. Fence the writer, replay a batch and compare ordered IDs, costs, level crossings, RNG cursor and pending reveals after faults. Test eligible odds, guaranteed discovery, gated Secret, supply-only offers and zero Planter spending at the relevant gate. Inspect rare reveal and ordered result text. Skip, mute, turn on reduced motion and compare receipt identity.

**Counterfactual tests · CF-P04.07:** Race two tabs, reload after commit before reveal, retry and skip twice. Recover exactly one order. Reject stale supply quotes and prevent quota refill across rollback.

**Regression tests:** [CMD-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2797) · [§11.6](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2884) · [CHEST-02](../../testing/V3_TEST_CASES.md#L112) · [CHEST-03](../../testing/V3_TEST_CASES.md#L113) · [CHEST-04](../../testing/V3_TEST_CASES.md#L114)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P04.07 và ca hồi quy.
- Screenshot thật đã mở và nhận xét ở cửa sổ desktop rộng và thu gọn, kiểm chữ tiếng Anh và focus khi có UI; animation cần quan sát chuyển động, không chỉ ảnh tĩnh.
- CHEST-02 — record actual state and observed results for implemented scope. Keep later integration open.
- CHEST-03 — record actual state and observed results for implemented scope. Keep later integration open.
- CHEST-04 — record actual state and observed results for implemented scope. Keep later integration open.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p04-08"></a>

### P04.08 · `marketDemand.ts`

**Dependencies:** —; cần các cổng phase [P16](../P16/OVERVIEW.md).

**Source:** [RETAIL](../../gameplay/RETAIL.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Market Demand cùng epoch 5 phút, giá hiện hành và biên lai breakdown để bảo vệ trải nghiệm của P04.

**Expected experience:** Dùng lợi nhuận mở Family Farm và lựa chọn giống/công trình trong 12 ô dùng chung.

**Required implementation:** Market Demand cùng epoch 5 phút, giá hiện hành và biên lai breakdown

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Đổi kỳ giữa hai sale → receipt cũ giữ giá, món sau theo kỳ mới.

**Acceptance criteria:** Chỉ áp giá khi sale; không cộng vào export tương lai

**Counterfactual tests · CF-P04.08:** Đổi kỳ giữa hai sale → receipt cũ giữ giá, món sau theo kỳ mới.

**Regression tests:** [SHOP-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2813)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P04.08 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p04-09"></a>

### P04.09 · StorePanel

**Dependencies:** [P04.05](TASKS.md#task-p04-05); cần các cổng phase [P16](../P16/OVERVIEW.md).

**Source:** [SCREEN_SPECIFICATIONS](../../design/SCREEN_SPECIFICATIONS.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Kệ ưu tiên SKU, tình trạng trống/ít/vừa/đầy, restock theo available để bảo vệ trải nghiệm của P04.

**Expected experience:** Dùng lợi nhuận mở Family Farm và lựa chọn giống/công trình trong 12 ô dùng chung.

**Required implementation:** Kệ ưu tiên SKU, tình trạng trống/ít/vừa/đầy, restock theo available

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Chỉ còn hàng reserved → restock không rút nguyên liệu.

**Acceptance criteria:** Đồ khóa/giữ trước không xuất hiện là hàng rảnh

**Counterfactual tests · CF-P04.09:** Chỉ còn hàng reserved → restock không rút nguyên liệu.

**Regression tests:** [INV-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2802)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P04.09 và ca hồi quy.
- Screenshot thật đã mở và nhận xét ở cửa sổ desktop rộng và thu gọn, kiểm chữ tiếng Anh và focus khi có UI; animation cần quan sát chuyển động, không chỉ ảnh tĩnh.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p04-10"></a>

### P04.10 · Inventory selectors

**Dependencies:** —; cần các cổng phase [P16](../P16/OVERVIEW.md).

**Source:** [INVENTORY](../../gameplay/INVENTORY.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Warehouse capacity 400 và đường nâng; phân actual/used/free/blocked để bảo vệ trải nghiệm của P04.

**Expected experience:** Dùng lợi nhuận mở Family Farm và lựa chọn giống/công trình trong 12 ô dùng chung.

**Required implementation:** Warehouse capacity 400 và đường nâng; phân actual/used/free/blocked

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Kho 400/400 rồi giải phóng chỗ → giữ và nhận output đúng một lần.

**Acceptance criteria:** Đầy kho giữ sản phẩm tại nguồn đúng quy tắc

**Counterfactual tests · CF-P04.10:** Kho 400/400 rồi giải phóng chỗ → giữ và nhận output đúng một lần.

**Regression tests:** [INV-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2803)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P04.10 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p04-11"></a>

### P04.11 · Objective selector

**Dependencies:** [P04.02](TASKS.md#task-p04-02) · [P04.05](TASKS.md#task-p04-05); cần các cổng phase [P16](../P16/OVERVIEW.md).

**Source:** [SCREEN_SPECIFICATIONS](../../design/SCREEN_SPECIFICATIONS.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Chỉ báo đất/nâng cấp tiếp theo theo khả năng thật để bảo vệ trải nghiệm của P04.

**Expected experience:** Dùng lợi nhuận mở Family Farm và lựa chọn giống/công trình trong 12 ô dùng chung.

**Required implementation:** Chỉ báo đất/nâng cấp tiếp theo theo khả năng thật

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Trừ tiền khả dụng bằng giao dịch khác → gợi ý mua cập nhật ngay.

**Acceptance criteria:** Không gợi ý mua bằng tiền đang giữ cho giao dịch khác

**Counterfactual tests · CF-P04.11:** Trừ tiền khả dụng bằng giao dịch khác → gợi ý mua cập nhật ngay.

**Regression tests:** [UI-08](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2956)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P04.11 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p04-12"></a>

### P04.12 · Migrations

**Dependencies:** [P04.03](TASKS.md#task-p04-03) · [P04.05](TASKS.md#task-p04-05) · [P04.07](TASKS.md#task-p04-07) · [P04.10](TASKS.md#task-p04-10); cần các cổng phase [P16](../P16/OVERVIEW.md).

**Source:** [SAVE_SYSTEM](../../architecture/SAVE_SYSTEM.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Save migration nếu schema mở rộng, fixture từ P03 để bảo vệ trải nghiệm của P04.

**Expected experience:** Dùng lợi nhuận mở Family Farm và lựa chọn giống/công trình trong 12 ô dùng chung.

**Required implementation:** Save migration nếu schema mở rộng, fixture từ P03

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Mở lại fixture P03 với kệ dở → giữ ownership, tier và đất.

**Acceptance criteria:** Save cũ giữ đúng hàng/quầy/đất Preserve the free starter and 3.0.0 imports. Replant at zero, snapshot work and keep mastery independent. Fence the writer, replay a batch and compare ordered IDs, costs, level crossings, RNG cursor and pending reveals after faults.

**Counterfactual tests · CF-P04.12:** Mở lại fixture P03 với kệ dở → giữ ownership, tier và đất.

**Regression tests:** [SAVE-06](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2876) · [CHEST-01](../../testing/V3_TEST_CASES.md#L111) · [CHEST-02](../../testing/V3_TEST_CASES.md#L112)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P04.12 và ca hồi quy.
- CHEST-01 — record actual state and observed results for implemented scope. Keep later integration open.
- CHEST-02 — record actual state and observed results for implemented scope. Keep later integration open.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.
