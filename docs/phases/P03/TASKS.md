# P03 · Task contracts V3

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.1](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

Mọi thẻ có chín trường chất lượng bắt buộc. Source of truth là [v3-model.json](../../../tools/validation/v3-model.json). Không sửa trang sinh bằng tay hoặc thay acceptance để hợp thức hóa implementation.

<a id="task-p03-01"></a>

### P03.01 · `src/content/crops.ts`, `stores.ts`

**Dependencies:** —; cần các cổng phase [P01](../P01/OVERVIEW.md) · [P02](../P02/OVERVIEW.md).

**Source:** [WEB_BALANCE_V3](../../economy/WEB_BALANCE_V3.md) · **V2→V3:** updated — Thay giả định V2 không phù hợp với một plot khởi đầu, ba business stages, shared economy hoặc 72 ô; giữ ID để truy vết.

**Design intent:** Bảo đảm 4 carrot/15s, giá cơ sở 40 và gieo lại miễn phí theo 3.1.1; mọi con số giữ version và kiểm được bằng ledger.

**Expected experience:** Tự gieo, thu, bày hàng và nhìn khách thanh toán từ sản phẩm có thật.

**Required implementation:** Config carrot/seed/Tier1 và validator lấy WEB_BALANCE_V3, không giữ DEFAULT_V2 như nguồn thẩm quyền. Map stable carrot, seed and store IDs to English display labels.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không giữ giả định một farm cố định hoặc cửa hàng một ô sau Grand Opening.
- Không làm sai phép đối chứng: Đặt duration bằng 0 trong fixture → validator bắt đúng carrot.

**Acceptance criteria:** 4 carrot/15s, giá cơ sở 40 và gieo lại miễn phí theo 3.1.1; mọi con số giữ version và kiểm được bằng ledger. No raw IDs or missing English names in the first catalog. Preserve the free starter and 3.0.0 imports. Replant at zero, snapshot work and keep mastery independent.

**Counterfactual tests · CF-P03.01:** Đặt duration bằng 0 trong fixture → validator bắt đúng carrot.

**Regression tests:** [§11.6](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2884) · [COPY-EN-02](../../testing/V3_TEST_CASES.md#L98) · [CHEST-01](../../testing/V3_TEST_CASES.md#L111)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P03.01 và ca hồi quy.
- Record COPY-EN-02 on the applicable surfaces, including locale, desktop viewport, expected labels and actual results.
- CHEST-01 — record actual state and observed results for implemented scope. Keep later integration open.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p03-02"></a>

### P03.02 · `src/sim/farming/`

**Dependencies:** [P03.01](TASKS.md#task-p03-01); cần các cổng phase [P01](../P01/OVERVIEW.md) · [P02](../P02/OVERVIEW.md).

**Source:** [FARMING](../../gameplay/FARMING.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Field state Empty/Growing/Ready/Blocked và cycleId để bảo vệ trải nghiệm của P03.

**Expected experience:** Tự gieo, thu, bày hàng và nhìn khách thanh toán từ sản phẩm có thật.

**Required implementation:** Field state Empty/Growing/Ready/Blocked và cycleId

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Yêu cầu đổi giống khi Growing rồi hủy xác nhận → giữ cycleId và snapshot. Xác nhận hủy vụ thì mất tiến độ vụ, không yield/XP.

**Acceptance criteria:** Không đổi giống giữa vụ để nhận lãi kép Preserve the free starter and 3.0.0 imports. Replant at zero, snapshot work and keep mastery independent.

**Counterfactual tests · CF-P03.02:** Yêu cầu đổi giống khi Growing rồi hủy xác nhận → giữ cycleId và snapshot. Xác nhận hủy vụ thì mất tiến độ vụ, không yield/XP.

**Regression tests:** [FARM-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2807) · [CHEST-01](../../testing/V3_TEST_CASES.md#L111)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P03.02 và ca hồi quy.
- CHEST-01 — record actual state and observed results for implemented scope. Keep later integration open.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p03-03"></a>

### P03.03 · `Plant` handler

**Dependencies:** [P03.02](TASKS.md#task-p03-02); cần các cổng phase [P01](../P01/OVERVIEW.md) · [P02](../P02/OVERVIEW.md).

**Source:** [FARMING](../../gameplay/FARMING.md) · **V2→V3:** updated — D311-A/B replaces obsolete seed or layout semantics. Retain the ID and unrelated checks.

**Design intent:** Replant at zero, never debit, never create two cycles.

**Expected experience:** Tự gieo, thu, bày hàng và nhìn khách thanh toán từ sản phẩm có thật.

**Required implementation:** Plant with permanent eligible seed rights, snapshot seed level independently of mastery.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Spam Plant, replay after reload and try an unavailable type. No second cycle, charge or unlock.

**Acceptance criteria:** Replant at zero, never debit, never create two cycles. Preserve the free starter and 3.0.0 imports. Replant at zero, snapshot work and keep mastery independent.

**Counterfactual tests · CF-P03.03:** Spam Plant, replay after reload and try an unavailable type. No second cycle, charge or unlock.

**Regression tests:** [CMD-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2796) · [CHEST-01](../../testing/V3_TEST_CASES.md#L111)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P03.03 và ca hồi quy.
- CHEST-01 — record actual state and observed results for implemented scope. Keep later integration open.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p03-04"></a>

### P03.04 · Growth scheduler

**Dependencies:** [P03.03](TASKS.md#task-p03-03); cần các cổng phase [P01](../P01/OVERVIEW.md) · [P02](../P02/OVERVIEW.md).

**Source:** [SIMULATION](../../architecture/SIMULATION.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Advance growth, preview thời gian, Ready; đi/zoom không thay đồng hồ để bảo vệ trải nghiệm của P03.

**Expected experience:** Tự gieo, thu, bày hàng và nhìn khách thanh toán từ sản phẩm có thật.

**Required implementation:** Advance growth, preview thời gian, Ready; đi/zoom không thay đồng hồ

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: So 14.999 ms và 15.000 ms khi không buff ở ba FPS → đúng một biên chín.

**Acceptance criteria:** 15 s theo simulation, không theo số frame

**Counterfactual tests · CF-P03.04:** So 14.999 ms và 15.000 ms khi không buff ở ba FPS → đúng một biên chín.

**Regression tests:** [SIM-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2793)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P03.04 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p03-05"></a>

### P03.05 · `Harvest` handler

**Dependencies:** [P03.04](TASKS.md#task-p03-04); cần các cổng phase [P01](../P01/OVERVIEW.md) · [P02](../P02/OVERVIEW.md).

**Source:** [INVENTORY](../../gameplay/INVENTORY.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Harvest đưa lô vào luồng inventory, kiểm tra cycleId/capacity để bảo vệ trải nghiệm của P03.

**Expected experience:** Tự gieo, thu, bày hàng và nhìn khách thanh toán từ sản phẩm có thật.

**Required implementation:** Harvest đưa lô vào luồng inventory, kiểm tra cycleId/capacity

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Thu khi kho chật, tắt animation và thử lại → sản phẩm còn tại nguồn hoặc đúng một lô.

**Acceptance criteria:** Thu chưa chín bị từ chối; thu lặp không sinh thêm

**Counterfactual tests · CF-P03.05:** Thu khi kho chật, tắt animation và thử lại → sản phẩm còn tại nguồn hoặc đúng một lô.

**Regression tests:** [FARM-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2807) · [INV-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2801)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P03.05 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p03-06"></a>

### P03.06 · `InventoryPanel`, `StockShelf`

**Dependencies:** [P03.05](TASKS.md#task-p03-05); cần các cổng phase [P01](../P01/OVERVIEW.md) · [P02](../P02/OVERVIEW.md).

**Source:** [INVENTORY](../../gameplay/INVENTORY.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Kho phổ thông, số lượng available, nút StockShelf toàn lô/nhập số để bảo vệ trải nghiệm của P03.

**Expected experience:** Tự gieo, thu, bày hàng và nhìn khách thanh toán từ sản phẩm có thật.

**Required implementation:** Kho phổ thông, số lượng available, nút StockShelf toàn lô/nhập số

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Stock vượt available một món → không âm kho, không tăng tiền.

**Acceptance criteria:** Kho giảm đúng bằng kệ tăng, không cộng tiền

**Counterfactual tests · CF-P03.06:** Stock vượt available một món → không âm kho, không tăng tiền.

**Regression tests:** [INV-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2801)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P03.06 và ca hồi quy.
- Screenshot thật đã mở và nhận xét ở cửa sổ desktop rộng và thu gọn, kiểm chữ tiếng Anh và focus khi có UI; animation cần quan sát chuyển động, không chỉ ảnh tĩnh.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p03-07"></a>

### P03.07 · `src/sim/retail/`

**Dependencies:** [P03.06](TASKS.md#task-p03-06); cần các cổng phase [P01](../P01/OVERVIEW.md) · [P02](../P02/OVERVIEW.md).

**Source:** [CUSTOMERS](../../gameplay/CUSTOMERS.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Retail service rate 1/5 s, cap 10, remainder và giá giao dịch để bảo vệ trải nghiệm của P03.

**Expected experience:** Tự gieo, thu, bày hàng và nhìn khách thanh toán từ sản phẩm có thật.

**Required implementation:** Retail service rate 1/5 s, cap 10, remainder và giá giao dịch

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Để kệ rỗng qua nhiều lượt rồi nạp 4 → không tích lượt bán khống, tối đa 160 ở giá gốc.

**Acceptance criteria:** 4 món bán hết trả 160; kệ 0 thì doanh thu 0

**Counterfactual tests · CF-P03.07:** Để kệ rỗng qua nhiều lượt rồi nạp 4 → không tích lượt bán khống, tối đa 160 ở giá gốc.

**Regression tests:** [SHOP-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2813) · [INV-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2801)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P03.07 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p03-08"></a>

### P03.08 · `src/view/customers/`

**Dependencies:** [P03.07](TASKS.md#task-p03-07); cần các cổng phase [P01](../P01/OVERVIEW.md) · [P02](../P02/OVERVIEW.md).

**Source:** [RETAIL](../../gameplay/RETAIL.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện NPC vào/chọn/chờ/rời, giỏ hiển thị theo sự kiện sale đã commit để bảo vệ trải nghiệm của P03.

**Expected experience:** Tự gieo, thu, bày hàng và nhìn khách thanh toán từ sản phẩm có thật.

**Required implementation:** NPC vào/chọn/chờ/rời, giỏ hiển thị theo sự kiện sale đã commit

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Tắt NPC hoặc đổi pool 8→16 → tổng món bán, tồn và tiền như nhau, giỏ phải khớp khi bật.

**Acceptance criteria:** Tắt NPC vẫn ra cùng doanh thu; NPC không gọi cộng tiền

**Counterfactual tests · CF-P03.08:** Tắt NPC hoặc đổi pool 8→16 → tổng món bán, tồn và tiền như nhau, giỏ phải khớp khi bật.

**Regression tests:** [SHOP-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2814)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P03.08 và ca hồi quy.
- Screenshot thật đã mở và nhận xét ở cửa sổ desktop rộng và thu gọn, kiểm chữ tiếng Anh và focus khi có UI; animation cần quan sát chuyển động, không chỉ ảnh tĩnh.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p03-09"></a>

### P03.09 · `src/sim/tutorial/`, selectors

**Dependencies:** [P03.07](TASKS.md#task-p03-07); cần các cổng phase [P01](../P01/OVERVIEW.md) · [P02](../P02/OVERVIEW.md).

**Source:** [WORLD_PROGRESSION](../../gameplay/WORLD_PROGRESSION.md) · **V2→V3:** updated — Thay giả định V2 không phù hợp với một plot khởi đầu, ba business stages, shared economy hoặc 72 ô; giữ ID để truy vết.

**Design intent:** Bảo đảm plot mới có giá theo V3; không giữ plot 3 như lần mua đất đầu.

**Expected experience:** Tự gieo, thu, bày hàng và nhìn khách thanh toán từ sản phẩm có thật.

**Required implementation:** Lần bán đầu, lifetime stats và mục tiêu mua plot 2; mục tiêu kinh doanh dựa trên action/event. Write English first-sale instructions.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không giữ giả định một farm cố định hoặc cửa hàng một ô sau Grand Opening.
- Không làm sai phép đối chứng: Chờ lâu mà chưa bán → mục tiêu sale chưa hoàn thành.

**Acceptance criteria:** Plot mới có giá theo V3; không giữ plot 3 như lần mua đất đầu. English prompts track the real sale receipt. Preserve the free starter and 3.0.0 imports. Replant at zero, snapshot work and keep mastery independent.

**Counterfactual tests · CF-P03.09:** Chờ lâu mà chưa bán → mục tiêu sale chưa hoàn thành.

**Regression tests:** [WEB-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2946) · [COPY-EN-02](../../testing/V3_TEST_CASES.md#L98) · [CHEST-01](../../testing/V3_TEST_CASES.md#L111)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P03.09 và ca hồi quy.
- Record COPY-EN-02 on the applicable surfaces, including locale, desktop viewport, expected labels and actual results.
- CHEST-01 — record actual state and observed results for implemented scope. Keep later integration open.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p03-10"></a>

### P03.10 · Starter recovery selector

**Dependencies:** [P03.05](TASKS.md#task-p03-05) · [P03.07](TASKS.md#task-p03-07); cần các cổng phase [P01](../P01/OVERVIEW.md) · [P02](../P02/OVERVIEW.md).

**Source:** [ONBOARDING](../../gameplay/ONBOARDING.md) · **V2→V3:** updated — D311-A/B replaces obsolete seed or layout semantics. Retain the ID and unrelated checks.

**Design intent:** Empty wallets can restart without farming rewards or bypassing storage.

**Expected experience:** Tự gieo, thu, bày hàng và nhìn khách thanh toán từ sản phẩm có thật.

**Required implementation:** Replace insolvency grants with permanent starter recovery, unblock pending stock and guide free planting.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Hide stock, cancel and reload at zero. Never award a second chest. Pending output still blocks Plant.

**Acceptance criteria:** Empty wallets can restart without farming rewards or bypassing storage. Preserve the free starter and 3.0.0 imports. Replant at zero, snapshot work and keep mastery independent.

**Counterfactual tests · CF-P03.10:** Hide stock, cancel and reload at zero. Never award a second chest. Pending output still blocks Plant.

**Regression tests:** [WEB-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2946) · [CHEST-01](../../testing/V3_TEST_CASES.md#L111)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P03.10 và ca hồi quy.
- CHEST-01 — record actual state and observed results for implemented scope. Keep later integration open.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p03-11"></a>

### P03.11 · Sprite state, UI

**Dependencies:** [P03.05](TASKS.md#task-p03-05) · [P03.07](TASKS.md#task-p03-07); cần các cổng phase [P01](../P01/OVERVIEW.md) · [P02](../P02/OVERVIEW.md).

**Source:** [ANIMATION](../../design/ANIMATION.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Thêm animation tối thiểu gieo/lớn/chín/thu, kệ và sale feedback để bảo vệ trải nghiệm của P03.

**Expected experience:** Tự gieo, thu, bày hàng và nhìn khách thanh toán từ sản phẩm có thật.

**Required implementation:** Thêm animation tối thiểu gieo/lớn/chín/thu, kệ và sale feedback

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Bỏ frame thu cuối → kho vẫn nhận đúng một lô, kệ đọc được.

**Acceptance criteria:** Chín/trống/dang bán dễ đọc khi thu gọn cửa sổ PC

**Counterfactual tests · CF-P03.11:** Bỏ frame thu cuối → kho vẫn nhận đúng một lô, kệ đọc được.

**Regression tests:** [UI-07](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2955)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P03.11 và ca hồi quy.
- Screenshot thật đã mở và nhận xét ở cửa sổ desktop rộng và thu gọn, kiểm chữ tiếng Anh và focus khi có UI; animation cần quan sát chuyển động, không chỉ ảnh tĩnh.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p03-12"></a>

### P03.12 · Save fixtures/E2E

**Dependencies:** [P03.07](TASKS.md#task-p03-07) · [P03.09](TASKS.md#task-p03-09) · [P03.10](TASKS.md#task-p03-10); cần các cổng phase [P01](../P01/OVERVIEW.md) · [P02](../P02/OVERVIEW.md).

**Source:** [SAVE_SYSTEM](../../architecture/SAVE_SYSTEM.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Reload ở từng bước và kiểm tra state tiền/kho/kệ/dấu quà để bảo vệ trải nghiệm của P03.

**Expected experience:** Tự gieo, thu, bày hàng và nhìn khách thanh toán từ sản phẩm có thật.

**Required implementation:** Reload ở từng bước và kiểm tra state tiền/kho/kệ/dấu quà

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Reload từng bước khi còn 3 món trên kệ → không cấp lại rương hoặc trả lại món đã bán.

**Acceptance criteria:** Không nhân hàng còn trên kệ, không mở lại starter chest Preserve the free starter and 3.0.0 imports. Replant at zero, snapshot work and keep mastery independent.

**Counterfactual tests · CF-P03.12:** Reload từng bước khi còn 3 món trên kệ → không cấp lại rương hoặc trả lại món đã bán.

**Regression tests:** [WEB-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2946) · [SAVE-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2873) · [CHEST-01](../../testing/V3_TEST_CASES.md#L111)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P03.12 và ca hồi quy.
- CHEST-01 — record actual state and observed results for implemented scope. Keep later integration open.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p03-13"></a>

### P03.13 · HTML entries, deploy

**Dependencies:** [P03.08](TASKS.md#task-p03-08) · [P03.11](TASKS.md#task-p03-11) · [P03.12](TASKS.md#task-p03-12); cần các cổng phase [P01](../P01/OVERVIEW.md) · [P02](../P02/OVERVIEW.md).

**Source:** [SAVE_SYSTEM](../../architecture/SAVE_SYSTEM.md) · **V2→V3:** split — P03.13 now prepares and verifies the promotion artifact; the actual reviewed root cutover moves to P16.12 to avoid publishing before the visual-slice gate.

**Design intent:** Preserve a safe release path while requiring visual quality evidence before the new game replaces the root demo.

**Expected experience:** Tự gieo, thu, bày hàng và nhìn khách thanh toán từ sản phẩm có thật.

**Required implementation:** Prepare the root-promotion artifact, keep the demo reference path and separate preview/release databases. Verify the preview build; actual root cutover waits for the accepted P16 visual slice.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Đã có save preview → root tách hồ sơ, nhập theo xác nhận mới đổi dữ liệu.

**Acceptance criteria:** The promotion artifact and rollback path are ready, preview is verified and no root cutover bypasses P16.12.

**Counterfactual tests · CF-P03.13:** Đã có save preview → root tách hồ sơ, nhập theo xác nhận mới đổi dữ liệu.

**Regression tests:** [WEB-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2945) · [WEB-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2946)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P03.13 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.

**Publication evidence scope:** preview; this is an implementation-phase gate, not authorization to deploy during this documentation revision.
