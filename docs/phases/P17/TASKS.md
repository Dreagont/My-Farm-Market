# P17 · Task contracts V3

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.1](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

Mọi thẻ có chín trường chất lượng bắt buộc. Source of truth là [v3-model.json](../../../tools/validation/v3-model.json). Không sửa trang sinh bằng tay hoặc thay acceptance để hợp thức hóa implementation.

<a id="task-p17-01"></a>

### P17.01 · `src/sim/business/expansionEligibility.ts` · `ExpansionPanel`

**Dependencies:** —; cần các cổng phase [P07](../P07/OVERVIEW.md).

**Source:** [BUSINESS_EXPANSION](../../gameplay/BUSINESS_EXPANSION.md) · **V2→V3:** new — Yêu cầu mới V3; thêm task riêng để có dependency và evidence kiểm được.

**Design intent:** Mở siêu thị riêng mà toàn bộ tài sản Family Farm giữ nguyên; người chơi hiểu lợi ích của map mới. Task outcome: Every unmet requirement has a reason; alternative legal farm layouts can qualify without filler purchases.

**Expected experience:** Every unmet requirement has a reason; alternative legal farm layouts can qualify without filler purchases.

**Required implementation:** Evaluate Grand Opening requirements and cost from V3 data, showing progress, diversity, land and retail conditions.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Do not require meaningless buildings or a particular layout merely to fill the farm.

**Acceptance criteria:** Every unmet requirement has a reason; alternative legal farm layouts can qualify without filler purchases. Reconcile retail-only variety after duplicates against the current stage. No grant counts as a paid SKU.

**Counterfactual tests · CF-P17.01:** Wait beyond 90 minutes without meeting requirements: expansion stays locked. Meet all conditions earlier: a quote becomes available.

**Regression tests:** [MIG-03](../../testing/V3_TEST_CASES.md#L45) · [MIG-04](../../testing/V3_TEST_CASES.md#L46) · [CHEST-05](../../testing/V3_TEST_CASES.md#L115)

**Evidence requirements**

- Record build, schema, content version, seed, setup, commands, expected/actual and CF-P17.01.
- Store a review record with actual reviewer, scope, artifacts and limits in docs/evidence/.
- Open and inspect affected wide and compact desktop captures; record pixel, lighting and UI observations, then recapture after fixes. Inspect motion when animation changes.
- CHEST-05 — record actual state and observed results for implemented scope. Keep later integration open.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p17-02"></a>

### P17.02 · `src/sim/business/previewExpansion.ts`

**Dependencies:** [P17.01](TASKS.md#task-p17-01); cần các cổng phase [P07](../P07/OVERVIEW.md).

**Source:** [MAP_MIGRATION](../../architecture/MAP_MIGRATION.md) · **V2→V3:** new — Yêu cầu mới V3; thêm task riêng để có dependency và evidence kiểm được.

**Design intent:** Mở siêu thị riêng mà toàn bộ tài sản Family Farm giữ nguyên; người chơi hiểu lợi ích của map mới. Task outcome: Preview does not mutate state; its quote records revision and content version, benefits and exact cost.

**Expected experience:** Preview does not mutate state; its quote records revision and content version, benefits and exact cost.

**Required implementation:** Produce a deterministic migration dry run showing assets, fees, ownership, capacity and before/after placement.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Do not trust wallet values or placement plans supplied by the UI.

**Acceptance criteria:** Preview does not mutate state; its quote records revision and content version, benefits and exact cost.

**Counterfactual tests · CF-P17.02:** Change an entity or the wallet after preview: confirmation revalidates or requests a fresh quote.

**Regression tests:** [MIG-01](../../testing/V3_TEST_CASES.md#L43) · [MIG-04](../../testing/V3_TEST_CASES.md#L46)

**Evidence requirements**

- Record build, schema, content version, seed, setup, commands, expected/actual and CF-P17.02.
- Store a review record with actual reviewer, scope, artifacts and limits in docs/evidence/.
- Open and inspect affected wide and compact desktop captures; record pixel, lighting and UI observations, then recapture after fixes. Inspect motion when animation changes.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p17-03"></a>

### P17.03 · `src/sim/business/expandBusiness.ts` · `src/platform/save/`

**Dependencies:** [P17.02](TASKS.md#task-p17-02); cần các cổng phase [P07](../P07/OVERVIEW.md).

**Source:** [MAP_MIGRATION](../../architecture/MAP_MIGRATION.md) · **V2→V3:** new — Yêu cầu mới V3; thêm task riêng để có dependency và evidence kiểm được.

**Design intent:** Mở siêu thị riêng mà toàn bộ tài sản Family Farm giữ nguyên; người chơi hiểu lợi ích của map mới. Task outcome: The transaction commits once or preserves the complete previous state; repeated command IDs never charge twice.

**Expected experience:** The transaction commits once or preserves the complete previous state; repeated command IDs never charge twice.

**Required implementation:** Commit expansion through the one-writer CAS transaction covering backup, fee, stage, entities, inventory indexes and receipt.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Do not mutate live state and then save separate pieces in unrelated transactions.

**Acceptance criteria:** The transaction commits once or preserves the complete previous state; repeated command IDs never charge twice. Fence the writer, replay a batch and compare ordered IDs, costs, level crossings, RNG cursor and pending reveals after faults.

**Counterfactual tests · CF-P17.03:** Double-click and reload at each injected boundary: recovery is a valid before-state or after-state with conserved assets.

**Regression tests:** [MIG-01](../../testing/V3_TEST_CASES.md#L43) · [MIG-05](../../testing/V3_TEST_CASES.md#L47) · [MIG-06](../../testing/V3_TEST_CASES.md#L48) · [CHEST-02](../../testing/V3_TEST_CASES.md#L112)

**Evidence requirements**

- Record build, schema, content version, seed, setup, commands, expected/actual and CF-P17.03.
- Store a review record with actual reviewer, scope, artifacts and limits in docs/evidence/.
- CHEST-02 — record actual state and observed results for implemented scope. Keep later integration open.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p17-04"></a>

### P17.04 · `src/sim/business/grandOpeningTransform.ts`

**Dependencies:** [P17.03](TASKS.md#task-p17-03); cần các cổng phase [P07](../P07/OVERVIEW.md).

**Source:** [MAP_MIGRATION](../../architecture/MAP_MIGRATION.md) · **V2→V3:** new — Yêu cầu mới V3; thêm task riêng để có dependency và evidence kiểm được.

**Design intent:** Mở siêu thị riêng mà toàn bộ tài sản Family Farm giữ nguyên; người chơi hiểu lợi ích của map mới. Task outcome: Stable entity/production IDs, stock and remaining work survive; home ownership stays and the previous retail area is freed.

**Expected experience:** Stable entity/production IDs, stock and remaining work survive; home ownership stays and the previous retail area is freed.

**Required implementation:** Apply the documented movement of retail, employees and machines to market while farm_home changes from family to mixed.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Do not simulate relocation by selling, destroying and repurchasing assets.

**Acceptance criteria:** Stable entity/production IDs, stock and remaining work survive; home ownership stays and the previous retail area is freed. Load both authored home variants and ranch as permitted. Check stable ID links, glades, full occupancy, paths and endpoints.

**Counterfactual tests · CF-P17.04:** Move a machine after its 3 apples were consumed while juice is pending: it remains one batch with no reset or reminted output.

**Regression tests:** [MIG-10](../../testing/V3_TEST_CASES.md#L52) · [MIG-11](../../testing/V3_TEST_CASES.md#L53) · [MIG-12](../../testing/V3_TEST_CASES.md#L54) · [MAP-BEDS-01](../../testing/V3_TEST_CASES.md#L116)

**Evidence requirements**

- Record build, schema, content version, seed, setup, commands, expected/actual and CF-P17.04.
- Store a review record with actual reviewer, scope, artifacts and limits in docs/evidence/.
- MAP-BEDS-01 — record actual state and observed results for implemented scope. Keep later integration open.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p17-05"></a>

### P17.05 · `tests/integration/business-expansion-faults.spec.ts`

**Dependencies:** [P17.03](TASKS.md#task-p17-03) · [P17.04](TASKS.md#task-p17-04); cần các cổng phase [P07](../P07/OVERVIEW.md).

**Source:** [MAP_MIGRATION](../../architecture/MAP_MIGRATION.md) · **V2→V3:** new — Yêu cầu mới V3; thêm task riêng để có dependency và evidence kiểm được.

**Design intent:** Mở siêu thị riêng mà toàn bộ tài sản Family Farm giữ nguyên; người chơi hiểu lợi ích của map mới. Task outcome: Current and backup remain valid; a stale writer cannot overwrite the committed expansion.

**Expected experience:** Current and backup remain valid; a stale writer cannot overwrite the committed expansion.

**Required implementation:** Verify recovery across quota errors, aborts, crashes, reload, writer changes and save revisions for Grand Opening.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Do not report Saved or successful opening before the IndexedDB transaction completes.

**Acceptance criteria:** Current and backup remain valid; a stale writer cannot overwrite the committed expansion.

**Counterfactual tests · CF-P17.05:** Inject a quota error during commit: wallet, stage and assets all remain before-state; retrying the same ID commits once.

**Regression tests:** [MIG-06](../../testing/V3_TEST_CASES.md#L48) · [MIG-07](../../testing/V3_TEST_CASES.md#L49) · [MIG-08](../../testing/V3_TEST_CASES.md#L50) · [MIG-09](../../testing/V3_TEST_CASES.md#L51)

**Evidence requirements**

- Record build, schema, content version, seed, setup, commands, expected/actual and CF-P17.05.
- Store a review record with actual reviewer, scope, artifacts and limits in docs/evidence/.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p17-06"></a>

### P17.06 · `src/app/maps/MapController.ts` · `src/ui/MapSwitcher.ts`

**Dependencies:** [P17.04](TASKS.md#task-p17-04); cần các cổng phase [P07](../P07/OVERVIEW.md).

**Source:** [MULTI_MAP_ARCHITECTURE](../../architecture/MULTI_MAP_ARCHITECTURE.md) · **V2→V3:** new — Yêu cầu mới V3; thêm task riêng để có dependency và evidence kiểm được.

**Design intent:** Mở siêu thị riêng mà toàn bộ tài sản Family Farm giữ nguyên; người chơi hiểu lợi ích của map mới. Task outcome: Only one scene is active; the page does not reload and inactive farming and retail continue. Warm switching targets 200–400 ms.

**Expected experience:** Only one scene is active; the page does not reload and inactive farming and retail continue. Warm switching targets 200–400 ms.

**Required implementation:** Implement stage-aware map tabs, one-click shortcuts, keyboard navigation and per-map camera, zoom and selection.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Do not suspend inactive-map simulation.

**Acceptance criteria:** Only one scene is active; the page does not reload and inactive farming and retail continue. Warm switching targets 200–400 ms. Verify smooth anchored wheel zoom, Fit Map, pan and the same hit ID at min/max and after resize. Profile culling under desktop budgets.

**Counterfactual tests · CF-P17.06:** Switch 100 times on the same timeline: authoritative state matches a fixed-view run and counters/listeners stabilize.

**Regression tests:** [MAP-01](../../testing/V3_TEST_CASES.md#L28) · [MAP-07](../../testing/V3_TEST_CASES.md#L34) · [MAP-08](../../testing/V3_TEST_CASES.md#L35) · [SIM-MAP-01](../../testing/V3_TEST_CASES.md#L66) · [MAP-ZOOM-01](../../testing/V3_TEST_CASES.md#L117)

**Evidence requirements**

- Record build, schema, content version, seed, setup, commands, expected/actual and CF-P17.06.
- Store a review record with actual reviewer, scope, artifacts and limits in docs/evidence/.
- Open and inspect affected wide and compact desktop captures; record pixel, lighting and UI observations, then recapture after fixes. Inspect motion when animation changes.
- MAP-ZOOM-01 — record actual state and observed results for implemented scope. Keep later integration open.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p17-07"></a>

### P17.07 · `src/sim/retail/layout.ts` · `src/ui/StorePanel.ts`

**Dependencies:** [P17.04](TASKS.md#task-p17-04); cần các cổng phase [P07](../P07/OVERVIEW.md).

**Source:** [SUPERMARKET_DESIGN](../../gameplay/SUPERMARKET_DESIGN.md) · **V2→V3:** new — Yêu cầu mới V3; thêm task riêng để có dependency và evidence kiểm được.

**Design intent:** Mở siêu thị riêng mà toàn bộ tài sản Family Farm giữ nguyên; người chơi hiểu lợi ích của map mới. Task outcome: Every product has one real ledger location; routine logistics do not require carrying goods between maps.

**Expected experience:** Every product has one real ledger location; routine logistics do not require carrying goods between maps.

**Required implementation:** Implement Tier 4–6 retail layouts, shelves, categories, capacities, product assignments, restocking priorities and accessible paths.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Do not clone inventory merely to give animated trucks or staff visible cargo.

**Acceptance criteria:** Every product has one real ledger location; routine logistics do not require carrying goods between maps.

**Counterfactual tests · CF-P17.07:** Prioritize a shelf whose stock is reserved or locked: the stocker cannot take it and the panel explains why.

**Regression tests:** [LOG-01](../../testing/V3_TEST_CASES.md#L80) · [LOG-02](../../testing/V3_TEST_CASES.md#L81) · [SHOP-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2813)

**Evidence requirements**

- Record build, schema, content version, seed, setup, commands, expected/actual and CF-P17.07.
- Store a review record with actual reviewer, scope, artifacts and limits in docs/evidence/.
- Open and inspect affected wide and compact desktop captures; record pixel, lighting and UI observations, then recapture after fixes. Inspect motion when animation changes.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p17-08"></a>

### P17.08 · `src/sim/retail/customers.ts` · `checkout.ts`

**Dependencies:** [P17.07](TASKS.md#task-p17-07); cần các cổng phase [P07](../P07/OVERVIEW.md).

**Source:** [SUPERMARKET_DESIGN](../../gameplay/SUPERMARKET_DESIGN.md) · **V2→V3:** new — Yêu cầu mới V3; thêm task riêng để có dependency và evidence kiểm được.

**Design intent:** Mở siêu thị riêng mà toàn bộ tài sản Family Farm giữ nguyên; người chơi hiểu lợi ích của map mới. Task outcome: Real throughput is constrained by stock, demand, restocking and checkout; visible customer actions correspond to receipt data.

**Expected experience:** Real throughput is constrained by stock, demand, restocking and checkout; visible customer actions correspond to receipt data.

**Required implementation:** Implement customer preferences, baskets, queues, patience and checkout capacity with aggregate transactions at high rates.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Do not require one rendered customer per transaction at extreme scale.

**Acceptance criteria:** Real throughput is constrained by stock, demand, restocking and checkout; visible customer actions correspond to receipt data.

**Counterfactual tests · CF-P17.08:** Increase demand while checkout is saturated: sales cannot exceed checkout capacity; changing visual pool size preserves totals.

**Regression tests:** [SHOP-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2814) · [LOG-04](../../testing/V3_TEST_CASES.md#L83)

**Evidence requirements**

- Record build, schema, content version, seed, setup, commands, expected/actual and CF-P17.08.
- Store a review record with actual reviewer, scope, artifacts and limits in docs/evidence/.
- Open and inspect affected wide and compact desktop captures; record pixel, lighting and UI observations, then recapture after fixes. Inspect motion when animation changes.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p17-09"></a>

### P17.09 · `src/sim/employees/` · `src/ui/EmployeePanel.ts`

**Dependencies:** [P17.08](TASKS.md#task-p17-08); cần các cổng phase [P07](../P07/OVERVIEW.md).

**Source:** [SUPERMARKET_DESIGN](../../gameplay/SUPERMARKET_DESIGN.md) · **V2→V3:** new — Yêu cầu mới V3; thêm task riêng để có dependency và evidence kiểm được.

**Design intent:** Mở siêu thị riêng mà toàn bộ tài sản Family Farm giữ nguyên; người chơi hiểu lợi ích của map mới. Task outcome: Employee upgrades change a measurable capacity or rate and their progression survives save and expansion.

**Expected experience:** Employee upgrades change a measurable capacity or rate and their progression survives save and expansion.

**Required implementation:** Implement cashier/restocker roles, employee slots, productivity and persistent progression.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Do not use staff who only animate without doing their defined job.

**Acceptance criteria:** Employee upgrades change a measurable capacity or rate and their progression survives save and expansion.

**Counterfactual tests · CF-P17.09:** Disable the relevant employee policy in a fixture: its benefit disappears from the correct bottleneck rather than remaining hidden.

**Regression tests:** [LOG-04](../../testing/V3_TEST_CASES.md#L83) · [MIG-13](../../testing/V3_TEST_CASES.md#L55)

**Evidence requirements**

- Record build, schema, content version, seed, setup, commands, expected/actual and CF-P17.09.
- Store a review record with actual reviewer, scope, artifacts and limits in docs/evidence/.
- Open and inspect affected wide and compact desktop captures; record pixel, lighting and UI observations, then recapture after fixes. Inspect motion when animation changes.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p17-10"></a>

### P17.10 · `src/sim/queries/businessOverview.ts` · `src/ui/notifications/`

**Dependencies:** [P17.06](TASKS.md#task-p17-06) · [P17.09](TASKS.md#task-p17-09); cần các cổng phase [P07](../P07/OVERVIEW.md).

**Source:** [SCREEN_SPECIFICATIONS](../../design/SCREEN_SPECIFICATIONS.md) · **V2→V3:** new — Yêu cầu mới V3; thêm task riêng để có dependency và evidence kiểm được.

**Design intent:** Mở siêu thị riêng mà toàn bộ tài sản Family Farm giữ nguyên; người chơi hiểu lợi ích của map mới. Task outcome: Shortage, feed, pending and ready warnings open the correct map/entity; remote management uses the same command validation.

**Expected experience:** Shortage, feed, pending and ready warnings open the correct map/entity; remote management uses the same command validation.

**Required implementation:** Provide global overview, bottleneck diagnostics, revenue breakdown and notifications targeting stable entity IDs.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Do not force repeated map switches for routine work that unlocked automation can perform.

**Acceptance criteria:** Shortage, feed, pending and ready warnings open the correct map/entity; remote management uses the same command validation.

**Counterfactual tests · CF-P17.10:** Follow an old notification after its entity moved: focus the current location or report staleness, without creating a duplicate.

**Regression tests:** [MAP-02](../../testing/V3_TEST_CASES.md#L29) · [MAP-03](../../testing/V3_TEST_CASES.md#L30) · [MAP-04](../../testing/V3_TEST_CASES.md#L31)

**Evidence requirements**

- Record build, schema, content version, seed, setup, commands, expected/actual and CF-P17.10.
- Store a review record with actual reviewer, scope, artifacts and limits in docs/evidence/.
- Open and inspect affected wide and compact desktop captures; record pixel, lighting and UI observations, then recapture after fixes. Inspect motion when animation changes.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p17-11"></a>

### P17.11 · `src/view/celebrations/GrandOpening.ts` · `src/sim/events/`

**Dependencies:** [P17.05](TASKS.md#task-p17-05) · [P17.06](TASKS.md#task-p17-06) · [P17.09](TASKS.md#task-p17-09); cần các cổng phase [P07](../P07/OVERVIEW.md).

**Source:** [BUSINESS_EXPANSION](../../gameplay/BUSINESS_EXPANSION.md) · **V2→V3:** new — Yêu cầu mới V3; thêm task riêng để có dependency và evidence kiểm được.

**Design intent:** Mở siêu thị riêng mà toàn bộ tài sản Family Farm giữ nguyên; người chơi hiểu lợi ích của map mới. Task outcome: Skip, reload and hiding cannot alter migration results; celebration cannot mint an additional reward or ticket.

**Expected experience:** Skip, reload and hiding cannot alter migration results; celebration cannot mint an additional reward or ticket.

**Required implementation:** Play skippable Grand Opening transport, confetti, reveal, first customer wave and the special Rush entitlement after commit.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Cutscene frames must not unlock maps or decide reward ownership.

**Acceptance criteria:** Skip, reload and hiding cannot alter migration results; celebration cannot mint an additional reward or ticket.

**Counterfactual tests · CF-P17.11:** Skip twice and reload: fees, stage and stock match the full presentation and only one opening ticket exists.

**Regression tests:** [MIG-05](../../testing/V3_TEST_CASES.md#L47) · [MAP-05](../../testing/V3_TEST_CASES.md#L32) · [SHOP-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2812)

**Evidence requirements**

- Record build, schema, content version, seed, setup, commands, expected/actual and CF-P17.11.
- Store a review record with actual reviewer, scope, artifacts and limits in docs/evidence/.
- Open and inspect affected wide and compact desktop captures; record pixel, lighting and UI observations, then recapture after fixes. Inspect motion when animation changes.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p17-12"></a>

### P17.12 · `tests/integration/grand-opening.spec.ts` · `docs/evidence/`

**Dependencies:** [P17.10](TASKS.md#task-p17-10) · [P17.11](TASKS.md#task-p17-11); cần các cổng phase [P07](../P07/OVERVIEW.md).

**Source:** [V3_TEST_CASES](../../testing/V3_TEST_CASES.md) · **V2→V3:** new — Yêu cầu mới V3; thêm task riêng để có dependency và evidence kiểm được.

**Design intent:** Mở siêu thị riêng mà toàn bộ tài sản Family Farm giữ nguyên; người chơi hiểu lợi ích của map mới. Task outcome: The reviewer compares complete ledger and entity coverage before/after; P08 begins only after the gate is satisfied.

**Expected experience:** The reviewer compares complete ledger and entity coverage before/after; P08 begins only after the gate is satisfied.

**Required implementation:** Review Stage 1 to Stage 2 with full inventory, pending goods, protected items, active orders, capacity limits and rejection paths.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Asset counts or file existence alone do not prove migration safety.

**Acceptance criteria:** The reviewer compares complete ledger and entity coverage before/after; P08 begins only after the gate is satisfied.

**Counterfactual tests · CF-P17.12:** Remove one asset class from a migration plan: conservation validation fails even when the wallet total still matches.

**Regression tests:** [MIG-01](../../testing/V3_TEST_CASES.md#L43) · [MIG-03](../../testing/V3_TEST_CASES.md#L45) · [MIG-04](../../testing/V3_TEST_CASES.md#L46) · [MIG-10](../../testing/V3_TEST_CASES.md#L52) · [MIG-11](../../testing/V3_TEST_CASES.md#L53) · [MIG-12](../../testing/V3_TEST_CASES.md#L54) · [MIG-18](../../testing/V3_TEST_CASES.md#L60) · [MIG-13](../../testing/V3_TEST_CASES.md#L55)

**Evidence requirements**

- Record build, schema, content version, seed, setup, commands, expected/actual and CF-P17.12.
- Store a review record with actual reviewer, scope, artifacts and limits in docs/evidence/.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.
