# P06 · Task contracts V3

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.1](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

Mọi thẻ có chín trường chất lượng bắt buộc. Source of truth là [v3-model.json](../../../tools/validation/v3-model.json). Không sửa trang sinh bằng tay hoặc thay acceptance để hợp thức hóa implementation.

<a id="task-p06-01"></a>

### P06.01 · `src/content/lucky.ts`, sampler

**Dependencies:** —; cần các cổng phase [P05](../P05/OVERVIEW.md).

**Source:** [LUCKY_HARVEST](../../gameplay/LUCKY_HARVEST.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Cài 7 nhánh Lucky theo bảng basis points và intervals nửa mở để bảo vệ trải nghiệm của P06.

**Expected experience:** Thu được bất ngờ, giữ an toàn mẫu hiếm và hiểu nguồn/quyền sở hữu của chúng.

**Required implementation:** Cài 7 nhánh Lucky theo bảng basis points và intervals nửa mở

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Ép mẫu ở hai phía mọi ranh giới nửa mở → đúng một nhánh, bảng thật giữ nguyên.

**Acceptance criteria:** Tổng 10000; biên mỗi khoảng có fixture

**Counterfactual tests · CF-P06.01:** Ép mẫu ở hai phía mọi ranh giới nửa mở → đúng một nhánh, bảng thật giữ nguyên.

**Regression tests:** [LUCK-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2810)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P06.01 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p06-02"></a>

### P06.02 · Harvest resolution

**Dependencies:** [P06.01](TASKS.md#task-p06-01); cần các cổng phase [P05](../P05/OVERVIEW.md).

**Source:** [SIMULATION](../../architecture/SIMULATION.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Mỗi field cycle một lượt; tutorial Golden thay lượt thường một lần để bảo vệ trải nghiệm của P06.

**Expected experience:** Thu được bất ngờ, giữ an toàn mẫu hiếm và hiểu nguồn/quyền sở hữu của chúng.

**Required implementation:** Mỗi field cycle một lượt; tutorial Golden thay lượt thường một lần

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Reload sát lần Golden và thu lại → một grant thay roll thường.

**Acceptance criteria:** Manual/harvester/reload không tạo lượt khác

**Counterfactual tests · CF-P06.02:** Reload sát lần Golden và thu lại → một grant thay roll thường.

**Regression tests:** [FARM-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2807) · [FARM-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2809)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P06.02 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p06-03"></a>

### P06.03 · `src/sim/specimens/`

**Dependencies:** [P06.02](TASKS.md#task-p06-02); cần các cổng phase [P05](../P05/OVERVIEW.md).

**Source:** [MUTATIONS](../../gameplay/MUTATIONS.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Roll size+mutation cho tối đa một candidate, Lucky forced attribute theo quy tắc để bảo vệ trải nghiệm của P06.

**Expected experience:** Thu được bất ngờ, giữ an toàn mẫu hiếm và hiểu nguồn/quyền sở hữu của chúng.

**Required implementation:** Roll size+mutation cho tối đa một candidate, Lucky forced attribute theo quy tắc

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Ép nhánh Giant cùng mutation → tối đa một candidate.

**Acceptance criteria:** Không cộng hai sample khi Lucky Golden/Giant

**Counterfactual tests · CF-P06.03:** Ép nhánh Giant cùng mutation → tối đa một candidate.

**Regression tests:** [FARM-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2808) · [LUCK-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2810)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P06.03 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p06-04"></a>

### P06.04 · Inventory integration

**Dependencies:** [P06.03](TASKS.md#task-p06-03); cần các cổng phase [P05](../P05/OVERVIEW.md).

**Source:** [COLLECTION](../../gameplay/COLLECTION.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Tách 1 sản phẩm khi tạo sample; normal candidate không cần object riêng để bảo vệ trải nghiệm của P06.

**Expected experience:** Thu được bất ngờ, giữ an toàn mẫu hiếm và hiểu nguồn/quyền sở hữu của chúng.

**Required implementation:** Tách 1 sản phẩm khi tạo sample; normal candidate không cần object riêng

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Ép mẫu trên yield 1 → ordinary 0, sample 1.

**Acceptance criteria:** Tổng ordinary+sample bằng yield được phép

**Counterfactual tests · CF-P06.04:** Ép mẫu trên yield 1 → ordinary 0, sample 1.

**Regression tests:** [INV-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2801)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P06.04 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p06-05"></a>

### P06.05 · Lucky effects

**Dependencies:** [P06.04](TASKS.md#task-p06-04); cần các cổng phase [P05](../P05/OVERVIEW.md).

**Source:** [LUCKY_HARVEST](../../gameplay/LUCKY_HARVEST.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Extra 25% min 1, DoubleMoney gắn mẫu một lần, Lucky/Secret Seed update permanent copies by cycle ID để bảo vệ trải nghiệm của P06.

**Expected experience:** Thu được bất ngờ, giữ an toàn mẫu hiếm và hiểu nguồn/quyền sở hữu của chúng.

**Required implementation:** Extra 25% min 1, DoubleMoney gắn mẫu một lần, Lucky/Secret Seed update permanent copies by cycle ID

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Tách lô rồi nhập lại → không nhân bonus hay sinh hạt mới.

**Acceptance criteria:** Chia lô không làm tăng bonus; bonus không áp export Test eligible odds, guaranteed discovery, gated Secret, supply-only offers and zero Planter spending at the relevant gate.

**Counterfactual tests · CF-P06.05:** Tách lô rồi nhập lại → không nhân bonus hay sinh hạt mới.

**Regression tests:** [FARM-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2808) · [CHEST-03](../../testing/V3_TEST_CASES.md#L113)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P06.05 và ca hồi quy.
- CHEST-03 — record actual state and observed results for implemented scope. Keep later integration open.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p06-06"></a>

### P06.06 · Collection commands

**Dependencies:** [P06.04](TASKS.md#task-p06-04); cần các cổng phase [P05](../P05/OVERVIEW.md).

**Source:** [COLLECTION](../../gameplay/COLLECTION.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Auto-protect Giant+ và mutation policy; Lock/Unlock/Display/Sell confirmation để bảo vệ trải nghiệm của P06.

**Expected experience:** Thu được bất ngờ, giữ an toàn mẫu hiếm và hiểu nguồn/quyền sở hữu của chúng.

**Required implementation:** Auto-protect Giant+ và mutation policy; Lock/Unlock/Display/Sell confirmation

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Khóa mẫu duy nhất và chạy mọi consumer → không nguồn tự động nào lấy được.

**Acceptance criteria:** Tất cả auto consumer loại mẫu khóa

**Counterfactual tests · CF-P06.06:** Khóa mẫu duy nhất và chạy mọi consumer → không nguồn tự động nào lấy được.

**Regression tests:** [INV-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2802)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P06.06 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p06-07"></a>

### P06.07 · CollectionPanel

**Dependencies:** [P06.06](TASKS.md#task-p06-06); cần các cổng phase [P05](../P05/OVERVIEW.md).

**Source:** [COLLECTION](../../gameplay/COLLECTION.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện CollectionIndex, filter, mới, weight record, provenance và so sánh để bảo vệ trải nghiệm của P06.

**Expected experience:** Thu được bất ngờ, giữ an toàn mẫu hiếm và hiểu nguồn/quyền sở hữu của chúng.

**Required implementation:** CollectionIndex, filter, mới, weight record, provenance và so sánh

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Đổi mẫu trưng bày → không clone bản cũ và không mất kỷ lục.

**Acceptance criteria:** Display giữ reference, không clone item

**Counterfactual tests · CF-P06.07:** Đổi mẫu trưng bày → không clone bản cũ và không mất kỷ lục.

**Regression tests:** [INV-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2802)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P06.07 và ca hồi quy.
- Screenshot thật đã mở và nhận xét ở cửa sổ desktop rộng và thu gọn, kiểm chữ tiếng Anh và focus khi có UI; animation cần quan sát chuyển động, không chỉ ảnh tĩnh.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p06-08"></a>

### P06.08 · Specimen storage

**Dependencies:** [P06.07](TASKS.md#task-p06-07); cần các cổng phase [P05](../P05/OVERVIEW.md).

**Source:** [COLLECTION](../../gameplay/COLLECTION.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Compaction mẫu theo loại/record đúng mục 3–4; không hàng triệu objects để bảo vệ trải nghiệm của P06.

**Expected experience:** Thu được bất ngờ, giữ an toàn mẫu hiếm và hiểu nguồn/quyền sở hữu của chúng.

**Required implementation:** Compaction mẫu theo loại/record đúng mục 3–4; không hàng triệu objects

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Gộp pile lớn có record và lock riêng → giữ cả hai cùng tổng qty.

**Acceptance criteria:** Không xóa record hay mẫu explicit lock để giảm size

**Counterfactual tests · CF-P06.08:** Gộp pile lớn có record và lock riêng → giữ cả hai cùng tổng qty.

**Regression tests:** [OFF-10](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2870)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P06.08 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p06-09"></a>

### P06.09 · `src/sim/shops/truck.ts`

**Dependencies:** —; cần các cổng phase [P05](../P05/OVERVIEW.md).

**Source:** [EVENTS](../../gameplay/EVENTS.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Mystery Truck mỗi 5 phút/90 s, 3 offers, visible price/stock/purchase counter để bảo vệ trải nghiệm của P06.

**Expected experience:** Thu được bất ngờ, giữ an toàn mẫu hiếm và hiểu nguồn/quyền sở hữu của chúng.

**Required implementation:** Mystery Truck mỗi 5 phút/90 s, 3 offers, visible price/stock/purchase counter

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Reload giữa kỳ sau mua → giữ nguyên ba offer và stock đã trừ.

**Acceptance criteria:** Cùng kỳ reload ra đúng hàng và số đã mua

**Counterfactual tests · CF-P06.09:** Reload giữa kỳ sau mua → giữ nguyên ba offer và stock đã trừ.

**Regression tests:** [CMD-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2797)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P06.09 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p06-10"></a>

### P06.10 · Tutorial grants

**Dependencies:** [P06.09](TASKS.md#task-p06-09); cần các cổng phase [P05](../P05/OVERVIEW.md).

**Source:** [EVENTS](../../gameplay/EVENTS.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Apple chest + three apples and counter fallback cùng grantId để bảo vệ trải nghiệm của P06.

**Expected experience:** Thu được bất ngờ, giữ an toàn mẫu hiếm và hiểu nguồn/quyền sở hữu của chúng.

**Required implementation:** Apple chest + three apples and counter fallback cùng grantId

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Nhận táo tại shop rồi thử lại trên xe → chung grant, không phát lần hai.

**Acceptance criteria:** Nhận trên xe rồi shop không nhận lại Test eligible odds, guaranteed discovery, gated Secret, supply-only offers and zero Planter spending at the relevant gate.

**Counterfactual tests · CF-P06.10:** Nhận táo tại shop rồi thử lại trên xe → chung grant, không phát lần hai.

**Regression tests:** [CMD-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2796) · [§11.8](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2924) · [CHEST-03](../../testing/V3_TEST_CASES.md#L113)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P06.10 và ca hồi quy.
- CHEST-03 — record actual state and observed results for implemented scope. Keep later integration open.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p06-11"></a>

### P06.11 · Vehicles/view

**Dependencies:** [P06.09](TASKS.md#task-p06-09); cần các cổng phase [P05](../P05/OVERVIEW.md).

**Source:** [GAME_FEEL](../../design/GAME_FEEL.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Màu/silhouette/icon ba loại xe; xe hàng không cản path để bảo vệ trải nghiệm của P06.

**Expected experience:** Thu được bất ngờ, giữ an toàn mẫu hiếm và hiểu nguồn/quyền sở hữu của chúng.

**Required implementation:** Màu/silhouette/icon ba loại xe; xe hàng không cản path

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Cho xe đỗ sát đường đi → không sửa walkability hoặc nhầm chức năng xe.

**Acceptance criteria:** Người chơi phân biệt mua đồ, mua hàng và giao hàng đi

**Counterfactual tests · CF-P06.11:** Cho xe đỗ sát đường đi → không sửa walkability hoặc nhầm chức năng xe.

**Regression tests:** [UI-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2950)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P06.11 và ca hồi quy.
- Screenshot thật đã mở và nhận xét ở cửa sổ desktop rộng và thu gọn, kiểm chữ tiếng Anh và focus khi có UI; animation cần quan sát chuyển động, không chỉ ảnh tĩnh.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p06-12"></a>

### P06.12 · Feedback queue

**Dependencies:** [P06.02](TASKS.md#task-p06-02) · [P06.06](TASKS.md#task-p06-06); cần các cổng phase [P05](../P05/OVERVIEW.md).

**Source:** [ANIMATION](../../design/ANIMATION.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Lưu sample/roll trước FX, record feedback có ưu tiên để bảo vệ trải nghiệm của P06.

**Expected experience:** Thu được bất ngờ, giữ an toàn mẫu hiếm và hiểu nguồn/quyền sở hữu của chúng.

**Required implementation:** Lưu sample/roll trước FX, record feedback có ưu tiên

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Tắt FX trước lúc thu rồi reload → giữ mẫu, record, cursor và thông báo quan trọng.

**Acceptance criteria:** Tắt FX không đổi tỷ lệ, báo cáo giữ đồ nổi bật

**Counterfactual tests · CF-P06.12:** Tắt FX trước lúc thu rồi reload → giữ mẫu, record, cursor và thông báo quan trọng.

**Regression tests:** [LUCK-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2811)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P06.12 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.
