# P16 · Task contracts V3

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.1](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

Mọi thẻ có chín trường chất lượng bắt buộc. Source of truth là [v3-model.json](../../../tools/validation/v3-model.json). Không sửa trang sinh bằng tay hoặc thay acceptance để hợp thức hóa implementation.

<a id="task-p16-01"></a>

### P16.01 · `src/content/slices/familySlice.ts` · `tests/fixtures/`

**Dependencies:** —; cần các cổng phase [P03](../P03/OVERVIEW.md).

**Source:** [VISUAL_VERTICAL_SLICE](../../design/VISUAL_VERTICAL_SLICE.md) · **V2→V3:** new — Yêu cầu mới V3; thêm task riêng để có dependency và evidence kiểm được.

**Design intent:** Một Family Farm nhỏ chứng minh game đọc được, đẹp, chơi được và tiếp tục phát triển trên architecture thật. Task outcome: The slice contains shop, field, river, bridge, nature and production building; fixture assumptions are documented separately from fresh-save playtesting.

**Expected experience:** The slice contains shop, field, river, bridge, nature and production building; fixture assumptions are documented separately from fresh-save playtesting.

**Required implementation:** Create a small Family Farm slice using real map and entity state, with a reproducible legal fixture.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Do not introduce a second fake state system solely for the presentation.

**Acceptance criteria:** The slice contains shop, field, river, bridge, nature and production building; fixture assumptions are documented separately from fresh-save playtesting. Load both authored home variants and ranch as permitted. Check stable ID links, glades, full occupancy, paths and endpoints.

**Counterfactual tests · CF-P16.01:** Disable rendering: the same authoritative entities still exist, rather than disappearing with a backdrop image.

**Regression tests:** [VIS-V3-01](../../testing/VISUAL_QA.md#L25) · [SIM-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2793) · [MAP-BEDS-01](../../testing/V3_TEST_CASES.md#L116)

**Evidence requirements**

- Record build, schema, content version, seed, setup, commands, expected/actual and CF-P16.01.
- Store a review record with actual reviewer, scope, artifacts and limits in docs/evidence/.
- Open and inspect affected wide and compact desktop captures; record pixel, lighting and UI observations, then recapture after fixes. Inspect motion when animation changes.
- MAP-BEDS-01 — record actual state and observed results for implemented scope. Keep later integration open.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p16-02"></a>

### P16.02 · `src/view/player/` · `src/platform/input/`

**Dependencies:** [P16.01](TASKS.md#task-p16-01); cần các cổng phase [P03](../P03/OVERVIEW.md).

**Source:** [ANIMATION](../../design/ANIMATION.md) · **V2→V3:** new — Yêu cầu mới V3; thêm task riêng để có dependency và evidence kiểm được.

**Design intent:** Một Family Farm nhỏ chứng minh game đọc được, đẹp, chơi được và tiếp tục phát triển trên architecture thật. Task outcome: Character scale, feet, sorting and carried resources remain readable at normal zoom.

**Expected experience:** Character scale, feet, sorting and carried resources remain readable at normal zoom.

**Required implementation:** Connect four-direction idle, walk, work and carry animation to real input and interaction endpoints.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Do not create inventory from animation callbacks.

**Acceptance criteria:** Character scale, feet, sorting and carried resources remain readable at normal zoom.

**Counterfactual tests · CF-P16.02:** Skip the final work frame: the command result is unchanged and the pose returns to its correct state.

**Regression tests:** [UI-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2949) · [UI-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2950) · [VIS-V3-16](../../testing/VISUAL_QA.md#L40)

**Evidence requirements**

- Record build, schema, content version, seed, setup, commands, expected/actual and CF-P16.02.
- Store a review record with actual reviewer, scope, artifacts and limits in docs/evidence/.
- Open and inspect affected wide and compact desktop captures; record pixel, lighting and UI observations, then recapture after fixes. Inspect motion when animation changes.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p16-03"></a>

### P16.03 · `src/view/customers/` · `src/sim/retail/`

**Dependencies:** [P16.02](TASKS.md#task-p16-02); cần các cổng phase [P03](../P03/OVERVIEW.md).

**Source:** [CUSTOMERS](../../gameplay/CUSTOMERS.md) · **V2→V3:** new — Yêu cầu mới V3; thêm task riêng để có dependency và evidence kiểm được.

**Design intent:** Một Family Farm nhỏ chứng minh game đọc được, đẹp, chơi được và tiếp tục phát triển trên architecture thật. Task outcome: A sale consumes an actual product; presentation pools of 0, 8 or 16 customers produce the same economic result.

**Expected experience:** A sale consumes an actual product; presentation pools of 0, 8 or 16 customers produce the same economic result.

**Required implementation:** Connect shop customers, queues, checkout and carrying poses to committed P03 retail receipts.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Do not conceal a money timer behind customer animation.

**Acceptance criteria:** A sale consumes an actual product; presentation pools of 0, 8 or 16 customers produce the same economic result.

**Counterfactual tests · CF-P16.03:** Leave shelves empty across service slots: customers may move, but no revenue receipt is created.

**Regression tests:** [SHOP-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2813) · [SHOP-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2814)

**Evidence requirements**

- Record build, schema, content version, seed, setup, commands, expected/actual and CF-P16.03.
- Store a review record with actual reviewer, scope, artifacts and limits in docs/evidence/.
- Open and inspect affected wide and compact desktop captures; record pixel, lighting and UI observations, then recapture after fixes. Inspect motion when animation changes.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p16-04"></a>

### P16.04 · `public/assets/crops/carrot/` · `src/view/crops/`

**Dependencies:** [P16.02](TASKS.md#task-p16-02); cần các cổng phase [P03](../P03/OVERVIEW.md).

**Source:** [ASSET_MANIFEST](../../design/ASSET_MANIFEST.md) · **V2→V3:** new — Yêu cầu mới V3; thêm task riêng để có dependency và evidence kiểm được.

**Design intent:** Một Family Farm nhỏ chứng minh game đọc được, đẹp, chơi được và tiếp tục phát triển trên architecture thật. Task outcome: Ready and empty states are readable in a resized desktop window; cycle ID, yield and save state remain correct.

**Expected experience:** Ready and empty states are readable in a resized desktop window; cycle ID, yield and save state remain correct.

**Required implementation:** Produce and connect one complete carrot visual lifecycle: empty, planted, growing, ready and harvested.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Do not shorten the 15-second growth interval or alter yield to make a demonstration faster.

**Acceptance criteria:** Ready and empty states are readable in a resized desktop window; cycle ID, yield and save state remain correct. Preserve the free starter and 3.0.0 imports. Replant at zero, snapshot work and keep mastery independent.

**Counterfactual tests · CF-P16.04:** Disable harvest effects and harvest the same cycle: the result is still exactly 4 carrots.

**Regression tests:** [FARM-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2807) · [VIS-V3-01](../../testing/VISUAL_QA.md#L25) · [CHEST-01](../../testing/V3_TEST_CASES.md#L111)

**Evidence requirements**

- Record build, schema, content version, seed, setup, commands, expected/actual and CF-P16.04.
- Store a review record with actual reviewer, scope, artifacts and limits in docs/evidence/.
- Open and inspect affected wide and compact desktop captures; record pixel, lighting and UI observations, then recapture after fixes. Inspect motion when animation changes.
- CHEST-01 — record actual state and observed results for implemented scope. Keep later integration open.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p16-05"></a>

### P16.05 · `src/content/world.ts` · `src/view/world/`

**Dependencies:** [P16.01](TASKS.md#task-p16-01); cần các cổng phase [P03](../P03/OVERVIEW.md).

**Source:** [WORLD_DESIGN](../../design/WORLD_DESIGN.md) · **V2→V3:** new — Yêu cầu mới V3; thêm task riêng để có dependency và evidence kiểm được.

**Design intent:** Một Family Farm nhỏ chứng minh game đọc được, đẹp, chơi được và tiếp tục phát triển trên architecture thật. Task outcome: Bridge navigation, collision and visual bounds agree; camera movement reveals no tile seams.

**Expected experience:** Bridge navigation, collision and visual bounds agree; camera movement reveals no tile seams.

**Required implementation:** Finish the slice terrain, dirt path, riverbank, bridge, trees, flowers and occlusion on the 16-pixel grid.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Do not use perspective or an isometric grid to hide footprint mistakes.

**Acceptance criteria:** Bridge navigation, collision and visual bounds agree; camera movement reveals no tile seams. Load both authored home variants and ranch as permitted. Check stable ID links, glades, full occupancy, paths and endpoints.

**Counterfactual tests · CF-P16.05:** Block the bridge in a test fixture and target the opposite bank: navigation must not cross water.

**Regression tests:** [UI-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2950) · [VIS-V3-16](../../testing/VISUAL_QA.md#L40) · [MAP-BEDS-01](../../testing/V3_TEST_CASES.md#L116)

**Evidence requirements**

- Record build, schema, content version, seed, setup, commands, expected/actual and CF-P16.05.
- Store a review record with actual reviewer, scope, artifacts and limits in docs/evidence/.
- Open and inspect affected wide and compact desktop captures; record pixel, lighting and UI observations, then recapture after fixes. Inspect motion when animation changes.
- MAP-BEDS-01 — record actual state and observed results for implemented scope. Keep later integration open.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p16-06"></a>

### P16.06 · `src/sim/factory/` · `src/content/recipes.ts` · `tests/sim/factory/`

**Dependencies:** [P16.01](TASKS.md#task-p16-01); cần các cổng phase [P03](../P03/OVERVIEW.md).

**Source:** [PROCESSING](../../gameplay/PROCESSING.md) · **V2→V3:** new — Yêu cầu mới V3; thêm task riêng để có dependency và evidence kiểm được.

**Design intent:** Một Family Farm nhỏ chứng minh game đọc được, đẹp, chơi được và tiếp tục phát triển trên architecture thật. Task outcome: Inputs are consumed once and output is granted once; animation reflects idle, running, starved and blocked state.

**Expected experience:** Inputs are consumed once and output is granted once; animation reflects idle, running, starved and blocked state.

**Required implementation:** Implement a real Juicer primitive with 3 apples to 1 juice, recipe snapshot, reservation, start, completion and pending output; P07 extends the machine catalog.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Do not use a decorative machine that manufactures free inputs or outputs outside an explicitly labeled fixture.

**Acceptance criteria:** Inputs are consumed once and output is granted once; animation reflects idle, running, starved and blocked state.

**Counterfactual tests · CF-P16.06:** Fill storage when the batch completes, reload twice, then free one slot: exactly 1 juice is received.

**Regression tests:** [MACH-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2815) · [MACH-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2816) · [INV-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2803)

**Evidence requirements**

- Record build, schema, content version, seed, setup, commands, expected/actual and CF-P16.06.
- Store a review record with actual reviewer, scope, artifacts and limits in docs/evidence/.
- Open and inspect affected wide and compact desktop captures; record pixel, lighting and UI observations, then recapture after fixes. Inspect motion when animation changes.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p16-07"></a>

### P16.07 · `src/ui/Hud.ts` · `src/ui/panels/`

**Dependencies:** [P16.03](TASKS.md#task-p16-03) · [P16.06](TASKS.md#task-p16-06); cần các cổng phase [P03](../P03/OVERVIEW.md).

**Source:** [SCREEN_SPECIFICATIONS](../../design/SCREEN_SPECIFICATIONS.md) · **V2→V3:** new — Yêu cầu mới V3; thêm task riêng để có dependency và evidence kiểm được.

**Design intent:** Một Family Farm nhỏ chứng minh game đọc được, đẹp, chơi được và tiếp tục phát triển trên architecture thật. Task outcome: A player completes the loop through real UI; modal focus and camera input do not interfere.

**Expected experience:** A player completes the loop through real UI; modal focus and camera input do not interfere.

**Required implementation:** Connect the HUD and one interaction panel to selectors and commands, including loading, error, disabled, desktop resizing, mouse and keyboard behavior. Walk the first loop in English, including focus and errors.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- DOM text or a success toast must not become the authoritative transaction.

**Acceptance criteria:** A player completes the loop through real UI; modal focus and camera input do not interfere. The English UI stays readable through desktop resizing. Verify smooth anchored wheel zoom, Fit Map, pan and the same hit ID at min/max and after resize. Profile culling under desktop budgets.

**Counterfactual tests · CF-P16.07:** Reduce the wallet to one less than a quote: both UI and command handler reject the purchase consistently.

**Regression tests:** [UI-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2951) · [UI-04](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2952) · [UI-05](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2953) · [VIS-V3-15](../../testing/VISUAL_QA.md#L39) · [COPY-EN-01](../../testing/V3_TEST_CASES.md#L97) · [COPY-EN-02](../../testing/V3_TEST_CASES.md#L98) · [MAP-ZOOM-01](../../testing/V3_TEST_CASES.md#L117)

**Evidence requirements**

- Record build, schema, content version, seed, setup, commands, expected/actual and CF-P16.07.
- Store a review record with actual reviewer, scope, artifacts and limits in docs/evidence/.
- Open and inspect affected wide and compact desktop captures; record pixel, lighting and UI observations, then recapture after fixes. Inspect motion when animation changes.
- Record COPY-EN-01, COPY-EN-02 on the applicable surfaces, including locale, desktop viewport, expected labels and actual results.
- MAP-ZOOM-01 — record actual state and observed results for implemented scope. Keep later integration open.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p16-08"></a>

### P16.08 · `src/view/feedback/` · `src/platform/audio/`

**Dependencies:** [P16.04](TASKS.md#task-p16-04) · [P16.07](TASKS.md#task-p16-07); cần các cổng phase [P03](../P03/OVERVIEW.md).

**Source:** [GAME_FEEL](../../design/GAME_FEEL.md) · **V2→V3:** new — Yêu cầu mới V3; thêm task riêng để có dependency và evidence kiểm được.

**Design intent:** Một Family Farm nhỏ chứng minh game đọc được, đẹp, chơi được và tiếp tục phát triển trên architecture thật. Task outcome: Disabling motion or sound preserves all rewards and still communicates results through readable text or icons.

**Expected experience:** Disabling motion or sound preserves all rewards and still communicates results through readable text or icons.

**Required implementation:** Add harvest, coin and audio feedback from committed events with concurrency limits and reduced-motion alternatives.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Do not grant rewards when an effect finishes.

**Acceptance criteria:** Disabling motion or sound preserves all rewards and still communicates results through readable text or icons.

**Counterfactual tests · CF-P16.08:** Mute audio, reduce motion and skip coin travel: wallet and inventory match the full-effects run.

**Regression tests:** [UI-07](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2955) · [LUCK-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2811)

**Evidence requirements**

- Record build, schema, content version, seed, setup, commands, expected/actual and CF-P16.08.
- Store a review record with actual reviewer, scope, artifacts and limits in docs/evidence/.
- Open and inspect affected wide and compact desktop captures; record pixel, lighting and UI observations, then recapture after fixes. Inspect motion when animation changes.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p16-09"></a>

### P16.09 · `src/view/renderer/WorldPipeline.ts` · `src/view/effects/`

**Dependencies:** [P16.05](TASKS.md#task-p16-05) · [P16.08](TASKS.md#task-p16-08); cần các cổng phase [P03](../P03/OVERVIEW.md).

**Source:** [RENDERING_ARCHITECTURE](../../design/RENDERING_ARCHITECTURE.md) · **V2→V3:** new — Yêu cầu mới V3; thêm task riêng để có dependency và evidence kiểm được.

**Design intent:** Một Family Farm nhỏ chứng minh game đọc được, đẹp, chơi được và tiếp tục phát triển trên architecture thật. Task outcome: The slice demonstrates the intended visual quality without losing pixel silhouettes or readable text.

**Expected experience:** The slice demonstrates the intended visual quality without losing pixel silhouettes or readable text.

**Required implementation:** Integrate P15 sunlight, contact/cast shadows, animated water and selective bloom into the playable slice.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Do not remove required water or bloom to bypass an unresolved implementation problem.

**Acceptance criteria:** The slice demonstrates the intended visual quality without losing pixel silhouettes or readable text.

**Counterfactual tests · CF-P16.09:** Run the same scene and timeline on Low and Ultra: authoritative snapshots match and only specified presentation features differ.

**Regression tests:** [VIS-V3-01](../../testing/VISUAL_QA.md#L25) · [VIS-V3-14](../../testing/VISUAL_QA.md#L38)

**Evidence requirements**

- Record build, schema, content version, seed, setup, commands, expected/actual and CF-P16.09.
- Store a review record with actual reviewer, scope, artifacts and limits in docs/evidence/.
- Open and inspect affected wide and compact desktop captures; record pixel, lighting and UI observations, then recapture after fixes. Inspect motion when animation changes.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p16-10"></a>

### P16.10 · `src/platform/save/` · `tests/e2e/slice-save.spec.ts`

**Dependencies:** [P16.06](TASKS.md#task-p16-06) · [P16.07](TASKS.md#task-p16-07); cần các cổng phase [P03](../P03/OVERVIEW.md).

**Source:** [SAVE_SYSTEM](../../architecture/SAVE_SYSTEM.md) · **V2→V3:** new — Yêu cầu mới V3; thêm task riêng để có dependency và evidence kiểm được.

**Design intent:** Một Family Farm nhỏ chứng minh game đọc được, đẹp, chơi được và tiếp tục phát triển trên architecture thật. Task outcome: Growth, retail and pending machine output survive reload; no separate temporary save system is used.

**Expected experience:** Growth, retail and pending machine output survive reload; no separate temporary save system is used.

**Required implementation:** Verify slice save, reload, import and backup through the production IndexedDB adapter and one-writer ownership.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Do not reset the profile because assets are slow or a scene failed to load.

**Acceptance criteria:** Growth, retail and pending machine output survive reload; no separate temporary save system is used.

**Counterfactual tests · CF-P16.10:** Terminate before and after a sale commit: recovery yields the complete before-state or after-state with no duplicate receipt.

**Regression tests:** [SAVE-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2873) · [SAVE-09](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2879)

**Evidence requirements**

- Record build, schema, content version, seed, setup, commands, expected/actual and CF-P16.10.
- Store a review record with actual reviewer, scope, artifacts and limits in docs/evidence/.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p16-11"></a>

### P16.11 · `docs/evidence/` · `tests/e2e/visual-slice.spec.ts`

**Dependencies:** [P16.09](TASKS.md#task-p16-09) · [P16.10](TASKS.md#task-p16-10); cần các cổng phase [P03](../P03/OVERVIEW.md).

**Source:** [VISUAL_VERTICAL_SLICE](../../design/VISUAL_VERTICAL_SLICE.md) · **V2→V3:** new — Yêu cầu mới V3; thêm task riêng để có dependency và evidence kiểm được.

**Design intent:** Một Family Farm nhỏ chứng minh game đọc được, đẹp, chơi được và tiếp tục phát triển trên architecture thật. Task outcome: Record concrete observations about pixels, lighting, readability and interaction, alongside actual device and timing evidence.

**Expected experience:** Record concrete observations about pixels, lighting, readability and interaction, alongside actual device and timing evidence.

**Required implementation:** Play the loop and inspect wide and compact desktop captures against both approved references; evaluate animation, input, game feel and frame timing.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Do not mark visual QA passed without opening captures or substitute concept art for gameplay evidence.

**Acceptance criteria:** Record concrete observations about pixels, lighting, readability and interaction, alongside actual device and timing evidence.

**Counterfactual tests · CF-P16.11:** Hide a critical button or insert a sprite with the wrong density in an isolated review fixture: the reviewer identifies it and inspects the corrected capture.

**Regression tests:** [VIS-V3-01](../../testing/VISUAL_QA.md#L25) · [VIS-V3-12](../../testing/VISUAL_QA.md#L36) · [VIS-V3-13](../../testing/VISUAL_QA.md#L37) · [VIS-V3-16](../../testing/VISUAL_QA.md#L40)

**Evidence requirements**

- Record build, schema, content version, seed, setup, commands, expected/actual and CF-P16.11.
- Store a review record with actual reviewer, scope, artifacts and limits in docs/evidence/.
- Open and inspect affected wide and compact desktop captures; record pixel, lighting and UI observations, then recapture after fixes. Inspect motion when animation changes.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p16-12"></a>

### P16.12 · `docs/evidence/` · `preview/index.html` · `deployment workflow`

**Dependencies:** [P16.11](TASKS.md#task-p16-11); cần các cổng phase [P03](../P03/OVERVIEW.md).

**Source:** [REVIEW_WORKFLOW](../../rules/REVIEW_WORKFLOW.md) · **V2→V3:** new — Yêu cầu mới V3; thêm task riêng để có dependency và evidence kiểm được.

**Design intent:** Một Family Farm nhỏ chứng minh game đọc được, đẹp, chơi được và tiếp tục phát triển trên architecture thật. Task outcome: A missing visual gate blocks dependent content work; independent work may continue only where the dependency graph permits.

**Expected experience:** A missing visual gate blocks dependent content work; independent work may continue only where the dependency graph permits.

**Required implementation:** Run an independent slice review, freeze the accepted visual grammar and record defects/regressions before mass production. After the independent slice gate passes, perform the already-authorized root promotion and verify the live build while preserving the demo and save-transfer rules. Verify the English entry and matching live smoke at cutover.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Do not lower acceptance criteria merely to close the visual milestone.

**Acceptance criteria:** A missing visual gate blocks dependent content work; independent work may continue only where the dependency graph permits. Actual root cutover belongs here, after visual approval, with live build/save evidence; this future task does not deploy during the design revision. The promoted game reports lang=en and preserves English profile flows.

**Counterfactual tests · CF-P16.12:** Remove a required compact desktop capture or its build identity: the gate remains unverified until the correct evidence is inspected.

**Regression tests:** [VIS-V3-01](../../testing/VISUAL_QA.md#L25) · [WEB-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2946) · [WEB-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2945) · [SAVE-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2873) · [COPY-EN-01](../../testing/V3_TEST_CASES.md#L97)

**Evidence requirements**

- Record build, schema, content version, seed, setup, commands, expected/actual and CF-P16.12.
- Store a review record with actual reviewer, scope, artifacts and limits in docs/evidence/.
- Open and inspect affected wide and compact desktop captures; record pixel, lighting and UI observations, then recapture after fixes. Inspect motion when animation changes.
- Record COPY-EN-01 on the applicable surfaces, including locale, desktop viewport, expected labels and actual results.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Independent review is required; record reviewer, scope and reviewed build.

**Publication evidence scope:** root; this is an implementation-phase gate, not authorization to deploy during this documentation revision.
