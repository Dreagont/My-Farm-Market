# P19 · Task contracts V3

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.0](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

Mọi thẻ có chín trường chất lượng bắt buộc. Source of truth là [v3-model.json](../../../tools/validation/v3-model.json). Không sửa trang sinh bằng tay hoặc thay acceptance để hợp thức hóa implementation.

<a id="task-p19-01"></a>

### P19.01 · `src/view/quality/GraphicsPresets.ts` · `SettingsPanel`

**Dependencies:** —; cần các cổng phase [P12](../P12/OVERVIEW.md).

**Source:** [GRAPHICS_PRESETS](../../design/GRAPHICS_PRESETS.md) · **V2→V3:** new — Yêu cầu mới V3; thêm task riêng để có dependency và evidence kiểm được.

**Design intent:** Bốn preset tạo cảnh sống động và giữ mọi tín hiệu gameplay; hoạt động kinh tế giống nhau ở mọi preset. Task outcome: Every preset preserves pixel readability and gameplay; required presentation features match its contract.

**Expected experience:** Every preset preserves pixel readability and gameplay; required presentation features match its contract.

**Required implementation:** Implement Low, Medium, High and Ultra feature matrices, persisted settings and explicit capability fallback reasons.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Do not silently remove a difficult feature from a preset that promises it.

**Acceptance criteria:** Every preset preserves pixel readability and gameplay; required presentation features match its contract.

**Counterfactual tests · CF-P19.01:** Run all four presets with one seed and timeline: authoritative state is identical and only declared visual features differ.

**Regression tests:** [VIS-V3-14](../../testing/VISUAL_QA.md#L38) · [SIM-MAP-07](../../testing/V3_TEST_CASES.md#L72)

**Evidence requirements**

- Record build, schema, content version, seed, setup, commands, expected/actual and CF-P19.01.
- Store a review record with actual reviewer, scope, artifacts and limits in docs/evidence/.
- Open and inspect affected wide and compact desktop captures; record pixel, lighting and UI observations, then recapture after fixes. Inspect motion when animation changes.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p19-02"></a>

### P19.02 · `src/view/effects/LightingSystem.ts`

**Dependencies:** [P19.01](TASKS.md#task-p19-01); cần các cổng phase [P12](../P12/OVERVIEW.md).

**Source:** [LIGHTING](../../design/LIGHTING.md) · **V2→V3:** new — Yêu cầu mới V3; thêm task riêng để có dependency và evidence kiểm được.

**Design intent:** Bốn preset tạo cảnh sống động và giữ mọi tín hiệu gameplay; hoạt động kinh tế giống nhau ở mọi preset. Task outcome: Material masks, uniforms and ordering preserve warm/cool contrast, silhouettes and readable UI.

**Expected experience:** Material masks, uniforms and ordering preserve warm/cool contrast, silhouettes and readable UI.

**Required implementation:** Implement sunlight, time-of-day and weather ambient light, plus point, lantern, building and machine lights within update budgets.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Do not call a fixed baked time-of-day image dynamic lighting.

**Acceptance criteria:** Material masks, uniforms and ordering preserve warm/cool contrast, silhouettes and readable UI.

**Counterfactual tests · CF-P19.02:** Change time/weather while another map is active: returning uses the current clock without running hidden-map lighting updates.

**Regression tests:** [VIS-V3-08](../../testing/VISUAL_QA.md#L32) · [VIS-V3-09](../../testing/VISUAL_QA.md#L33)

**Evidence requirements**

- Record build, schema, content version, seed, setup, commands, expected/actual and CF-P19.02.
- Store a review record with actual reviewer, scope, artifacts and limits in docs/evidence/.
- Open and inspect affected wide and compact desktop captures; record pixel, lighting and UI observations, then recapture after fixes. Inspect motion when animation changes.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p19-03"></a>

### P19.03 · `src/view/effects/ShadowSystem.ts`

**Dependencies:** [P19.02](TASKS.md#task-p19-02); cần các cổng phase [P12](../P12/OVERVIEW.md).

**Source:** [SHADOWS](../../design/SHADOWS.md) · **V2→V3:** new — Yêu cầu mới V3; thêm task riêng để có dependency và evidence kiểm được.

**Design intent:** Bốn preset tạo cảnh sống động và giữ mọi tín hiệu gameplay; hoạt động kinh tế giống nhau ở mọi preset. Task outcome: Shadow direction, length, sorting and footprint agree; caches and desktop GPU fallbacks are explicit.

**Expected experience:** Shadow direction, length, sorting and footprint agree; caches and desktop GPU fallbacks are explicit.

**Required implementation:** Implement directional, contact, tree canopy and ground shadows plus the chosen ambient-occlusion approximation.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Do not use expensive per-pixel CPU lighting or obscure required interaction feedback.

**Acceptance criteria:** Shadow direction, length, sorting and footprint agree; caches and desktop GPU fallbacks are explicit.

**Counterfactual tests · CF-P19.03:** Move a tree or building: only the affected shadow area is invalidated and render targets do not leak.

**Regression tests:** [VIS-V3-08](../../testing/VISUAL_QA.md#L32) · [VIS-V3-16](../../testing/VISUAL_QA.md#L40)

**Evidence requirements**

- Record build, schema, content version, seed, setup, commands, expected/actual and CF-P19.03.
- Store a review record with actual reviewer, scope, artifacts and limits in docs/evidence/.
- Open and inspect affected wide and compact desktop captures; record pixel, lighting and UI observations, then recapture after fixes. Inspect motion when animation changes.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p19-04"></a>

### P19.04 · `src/view/effects/WaterRenderer.ts` · `shaders/`

**Dependencies:** [P19.01](TASKS.md#task-p19-01); cần các cổng phase [P12](../P12/OVERVIEW.md).

**Source:** [WATER_SHADER](../../design/WATER_SHADER.md) · **V2→V3:** new — Yêu cầu mới V3; thêm task riêng để có dependency và evidence kiểm được.

**Design intent:** Bốn preset tạo cảnh sống động và giữ mọi tín hiệu gameplay; hoạt động kinh tế giống nhau ở mọi preset. Task outcome: Masks, inputs, uniforms, order and backend support are explicit; the final composition remains crisp.

**Expected experience:** Masks, inputs, uniforms, order and backend support are explicit; the final composition remains crisp.

**Required implementation:** Implement full water channels: depth, ripples, reflection, refraction, caustics, shoreline foam, glints and bridge shadows by quality.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Do not substitute flat blue water where the selected preset requires full effects.

**Acceptance criteria:** Masks, inputs, uniforms, order and backend support are explicit; the final composition remains crisp.

**Counterfactual tests · CF-P19.04:** Resize, zoom and restore context: reflection/shore alignment stays correct and cosmetic water never consumes gameplay RNG.

**Regression tests:** [VIS-V3-09](../../testing/VISUAL_QA.md#L33) · [VIS-V3-14](../../testing/VISUAL_QA.md#L38) · [VIS-V3-16](../../testing/VISUAL_QA.md#L40)

**Evidence requirements**

- Record build, schema, content version, seed, setup, commands, expected/actual and CF-P19.04.
- Store a review record with actual reviewer, scope, artifacts and limits in docs/evidence/.
- Open and inspect affected wide and compact desktop captures; record pixel, lighting and UI observations, then recapture after fixes. Inspect motion when animation changes.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p19-05"></a>

### P19.05 · `src/view/effects/EnvironmentEffects.ts`

**Dependencies:** [P19.01](TASKS.md#task-p19-01); cần các cổng phase [P12](../P12/OVERVIEW.md).

**Source:** [VFX](../../design/VFX.md) · **V2→V3:** new — Yêu cầu mới V3; thêm task riêng để có dependency và evidence kiểm được.

**Design intent:** Bốn preset tạo cảnh sống động và giữ mọi tín hiệu gameplay; hoạt động kinh tế giống nhau ở mọi preset. Task outcome: Pools, culling and particle budgets are enforced while weather simulation remains independent.

**Expected experience:** Pools, culling and particle budgets are enforced while weather simulation remains independent.

**Required implementation:** Implement wind in grass/foliage, leaves, pollen, dust, butterflies, rain, sun shafts and dappled sunlight with quality and motion controls.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Particle counts must not determine growth buffs or mutation outcomes.

**Acceptance criteria:** Pools, culling and particle budgets are enforced while weather simulation remains independent.

**Counterfactual tests · CF-P19.05:** Enable reduced motion and switch away: cosmetic work falls or stops, but the weather timeline and mutation rules remain unchanged.

**Regression tests:** [VIS-V3-09](../../testing/VISUAL_QA.md#L33) · [VIS-V3-11](../../testing/VISUAL_QA.md#L35) · [PERF-V3-05](../../testing/PERFORMANCE.md#L27)

**Evidence requirements**

- Record build, schema, content version, seed, setup, commands, expected/actual and CF-P19.05.
- Store a review record with actual reviewer, scope, artifacts and limits in docs/evidence/.
- Open and inspect affected wide and compact desktop captures; record pixel, lighting and UI observations, then recapture after fixes. Inspect motion when animation changes.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p19-06"></a>

### P19.06 · `src/view/effects/PostProcessing.ts`

**Dependencies:** [P19.02](TASKS.md#task-p19-02) · [P19.04](TASKS.md#task-p19-04); cần các cổng phase [P12](../P12/OVERVIEW.md).

**Source:** [POST_PROCESSING](../../design/POST_PROCESSING.md) · **V2→V3:** new — Yêu cầu mới V3; thêm task riêng để có dependency và evidence kiểm được.

**Design intent:** Bốn preset tạo cảnh sống động và giữ mọi tín hiệu gameplay; hoạt động kinh tế giống nhau ở mọi preset. Task outcome: World pixels remain defined and DOM UI stays outside effects; important highlights do not obscure actions or rare-item indicators.

**Expected experience:** World pixels remain defined and DOM UI stays outside effects; important highlights do not obscure actions or rare-item indicators.

**Required implementation:** Implement selective emissive bloom, color grading, highlight control and optional vignette within accessibility limits.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Do not use full-screen blur to imitate a painted concept image.

**Acceptance criteria:** World pixels remain defined and DOM UI stays outside effects; important highlights do not obscure actions or rare-item indicators.

**Counterfactual tests · CF-P19.06:** Use the highest valid bloom setting: text stays sharp, and turning effects off still leaves alternative information.

**Regression tests:** [VIS-V3-14](../../testing/VISUAL_QA.md#L38) · [VIS-V3-15](../../testing/VISUAL_QA.md#L39)

**Evidence requirements**

- Record build, schema, content version, seed, setup, commands, expected/actual and CF-P19.06.
- Store a review record with actual reviewer, scope, artifacts and limits in docs/evidence/.
- Open and inspect affected wide and compact desktop captures; record pixel, lighting and UI observations, then recapture after fixes. Inspect motion when animation changes.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p19-07"></a>

### P19.07 · `src/view/assets/` · `src/view/renderer/contextRecovery.ts`

**Dependencies:** [P19.03](TASKS.md#task-p19-03) · [P19.04](TASKS.md#task-p19-04) · [P19.06](TASKS.md#task-p19-06); cần các cổng phase [P12](../P12/OVERVIEW.md).

**Source:** [MULTI_MAP_ARCHITECTURE](../../architecture/MULTI_MAP_ARCHITECTURE.md) · **V2→V3:** new — Yêu cầu mới V3; thêm task riêng để có dependency và evidence kiểm được.

**Design intent:** Bốn preset tạo cảnh sống động và giữ mọi tín hiệu gameplay; hoạt động kinh tế giống nhau ở mọi preset. Task outcome: Restoration does not duplicate resources or listeners and never resets save/progression.

**Expected experience:** Restoration does not duplicate resources or listeners and never resets save/progression.

**Required implementation:** Implement render-target pooling, bundle eviction, context-loss restoration and the documented graphics fallbacks.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Do not retain every map atlas on GPU regardless of the memory policy.

**Acceptance criteria:** Restoration does not duplicate resources or listeners and never resets save/progression.

**Counterfactual tests · CF-P19.07:** Lose WebGL context during a map switch: Retry restores a legal scene at the same revision without NewGame.

**Regression tests:** [PERF-V3-10](../../testing/PERFORMANCE.md#L32) · [PERF-V3-11](../../testing/PERFORMANCE.md#L33) · [VIEW-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2970)

**Evidence requirements**

- Record build, schema, content version, seed, setup, commands, expected/actual and CF-P19.07.
- Store a review record with actual reviewer, scope, artifacts and limits in docs/evidence/.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p19-08"></a>

### P19.08 · `src/view/effects/WeatherPresentation.ts` · `src/platform/audio/`

**Dependencies:** [P19.02](TASKS.md#task-p19-02) · [P19.05](TASKS.md#task-p19-05) · [P19.06](TASKS.md#task-p19-06); cần các cổng phase [P12](../P12/OVERVIEW.md).

**Source:** [ANIMATION](../../design/ANIMATION.md) · **V2→V3:** new — Yêu cầu mới V3; thêm task riêng để có dependency và evidence kiểm được.

**Design intent:** Bốn preset tạo cảnh sống động và giữ mọi tín hiệu gameplay; hoạt động kinh tế giống nhau ở mọi preset. Task outcome: Repeated switches during transitions leave no ghost lights or duplicated audio; camera changes remain contextual.

**Expected experience:** Repeated switches during transitions leave no ghost lights or duplicated audio; camera changes remain contextual.

**Required implementation:** Connect night/rain transitions, map ambience, lamps, weather water and camera cues to the shared clock.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Do not add a new sound loop or listener on every mount without releasing it.

**Acceptance criteria:** Repeated switches during transitions leave no ghost lights or duplicated audio; camera changes remain contextual.

**Counterfactual tests · CF-P19.08:** Switch repeatedly and then hide the tab: only the active-map ambience existed beforehand and cosmetic activity stops afterward.

**Regression tests:** [VIS-V3-08](../../testing/VISUAL_QA.md#L32) · [VIS-V3-09](../../testing/VISUAL_QA.md#L33) · [MAP-09](../../testing/V3_TEST_CASES.md#L36)

**Evidence requirements**

- Record build, schema, content version, seed, setup, commands, expected/actual and CF-P19.08.
- Store a review record with actual reviewer, scope, artifacts and limits in docs/evidence/.
- Open and inspect affected wide and compact desktop captures; record pixel, lighting and UI observations, then recapture after fixes. Inspect motion when animation changes.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p19-09"></a>

### P19.09 · `tests/performance/map-switching.spec.ts`

**Dependencies:** [P19.07](TASKS.md#task-p19-07) · [P19.08](TASKS.md#task-p19-08); cần các cổng phase [P12](../P12/OVERVIEW.md).

**Source:** [PERFORMANCE](../../testing/PERFORMANCE.md) · **V2→V3:** new — Yêu cầu mới V3; thêm task riêng để có dependency và evidence kiểm được.

**Design intent:** Bốn preset tạo cảnh sống động và giữ mọi tín hiệu gameplay; hoạt động kinh tế giống nhau ở mọi preset. Task outcome: Report actual budgets and measurements, distinguishing cache plateaus from leaks;200–400 ms is a warm target.

**Expected experience:** Report actual budgets and measurements, distinguishing cache plateaus from leaks;200–400 ms is a warm target.

**Required implementation:** Measure 100 switches, warm/cold latency, resource unloading and stable memory counters across presets.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Do not inspect only JavaScript heap while ignoring GPU, listeners, workers and DOM.

**Acceptance criteria:** Report actual budgets and measurements, distinguishing cache plateaus from leaks;200–400 ms is a warm target.

**Counterfactual tests · CF-P19.09:** Extend the same sequence from 100 to 200 switches: live resources do not rise linearly and exactly one map renders.

**Regression tests:** [PERF-V3-08](../../testing/PERFORMANCE.md#L30) · [PERF-V3-09](../../testing/PERFORMANCE.md#L31) · [PERF-V3-10](../../testing/PERFORMANCE.md#L32) · [MAP-10](../../testing/V3_TEST_CASES.md#L37)

**Evidence requirements**

- Record build, schema, content version, seed, setup, commands, expected/actual and CF-P19.09.
- Store a review record with actual reviewer, scope, artifacts and limits in docs/evidence/.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p19-10"></a>

### P19.10 · `src/view/customers/` · `src/view/animals/` · `ActorPool`

**Dependencies:** [P19.05](TASKS.md#task-p19-05) · [P19.07](TASKS.md#task-p19-07); cần các cổng phase [P12](../P12/OVERVIEW.md).

**Source:** [SUPERMARKET_DESIGN](../../gameplay/SUPERMARKET_DESIGN.md) · **V2→V3:** new — Yêu cầu mới V3; thêm task riêng để có dependency và evidence kiểm được.

**Design intent:** Bốn preset tạo cảnh sống động và giữ mọi tín hiệu gameplay; hoạt động kinh tế giống nhau ở mọi preset. Task outcome: Huge quantities never instantiate one actor per item; shelves and queues still communicate real bottlenecks.

**Expected experience:** Huge quantities never instantiate one actor per item; shelves and queues still communicate real bottlenecks.

**Required implementation:** Implement bounded customer, animal and vehicle presentation pools and sampling tied to actual business activity.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Do not reduce economic activity or substitute unrelated random movement to meet visual budgets.

**Acceptance criteria:** Huge quantities never instantiate one actor per item; shelves and queues still communicate real bottlenecks.

**Counterfactual tests · CF-P19.10:** Render the same sales trace on Low and Ultra: actor counts differ but receipt totals and shelf depletion agree.

**Regression tests:** [PERF-V3-02](../../testing/PERFORMANCE.md#L24) · [PERF-V3-03](../../testing/PERFORMANCE.md#L25) · [SHOP-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2826)

**Evidence requirements**

- Record build, schema, content version, seed, setup, commands, expected/actual and CF-P19.10.
- Store a review record with actual reviewer, scope, artifacts and limits in docs/evidence/.
- Open and inspect affected wide and compact desktop captures; record pixel, lighting and UI observations, then recapture after fixes. Inspect motion when animation changes.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p19-11"></a>

### P19.11 · `tests/performance/` · `docs/evidence/`

**Dependencies:** [P19.09](TASKS.md#task-p19-09) · [P19.10](TASKS.md#task-p19-10); cần các cổng phase [P12](../P12/OVERVIEW.md).

**Source:** [PERFORMANCE_BUDGET](../../design/PERFORMANCE_BUDGET.md) · **V2→V3:** new — Yêu cầu mới V3; thêm task riêng để có dependency và evidence kiểm được.

**Design intent:** Bốn preset tạo cảnh sống động và giữ mọi tín hiệu gameplay; hoạt động kinh tế giống nhau ở mọi preset. Task outcome: Separate simulation, GPU, UI and GC costs; record frame p95, memory and loading measurements and every untested device.

**Expected experience:** Separate simulation, GPU, UI and GC costs; record frame p95, memory and loading measurements and every untested device.

**Required implementation:** Profile 72 global production plots, automation, maximum retail/animals/effects, full visible farm and sustained sessions on identified devices.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Do not benchmark a light scene and label it an endgame result.

**Acceptance criteria:** Separate simulation, GPU, UI and GC costs; record frame p95, memory and loading measurements and every untested device.

**Counterfactual tests · CF-P19.11:** Remove a required feature from a comparison run: coverage rejects the run as evidence of an equivalent optimization.

**Regression tests:** [PERF-V3-01](../../testing/PERFORMANCE.md#L23) · [PERF-V3-02](../../testing/PERFORMANCE.md#L24) · [PERF-V3-03](../../testing/PERFORMANCE.md#L25) · [PERF-V3-04](../../testing/PERFORMANCE.md#L26) · [PERF-V3-05](../../testing/PERFORMANCE.md#L27) · [PERF-V3-06](../../testing/PERFORMANCE.md#L28) · [PERF-V3-07](../../testing/PERFORMANCE.md#L29)

**Evidence requirements**

- Record build, schema, content version, seed, setup, commands, expected/actual and CF-P19.11.
- Store a review record with actual reviewer, scope, artifacts and limits in docs/evidence/.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p19-12"></a>

### P19.12 · `docs/evidence/` · `tests/e2e/visual-matrix.spec.ts`

**Dependencies:** [P19.11](TASKS.md#task-p19-11); cần các cổng phase [P12](../P12/OVERVIEW.md).

**Source:** [VISUAL_QA](../../testing/VISUAL_QA.md) · **V2→V3:** new — Yêu cầu mới V3; thêm task riêng để có dependency và evidence kiểm được.

**Design intent:** Bốn preset tạo cảnh sống động và giữ mọi tín hiệu gameplay; hoạt động kinh tế giống nhau ở mọi preset. Task outcome: Each required case has inspected artifacts or an explicit blocker; build success alone does not certify visuals or performance.

**Expected experience:** Each required case has inspected artifacts or an explicit blocker; build success alone does not certify visuals or performance.

**Required implementation:** Independently review the full scene, preset and desktop resize matrix; fix and rerun issues before P13 polish.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Do not lower quality standards to finish the phase.

**Acceptance criteria:** Each required case has inspected artifacts or an explicit blocker; build success alone does not certify visuals or performance.

**Counterfactual tests · CF-P19.12:** Remove the resized desktop evidence. The review stays incomplete even when full-window captures are present.

**Regression tests:** [VIS-V3-01](../../testing/VISUAL_QA.md#L25) · [VIS-V3-02](../../testing/VISUAL_QA.md#L26) · [VIS-V3-03](../../testing/VISUAL_QA.md#L27) · [VIS-V3-04](../../testing/VISUAL_QA.md#L28) · [VIS-V3-05](../../testing/VISUAL_QA.md#L29) · [VIS-V3-06](../../testing/VISUAL_QA.md#L30) · [VIS-V3-07](../../testing/VISUAL_QA.md#L31) · [VIS-V3-08](../../testing/VISUAL_QA.md#L32) · [VIS-V3-09](../../testing/VISUAL_QA.md#L33) · [VIS-V3-10](../../testing/VISUAL_QA.md#L34) · [VIS-V3-11](../../testing/VISUAL_QA.md#L35) · [VIS-V3-12](../../testing/VISUAL_QA.md#L36) · [VIS-V3-13](../../testing/VISUAL_QA.md#L37) · [VIS-V3-14](../../testing/VISUAL_QA.md#L38) · [VIS-V3-15](../../testing/VISUAL_QA.md#L39) · [VIS-V3-16](../../testing/VISUAL_QA.md#L40)

**Evidence requirements**

- Record build, schema, content version, seed, setup, commands, expected/actual and CF-P19.12.
- Store a review record with actual reviewer, scope, artifacts and limits in docs/evidence/.
- Open and inspect affected wide and compact desktop captures; record pixel, lighting and UI observations, then recapture after fixes. Inspect motion when animation changes.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.
