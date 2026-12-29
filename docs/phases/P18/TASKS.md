# P18 · Task contracts V3

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.1](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

Mọi thẻ có chín trường chất lượng bắt buộc. Source of truth là [v3-model.json](../../../tools/validation/v3-model.json). Không sửa trang sinh bằng tay hoặc thay acceptance để hợp thức hóa implementation.

<a id="task-p18-01"></a>

### P18.01 · `src/sim/business/expansionEligibility.ts` · `ExpansionPanel`

**Dependencies:** —; cần các cổng phase [P09](../P09/OVERVIEW.md).

**Source:** [BUSINESS_EXPANSION](../../gameplay/BUSINESS_EXPANSION.md) · **V2→V3:** new — Yêu cầu mới V3; thêm task riêng để có dependency và evidence kiểm được.

**Design intent:** Tách chăn nuôi khỏi Mixed Farm, giải phóng crop đất cũ và tăng tới 72 ô mà không bắt bán/tháo tài sản. Task outcome: Crop-specialist and animal-heavy layouts have a viable path using the same V3 milestones and costs.

**Expected experience:** Crop-specialist and animal-heavy layouts have a viable path using the same V3 milestones and costs.

**Required implementation:** Evaluate Great Ranch requirements/cost and show the before/after business plan.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Do not force a single layout or require selling animals.

**Acceptance criteria:** Crop-specialist and animal-heavy layouts have a viable path using the same V3 milestones and costs. Reconcile retail-only variety after duplicates against the current stage. No grant counts as a paid SKU.

**Counterfactual tests · CF-P18.01:** Use two legal layouts with equivalent qualifications: both may expand. Waiting alone never grants the stage.

**Regression tests:** [MIG-02](../../testing/V3_TEST_CASES.md#L44) · [MIG-03](../../testing/V3_TEST_CASES.md#L45) · [MIG-04](../../testing/V3_TEST_CASES.md#L46) · [CHEST-05](../../testing/V3_TEST_CASES.md#L115)

**Evidence requirements**

- Record build, schema, content version, seed, setup, commands, expected/actual and CF-P18.01.
- Store a review record with actual reviewer, scope, artifacts and limits in docs/evidence/.
- Open and inspect affected wide and compact desktop captures; record pixel, lighting and UI observations, then recapture after fixes. Inspect motion when animation changes.
- CHEST-05 — record actual state and observed results for implemented scope. Keep later integration open.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p18-02"></a>

### P18.02 · `src/sim/business/ranchPlacement.ts`

**Dependencies:** [P18.01](TASKS.md#task-p18-01); cần các cổng phase [P09](../P09/OVERVIEW.md).

**Source:** [MAP_MIGRATION](../../architecture/MAP_MIGRATION.md) · **V2→V3:** new — Yêu cầu mới V3; thêm task riêng để có dependency và evidence kiểm được.

**Design intent:** Tách chăn nuôi khỏi Mixed Farm, giải phóng crop đất cũ và tăng tới 72 ô mà không bắt bán/tháo tài sản. Task outcome: An all 36-pen farm receives enough owned ranch cells; zero pens receive 6. Existing home plots remain owned and become available for crops.

**Expected experience:** An all 36-pen farm receives enough owned ranch cells; zero pens receive 6. Existing home plots remain owned and become available for crops.

**Required implementation:** Deterministically place all existing pens in ranch and grant max(6, occupiedPenCells), capped at 36, while preserving home ownership.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Do not delete animals to fit a fixed six-plot grant or create a land-refund duplication loop.

**Acceptance criteria:** An all 36-pen farm receives enough owned ranch cells; zero pens receive 6. Existing home plots remain owned and become available for crops. Load both authored home variants and ranch as permitted. Check stable ID links, glades, full occupancy, paths and endpoints.

**Counterfactual tests · CF-P18.02:** Compare zero, one and 36 occupied pen-cell fixtures: grants and freed home plots follow the same rule.

**Regression tests:** [MIG-16](../../testing/V3_TEST_CASES.md#L58) · [MIG-17](../../testing/V3_TEST_CASES.md#L59) · [MIG-15](../../testing/V3_TEST_CASES.md#L57) · [MAP-BEDS-01](../../testing/V3_TEST_CASES.md#L116)

**Evidence requirements**

- Record build, schema, content version, seed, setup, commands, expected/actual and CF-P18.02.
- Store a review record with actual reviewer, scope, artifacts and limits in docs/evidence/.
- MAP-BEDS-01 — record actual state and observed results for implemented scope. Keep later integration open.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p18-03"></a>

### P18.03 · `src/sim/business/greatRanchTransform.ts` · `src/platform/save/`

**Dependencies:** [P18.02](TASKS.md#task-p18-02); cần các cổng phase [P09](../P09/OVERVIEW.md).

**Source:** [MAP_MIGRATION](../../architecture/MAP_MIGRATION.md) · **V2→V3:** new — Yêu cầu mới V3; thêm task riêng để có dependency và evidence kiểm được.

**Design intent:** Tách chăn nuôi khỏi Mixed Farm, giải phóng crop đất cũ và tăng tới 72 ô mà không bắt bán/tháo tài sản. Task outcome: Every asset, progress remainder, pending output, contract and setting remains present exactly once.

**Expected experience:** Every asset, progress remainder, pending output, contract and setting remains present exactly once.

**Required implementation:** Atomically change Stage 2 to Stage 3, home kind to crop and animal locations to ranch while preserving production IDs, feed, levels, reservations and receipts.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Do not require harvesting, packing or demolishing everything before migration.

**Acceptance criteria:** Every asset, progress remainder, pending output, contract and setting remains present exactly once. Fence the writer, replay a batch and compare ordered IDs, costs, level crossings, RNG cursor and pending reveals after faults.

**Counterfactual tests · CF-P18.03:** Split during animal cycles and machine batches: each source ID has one outcome and recovery produces a valid complete state.

**Regression tests:** [MIG-02](../../testing/V3_TEST_CASES.md#L44) · [MIG-11](../../testing/V3_TEST_CASES.md#L53) · [MIG-12](../../testing/V3_TEST_CASES.md#L54) · [MIG-15](../../testing/V3_TEST_CASES.md#L57) · [MIG-18](../../testing/V3_TEST_CASES.md#L60) · [CHEST-02](../../testing/V3_TEST_CASES.md#L112)

**Evidence requirements**

- Record build, schema, content version, seed, setup, commands, expected/actual and CF-P18.03.
- Store a review record with actual reviewer, scope, artifacts and limits in docs/evidence/.
- CHEST-02 — record actual state and observed results for implemented scope. Keep later integration open.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p18-04"></a>

### P18.04 · `src/sim/animals/` · `src/content/animals.ts`

**Dependencies:** [P18.03](TASKS.md#task-p18-03); cần các cổng phase [P09](../P09/OVERVIEW.md).

**Source:** [ANIMAL_FARM_DESIGN](../../gameplay/ANIMAL_FARM_DESIGN.md) · **V2→V3:** new — Yêu cầu mới V3; thêm task riêng để có dependency và evidence kiểm được.

**Design intent:** Tách chăn nuôi khỏi Mixed Farm, giải phóng crop đất cũ và tăng tới 72 ô mà không bắt bán/tháo tài sản. Task outcome: Animal decisions have explicit costs, benefits and recovery; animals do not die because the player was offline.

**Expected experience:** Animal decisions have explicit costs, benefits and recovery; animals do not die because the player was offline.

**Required implementation:** Implement the selected feed quality, happiness/habitat and mastery policies for the seven animal species and approved variant.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Do not add breeding, genetics or excessive per-animal care beyond the 1.0 scope.

**Acceptance criteria:** Animal decisions have explicit costs, benefits and recovery; animals do not die because the player was offline.

**Counterfactual tests · CF-P18.04:** Request better feed without its inputs: no free productivity is granted; happiness changes do not create unaccounted inventory.

**Regression tests:** [MIG-14](../../testing/V3_TEST_CASES.md#L56) · [INV-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2801) · [LOG-03](../../testing/V3_TEST_CASES.md#L82)

**Evidence requirements**

- Record build, schema, content version, seed, setup, commands, expected/actual and CF-P18.04.
- Store a review record with actual reviewer, scope, artifacts and limits in docs/evidence/.
- Open and inspect affected wide and compact desktop captures; record pixel, lighting and UI observations, then recapture after fixes. Inspect motion when animation changes.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p18-05"></a>

### P18.05 · `src/sim/farming/` · `src/content/cropSpecializations.ts`

**Dependencies:** [P18.03](TASKS.md#task-p18-03); cần các cổng phase [P09](../P09/OVERVIEW.md).

**Source:** [CROP_FARM_DESIGN](../../gameplay/CROP_FARM_DESIGN.md) · **V2→V3:** new — Yêu cầu mới V3; thêm task riêng để có dependency và evidence kiểm được.

**Design intent:** Tách chăn nuôi khỏi Mixed Farm, giải phóng crop đất cũ và tăng tới 72 ô mà không bắt bán/tháo tài sản. Task outcome: The farm remains separate from retail; Mega has its own footprint and all 17 crops retain their later unlock paths.

**Expected experience:** The farm remains separate from retail; Mega has its own footprint and all 17 crops retain their later unlock paths.

**Required implementation:** Implement the 36-plot crop specialization with irrigation, tractors, mastery, research and weather integration points.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Do not animate a tractor independently of its production task.

**Acceptance criteria:** The farm remains separate from retail; Mega has its own footprint and all 17 crops retain their later unlock paths.

**Counterfactual tests · CF-P18.05:** Run a tractor against ineligible plots: no yield is invented, and its activity corresponds to actual eligible work.

**Regression tests:** [FARM-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2807) · [VIS-V3-06](../../testing/VISUAL_QA.md#L30)

**Evidence requirements**

- Record build, schema, content version, seed, setup, commands, expected/actual and CF-P18.05.
- Store a review record with actual reviewer, scope, artifacts and limits in docs/evidence/.
- Open and inspect affected wide and compact desktop captures; record pixel, lighting and UI observations, then recapture after fixes. Inspect motion when animation changes.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p18-06"></a>

### P18.06 · `src/content/world.ts` · `src/view/animals/`

**Dependencies:** [P18.03](TASKS.md#task-p18-03) · [P18.04](TASKS.md#task-p18-04); cần các cổng phase [P09](../P09/OVERVIEW.md).

**Source:** [WORLD_DESIGN](../../design/WORLD_DESIGN.md) · **V2→V3:** new — Yêu cầu mới V3; thêm task riêng để có dependency và evidence kiểm được.

**Design intent:** Tách chăn nuôi khỏi Mixed Farm, giải phóng crop đất cũ và tăng tới 72 ô mà không bắt bán/tháo tài sản. Task outcome: Every pen remains interactable within bounds; the resized desktop scene stays readable at overview zoom.

**Expected experience:** Every pen remains interactable within bounds; the resized desktop scene stays readable at overview zoom.

**Required implementation:** Build the ranch layout with 36 slots, accessible pens, feeding/collection points, pond, shop, silos and decoration zones.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Do not embed the entire ranch as a single interactive backdrop image.

**Acceptance criteria:** Every pen remains interactable within bounds; the resized desktop scene stays readable at overview zoom. Load both authored home variants and ranch as permitted. Check stable ID links, glades, full occupancy, paths and endpoints.

**Counterfactual tests · CF-P18.06:** Fill all 36 pen slots and inspect each entity: none becomes unreachable or leaves legal bounds.

**Regression tests:** [VIS-V3-07](../../testing/VISUAL_QA.md#L31) · [UI-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2950) · [MAP-BEDS-01](../../testing/V3_TEST_CASES.md#L116)

**Evidence requirements**

- Record build, schema, content version, seed, setup, commands, expected/actual and CF-P18.06.
- Store a review record with actual reviewer, scope, artifacts and limits in docs/evidence/.
- Open and inspect affected wide and compact desktop captures; record pixel, lighting and UI observations, then recapture after fixes. Inspect motion when animation changes.
- MAP-BEDS-01 — record actual state and observed results for implemented scope. Keep later integration open.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p18-07"></a>

### P18.07 · `src/ui/StoreUpgradePanel.ts` · `src/sim/queries/storeUnlocks.ts`

**Dependencies:** [P18.03](TASKS.md#task-p18-03); cần các cổng phase [P09](../P09/OVERVIEW.md).

**Source:** [SUPERMARKET_DESIGN](../../gameplay/SUPERMARKET_DESIGN.md) · **V2→V3:** new — Yêu cầu mới V3; thêm task riêng để có dependency và evidence kiểm được.

**Design intent:** Tách chăn nuôi khỏi Mixed Farm, giải phóng crop đất cũ và tăng tới 72 ô mà không bắt bán/tháo tài sản. Task outcome: Great Ranch retains Tier 6. Tier 7 requires Stage 3, the real route 4 gate and its separate 50m cost; P11.02 owns Tier 7–9 completion.

**Expected experience:** Great Ranch retains Tier 6. Tier 7 requires Stage 3, the real route 4 gate and its separate 50m cost; P11.02 owns Tier 7–9 completion.

**Required implementation:** Prepare the Tier 7 conditional upgrade interface and preview without purchasing it as a P18 gate.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Do not fabricate route 4 progress or bundle a Tier 7 purchase into the ranch transaction.

**Acceptance criteria:** Great Ranch retains Tier 6. Tier 7 requires Stage 3, the real route 4 gate and its separate 50m cost; P11.02 owns Tier 7–9 completion.

**Counterfactual tests · CF-P18.07:** Finish Great Ranch without route 4: the Tier 7 preview remains locked with the correct reason and P18 can still close after its own requirements.

**Regression tests:** [BUILD-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2805) · [BUILD-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2806) · [LOG-04](../../testing/V3_TEST_CASES.md#L83)

**Evidence requirements**

- Record build, schema, content version, seed, setup, commands, expected/actual and CF-P18.07.
- Store a review record with actual reviewer, scope, artifacts and limits in docs/evidence/.
- Open and inspect affected wide and compact desktop captures; record pixel, lighting and UI observations, then recapture after fixes. Inspect motion when animation changes.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p18-08"></a>

### P18.08 · `src/sim/inventory/` · `src/sim/factory/` · `src/sim/export/`

**Dependencies:** [P18.04](TASKS.md#task-p18-04) · [P18.05](TASKS.md#task-p18-05) · [P18.07](TASKS.md#task-p18-07); cần các cổng phase [P09](../P09/OVERVIEW.md).

**Source:** [SHARED_ECONOMY](../../architecture/SHARED_ECONOMY.md) · **V2→V3:** new — Yêu cầu mới V3; thêm task riêng để có dependency và evidence kiểm được.

**Design intent:** Tách chăn nuôi khỏi Mixed Farm, giải phóng crop đất cũ và tăng tới 72 ô mà không bắt bán/tháo tài sản. Task outcome: Internal logistics have no newly invented travel latency; cosmetic truck movement does not duplicate stock.

**Expected experience:** Internal logistics have no newly invented travel latency; cosmetic truck movement does not duplicate stock.

**Required implementation:** Connect crop/animal production, shared storage, processing, retail and export using one reservation/allocation ledger.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Do not maintain two inventories containing the same goods for animation purposes.

**Acceptance criteria:** Internal logistics have no newly invented travel latency; cosmetic truck movement does not duplicate stock.

**Counterfactual tests · CF-P18.08:** Let retail, export and a machine compete for the same incoming batch: conservation and priority remain correct.

**Regression tests:** [LOG-01](../../testing/V3_TEST_CASES.md#L80) · [LOG-02](../../testing/V3_TEST_CASES.md#L81) · [LOG-03](../../testing/V3_TEST_CASES.md#L82) · [LOG-04](../../testing/V3_TEST_CASES.md#L83)

**Evidence requirements**

- Record build, schema, content version, seed, setup, commands, expected/actual and CF-P18.08.
- Store a review record with actual reviewer, scope, artifacts and limits in docs/evidence/.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p18-09"></a>

### P18.09 · `src/app/maps/MapController.ts` · `src/ui/notifications/`

**Dependencies:** [P18.06](TASKS.md#task-p18-06) · [P18.08](TASKS.md#task-p18-08); cần các cổng phase [P09](../P09/OVERVIEW.md).

**Source:** [MULTI_MAP_ARCHITECTURE](../../architecture/MULTI_MAP_ARCHITECTURE.md) · **V2→V3:** new — Yêu cầu mới V3; thêm task riêng để có dependency và evidence kiểm được.

**Design intent:** Tách chăn nuôi khỏi Mixed Farm, giải phóng crop đất cũ và tăng tới 72 ô mà không bắt bán/tháo tài sản. Task outcome: Switching during harvest, sales, processing, Rush or mutation does not lose commands or valid selection.

**Expected experience:** Switching during harvest, sales, processing, Rush or mutation does not lose commands or valid selection.

**Required implementation:** Extend overview, switching, camera state, selection and notifications to all three maps and relocated stable entities.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Do not store persistent notification targets as sprite-instance references.

**Acceptance criteria:** Switching during harvest, sales, processing, Rush or mutation does not lose commands or valid selection. Verify smooth anchored wheel zoom, Fit Map, pan and the same hit ID at min/max and after resize. Profile culling under desktop budgets.

**Counterfactual tests · CF-P18.09:** Follow a pre-migration notification about a home pen after commit: it opens that same entity in ranch.

**Regression tests:** [MAP-02](../../testing/V3_TEST_CASES.md#L29) · [MAP-03](../../testing/V3_TEST_CASES.md#L30) · [MAP-04](../../testing/V3_TEST_CASES.md#L31) · [MAP-05](../../testing/V3_TEST_CASES.md#L32) · [MAP-06](../../testing/V3_TEST_CASES.md#L33) · [MAP-ZOOM-01](../../testing/V3_TEST_CASES.md#L117)

**Evidence requirements**

- Record build, schema, content version, seed, setup, commands, expected/actual and CF-P18.09.
- Store a review record with actual reviewer, scope, artifacts and limits in docs/evidence/.
- Open and inspect affected wide and compact desktop captures; record pixel, lighting and UI observations, then recapture after fixes. Inspect motion when animation changes.
- MAP-ZOOM-01 — record actual state and observed results for implemented scope. Keep later integration open.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p18-10"></a>

### P18.10 · `src/view/celebrations/GreatRanch.ts` · `MigrationReport`

**Dependencies:** [P18.09](TASKS.md#task-p18-09); cần các cổng phase [P09](../P09/OVERVIEW.md).

**Source:** [BUSINESS_EXPANSION](../../gameplay/BUSINESS_EXPANSION.md) · **V2→V3:** new — Yêu cầu mới V3; thêm task riêng để có dependency và evidence kiểm được.

**Design intent:** Tách chăn nuôi khỏi Mixed Farm, giải phóng crop đất cũ và tăng tới 72 ô mà không bắt bán/tháo tài sản. Task outcome: The report lists committed assets, ownership and fees; presentation state does not alter the transaction.

**Expected experience:** The report lists committed assets, ownership and fees; presentation state does not alter the transaction.

**Required implementation:** Play skippable animal transport, ranch reveal and celebration, then show the actual migration result report.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Do not remove animals when a truck departs and restore them only when its animation ends.

**Acceptance criteria:** The report lists committed assets, ownership and fees; presentation state does not alter the transaction.

**Counterfactual tests · CF-P18.10:** Close the browser during transport: reload recovers the valid before-state or after-state without missing animals.

**Regression tests:** [MIG-05](../../testing/V3_TEST_CASES.md#L47) · [MIG-07](../../testing/V3_TEST_CASES.md#L49)

**Evidence requirements**

- Record build, schema, content version, seed, setup, commands, expected/actual and CF-P18.10.
- Store a review record with actual reviewer, scope, artifacts and limits in docs/evidence/.
- Open and inspect affected wide and compact desktop captures; record pixel, lighting and UI observations, then recapture after fixes. Inspect motion when animation changes.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p18-11"></a>

### P18.11 · `tests/integration/ranch-migration-faults.spec.ts`

**Dependencies:** [P18.03](TASKS.md#task-p18-03) · [P18.08](TASKS.md#task-p18-08); cần các cổng phase [P09](../P09/OVERVIEW.md).

**Source:** [V3_TEST_CASES](../../testing/V3_TEST_CASES.md) · **V2→V3:** new — Yêu cầu mới V3; thêm task riêng để có dependency và evidence kiểm được.

**Design intent:** Tách chăn nuôi khỏi Mixed Farm, giải phóng crop đất cũ và tăng tới 72 ô mà không bắt bán/tháo tài sản. Task outcome: Each injected failure preserves valid current/backup data and exact asset accounting; unknown IDs do not cause a reset.

**Expected experience:** Each injected failure preserves valid current/backup data and exact asset accounting; unknown IDs do not cause a reset.

**Required implementation:** Exercise quota, stale lease, duplicate clicks, invalid candidates, full stock, rare variants and all 36 pens at migration boundaries.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Do not claim crash coverage from a test that never aborts or crosses the actual persistence boundary.

**Acceptance criteria:** Each injected failure preserves valid current/backup data and exact asset accounting; unknown IDs do not cause a reset.

**Counterfactual tests · CF-P18.11:** Fail immediately before and after atomic completion: there is one valid stage and at most one expansion charge.

**Regression tests:** [MIG-06](../../testing/V3_TEST_CASES.md#L48) · [MIG-07](../../testing/V3_TEST_CASES.md#L49) · [MIG-08](../../testing/V3_TEST_CASES.md#L50) · [MIG-09](../../testing/V3_TEST_CASES.md#L51) · [MIG-14](../../testing/V3_TEST_CASES.md#L56) · [MIG-16](../../testing/V3_TEST_CASES.md#L58) · [MIG-17](../../testing/V3_TEST_CASES.md#L59) · [MIG-13](../../testing/V3_TEST_CASES.md#L55) · [MIG-15](../../testing/V3_TEST_CASES.md#L57) · [MIG-18](../../testing/V3_TEST_CASES.md#L60)

**Evidence requirements**

- Record build, schema, content version, seed, setup, commands, expected/actual and CF-P18.11.
- Store a review record with actual reviewer, scope, artifacts and limits in docs/evidence/.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p18-12"></a>

### P18.12 · `tests/sim/map-parity.spec.ts` · `docs/evidence/`

**Dependencies:** [P18.10](TASKS.md#task-p18-10) · [P18.11](TASKS.md#task-p18-11); cần các cổng phase [P09](../P09/OVERVIEW.md).

**Source:** [V3_TEST_CASES](../../testing/V3_TEST_CASES.md) · **V2→V3:** new — Yêu cầu mới V3; thêm task riêng để có dependency và evidence kiểm được.

**Design intent:** Tách chăn nuôi khỏi Mixed Farm, giải phóng crop đất cũ và tăng tới 72 ô mà không bắt bán/tháo tài sản. Task outcome: Compare the complete authoritative snapshot, RNG and remainders; full long-offline verification remains assigned to P10.

**Expected experience:** Compare the complete authoritative snapshot, RNG and remainders; full long-offline verification remains assigned to P10.

**Required implementation:** Independently review three-map conservation and exact short-timeline parity across active maps, FPS, presets and disabled rendering.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Do not present a specification or a test double as an executed full offline-game test.

**Acceptance criteria:** Compare the complete authoritative snapshot, RNG and remainders; full long-offline verification remains assigned to P10.

**Counterfactual tests · CF-P18.12:** Change only activeMap, preset or rendering frequency: all economic state must match, not just the wallet.

**Regression tests:** [SIM-MAP-01](../../testing/V3_TEST_CASES.md#L66) · [SIM-MAP-02](../../testing/V3_TEST_CASES.md#L67) · [SIM-MAP-03](../../testing/V3_TEST_CASES.md#L68) · [SIM-MAP-06](../../testing/V3_TEST_CASES.md#L71) · [SIM-MAP-07](../../testing/V3_TEST_CASES.md#L72) · [SIM-MAP-08](../../testing/V3_TEST_CASES.md#L73) · [SIM-MAP-09](../../testing/V3_TEST_CASES.md#L74) · [MAP-01](../../testing/V3_TEST_CASES.md#L28) · [MAP-07](../../testing/V3_TEST_CASES.md#L34) · [MAP-08](../../testing/V3_TEST_CASES.md#L35) · [MAP-09](../../testing/V3_TEST_CASES.md#L36) · [MAP-10](../../testing/V3_TEST_CASES.md#L37) · [MIG-18](../../testing/V3_TEST_CASES.md#L60)

**Evidence requirements**

- Record build, schema, content version, seed, setup, commands, expected/actual and CF-P18.12.
- Store a review record with actual reviewer, scope, artifacts and limits in docs/evidence/.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.
