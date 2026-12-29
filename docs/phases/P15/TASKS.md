# P15 · Task contracts V3

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.1](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

Mọi thẻ có chín trường chất lượng bắt buộc. Source of truth là [v3-model.json](../../../tools/validation/v3-model.json). Không sửa trang sinh bằng tay hoặc thay acceptance để hợp thức hóa implementation.

<a id="task-p15-01"></a>

### P15.01 · `docs/design/VISUAL_TARGET.md` · `references/approved/`

**Dependencies:** —; cần các cổng phase [P01](../P01/OVERVIEW.md).

**Source:** [VISUAL_TARGET](../../design/VISUAL_TARGET.md) · **V2→V3:** new — Yêu cầu mới V3; thêm task riêng để có dependency và evidence kiểm được.

**Design intent:** Thiết lập ngôn ngữ hình ảnh và pipeline thật trước khi làm world và sản xuất hàng loạt. Task outcome: Keep original image bytes; treat depicted layouts and numbers as concept details rather than gameplay rules.

**Expected experience:** Keep original image bytes; treat depicted layouts and numbers as concept details rather than gameplay rules.

**Required implementation:** Inspect both approved images, record provenance and measured pixel, character and building ratios in VISUAL_TARGET.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Do not approve a newly generated image merely because it resembles your own output.

**Acceptance criteria:** Keep original image bytes; treat depicted layouts and numbers as concept details rather than gameplay rules.

**Counterfactual tests · CF-P15.01:** Change the concept layout while preserving pixel grammar: style can remain valid. Remove a reference: report the missing source rather than fabricating approval.

**Regression tests:** [VIS-V3-01](../../testing/VISUAL_QA.md#L25) · [VIS-V3-16](../../testing/VISUAL_QA.md#L40)

**Evidence requirements**

- Record build, schema, content version, seed, setup, commands, expected/actual and CF-P15.01.
- Store a review record with actual reviewer, scope, artifacts and limits in docs/evidence/.
- Open and inspect affected wide and compact desktop captures; record pixel, lighting and UI observations, then recapture after fixes. Inspect motion when animation changes.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p15-02"></a>

### P15.02 · `docs/design/PIXEL_ART_RULES.md` · `src/content/palettes.ts`

**Dependencies:** [P15.01](TASKS.md#task-p15-01); cần các cổng phase [P01](../P01/OVERVIEW.md).

**Source:** [PIXEL_ART_RULES](../../design/PIXEL_ART_RULES.md) · **V2→V3:** new — Yêu cầu mới V3; thêm task riêng để có dependency và evidence kiểm được.

**Design intent:** Thiết lập ngôn ngữ hình ảnh và pipeline thật trước khi làm world và sản xuất hàng loạt. Task outcome: Every scale and ramp has explicit values; final assets use the same pixel density and rectangular top-down grid.

**Expected experience:** Every scale and ramp has explicit values; final assets use the same pixel density and rectangular top-down grid.

**Required implementation:** Define the 16×16 terrain grid, native sprite scale, material HEX ramps, collision footprints and sorting anchors.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Do not smooth pixels or modify reference images to excuse inconsistent assets.

**Acceptance criteria:** Every scale and ramp has explicit values; final assets use the same pixel density and rectangular top-down grid.

**Counterfactual tests · CF-P15.02:** Insert one sprite with twice the intended pixel density: review and dimension checks identify its asset ID.

**Regression tests:** [VIS-V3-15](../../testing/VISUAL_QA.md#L39) · [VIS-V3-16](../../testing/VISUAL_QA.md#L40)

**Evidence requirements**

- Record build, schema, content version, seed, setup, commands, expected/actual and CF-P15.02.
- Store a review record with actual reviewer, scope, artifacts and limits in docs/evidence/.
- Open and inspect affected wide and compact desktop captures; record pixel, lighting and UI observations, then recapture after fixes. Inspect motion when animation changes.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p15-03"></a>

### P15.03 · `tools/assets/validate-manifest.mjs` · `public/assets/manifest.json`

**Dependencies:** [P15.02](TASKS.md#task-p15-02); cần các cổng phase [P01](../P01/OVERVIEW.md).

**Source:** [ASSET_MANIFEST](../../design/ASSET_MANIFEST.md) · **V2→V3:** new — Yêu cầu mới V3; thêm task riêng để có dependency và evidence kiểm được.

**Design intent:** Thiết lập ngôn ngữ hình ảnh và pipeline thật trước khi làm world và sản xuất hàng loạt. Task outcome: Planned records may have no produced file; a release cannot accept missing, unapproved or placeholder assets.

**Expected experience:** Planned records may have no produced file; a release cannot accept missing, unapproved or placeholder assets.

**Required implementation:** Implement manifest fields and validation for source/export paths, license, approval, frame states and produced-image dimensions.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- File existence alone does not prove an asset has all required states.

**Acceptance criteria:** Planned records may have no produced file; a release cannot accept missing, unapproved or placeholder assets.

**Counterfactual tests · CF-P15.03:** Remove a required ready frame or change native dimensions: validation fails before packing.

**Regression tests:** [WEB-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2945) · [VIEW-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2958)

**Evidence requirements**

- Record build, schema, content version, seed, setup, commands, expected/actual and CF-P15.03.
- Store a review record with actual reviewer, scope, artifacts and limits in docs/evidence/.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p15-04"></a>

### P15.04 · `art/source/` · `public/assets/sprites/`

**Dependencies:** [P15.03](TASKS.md#task-p15-03); cần các cổng phase [P01](../P01/OVERVIEW.md).

**Source:** [ASSET_PIPELINE](../../design/ASSET_PIPELINE.md) · **V2→V3:** new — Yêu cầu mới V3; thêm task riêng để có dependency và evidence kiểm được.

**Design intent:** Thiết lập ngôn ngữ hình ảnh và pipeline thật trước khi làm world và sản xuất hàng loạt. Task outcome: Assets remain separate, editable and traceable to their origin; intentional pixel clusters remain readable.

**Expected experience:** Assets remain separate, editable and traceable to their origin; intentional pixel clusters remain readable.

**Required implementation:** Build the source-sprite to transparent-export to frame-review workflow and produce the minimal terrain, character and crop set.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Do not place invisible interaction buttons over a screenshot or substitute rectangles for final sprites.

**Acceptance criteria:** Assets remain separate, editable and traceable to their origin; intentional pixel clusters remain readable.

**Counterfactual tests · CF-P15.04:** Replace runtime sprites with one concept backdrop: the manifest and visual review reject the substitution.

**Regression tests:** [VIS-V3-01](../../testing/VISUAL_QA.md#L25) · [VIS-V3-16](../../testing/VISUAL_QA.md#L40)

**Evidence requirements**

- Record build, schema, content version, seed, setup, commands, expected/actual and CF-P15.04.
- Store a review record with actual reviewer, scope, artifacts and limits in docs/evidence/.
- Open and inspect affected wide and compact desktop captures; record pixel, lighting and UI observations, then recapture after fixes. Inspect motion when animation changes.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p15-05"></a>

### P15.05 · `tools/assets/pack-atlases.ts` · `public/assets/atlases/`

**Dependencies:** [P15.04](TASKS.md#task-p15-04); cần các cổng phase [P01](../P01/OVERVIEW.md).

**Source:** [ASSET_PIPELINE](../../design/ASSET_PIPELINE.md) · **V2→V3:** new — Yêu cầu mới V3; thêm task riêng để có dependency và evidence kiểm được.

**Design intent:** Thiết lập ngôn ngữ hình ảnh và pipeline thật trước khi làm world và sản xuất hàng loạt. Task outcome: Atlas edges do not bleed at supported zooms; repacking preserves runtime asset IDs and map bundle membership.

**Expected experience:** Atlas edges do not bleed at supported zooms; repacking preserves runtime asset IDs and map bundle membership.

**Required implementation:** Pack shared, Family, market, crop, ranch and effects atlases with padding, extrusion, nearest sampling and an explicit mipmap policy.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Do not hardcode atlas coordinates inside gameplay logic.

**Acceptance criteria:** Atlas edges do not bleed at supported zooms; repacking preserves runtime asset IDs and map bundle membership.

**Counterfactual tests · CF-P15.05:** Repack to different UV positions: all IDs still resolve, with no neighbor colors bleeding through edges.

**Regression tests:** [VIS-V3-16](../../testing/VISUAL_QA.md#L40) · [PERF-V3-10](../../testing/PERFORMANCE.md#L32)

**Evidence requirements**

- Record build, schema, content version, seed, setup, commands, expected/actual and CF-P15.05.
- Store a review record with actual reviewer, scope, artifacts and limits in docs/evidence/.
- Open and inspect affected wide and compact desktop captures; record pixel, lighting and UI observations, then recapture after fixes. Inspect motion when animation changes.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p15-06"></a>

### P15.06 · `src/view/renderer/bootstrap.ts`

**Dependencies:** [P15.03](TASKS.md#task-p15-03); cần các cổng phase [P01](../P01/OVERVIEW.md).

**Source:** [RENDERING_ARCHITECTURE](../../design/RENDERING_ARCHITECTURE.md) · **V2→V3:** new — Yêu cầu mới V3; thêm task riêng để có dependency và evidence kiểm được.

**Design intent:** Thiết lập ngôn ngữ hình ảnh và pipeline thật trước khi làm world và sản xuất hàng loạt. Task outcome: Official documentation supports the chosen APIs and backend; missing features produce the defined fallback or actionable boot error.

**Expected experience:** Official documentation supports the chosen APIs and backend; missing features produce the defined fallback or actionable boot error.

**Required implementation:** Initialize PixiJS v8 asynchronously with the pinned version, a WebGL baseline, capability probes and observable failure paths.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Do not claim a GLSL shader also works on WebGPU without a corresponding implementation and test.

**Acceptance criteria:** Official documentation supports the chosen APIs and backend; missing features produce the defined fallback or actionable boot error.

**Counterfactual tests · CF-P15.06:** Disable a required capability: select the documented fallback with a reason, rather than silently omitting an effect.

**Regression tests:** [WEB-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2945) · [VIEW-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2958)

**Evidence requirements**

- Record build, schema, content version, seed, setup, commands, expected/actual and CF-P15.06.
- Store a review record with actual reviewer, scope, artifacts and limits in docs/evidence/.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p15-07"></a>

### P15.07 · `src/view/renderer/WorldPipeline.ts`

**Dependencies:** [P15.05](TASKS.md#task-p15-05) · [P15.06](TASKS.md#task-p15-06); cần các cổng phase [P01](../P01/OVERVIEW.md).

**Source:** [RENDERING_ARCHITECTURE](../../design/RENDERING_ARCHITECTURE.md) · **V2→V3:** new — Yêu cầu mới V3; thêm task riêng để có dependency và evidence kiểm được.

**Design intent:** Thiết lập ngôn ngữ hình ảnh và pipeline thật trước khi làm world và sản xuất hàng loạt. Task outcome: Sorting anchors and material order are explicit; selective bloom preserves the pixel grid and UI text.

**Expected experience:** Sorting anchors and material order are explicit; selective bloom preserves the pixel grid and UI text.

**Required implementation:** Build ground, water, shadow, object, emissive and post-processing passes with DOM UI outside world effects.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Do not filter the UI or rebuild authoritative state inside a rendering callback.

**Acceptance criteria:** Sorting anchors and material order are explicit; selective bloom preserves the pixel grid and UI text.

**Counterfactual tests · CF-P15.07:** Disable world post-processing: UI bounds and text stay identical while canopy occlusion remains correct.

**Regression tests:** [VIS-V3-15](../../testing/VISUAL_QA.md#L39) · [VIS-V3-16](../../testing/VISUAL_QA.md#L40)

**Evidence requirements**

- Record build, schema, content version, seed, setup, commands, expected/actual and CF-P15.07.
- Store a review record with actual reviewer, scope, artifacts and limits in docs/evidence/.
- Open and inspect affected wide and compact desktop captures; record pixel, lighting and UI observations, then recapture after fixes. Inspect motion when animation changes.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p15-08"></a>

### P15.08 · `src/view/effects/LightingSystem.ts` · `ShadowSystem.ts`

**Dependencies:** [P15.07](TASKS.md#task-p15-07); cần các cổng phase [P01](../P01/OVERVIEW.md).

**Source:** [LIGHTING](../../design/LIGHTING.md) · **V2→V3:** new — Yêu cầu mới V3; thêm task riêng để có dependency và evidence kiểm được.

**Design intent:** Thiết lập ngôn ngữ hình ảnh và pipeline thật trước khi làm world và sản xuất hàng loạt. Task outcome: Every light and shadow has masks, update frequency, cost and a Low-preset fallback.

**Expected experience:** Every light and shadow has masks, update frequency, cost and a Low-preset fallback.

**Required implementation:** Implement baseline sunlight, ambient tint, contact shadows and cast shadows using the documented sprite, baked or GPU method.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Do not use one yellow overlay for every material or call a fixed shadow dynamic lighting.

**Acceptance criteria:** Every light and shadow has masks, update frequency, cost and a Low-preset fallback.

**Counterfactual tests · CF-P15.08:** Change sunlight direction: shadows move consistently while collision, hit tests and economic state stay unchanged.

**Regression tests:** [VIS-V3-01](../../testing/VISUAL_QA.md#L25) · [VIS-V3-08](../../testing/VISUAL_QA.md#L32)

**Evidence requirements**

- Record build, schema, content version, seed, setup, commands, expected/actual and CF-P15.08.
- Store a review record with actual reviewer, scope, artifacts and limits in docs/evidence/.
- Open and inspect affected wide and compact desktop captures; record pixel, lighting and UI observations, then recapture after fixes. Inspect motion when animation changes.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p15-09"></a>

### P15.09 · `src/view/effects/WaterRenderer.ts`

**Dependencies:** [P15.07](TASKS.md#task-p15-07); cần các cổng phase [P01](../P01/OVERVIEW.md).

**Source:** [WATER_SHADER](../../design/WATER_SHADER.md) · **V2→V3:** new — Yêu cầu mới V3; thêm task riêng để có dependency và evidence kiểm được.

**Design intent:** Thiết lập ngôn ngữ hình ảnh và pipeline thật trước khi làm world và sản xuất hàng loạt. Task outcome: Bridge shadows, shore alignment and crisp pixels work; advanced channels are assigned to P19.

**Expected experience:** Bridge shadows, shore alignment and crisp pixels work; advanced channels are assigned to P19.

**Required implementation:** Implement baseline water depth colors, animated UVs, shore masks and the defined glint/reflection quality paths.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Do not replace required animated water with a flat blue rectangle.

**Acceptance criteria:** Bridge shadows, shore alignment and crisp pixels work; advanced channels are assigned to P19.

**Counterfactual tests · CF-P15.09:** Change zoom, camera and quality: shore masks remain aligned and fallback behavior matches the preset contract.

**Regression tests:** [VIS-V3-16](../../testing/VISUAL_QA.md#L40) · [PERF-V3-05](../../testing/PERFORMANCE.md#L27)

**Evidence requirements**

- Record build, schema, content version, seed, setup, commands, expected/actual and CF-P15.09.
- Store a review record with actual reviewer, scope, artifacts and limits in docs/evidence/.
- Open and inspect affected wide and compact desktop captures; record pixel, lighting and UI observations, then recapture after fixes. Inspect motion when animation changes.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p15-10"></a>

### P15.10 · `src/ui/tokens.css` · `src/ui/components/` · preview/profile UI and smoke tests

**Dependencies:** [P15.02](TASKS.md#task-p15-02) · [P15.06](TASKS.md#task-p15-06); cần các cổng phase [P01](../P01/OVERVIEW.md).

**Source:** [UI_DESIGN_SYSTEM](../../design/UI_DESIGN_SYSTEM.md) · **V2→V3:** new — Yêu cầu mới V3; thêm task riêng để có dependency và evidence kiểm được.

**Design intent:** Thiết lập ngôn ngữ hình ảnh và pipeline thật trước khi làm world và sản xuất hàng loạt. Task outcome: Important targets reach 44 CSS px, English text is readable, and controls have complete interaction states.

**Expected experience:** Important targets reach 44 CSS px, English text is readable, and controls have complete interaction states.

**Required implementation:** Build UI tokens and reusable controls for navy panels, ivory text, gold accents, original pixel icons and visible keyboard focus and mouse support. Inventory and translate existing preview bootstrap, profile, title, save/import and recovery text to English. Update tests/e2e/profile.spec.ts and tools/qa/smoke-profile.mjs in the same change.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Do not use emoji, default browser controls or click-through modals as finished UI.

**Acceptance criteria:** Important targets reach 44 CSS px, English text is readable, and controls have complete interaction states. Verify lang=en, English create/continue/recovery labels, en-US formatting and a Unicode farm name after save/reload. Preserve schema, IndexedDB namespaces and canonical IDs.

**Counterfactual tests · CF-P15.10:** Open a panel and type W or E: the player remains still; a disabled command explains its actual reason. Switch browser preferences to vi-VN. All game copy stays English and a Unicode farm name survives reload.

**Regression tests:** [UI-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2951) · [UI-04](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2952) · [VIS-V3-15](../../testing/VISUAL_QA.md#L39) · [COPY-EN-01](../../testing/V3_TEST_CASES.md#L97)

**Evidence requirements**

- Record build, schema, content version, seed, setup, commands, expected/actual and CF-P15.10.
- Store a review record with actual reviewer, scope, artifacts and limits in docs/evidence/.
- Open and inspect affected wide and compact desktop captures; record pixel, lighting and UI observations, then recapture after fixes. Inspect motion when animation changes.
- Record COPY-EN-01 on the applicable surfaces, including locale, desktop viewport, expected labels and actual results.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p15-11"></a>

### P15.11 · `src/view/assets/BundleManager.ts` · `RenderTexturePool.ts`

**Dependencies:** [P15.05](TASKS.md#task-p15-05) · [P15.06](TASKS.md#task-p15-06); cần các cổng phase [P01](../P01/OVERVIEW.md).

**Source:** [MULTI_MAP_ARCHITECTURE](../../architecture/MULTI_MAP_ARCHITECTURE.md) · **V2→V3:** new — Yêu cầu mới V3; thêm task riêng để có dependency và evidence kiểm được.

**Design intent:** Thiết lập ngôn ngữ hình ảnh và pipeline thật trước khi làm world và sản xuất hàng loạt. Task outcome: Releasing one map does not destroy a shared texture still in use; unused map resources can leave GPU memory.

**Expected experience:** Releasing one map does not destroy a shared texture still in use; unused map resources can leave GPU memory.

**Required implementation:** Implement bundle acquisition/release, reference counts, render-texture pools and the context-recovery ownership contract.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Do not destroy shared caches prematurely or accumulate listeners after Retry.

**Acceptance criteria:** Releasing one map does not destroy a shared texture still in use; unused map resources can leave GPU memory.

**Counterfactual tests · CF-P15.11:** Acquire a shared atlas twice and release once: it remains valid. Release the final lease: eviction follows the documented policy.

**Regression tests:** [MAP-01](../../testing/V3_TEST_CASES.md#L28) · [PERF-V3-10](../../testing/PERFORMANCE.md#L32) · [PERF-V3-11](../../testing/PERFORMANCE.md#L33)

**Evidence requirements**

- Record build, schema, content version, seed, setup, commands, expected/actual and CF-P15.11.
- Store a review record with actual reviewer, scope, artifacts and limits in docs/evidence/.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p15-12"></a>

### P15.12 · `docs/evidence/` · `tests/render/foundation.spec.ts`

**Dependencies:** [P15.08](TASKS.md#task-p15-08) · [P15.09](TASKS.md#task-p15-09) · [P15.10](TASKS.md#task-p15-10) · [P15.11](TASKS.md#task-p15-11); cần các cổng phase [P01](../P01/OVERVIEW.md).

**Source:** [VISUAL_TARGET](../../design/VISUAL_TARGET.md) · **V2→V3:** new — Yêu cầu mới V3; thêm task riêng để có dependency và evidence kiểm được.

**Design intent:** Thiết lập ngôn ngữ hình ảnh và pipeline thật trước khi làm world và sản xuất hàng loạt. Task outcome: The reviewer inspects references, captures and resource counters; a technical scene is not claimed as a gameplay slice.

**Expected experience:** The reviewer inspects references, captures and resource counters; a technical scene is not claimed as a gameplay slice.

**Required implementation:** Review a technical scene containing native pixel grids, packed sprites, lighting, water and UI before P02.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- A successful build is not sufficient evidence to approve art quality.

**Acceptance criteria:** The reviewer inspects references, captures and resource counters; a technical scene is not claimed as a gameplay slice.

**Counterfactual tests · CF-P15.12:** Switch sampling from nearest to linear in an isolated fixture: visible blur must fail the visual gate.

**Regression tests:** [VIS-V3-14](../../testing/VISUAL_QA.md#L38) · [VIS-V3-15](../../testing/VISUAL_QA.md#L39) · [VIS-V3-16](../../testing/VISUAL_QA.md#L40)

**Evidence requirements**

- Record build, schema, content version, seed, setup, commands, expected/actual and CF-P15.12.
- Store a review record with actual reviewer, scope, artifacts and limits in docs/evidence/.
- Open and inspect affected wide and compact desktop captures; record pixel, lighting and UI observations, then recapture after fixes. Inspect motion when animation changes.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.
