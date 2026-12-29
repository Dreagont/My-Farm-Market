# P11 · Task contracts V3

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.1](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

Mọi thẻ có chín trường chất lượng bắt buộc. Source of truth là [v3-model.json](../../../tools/validation/v3-model.json). Không sửa trang sinh bằng tay hoặc thay acceptance để hợp thức hóa implementation.

<a id="task-p11-01"></a>

### P11.01 · Land, building, view

**Dependencies:** —; cần các cổng phase [P10](../P10/OVERVIEW.md).

**Source:** [CROP_FARM_DESIGN](../../gameplay/CROP_FARM_DESIGN.md) · **V2→V3:** updated — Thay giả định V2 không phù hợp với một plot khởi đầu, ba business stages, shared economy hoặc 72 ô; giữ ID để truy vết.

**Design intent:** Bảo đảm 72 tổng là hai capacity riêng, không 72 tại một farm và không mất quyền đất cũ.

**Expected experience:** Ba map có đủ 72 ô sản xuất, 7 loài, 17 cây, 9 tier và 10 tuyến với progression vô hạn.

**Required implementation:** Hoàn thiện ownership/placement tới 36 Crop Farm và 36 Animal Farm sau Great Ranch; giữ các plot farm_home đã mua.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không giữ giả định một farm cố định hoặc cửa hàng một ô sau Grand Opening.
- Không làm sai phép đối chứng: Dùng 36 animal pens trước split → grant đủ 36 ranch plots; home ownership giữ nguyên, crop slots được giải phóng.

**Acceptance criteria:** 72 tổng là hai capacity riêng, không 72 tại một farm và không mất quyền đất cũ.

**Counterfactual tests · CF-P11.01:** Dùng 36 animal pens trước split → grant đủ 36 ranch plots; home ownership giữ nguyên, crop slots được giải phóng.

**Regression tests:** [UI-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2950)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P11.01 và ca hồi quy.
- Screenshot thật đã mở và nhận xét ở cửa sổ desktop rộng và thu gọn, kiểm chữ tiếng Anh và focus khi có UI; animation cần quan sát chuyển động, không chỉ ảnh tĩnh.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p11-02"></a>

### P11.02 · Store content, art

**Dependencies:** [P11.01](TASKS.md#task-p11-01) · [P18.07](../P18/TASKS.md#task-p18-07) · [P11.08](TASKS.md#task-p11-08); cần các cổng phase [P10](../P10/OVERVIEW.md).

**Source:** [SUPERMARKET_DESIGN](../../gameplay/SUPERMARKET_DESIGN.md) · **V2→V3:** split — P18.07 prepares conditional Tier 7 preview. P11.03–10 provide component/catalog proof; P11.02 completes real Tier 7–9 and late-route campaign integration after route-4 content exists, without fabricated unlock progress.

**Design intent:** Bảo đảm t9 là đại siêu thị với footprint riêng; nâng tier không mất stock hoặc employee progression.

**Expected experience:** Ba map có đủ 72 ô sản xuất, 7 loài, 17 cây, 9 tier và 10 tuyến với progression vô hạn.

**Required implementation:** Hoàn thiện Tier 7–9 trên market; Tier 7 chỉ mua riêng sau Stage 3, route 4 thật và 50m tiền. P18.07 chỉ chuẩn bị preview, không tự nâng tier.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không giữ giả định một farm cố định hoặc cửa hàng một ô sau Grand Opening.
- Do not omit the counterfactual: At Stage 3 / Tier 6 with 50m but without earned route 4, Tier 7 purchase remains rejected. After the genuine route milestone, run 6→7→8→9 and route progression; no fixture unlock flag, scene event or expansion receipt substitutes for the required player achievements.

**Acceptance criteria:** Start from legitimately reached Stage 3 / Tier 6, earn the real route-4 gate through the required route-3 deliveries and milestone, then purchase Tier 7 separately for 50m. Complete Tier 8/9 and routes 4–10 integration through normal commands. Tier 9 uses its separate supermarket footprint; stock, employee progression and policies survive every upgrade. Component/catalog fixtures cannot satisfy this campaign acceptance.

**Counterfactual tests · CF-P11.02:** At Stage 3 / Tier 6 with 50m but without earned route 4, Tier 7 purchase remains rejected. After the genuine route milestone, run 6→7→8→9 and route progression; no fixture unlock flag, scene event or expansion receipt substitutes for the required player achievements.

**Regression tests:** [BUILD-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2806) · [EXP-14](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2844) · [EXP-15](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2845)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P11.02 và ca hồi quy.
- Screenshot thật đã mở và nhận xét ở cửa sổ desktop rộng và thu gọn, kiểm chữ tiếng Anh và focus khi có UI; animation cần quan sát chuyển động, không chỉ ảnh tĩnh.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p11-03"></a>

### P11.03 · Crops, unlocks, Collection

**Dependencies:** —; cần các cổng phase [P10](../P10/OVERVIEW.md).

**Source:** [CONTENT_CATALOG](../../economy/CONTENT_CATALOG.md) · **V2→V3:** updated — D311-A/B replaces obsolete seed or layout semantics. Retain the ID and unrelated checks.

**Design intent:** Có đường mở không bắt buộc trúng RNG hiếm Component gate: verify catalog/source availability, locked previews and schema-valid isolated fixtures only. Actual late-tier campaign unlocks and routes 4–10 integration are verified by P11.02 and the P11 phase gate; fixture flags never count as player progress.

**Expected experience:** Ba map có đủ 72 ô sản xuất, 7 loài, 17 cây, 9 tier và 10 tuyến với progression vô hạn.

**Required implementation:** Thêm Sunflower King và Galaxy Fruit để đủ 17 giống

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.
- Component fixtures may supply a declared legal tier for isolated tests. They cannot satisfy the player unlock ledger or be described as a campaign. P11.02 and the P11 gate own real late-tier integration.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Withhold all random first copies. Verify guaranteed discovery for each of 17 types after its gate, including both final crops. Reject a missing rarity weight.

**Acceptance criteria:** Có đường mở không bắt buộc trúng RNG hiếm Component gate: verify catalog/source availability, locked previews and schema-valid isolated fixtures only. Actual late-tier campaign unlocks and routes 4–10 integration are verified by P11.02 and the P11 phase gate; fixture flags never count as player progress. Test eligible odds, guaranteed discovery, gated Secret, supply-only offers and zero Planter spending at the relevant gate.

**Counterfactual tests · CF-P11.03:** Withhold all random first copies. Verify guaranteed discovery for each of 17 types after its gate, including both final crops. Reject a missing rarity weight.

**Regression tests:** [§11.6](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2884) · [CHEST-03](../../testing/V3_TEST_CASES.md#L113)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P11.03 và ca hồi quy.
- Label each result as component fixture, locked-preview UI or actual campaign sequence; link deferred campaign integration to P11.02/P11 and final P14.02/P14.03.
- CHEST-03 — record actual state and observed results for implemented scope. Keep later integration open.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p11-04"></a>

### P11.04 · Mutation config, view

**Dependencies:** [P11.03](TASKS.md#task-p11-03); cần các cổng phase [P10](../P10/OVERVIEW.md).

**Source:** [MUTATIONS](../../gameplay/MUTATIONS.md) · **V2→V3:** updated — Retain implementation/content scope; make component evidence explicit and assign real late-tier/route campaign integration to P11.02 and the P11 gate to avoid a semantic dependency loop.

**Design intent:** Thực hiện Thêm Angelic, Celestial và Galaxy để đủ 9 mutation; định nghĩa nguồn, trọng số, hiệu ứng và bảo vệ để bảo vệ trải nghiệm của P11.

**Expected experience:** Ba map có đủ 72 ô sản xuất, 7 loài, 17 cây, 9 tier và 10 tuyến với progression vô hạn.

**Required implementation:** Thêm Angelic, Celestial và Galaxy để đủ 9 mutation; định nghĩa nguồn, trọng số, hiệu ứng và bảo vệ

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.
- Component fixtures may supply a declared legal tier for isolated tests. They cannot satisfy the player unlock ledger or be described as a campaign. P11.02 and the P11 gate own real late-tier integration.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Ép ba kết quả muộn tại biên nguồn thích hợp → đúng protection và Collection.

**Acceptance criteria:** Điều kiện mở kiểm được bằng seed ép kết quả và Collection Component gate: verify catalog/source availability, locked previews and schema-valid isolated fixtures only. Actual late-tier campaign unlocks and routes 4–10 integration are verified by P11.02 and the P11 phase gate; fixture flags never count as player progress.

**Counterfactual tests · CF-P11.04:** Ép ba kết quả muộn tại biên nguồn thích hợp → đúng protection và Collection.

**Regression tests:** [LUCK-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2810) · [INV-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2802)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P11.04 và ca hồi quy.
- Screenshot thật đã mở và nhận xét ở cửa sổ desktop rộng và thu gọn, kiểm chữ tiếng Anh và focus khi có UI; animation cần quan sát chuyển động, không chỉ ảnh tĩnh.
- Label each result as component fixture, locked-preview UI or actual campaign sequence; link deferred campaign integration to P11.02/P11 and final P14.02/P14.03.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p11-05"></a>

### P11.05 · Recipe config, supply graph

**Dependencies:** [P11.03](TASKS.md#task-p11-03); cần các cổng phase [P10](../P10/OVERVIEW.md).

**Source:** [PROCESSING](../../gameplay/PROCESSING.md) · **V2→V3:** updated — Retain implementation/content scope; make component evidence explicit and assign real late-tier/route campaign integration to P11.02 and the P11 gate to avoid a semantic dependency loop.

**Design intent:** Thực hiện Thêm mứt, kem và pizza; khai báo cây công thức và loại trái cây cụ thể cho kem để bảo vệ trải nghiệm của P11.

**Expected experience:** Ba map có đủ 72 ô sản xuất, 7 loài, 17 cây, 9 tier và 10 tuyến với progression vô hạn.

**Required implementation:** Thêm mứt, kem và pizza; khai báo cây công thức và loại trái cây cụ thể cho kem

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.
- Component fixtures may supply a declared legal tier for isolated tests. They cannot satisfy the player unlock ledger or be described as a campaign. P11.02 and the P11 gate own real late-tier integration.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Đổi trái cây sẵn có giữa mẻ kem → output không đổi theo kho mới.

**Acceptance criteria:** Không dùng lại nguyên liệu đã tiêu; loại trái cây của mẻ kem được chốt Component gate: verify catalog/source availability, locked previews and schema-valid isolated fixtures only. Actual late-tier campaign unlocks and routes 4–10 integration are verified by P11.02 and the P11 phase gate; fixture flags never count as player progress.

**Counterfactual tests · CF-P11.05:** Đổi trái cây sẵn có giữa mẻ kem → output không đổi theo kho mới.

**Regression tests:** [MACH-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2816)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P11.05 và ca hồi quy.
- Label each result as component fixture, locked-preview UI or actual campaign sequence; link deferred campaign integration to P11.02/P11 and final P14.02/P14.03.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p11-06"></a>

### P11.06 · Animal content

**Dependencies:** —; cần các cổng phase [P10](../P10/OVERVIEW.md).

**Source:** [ANIMAL_FARM_DESIGN](../../gameplay/ANIMAL_FARM_DESIGN.md) · **V2→V3:** updated — Retain implementation/content scope; make component evidence explicit and assign real late-tier/route campaign integration to P11.02 and the P11 gate to avoid a semantic dependency loop.

**Design intent:** Bảo đảm giữ dê/sữa dê của V2; không thay SKU trong recipe nếu chưa được cho phép; loài không chỉ đổi sprite.

**Expected experience:** Ba map có đủ 72 ô sản xuất, 7 loài, 17 cây, 9 tier và 10 tuyến với progression vô hạn.

**Required implementation:** Hoàn thiện 7 loài chicken, cow, sheep, pig, duck, bee, goat và golden_hen variant; pig có truffle source xác định.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.
- Component fixtures may supply a declared legal tier for isolated tests. They cannot satisfy the player unlock ledger or be described as a campaign. P11.02 and the P11 gate own real late-tier integration.

**Forbidden shortcuts**

- Không giữ giả định một farm cố định hoặc cửa hàng một ô sau Grand Opening.
- Không làm sai phép đối chứng: Recipe sữa bò chỉ có sữa dê → không chạy; pig source truffle vắng → unlock/source validator báo đúng ID.

**Acceptance criteria:** Giữ dê/sữa dê của V2; không thay SKU trong recipe nếu chưa được cho phép; loài không chỉ đổi sprite. Component gate: verify catalog/source availability, locked previews and schema-valid isolated fixtures only. Actual late-tier campaign unlocks and routes 4–10 integration are verified by P11.02 and the P11 phase gate; fixture flags never count as player progress.

**Counterfactual tests · CF-P11.06:** Recipe sữa bò chỉ có sữa dê → không chạy; pig source truffle vắng → unlock/source validator báo đúng ID.

**Regression tests:** [INV-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2801)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P11.06 và ca hồi quy.
- Label each result as component fixture, locked-preview UI or actual campaign sequence; link deferred campaign integration to P11.02/P11 and final P14.02/P14.03.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p11-07"></a>

### P11.07 · Automation module, UI

**Dependencies:** [P11.01](TASKS.md#task-p11-01) · [P11.05](TASKS.md#task-p11-05); cần các cổng phase [P10](../P10/OVERVIEW.md).

**Source:** [AUTOMATION](../../gameplay/AUTOMATION.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Bộ lọc Drone và preset Farm Manager; revalidate các command khi áp dụng để bảo vệ trải nghiệm của P11.

**Expected experience:** Ba map có đủ 72 ô sản xuất, 7 loài, 17 cây, 9 tier và 10 tuyến với progression vô hạn.

**Required implementation:** Bộ lọc Drone và preset Farm Manager; revalidate các command khi áp dụng

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Áp preset cũ khi có đơn mới và mẫu khóa → revalidate, không tiêu khóa hoặc đổi quota.

**Acceptance criteria:** Có preview tác động; không lấy đồ khóa hoặc tăng quota đơn đang chạy

**Counterfactual tests · CF-P11.07:** Áp preset cũ khi có đơn mới và mẫu khóa → revalidate, không tiêu khóa hoặc đổi quota.

**Regression tests:** [INV-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2802) · [EXP-06](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2836)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P11.07 và ca hồi quy.
- Screenshot thật đã mở và nhận xét ở cửa sổ desktop rộng và thu gọn, kiểm chữ tiếng Anh và focus khi có UI; animation cần quan sát chuyển động, không chỉ ảnh tĩnh.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p11-08"></a>

### P11.08 · Export content, view

**Dependencies:** [P11.03](TASKS.md#task-p11-03) · [P11.05](TASKS.md#task-p11-05) · [P11.06](TASKS.md#task-p11-06); cần các cổng phase [P10](../P10/OVERVIEW.md).

**Source:** [EXPORT](../../gameplay/EXPORT.md) · **V2→V3:** split — Retain implementation/content scope; make component evidence explicit and assign real late-tier/route campaign integration to P11.02 and the P11 gate to avoid a semantic dependency loop.

**Design intent:** Thực hiện Mở tuyến 4–10 và các phương tiện/cảnh giao dùng chung bến để bảo vệ trải nghiệm của P11.

**Expected experience:** Ba map có đủ 72 ô sản xuất, 7 loài, 17 cây, 9 tier và 10 tuyến với progression vô hạn.

**Required implementation:** Implement routes 4–10 catalog, requirement evaluation, milestone logic and shared-dock vehicles/scenes. Prove route-4 eligibility rules at the Tier 6 boundary with valid component cases; later routes remain correctly locked in a normal save until their genuine progression predicates are met. Check translated route, order and item names.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.
- Component fixtures may supply a declared legal tier for isolated tests. They cannot satisfy the player unlock ledger or be described as a campaign. P11.02 and the P11 gate own real late-tier integration.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Do not omit the counterfactual: Five deliveries without the route milestone must not unlock the next route. A fixture-provided Tier 9 flag must not be copied into an actual player save or count as evidence that routes 4–10 were earned.

**Acceptance criteria:** Mỗi tuyến có yêu cầu 5 chuyến và đơn mốc thật; vẫn quay lại tuyến cũ được Component gate: verify catalog/source availability, locked previews and schema-valid isolated fixtures only. Actual late-tier campaign unlocks and routes 4–10 integration are verified by P11.02 and the P11 phase gate; fixture flags never count as player progress. English names match catalog IDs.

**Counterfactual tests · CF-P11.08:** Five deliveries without the route milestone must not unlock the next route. A fixture-provided Tier 9 flag must not be copied into an actual player save or count as evidence that routes 4–10 were earned.

**Regression tests:** [EXP-14](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2844) · [COPY-EN-02](../../testing/V3_TEST_CASES.md#L98)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P11.08 và ca hồi quy.
- Screenshot thật đã mở và nhận xét ở cửa sổ desktop rộng và thu gọn, kiểm chữ tiếng Anh và focus khi có UI; animation cần quan sát chuyển động, không chỉ ảnh tĩnh.
- Label each result as component fixture, locked-preview UI or actual campaign sequence; link deferred campaign integration to P11.02/P11 and final P14.02/P14.03.
- Record COPY-EN-02 on the applicable surfaces, including locale, desktop viewport, expected labels and actual results.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p11-09"></a>

### P11.09 · Galaxy progression

**Dependencies:** [P11.08](TASKS.md#task-p11-08); cần các cổng phase [P10](../P10/OVERVIEW.md).

**Source:** [PROGRESSION](../../gameplay/PROGRESSION.md) · **V2→V3:** updated — Retain implementation/content scope; make component evidence explicit and assign real late-tier/route campaign integration to P11.02 and the P11 gate to avoid a semantic dependency loop.

**Design intent:** Thực hiện Galaxy I trở đi tăng quota ×1.25; RP và huy hiệu theo công thức để bảo vệ trải nghiệm của P11.

**Expected experience:** Ba map có đủ 72 ô sản xuất, 7 loài, 17 cây, 9 tier và 10 tuyến với progression vô hạn.

**Required implementation:** Galaxy I trở đi tăng quota ×1.25; RP và huy hiệu theo công thức

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.
- Component fixtures may supply a declared legal tier for isolated tests. They cannot satisfy the player unlock ledger or be described as a campaign. P11.02 and the P11 gate own real late-tier integration.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Tăng bậc Galaxy nhiều lần rồi về tuyến cũ → vẫn chơi được, quota cũ giữ.

**Acceptance criteria:** Tăng bậc không tràn số; mọi quota được snapshot khi nhận Component gate: verify catalog/source availability, locked previews and schema-valid isolated fixtures only. Actual late-tier campaign unlocks and routes 4–10 integration are verified by P11.02 and the P11 phase gate; fixture flags never count as player progress.

**Counterfactual tests · CF-P11.09:** Tăng bậc Galaxy nhiều lần rồi về tuyến cũ → vẫn chơi được, quota cũ giữ.

**Regression tests:** [EXP-15](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2845)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P11.09 và ca hồi quy.
- Label each result as component fixture, locked-preview UI or actual campaign sequence; link deferred campaign integration to P11.02/P11 and final P14.02/P14.03.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p11-10"></a>

### P11.10 · Mastery config

**Dependencies:** [P11.03](TASKS.md#task-p11-03); cần các cổng phase [P10](../P10/OVERVIEW.md).

**Source:** [PROGRESSION](../../gameplay/PROGRESSION.md) · **V2→V3:** updated — Retain implementation/content scope; make component evidence explicit and assign real late-tier/route campaign integration to P11.02 and the P11 gate to avoid a semantic dependency loop.

**Design intent:** Thực hiện Mastery có mốc 1000/2500/5000 và phần thưởng sau đó để bảo vệ trải nghiệm của P11.

**Expected experience:** Ba map có đủ 72 ô sản xuất, 7 loài, 17 cây, 9 tier và 10 tuyến với progression vô hạn.

**Required implementation:** Mastery có mốc 1000/2500/5000 và phần thưởng sau đó

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.
- Component fixtures may supply a declared legal tier for isolated tests. They cannot satisfy the player unlock ledger or be described as a campaign. P11.02 and the P11 gate own real late-tier integration.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Mở skin ở ngưỡng mastery → không ép roll hiếm cho vụ sau.

**Acceptance criteria:** Skin và quyền tiếp cận không âm thầm biến thành bảo đảm đồ hiếm Component gate: verify catalog/source availability, locked previews and schema-valid isolated fixtures only. Actual late-tier campaign unlocks and routes 4–10 integration are verified by P11.02 and the P11 phase gate; fixture flags never count as player progress.

**Counterfactual tests · CF-P11.10:** Mở skin ở ngưỡng mastery → không ép roll hiếm cho vụ sau.

**Regression tests:** [PROG-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2822)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P11.10 và ca hồi quy.
- Label each result as component fixture, locked-preview UI or actual campaign sequence; link deferred campaign integration to P11.02/P11 and final P14.02/P14.03.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p11-11"></a>

### P11.11 · Rank math

**Dependencies:** —; cần các cổng phase [P10](../P10/OVERVIEW.md).

**Source:** [PROGRESSION](../../gameplay/PROGRESSION.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Divine Farmer từ 10²⁴; doanh thu tăng ×1000 thì thêm một bậc để bảo vệ trải nghiệm của P11.

**Expected experience:** Ba map có đủ 72 ô sản xuất, 7 loài, 17 cây, 9 tier và 10 tuyến với progression vô hạn.

**Required implementation:** Divine Farmer từ 10²⁴; doanh thu tăng ×1000 thì thêm một bậc

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: So 10²⁴−1 với 10²⁴ và ×1000 → đúng ranh giới bậc.

**Acceptance criteria:** So sánh 10²⁴ + 1 vẫn chính xác

**Counterfactual tests · CF-P11.11:** So 10²⁴−1 với 10²⁴ và ×1000 → đúng ranh giới bậc.

**Regression tests:** [PROG-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2821) · [NUM-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2798)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P11.11 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p11-12"></a>

### P11.12 · Format, UI, upgrade math

**Dependencies:** [P11.11](TASKS.md#task-p11-11); cần các cổng phase [P10](../P10/OVERVIEW.md).

**Source:** [UI_DESIGN_SYSTEM](../../design/UI_DESIGN_SYSTEM.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Hiển thị số lớn ngắn gọn với tooltip đầy đủ; Buy Max dùng tìm kiếm hiệu quả để bảo vệ trải nghiệm của P11.

**Expected experience:** Ba map có đủ 72 ô sản xuất, 7 loài, 17 cây, 9 tier và 10 tuyến với progression vô hạn.

**Required implementation:** Hiển thị số lớn ngắn gọn với tooltip đầy đủ; Buy Max dùng tìm kiếm hiệu quả

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Hai ví rút gọn giống nhau lệch 1 → tooltip và giao dịch vẫn phân biệt.

**Acceptance criteria:** UI phản hồi nhanh; giao dịch vẫn giữ số nguyên chính xác

**Counterfactual tests · CF-P11.12:** Hai ví rút gọn giống nhau lệch 1 → tooltip và giao dịch vẫn phân biệt.

**Regression tests:** [NUM-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2799) · [UI-05](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2953)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P11.12 và ca hồi quy.
- Screenshot thật đã mở và nhận xét ở cửa sổ desktop rộng và thu gọn, kiểm chữ tiếng Anh và focus khi có UI; animation cần quan sát chuyển động, không chỉ ảnh tĩnh.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p11-13"></a>

### P11.13 · Farm Manager Panel

**Dependencies:** [P11.07](TASKS.md#task-p11-07) · [P11.08](TASKS.md#task-p11-08); cần các cổng phase [P10](../P10/OVERVIEW.md).

**Source:** [SCREEN_SPECIFICATIONS](../../design/SCREEN_SPECIFICATIONS.md) · **V2→V3:** updated — Thay giả định V2 không phù hợp với một plot khởi đầu, ba business stages, shared economy hoặc 72 ô; giữ ID để truy vết.

**Design intent:** Bảo đảm thấy tradeoff throughput/feed/input/retail/export; áp preset không tự đặt lại đất hoặc bán animal.

**Expected experience:** Ba map có đủ 72 ô sản xuất, 7 loài, 17 cây, 9 tier và 10 tuyến với progression vô hạn.

**Required implementation:** Ba preset doanh nghiệp: crop retail, animal processing, mixed export; remote overview theo map.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không giữ giả định một farm cố định hoặc cửa hàng một ô sau Grand Opening.
- Không làm sai phép đối chứng: Đổi giữa ba preset với cùng input → thấy đánh đổi rate và nơi nghẽn.

**Acceptance criteria:** Thấy tradeoff throughput/feed/input/retail/export; áp preset không tự đặt lại đất hoặc bán animal.

**Counterfactual tests · CF-P11.13:** Đổi giữa ba preset với cùng input → thấy đánh đổi rate và nơi nghẽn.

**Regression tests:** [UI-08](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2956)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P11.13 và ca hồi quy.
- Screenshot thật đã mở và nhận xét ở cửa sổ desktop rộng và thu gọn, kiểm chữ tiếng Anh và focus khi có UI; animation cần quan sát chuyển động, không chỉ ảnh tĩnh.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p11-14"></a>

### P11.14 · Save, content loader

**Dependencies:** [P11.04](TASKS.md#task-p11-04) · [P11.05](TASKS.md#task-p11-05) · [P11.06](TASKS.md#task-p11-06) · [P11.07](TASKS.md#task-p11-07) · [P11.09](TASKS.md#task-p11-09); cần các cổng phase [P10](../P10/OVERVIEW.md).

**Source:** [SAVE_SYSTEM](../../architecture/SAVE_SYSTEM.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Migration nội dung mới giữ ID và version của bảng; không tự xóa ID chưa nhận diện để bảo vệ trải nghiệm của P11.

**Expected experience:** Ba map có đủ 72 ô sản xuất, 7 loài, 17 cây, 9 tier và 10 tuyến với progression vô hạn.

**Required implementation:** Migration nội dung mới giữ ID và version của bảng; không tự xóa ID chưa nhận diện

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Gặp ID lạ trong save P10 → giữ bản gốc, không xóa đơn hoặc mẻ.

**Acceptance criteria:** Save P10 lên P11 giữ nguyên đơn, mẫu và mẻ đang xử lý

**Counterfactual tests · CF-P11.14:** Gặp ID lạ trong save P10 → giữ bản gốc, không xóa đơn hoặc mẻ.

**Regression tests:** [SAVE-06](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2876)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P11.14 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p11-15"></a>

### P11.15 · Numeric, performance checks

**Dependencies:** [P11.09](TASKS.md#task-p11-09) · [P11.10](TASKS.md#task-p11-10) · [P11.12](TASKS.md#task-p11-12) · [P11.14](TASKS.md#task-p11-14); cần các cổng phase [P10](../P10/OVERVIEW.md).

**Source:** [VFX](../../design/VFX.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Fixture level 1000/5000, quantity 10²¹ và 30 ngày offline để bảo vệ trải nghiệm của P11.

**Expected experience:** Ba map có đủ 72 ô sản xuất, 7 loài, 17 cây, 9 tier và 10 tuyến với progression vô hạn.

**Required implementation:** Fixture level 1000/5000, quantity 10²¹ và 30 ngày offline

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Tăng qty 1.000→10²¹ cùng bố cục → số sprite không tăng theo qty.

**Acceptance criteria:** Số object không tăng theo lượng hàng

**Counterfactual tests · CF-P11.15:** Tăng qty 1.000→10²¹ cùng bố cục → số sprite không tăng theo qty.

**Regression tests:** [OFF-10](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2870) · [VIEW-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2959)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P11.15 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.
