# P07 · Task contracts V3

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.1](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

Mọi thẻ có chín trường chất lượng bắt buộc. Source of truth là [v3-model.json](../../../tools/validation/v3-model.json). Không sửa trang sinh bằng tay hoặc thay acceptance để hợp thức hóa implementation.

<a id="task-p07-01"></a>

### P07.01 · Tutorial order handler

**Dependencies:** —; cần các cổng phase [P06](../P06/OVERVIEW.md).

**Source:** [CUSTOMERS](../../gameplay/CUSTOMERS.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Đơn nhà hàng 8 carrot riêng tutorial, không yêu cầu mở Export để bảo vệ trải nghiệm của P07.

**Expected experience:** Chuỗi nông sản–chăn nuôi–chế biến tự chạy có điểm nghẽn và cách sửa rõ ràng.

**Required implementation:** Đơn nhà hàng 8 carrot riêng tutorial, không yêu cầu mở Export

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Giao 7 rồi đủ 8 carrot trước khi có Export → chỉ đủ 8 mới nhận kit một lần.

**Acceptance criteria:** Hoàn thành nhận chicken kit đúng một lần

**Counterfactual tests · CF-P07.01:** Giao 7 rồi đủ 8 carrot trước khi có Export → chỉ đủ 8 mới nhận kit một lần.

**Regression tests:** [INV-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2801)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P07.01 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p07-02"></a>

### P07.02 · `src/sim/animals/`

**Dependencies:** [P07.01](TASKS.md#task-p07-01); cần các cổng phase [P06](../P06/OVERVIEW.md).

**Source:** [ANIMAL_FARM_DESIGN](../../gameplay/ANIMAL_FARM_DESIGN.md) · **V2→V3:** updated — Thay giả định V2 không phù hợp với một plot khởi đầu, ba business stages, shared economy hoặc 72 ô; giữ ID để truy vết.

**Design intent:** Bảo đảm không chết offline, không sản xuất khi thiếu feed; mọi hiệu ứng định lượng theo V3.

**Expected experience:** Chuỗi nông sản–chăn nuôi–chế biến tự chạy có điểm nghẽn và cách sửa rõ ràng.

**Required implementation:** Chicken/cow/bee: feed/work/buffer/level; thêm happiness và habitat/feed policy có quyết định thực, không breeding 1.0.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không giữ giả định một farm cố định hoặc cửa hàng một ô sau Grand Opening.
- Không làm sai phép đối chứng: Cắt feed giữa hai chu kỳ rồi thêm lại → không chết hoặc sản xuất miễn phí.

**Acceptance criteria:** Không chết offline, không sản xuất khi thiếu feed; mọi hiệu ứng định lượng theo V3.

**Counterfactual tests · CF-P07.02:** Cắt feed giữa hai chu kỳ rồi thêm lại → không chết hoặc sản xuất miễn phí.

**Regression tests:** [SIM-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2794)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P07.02 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p07-03"></a>

### P07.03 · AnimalShopPanel

**Dependencies:** [P07.02](TASKS.md#task-p07-02); cần các cổng phase [P06](../P06/OVERVIEW.md).

**Source:** [ANIMALS](../../gameplay/ANIMALS.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Animal Shop, starter feed và cách mua lại thức ăn để bảo vệ trải nghiệm của P07.

**Expected experience:** Chuỗi nông sản–chăn nuôi–chế biến tự chạy có điểm nghẽn và cách sửa rõ ràng.

**Required implementation:** Animal Shop, starter feed và cách mua lại thức ăn

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Dùng hết starter feed → còn đường mua lại, không tự cấp bộ mới.

**Acceptance criteria:** Không bị kẹt vĩnh viễn vì hết thức ăn

**Counterfactual tests · CF-P07.03:** Dùng hết starter feed → còn đường mua lại, không tự cấp bộ mới.

**Regression tests:** [UI-08](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2956)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P07.03 và ca hồi quy.
- Screenshot thật đã mở và nhận xét ở cửa sổ desktop rộng và thu gọn, kiểm chữ tiếng Anh và focus khi có UI; animation cần quan sát chuyển động, không chỉ ảnh tĩnh.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p07-04"></a>

### P07.04 · `src/content/recipes.ts`, `src/sim/factory/`

**Dependencies:** [P16.06](../P16/TASKS.md#task-p16-06); cần các cổng phase [P06](../P06/OVERVIEW.md).

**Source:** [PROCESSING](../../gameplay/PROCESSING.md) · **V2→V3:** split — Juicer primitive và pending contract chuyển sớm sangP 16.06 để slice có production thật;P07.04 hoàn thiện Bakery/CheeseMaker vàbatch.

**Design intent:** Thực hiện Juicer/Bakery/CheeseMaker, recipes và batch size để bảo vệ trải nghiệm của P07.

**Expected experience:** Chuỗi nông sản–chăn nuôi–chế biến tự chạy có điểm nghẽn và cách sửa rõ ràng.

**Required implementation:** Juicer/Bakery/CheeseMaker, recipes và batch size

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Đổi recipe giữa mẻ và dời máy → 3 táo đã trừ chỉ ra 1 juice.

**Acceptance criteria:** Từng input trừ một lần lúc start; output một lần khi complete

**Counterfactual tests · CF-P07.04:** Đổi recipe giữa mẻ và dời máy → 3 táo đã trừ chỉ ra 1 juice.

**Regression tests:** [MACH-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2815) · [MACH-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2816)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P07.04 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p07-05"></a>

### P07.05 · Allocation module

**Dependencies:** [P07.04](TASKS.md#task-p07-04); cần các cổng phase [P06](../P06/OVERVIEW.md).

**Source:** [INVENTORY](../../gameplay/INVENTORY.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Inventory reservations cho mẻ configured, tồn tối thiểu và competing consumers để bảo vệ trải nghiệm của P07.

**Expected experience:** Chuỗi nông sản–chăn nuôi–chế biến tự chạy có điểm nghẽn và cách sửa rõ ràng.

**Required implementation:** Inventory reservations cho mẻ configured, tồn tối thiểu và competing consumers

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Hai máy cùng đòi 3 táo cuối → chỉ một máy nhận đủ nguyên liệu.

**Acceptance criteria:** Hai máy không dùng cùng 3 táo

**Counterfactual tests · CF-P07.05:** Hai máy cùng đòi 3 táo cuối → chỉ một máy nhận đủ nguyên liệu.

**Regression tests:** [INV-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2801)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P07.05 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p07-06"></a>

### P07.06 · Factory completion

**Dependencies:** [P07.04](TASKS.md#task-p07-04) · [P07.05](TASKS.md#task-p07-05); cần các cổng phase [P06](../P06/OVERVIEW.md).

**Source:** [PROCESSING](../../gameplay/PROCESSING.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Pending output giữ tại máy khi kho đầy; nhận khi có chỗ để bảo vệ trải nghiệm của P07.

**Expected experience:** Chuỗi nông sản–chăn nuôi–chế biến tự chạy có điểm nghẽn và cách sửa rõ ràng.

**Required implementation:** Pending output giữ tại máy khi kho đầy; nhận khi có chỗ

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Kho đầy lúc máy xong, reload rồi giải phóng 1 chỗ → nhận đúng một juice.

**Acceptance criteria:** Di chuyển/reload không chạy lại hoặc mất mẻ

**Counterfactual tests · CF-P07.06:** Kho đầy lúc máy xong, reload rồi giải phóng 1 chỗ → nhận đúng một juice.

**Regression tests:** [INV-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2803) · [MACH-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2815)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P07.06 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p07-07"></a>

### P07.07 · `src/sim/automation/`

**Dependencies:** —; cần các cổng phase [P06](../P06/OVERVIEW.md).

**Source:** [AUTOMATION](../../gameplay/AUTOMATION.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Sprinkler và watering modifiers đúng domain, không rút duration về 0 để bảo vệ trải nghiệm của P07.

**Expected experience:** Chuỗi nông sản–chăn nuôi–chế biến tự chạy có điểm nghẽn và cách sửa rõ ràng.

**Required implementation:** Sprinkler và watering modifiers đúng domain, không rút duration về 0

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Tắt giữa vụ rồi bật lại → không hồi tố hoặc tạo duration 0.

**Acceptance criteria:** Bật/tắt không hồi tố sản lượng

**Counterfactual tests · CF-P07.07:** Tắt giữa vụ rồi bật lại → không hồi tố hoặc tạo duration 0.

**Regression tests:** [SIM-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2794)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P07.07 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p07-08"></a>

### P07.08 · Planter policy

**Dependencies:** [P07.07](TASKS.md#task-p07-07); cần các cổng phase [P06](../P06/OVERVIEW.md).

**Source:** [AUTOMATION](../../gameplay/AUTOMATION.md) · **V2→V3:** updated — D311-A/B replaces obsolete seed or layout semantics. Retain the ID and unrelated checks.

**Design intent:** Replant at zero without any purchase or implicit crop substitution. Keep feed budget separate.

**Expected experience:** Chuỗi nông sản–chăn nuôi–chế biến tự chạy có điểm nghẽn và cách sửa rõ ràng.

**Required implementation:** Auto Planter uses the selected eligible permanent right and the same Plant snapshot.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Lock selected type or fill output. No fallback, spending, chest roll or progress. Unlock and retry.

**Acceptance criteria:** Replant at zero without any purchase or implicit crop substitution. Keep feed budget separate. Test eligible odds, guaranteed discovery, gated Secret, supply-only offers and zero Planter spending at the relevant gate.

**Counterfactual tests · CF-P07.08:** Lock selected type or fill output. No fallback, spending, chest roll or progress. Unlock and retry.

**Regression tests:** [OFF-05](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2865) · [CHEST-03](../../testing/V3_TEST_CASES.md#L113)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P07.08 và ca hồi quy.
- CHEST-03 — record actual state and observed results for implemented scope. Keep later integration open.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p07-09"></a>

### P07.09 · Harvester policy

**Dependencies:** [P07.05](TASKS.md#task-p07-05); cần các cổng phase [P06](../P06/OVERVIEW.md).

**Source:** [FARMING](../../gameplay/FARMING.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Harvester theo cycleId, dừng khi không route được hàng để bảo vệ trải nghiệm của P07.

**Expected experience:** Chuỗi nông sản–chăn nuôi–chế biến tự chạy có điểm nghẽn và cách sửa rõ ràng.

**Required implementation:** Harvester theo cycleId, dừng khi không route được hàng

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Thu tay trùng deadline auto → một cycleId chỉ ra một lần hàng.

**Acceptance criteria:** Manual và auto cùng thời điểm chỉ thu một lần

**Counterfactual tests · CF-P07.09:** Thu tay trùng deadline auto → một cycleId chỉ ra một lần hàng.

**Regression tests:** [FARM-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2807)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P07.09 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p07-10"></a>

### P07.10 · Stocker policy

**Dependencies:** [P07.05](TASKS.md#task-p07-05); cần các cổng phase [P06](../P06/OVERVIEW.md).

**Source:** [INVENTORY](../../gameplay/INVENTORY.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện AutoStocker theo SKU priority và lượng có thể lấy để bảo vệ trải nghiệm của P07.

**Expected experience:** Chuỗi nông sản–chăn nuôi–chế biến tự chạy có điểm nghẽn và cách sửa rõ ràng.

**Required implementation:** AutoStocker theo SKU priority và lượng có thể lấy

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Chỉ còn 3 táo giữ cho máy và mẫu khóa → kệ trống, máy vẫn có quyền dùng phần giữ.

**Acceptance criteria:** Không lấy input reserved, specimen locked, order escrow

**Counterfactual tests · CF-P07.10:** Chỉ còn 3 táo giữ cho máy và mẫu khóa → kệ trống, máy vẫn có quyền dùng phần giữ.

**Regression tests:** [INV-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2802)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P07.10 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p07-11"></a>

### P07.11 · Feeder policy

**Dependencies:** [P07.02](TASKS.md#task-p07-02) · [P07.05](TASKS.md#task-p07-05); cần các cổng phase [P06](../P06/OVERVIEW.md).

**Source:** [AUTOMATION](../../gameplay/AUTOMATION.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện AutoFeeder và feed reserve; nhóm chuồng theo priority để bảo vệ trải nghiệm của P07.

**Expected experience:** Chuỗi nông sản–chăn nuôi–chế biến tự chạy có điểm nghẽn và cách sửa rõ ràng.

**Required implementation:** AutoFeeder và feed reserve; nhóm chuồng theo priority

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Hai chuồng tranh feed sát mức giữ → đúng ưu tiên, không ăn vào dự trữ.

**Acceptance criteria:** Không dùng toàn bộ nguyên liệu nếu user đặt giữ tối thiểu

**Counterfactual tests · CF-P07.11:** Hai chuồng tranh feed sát mức giữ → đúng ưu tiên, không ăn vào dự trữ.

**Regression tests:** [INV-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2801)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P07.11 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p07-12"></a>

### P07.12 · BulkHarvest command/UI

**Dependencies:** [P07.09](TASKS.md#task-p07-09); cần các cổng phase [P06](../P06/OVERVIEW.md).

**Source:** [COMMAND_SYSTEM](../../architecture/COMMAND_SYSTEM.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Máy kéo thao tác chủ động nhiều ô, kết quả per-field để bảo vệ trải nghiệm của P07.

**Expected experience:** Chuỗi nông sản–chăn nuôi–chế biến tự chạy có điểm nghẽn và cách sửa rõ ràng.

**Required implementation:** Máy kéo thao tác chủ động nhiều ô, kết quả per-field

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Chọn ô chín và chưa chín → chỉ ô hợp lệ thay đổi, có kết quả riêng.

**Acceptance criteria:** Có success/failure từng ô; không cần rollback ô đã hợp lệ vì ô khác chưa chín

**Counterfactual tests · CF-P07.12:** Chọn ô chín và chưa chín → chỉ ô hợp lệ thay đổi, có kết quả riêng.

**Regression tests:** [FARM-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2807)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P07.12 và ca hồi quy.
- Screenshot thật đã mở và nhận xét ở cửa sổ desktop rộng và thu gọn, kiểm chữ tiếng Anh và focus khi có UI; animation cần quan sát chuyển động, không chỉ ảnh tĩnh.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p07-13"></a>

### P07.13 · UI + selectors

**Dependencies:** [P07.03](TASKS.md#task-p07-03) · [P07.06](TASKS.md#task-p07-06) · [P07.08](TASKS.md#task-p07-08) · [P07.09](TASKS.md#task-p07-09) · [P07.10](TASKS.md#task-p07-10) · [P07.11](TASKS.md#task-p07-11); cần các cổng phase [P06](../P06/OVERVIEW.md).

**Source:** [SCREEN_SPECIFICATIONS](../../design/SCREEN_SPECIFICATIONS.md) · **V2→V3:** updated — Thay giả định V2 không phù hợp với một plot khởi đầu, ba business stages, shared economy hoặc 72 ô; giữ ID để truy vết.

**Design intent:** Bảo đảm bấm cảnh báo đưa đúng map/entity; sửa policy từ overview không cần chuyển map lặp.

**Expected experience:** Chuỗi nông sản–chăn nuôi–chế biến tự chạy có điểm nghẽn và cách sửa rõ ràng.

**Required implementation:** Factory/Animal/Automation panels có trạng thái off/idle/running/starved/blocked và remote command dùng cùng validation.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không giữ giả định một farm cố định hoặc cửa hàng một ô sau Grand Opening.
- Không làm sai phép đối chứng: Tắt công cụ rồi làm đầy kho → UI phân biệt Off và Blocked, mở đúng nơi sửa.

**Acceptance criteria:** Bấm cảnh báo đưa đúng map/entity; sửa policy từ overview không cần chuyển map lặp.

**Counterfactual tests · CF-P07.13:** Tắt công cụ rồi làm đầy kho → UI phân biệt Off và Blocked, mở đúng nơi sửa.

**Regression tests:** [UI-08](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2956)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P07.13 và ca hồi quy.
- Screenshot thật đã mở và nhận xét ở cửa sổ desktop rộng và thu gọn, kiểm chữ tiếng Anh và focus khi có UI; animation cần quan sát chuyển động, không chỉ ảnh tĩnh.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p07-14"></a>

### P07.14 · Tutorial supplies

**Dependencies:** [P07.01](TASKS.md#task-p07-01) · [P07.04](TASKS.md#task-p07-04) · [P07.05](TASKS.md#task-p07-05); cần các cổng phase [P06](../P06/OVERVIEW.md).

**Source:** [ONBOARDING](../../gameplay/ONBOARDING.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Juice tutorial 3 apple, reserve/grant 1 lần, fallback trồng lại để bảo vệ trải nghiệm của P07.

**Expected experience:** Chuỗi nông sản–chăn nuôi–chế biến tự chạy có điểm nghẽn và cách sửa rõ ràng.

**Required implementation:** Juice tutorial 3 apple, reserve/grant 1 lần, fallback trồng lại

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Bán táo trước hướng dẫn rồi reload → còn đường trồng lại, không nhận grant lặp.

**Acceptance criteria:** Bán nguyên liệu rồi reload không nhận vô hạn Reconcile retail-only variety after duplicates against the current stage. No grant counts as a paid SKU.

**Counterfactual tests · CF-P07.14:** Bán táo trước hướng dẫn rồi reload → còn đường trồng lại, không nhận grant lặp.

**Regression tests:** [§11.8](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2924) · [CHEST-05](../../testing/V3_TEST_CASES.md#L115)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P07.14 và ca hồi quy.
- CHEST-05 — record actual state and observed results for implemented scope. Keep later integration open.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p07-15"></a>

### P07.15 · `src/sim/queries/throughput.ts`

**Dependencies:** [P07.05](TASKS.md#task-p07-05) · [P07.10](TASKS.md#task-p07-10); cần các cổng phase [P06](../P06/OVERVIEW.md).

**Source:** [ECONOMY_FORMULAS](../../economy/ECONOMY_FORMULAS.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Throughput dashboard: production/input/export/retail/net và ETA full để bảo vệ trải nghiệm của P07.

**Expected experience:** Chuỗi nông sản–chăn nuôi–chế biến tự chạy có điểm nghẽn và cách sửa rõ ràng.

**Required implementation:** Throughput dashboard: production/input/export/retail/net và ETA full

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Khóa toàn bộ input → actual giảm dù capacity lý thuyết giữ nguyên.

**Acceptance criteria:** Phân biệt rate tiềm năng và rate có hàng thật

**Counterfactual tests · CF-P07.15:** Khóa toàn bộ input → actual giảm dù capacity lý thuyết giữ nguyên.

**Regression tests:** [INV-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2801)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P07.15 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p07-16"></a>

### P07.16 · `bottleneck.ts`

**Dependencies:** [P07.15](TASKS.md#task-p07-15); cần các cổng phase [P06](../P06/OVERVIEW.md).

**Source:** [SCREEN_SPECIFICATIONS](../../design/SCREEN_SPECIFICATIONS.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Chọn một bottleneck chính có bằng chứng, cooldown gợi ý để bảo vệ trải nghiệm của P07.

**Expected experience:** Chuỗi nông sản–chăn nuôi–chế biến tự chạy có điểm nghẽn và cách sửa rõ ràng.

**Required implementation:** Chọn một bottleneck chính có bằng chứng, cooldown gợi ý

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Cùng output nhưng kệ là nút thắt → gợi ý đổi theo bottleneck, không spam tăng yield.

**Acceptance criteria:** Không gợi ý nâng output nếu shelf đang giới hạn doanh thu

**Counterfactual tests · CF-P07.16:** Cùng output nhưng kệ là nút thắt → gợi ý đổi theo bottleneck, không spam tăng yield.

**Regression tests:** [UI-08](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2956)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P07.16 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.
