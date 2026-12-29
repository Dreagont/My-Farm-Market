# P09 · Task contracts V3

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.1](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

Mọi thẻ có chín trường chất lượng bắt buộc. Source of truth là [v3-model.json](../../../tools/validation/v3-model.json). Không sửa trang sinh bằng tay hoặc thay acceptance để hợp thức hóa implementation.

<a id="task-p09-01"></a>

### P09.01 · Content registries

**Dependencies:** —; cần các cổng phase [P08](../P08/OVERVIEW.md).

**Source:** [CONTENT_CATALOG](../../economy/CONTENT_CATALOG.md) · **V2→V3:** updated — D311-A/B replaces obsolete seed or layout semantics. Retain the ID and unrelated checks.

**Design intent:** Mỗi giống có nguồn, đầu ra, công dụng và sprite hợp lệ

**Expected experience:** Mixed Farm tăng đến 36 ô chung, siêu thị T4–6 và lựa chọn đầu tư dài hạn có đánh đổi.

**Required implementation:** Đưa 15 giống đầu vào chest pool, unlock, Collection và bộ hình; hoàn thiện 6 size và 6 mutation đầu

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Remove a discovery path and require failure even with every sprite present. Exercise both distinct Legendary weight intervals and replay.

**Acceptance criteria:** Mỗi giống có nguồn, đầu ra, công dụng và sprite hợp lệ Test eligible odds, guaranteed discovery, gated Secret, supply-only offers and zero Planter spending at the relevant gate.

**Counterfactual tests · CF-P09.01:** Remove a discovery path and require failure even with every sprite present. Exercise both distinct Legendary weight intervals and replay.

**Regression tests:** [§11.6](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2884) · [CHEST-03](../../testing/V3_TEST_CASES.md#L113)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P09.01 và ca hồi quy.
- CHEST-03 — record actual state and observed results for implemented scope. Keep later integration open.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p09-02"></a>

### P09.02 · Store, land, unlocks

**Dependencies:** [P09.01](TASKS.md#task-p09-01); cần các cổng phase [P08](../P08/OVERVIEW.md).

**Source:** [WORLD_PROGRESSION](../../gameplay/WORLD_PROGRESSION.md) · **V2→V3:** updated — Thay giả định V2 không phù hợp với một plot khởi đầu, ba business stages, shared economy hoặc 72 ô; giữ ID để truy vết.

**Design intent:** Bảo đảm crop/animal cạnh tranh diện tích thật, cửa hàng nằm riêng market.

**Expected experience:** Mixed Farm tăng đến 36 ô chung, siêu thị T4–6 và lựa chọn đầu tư dài hạn có đánh đổi.

**Required implementation:** Mở Tier 5–6 và Mixed Farm tới 36 plot dùng chung, gate nguồn không tự phụ thuộc.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không giữ giả định một farm cố định hoặc cửa hàng một ô sau Grand Opening.
- Không làm sai phép đối chứng: Tạo điều kiện mở tự phụ thuộc → phát hiện vòng, không cấp free để vượt.

**Acceptance criteria:** Crop/animal cạnh tranh diện tích thật, cửa hàng nằm riêng market.

**Counterfactual tests · CF-P09.02:** Tạo điều kiện mở tự phụ thuộc → phát hiện vòng, không cấp free để vượt.

**Regression tests:** [§11.6](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2884) · [BUILD-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2805)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P09.02 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p09-03"></a>

### P09.03 · Upgrade math

**Dependencies:** —; cần các cổng phase [P08](../P08/OVERVIEW.md).

**Source:** [ECONOMY_FORMULAS](../../economy/ECONOMY_FORMULAS.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Cài Field Level đúng các điểm neo 1/10/25/50/100/250/500/1000 để bảo vệ trải nghiệm của P09.

**Expected experience:** Mixed Farm tăng đến 36 ô chung, siêu thị T4–6 và lựa chọn đầu tư dài hạn có đánh đổi.

**Required implementation:** Cài Field Level đúng các điểm neo 1/10/25/50/100/250/500/1000

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Đo ở hai phía điểm neo 250 → không tụt yield hay sai giá trị mốc.

**Acceptance criteria:** Sản lượng tại từng mốc chính xác và tăng đơn điệu giữa các mốc

**Counterfactual tests · CF-P09.03:** Đo ở hai phía điểm neo 250 → không tụt yield hay sai giá trị mốc.

**Regression tests:** [NUM-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2800)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P09.03 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p09-04"></a>

### P09.04 · `src/core/progressionMath.ts`

**Dependencies:** [P09.03](TASKS.md#task-p09-03); cần các cổng phase [P08](../P08/OVERVIEW.md).

**Source:** [ECONOMY_FORMULAS](../../economy/ECONOMY_FORMULAS.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Nội suy và tính giá nâng bằng phép tính xác định; sau cấp 1000, nhân đôi sản lượng mỗi 100 cấp để bảo vệ trải nghiệm của P09.

**Expected experience:** Mixed Farm tăng đến 36 ô chung, siêu thị T4–6 và lựa chọn đầu tư dài hạn có đánh đổi.

**Required implementation:** Nội suy và tính giá nâng bằng phép tính xác định; sau cấp 1000, nhân đôi sản lượng mỗi 100 cấp

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: So 1.000 và 1.100 cùng modifier → gấp đôi theo công thức số nguyên.

**Acceptance criteria:** Không dùng số thực dấu phẩy động để tính tiền hoặc sản lượng lớn

**Counterfactual tests · CF-P09.04:** So 1.000 và 1.100 cùng modifier → gấp đôi theo công thức số nguyên.

**Regression tests:** [NUM-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2800)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P09.04 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p09-05"></a>

### P09.05 · Factory upgrades

**Dependencies:** —; cần các cổng phase [P08](../P08/OVERVIEW.md).

**Source:** [ECONOMY_FORMULAS](../../economy/ECONOMY_FORMULAS.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Factory Level tăng số mẻ song song và trả đủ nguyên liệu cho từng mẻ để bảo vệ trải nghiệm của P09.

**Expected experience:** Mixed Farm tăng đến 36 ô chung, siêu thị T4–6 và lựa chọn đầu tư dài hạn có đánh đổi.

**Required implementation:** Factory Level tăng số mẻ song song và trả đủ nguyên liệu cho từng mẻ

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Tăng batch mà chỉ còn đủ một mẻ → không có mẻ miễn phí.

**Acceptance criteria:** Tăng công suất không tạo mẻ miễn phí

**Counterfactual tests · CF-P09.05:** Tăng batch mà chỉ còn đủ một mẻ → không có mẻ miễn phí.

**Regression tests:** [MACH-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2817)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P09.05 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p09-06"></a>

### P09.06 · Commerce upgrades

**Dependencies:** —; cần các cổng phase [P08](../P08/OVERVIEW.md).

**Source:** [ECONOMY_FORMULAS](../../economy/ECONOMY_FORMULAS.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Store Level có chỉ số riêng cho nhu cầu, giỏ hàng, thanh toán, sức chứa, giá trị và tiếp thị để bảo vệ trải nghiệm của P09.

**Expected experience:** Mixed Farm tăng đến 36 ô chung, siêu thị T4–6 và lựa chọn đầu tư dài hạn có đánh đổi.

**Required implementation:** Store Level có chỉ số riêng cho nhu cầu, giỏ hàng, thanh toán, sức chứa, giá trị và tiếp thị

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Chỉ tăng demand khi checkout nghẽn → bán không vượt trần checkout.

**Acceptance criteria:** Tốc độ bán chịu giới hạn của công đoạn chậm nhất; không cộng sai các tỷ lệ

**Counterfactual tests · CF-P09.06:** Chỉ tăng demand khi checkout nghẽn → bán không vượt trần checkout.

**Regression tests:** [SHOP-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2814)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P09.06 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p09-07"></a>

### P09.07 · Upgrade Panel, bulk quote

**Dependencies:** [P09.04](TASKS.md#task-p09-04) · [P09.05](TASKS.md#task-p09-05) · [P09.06](TASKS.md#task-p09-06); cần các cổng phase [P08](../P08/OVERVIEW.md).

**Source:** [ECONOMY_FORMULAS](../../economy/ECONOMY_FORMULAS.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Mua 1/10/100/Max; xem tổng giá, thay đổi chỉ số và thời gian hoàn vốn để bảo vệ trải nghiệm của P09.

**Expected experience:** Mixed Farm tăng đến 36 ô chung, siêu thị T4–6 và lựa chọn đầu tư dài hạn có đánh đổi.

**Required implementation:** Mua 1/10/100/Max; xem tổng giá, thay đổi chỉ số và thời gian hoàn vốn

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Đặt ví thiếu 1 để mua 100 → Max và mua từng cấp cho cùng số dư.

**Acceptance criteria:** Giá mua nhiều bằng tổng mua lẻ; Max không làm âm ví

**Counterfactual tests · CF-P09.07:** Đặt ví thiếu 1 để mua 100 → Max và mua từng cấp cho cùng số dư.

**Regression tests:** [NUM-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2799)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P09.07 và ca hồi quy.
- Screenshot thật đã mở và nhận xét ở cửa sổ desktop rộng và thu gọn, kiểm chữ tiếng Anh và focus khi có UI; animation cần quan sát chuyển động, không chỉ ảnh tĩnh.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p09-08"></a>

### P09.08 · Mastery module

**Dependencies:** [P09.01](TASKS.md#task-p09-01); cần các cổng phase [P08](../P08/OVERVIEW.md).

**Source:** [PROGRESSION](../../gameplay/PROGRESSION.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Crop Mastery nhận XP từ vụ thu hợp lệ; cài mốc lợi ích và skin để bảo vệ trải nghiệm của P09.

**Expected experience:** Mixed Farm tăng đến 36 ô chung, siêu thị T4–6 và lựa chọn đầu tư dài hạn có đánh đổi.

**Required implementation:** Crop Mastery nhận XP từ vụ thu hợp lệ; cài mốc lợi ích và skin

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Chuyển lô qua ba kho và bán → mastery không tăng ngoài lần thu.

**Acceptance criteria:** Chuyển hàng không tăng mastery; tiến trình chính không yêu cầu trúng RNG

**Counterfactual tests · CF-P09.08:** Chuyển lô qua ba kho và bán → mastery không tăng ngoài lần thu.

**Regression tests:** [PROG-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2822)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P09.08 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p09-09"></a>

### P09.09 · Rank module

**Dependencies:** —; cần các cổng phase [P08](../P08/OVERVIEW.md).

**Source:** [PROGRESSION](../../gameplay/PROGRESSION.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Farm Rank dùng doanh thu thực, loại quà và hoàn tiền để bảo vệ trải nghiệm của P09.

**Expected experience:** Mixed Farm tăng đến 36 ô chung, siêu thị T4–6 và lựa chọn đầu tư dài hạn có đánh đổi.

**Required implementation:** Farm Rank dùng doanh thu thực, loại quà và hoàn tiền

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Hoàn hàng, nhận quà rồi chi tiền → rank không đổi do ba thao tác.

**Acceptance criteria:** Chi tiêu không giảm rank; hủy đơn không tăng rank

**Counterfactual tests · CF-P09.09:** Hoàn hàng, nhận quà rồi chi tiền → rank không đổi do ba thao tác.

**Regression tests:** [PROG-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2821)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P09.09 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p09-10"></a>

### P09.10 · Export generator

**Dependencies:** [P09.01](TASKS.md#task-p09-01) · [P09.02](TASKS.md#task-p09-02); cần các cổng phase [P08](../P08/OVERVIEW.md).

**Source:** [EXPORT](../../gameplay/EXPORT.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Hoàn thiện tuyến 1–3, Express/Standard/Bulk và năng suất tham chiếu theo tuyến để bảo vệ trải nghiệm của P09.

**Expected experience:** Mixed Farm tăng đến 36 ô chung, siêu thị T4–6 và lựa chọn đầu tư dài hạn có đánh đổi.

**Required implementation:** Hoàn thiện tuyến 1–3, Express/Standard/Bulk và năng suất tham chiếu theo tuyến

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Tăng ví và năng suất sau nhận, đủ 5 chuyến thiếu mốc → quota giữ, tuyến kế khóa.

**Acceptance criteria:** Chỉ tiêu không chạy theo số dư hoặc lập tức triệt tiêu lợi ích nâng cấp

**Counterfactual tests · CF-P09.10:** Tăng ví và năng suất sau nhận, đủ 5 chuyến thiếu mốc → quota giữ, tuyến kế khóa.

**Regression tests:** [EXP-06](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2836) · [EXP-14](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2844)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P09.10 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p09-11"></a>

### P09.11 · Supply graph

**Dependencies:** [P09.10](TASKS.md#task-p09-10); cần các cổng phase [P08](../P08/OVERVIEW.md).

**Source:** [EXPORT](../../gameplay/EXPORT.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Tính ETA đơn nhiều SKU có chung nguyên liệu; luôn có một offer cơ bản khả thi để bảo vệ trải nghiệm của P09.

**Expected experience:** Mixed Farm tăng đến 36 ô chung, siêu thị T4–6 và lựa chọn đầu tư dài hạn có đánh đổi.

**Required implementation:** Tính ETA đơn nhiều SKU có chung nguyên liệu; luôn có một offer cơ bản khả thi

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Tắt orchard phụ khi cần táo và nước → không đếm hai lần nguồn chung.

**Acceptance criteria:** Táo và nước táo không cùng sử dụng hai lần toàn bộ sản lượng táo

**Counterfactual tests · CF-P09.11:** Tắt orchard phụ khi cần táo và nước → không đếm hai lần nguồn chung.

**Regression tests:** [EXP-07](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2837) · [EXP-12](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2842)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P09.11 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p09-12"></a>

### P09.12 · Export automation

**Dependencies:** [P09.10](TASKS.md#task-p09-10) · [P09.11](TASKS.md#task-p09-11); cần các cổng phase [P08](../P08/OVERVIEW.md).

**Source:** [EXPORT](../../gameplay/EXPORT.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Mở Auto Dispatch sau 3 chuyến; queue tối đa 3 đơn hoặc lặp một mẫu đã hoàn thành để bảo vệ trải nghiệm của P09.

**Expected experience:** Mixed Farm tăng đến 36 ô chung, siêu thị T4–6 và lựa chọn đầu tư dài hạn có đánh đổi.

**Required implementation:** Mở Auto Dispatch sau 3 chuyến; queue tối đa 3 đơn hoặc lặp một mẫu đã hoàn thành

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Đủ hàng sau 30 giây work khi lặp Express → không giao trước mốc 60 giây.

**Acceptance criteria:** Mỗi vòng có ID mới; không tự đổi tuyến hoặc nhận đơn event

**Counterfactual tests · CF-P09.12:** Đủ hàng sau 30 giây work khi lặp Express → không giao trước mốc 60 giây.

**Regression tests:** [EXP-10](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2840) · [EXP-11](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2841) · [EXP-13](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2843)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P09.12 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p09-13"></a>

### P09.13 · Research config, module

**Dependencies:** —; cần các cổng phase [P08](../P08/OVERVIEW.md).

**Source:** [RESEARCH](../../gameplay/RESEARCH.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Hoàn thiện 3 nhánh Research với giá, hiệu ứng, trần và preset để bảo vệ trải nghiệm của P09.

**Expected experience:** Mixed Farm tăng đến 36 ô chung, siêu thị T4–6 và lựa chọn đầu tư dài hạn có đánh đổi.

**Required implementation:** Hoàn thiện 3 nhánh Research với giá, hiệu ứng, trần và preset

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Mua tiếp ở trần offline → không vượt 90% hay làm chu kỳ 0.

**Acceptance criteria:** Thưởng +5% cùng nhánh cộng dồn; offline tối đa 90%; duration không về 0

**Counterfactual tests · CF-P09.13:** Mua tiếp ở trần offline → không vượt 90% hay làm chu kỳ 0.

**Regression tests:** [RES-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2847)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P09.13 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p09-14"></a>

### P09.14 · Unlock consistency

**Dependencies:** [P09.12](TASKS.md#task-p09-12) · [P09.13](TASKS.md#task-p09-13); cần các cổng phase [P08](../P08/OVERVIEW.md).

**Source:** [RESEARCH](../../gameplay/RESEARCH.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Loại điều kiện mở trùng: Stocker và Dispatch cơ bản không phải mua lại bằng RP để bảo vệ trải nghiệm của P09.

**Expected experience:** Mixed Farm tăng đến 36 ô chung, siêu thị T4–6 và lựa chọn đầu tư dài hạn có đánh đổi.

**Required implementation:** Loại điều kiện mở trùng: Stocker và Dispatch cơ bản không phải mua lại bằng RP

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Đủ 3 chuyến, chưa mua research → dùng được Dispatch cơ bản.

**Acceptance criteria:** Research mở chính sách và cải tiến đúng mục 7

**Counterfactual tests · CF-P09.14:** Đủ 3 chuyến, chưa mua research → dùng được Dispatch cơ bản.

**Regression tests:** [RES-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2848)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P09.14 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p09-15"></a>

### P09.15 · Management UI

**Dependencies:** [P09.06](TASKS.md#task-p09-06) · [P09.11](TASKS.md#task-p09-11) · [P09.12](TASKS.md#task-p09-12); cần các cổng phase [P08](../P08/OVERVIEW.md).

**Source:** [SCREEN_SPECIFICATIONS](../../design/SCREEN_SPECIFICATIONS.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Bảng kế hoạch trước khi rời game và phân tích điểm nghẽn sản xuất, bán lẻ, xuất khẩu để bảo vệ trải nghiệm của P09.

**Expected experience:** Mixed Farm tăng đến 36 ô chung, siêu thị T4–6 và lựa chọn đầu tư dài hạn có đánh đổi.

**Required implementation:** Bảng kế hoạch trước khi rời game và phân tích điểm nghẽn sản xuất, bán lẻ, xuất khẩu

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Đổi chia xuất 0→100% → kế hoạch chỉ rõ thiếu hàng bán nếu có.

**Acceptance criteria:** Gợi ý dựa trên số liệu mà người chơi có thể xem lại

**Counterfactual tests · CF-P09.15:** Đổi chia xuất 0→100% → kế hoạch chỉ rõ thiếu hàng bán nếu có.

**Regression tests:** [UI-08](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2956)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P09.15 và ca hồi quy.
- Screenshot thật đã mở và nhận xét ở cửa sổ desktop rộng và thu gọn, kiểm chữ tiếng Anh và focus khi có UI; animation cần quan sát chuyển động, không chỉ ảnh tĩnh.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p09-16"></a>

### P09.16 · Tests, balance harness

**Dependencies:** [P09.07](TASKS.md#task-p09-07) · [P09.08](TASKS.md#task-p09-08) · [P09.09](TASKS.md#task-p09-09) · [P09.14](TASKS.md#task-p09-14) · [P09.15](TASKS.md#task-p09-15); cần các cổng phase [P08](../P08/OVERVIEW.md).

**Source:** [ECONOMY_FORMULAS](../../economy/ECONOMY_FORMULAS.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Fixture giữa game, số lớn và replay snapshot để bảo vệ trải nghiệm của P09.

**Expected experience:** Mixed Farm tăng đến 36 ô chung, siêu thị T4–6 và lựa chọn đầu tư dài hạn có đánh đổi.

**Required implementation:** Fixture giữa game, số lớn và replay snapshot

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Giữ rate 120/30/60, giảm chỗ trống từ 300 xuống 150 → ETA đầy từ 10 xuống 5 phút.

**Acceptance criteria:** Sản xuất 120/phút, xuất 30, bán 60 thì tồn tăng 30/phút; còn 300 chỗ thì đầy sau 10 phút

**Counterfactual tests · CF-P09.16:** Giữ rate 120/30/60, giảm chỗ trống từ 300 xuống 150 → ETA đầy từ 10 xuống 5 phút.

**Regression tests:** [NUM-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2798) · [INV-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2801)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P09.16 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.
