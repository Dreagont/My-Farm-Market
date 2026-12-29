# P08 · Task contracts V3

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.1](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

Mọi thẻ có chín trường chất lượng bắt buộc. Source of truth là [v3-model.json](../../../tools/validation/v3-model.json). Không sửa trang sinh bằng tay hoặc thay acceptance để hợp thức hóa implementation.

<a id="task-p08-01"></a>

### P08.01 · `src/sim/unlocks/`, Export entry

**Dependencies:** —; cần các cổng phase [P17](../P17/OVERVIEW.md).

**Source:** [WORLD_PROGRESSION](../../gameplay/WORLD_PROGRESSION.md) · **V2→V3:** updated — Thay giả định V2 không phù hợp với một plot khởi đầu, ba business stages, shared economy hoặc 72 ô; giữ ID để truy vết.

**Design intent:** Bảo đảm chuyển hàng không tính là sale; preview mở rộng không tự mở export.

**Expected experience:** Sau Grand Opening, người chơi giao xuất khẩu và mua nghiên cứu đầu tiên bằng thành quả sản xuất.

**Required implementation:** Mở Export sau Grand Opening: Stage 2, Tier≥4 và 3 SKU thực bán; hiển thị progress từng điều kiện.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không giữ giả định một farm cố định hoặc cửa hàng một ô sau Grand Opening.
- Không làm sai phép đối chứng: Tier 3+3 SKU+chờ 2 giờ → export vẫn khóa; commit Grand Opening rồi đủ SKU → mở hợp lệ.

**Acceptance criteria:** Chuyển hàng không tính là sale; preview mở rộng không tự mở export.

**Counterfactual tests · CF-P08.01:** Tier 3+3 SKU+chờ 2 giờ → export vẫn khóa; commit Grand Opening rồi đủ SKU → mở hợp lệ.

**Regression tests:** [INV-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2801)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P08.01 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p08-02"></a>

### P08.02 · `src/sim/export/offers.ts`

**Dependencies:** [P08.01](TASKS.md#task-p08-01); cần các cổng phase [P17](../P17/OVERVIEW.md).

**Source:** [EXPORT](../../gameplay/EXPORT.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Tạo 3 offer visible và tutorial order khả thi 3–5 phút theo config để bảo vệ trải nghiệm của P08.

**Expected experience:** Sau Grand Opening, người chơi giao xuất khẩu và mua nghiên cứu đầu tiên bằng thành quả sản xuất.

**Required implementation:** Tạo 3 offer visible và tutorial order khả thi 3–5 phút theo config

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Đổi năng lực nguồn trước khi tạo thẻ → chuyến đầu theo snapshot riêng, không áp 1.000 cứng.

**Acceptance criteria:** Không áp mốc 1000 món tuyến mẫu lên chuyến hướng dẫn

**Counterfactual tests · CF-P08.02:** Đổi năng lực nguồn trước khi tạo thẻ → chuyến đầu theo snapshot riêng, không áp 1.000 cứng.

**Regression tests:** [EXP-13](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2843)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P08.02 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p08-03"></a>

### P08.03 · `AcceptOrder` handler

**Dependencies:** [P08.02](TASKS.md#task-p08-02); cần các cổng phase [P17](../P17/OVERVIEW.md).

**Source:** [EXPORT](../../gameplay/EXPORT.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện AcceptOrder chốt quota/rewards/type/route/base-price/snapshot để bảo vệ trải nghiệm của P08.

**Expected experience:** Sau Grand Opening, người chơi giao xuất khẩu và mua nghiên cứu đầu tiên bằng thành quả sản xuất.

**Required implementation:** AcceptOrder chốt quota/rewards/type/route/base-price/snapshot

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Nâng năng suất ngay sau Accept → quota, tuyến và thưởng vẫn cố định.

**Acceptance criteria:** Level tăng sau accept không tăng số phải giao

**Counterfactual tests · CF-P08.03:** Nâng năng suất ngay sau Accept → quota, tuyến và thưởng vẫn cố định.

**Regression tests:** [EXP-06](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2836)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P08.03 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p08-04"></a>

### P08.04 · Export state machine

**Dependencies:** [P08.03](TASKS.md#task-p08-03); cần các cổng phase [P17](../P17/OVERVIEW.md).

**Source:** [EXPORT](../../gameplay/EXPORT.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện State Offered→Active→Ready→Delivered, Cancelled/Expired khi hợp lệ để bảo vệ trải nghiệm của P08.

**Expected experience:** Sau Grand Opening, người chơi giao xuất khẩu và mua nghiên cứu đầu tiên bằng thành quả sản xuất.

**Required implementation:** State Offered→Active→Ready→Delivered, Cancelled/Expired khi hợp lệ

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Hủy và giao tại cùng Ready → chỉ một trạng thái cuối.

**Acceptance criteria:** Mỗi order có một terminal outcome

**Counterfactual tests · CF-P08.04:** Hủy và giao tại cùng Ready → chỉ một trạng thái cuối.

**Regression tests:** [EXP-04](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2834)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P08.04 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p08-05"></a>

### P08.05 · `allocation.ts`

**Dependencies:** [P08.03](TASKS.md#task-p08-03); cần các cổng phase [P17](../P17/OVERVIEW.md).

**Source:** [INVENTORY](../../gameplay/INVENTORY.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Allocation 0/25/50/75/100%, remainder theo SKU+đơn để bảo vệ trải nghiệm của P08.

**Expected experience:** Sau Grand Opening, người chơi giao xuất khẩu và mua nghiên cứu đầu tiên bằng thành quả sản xuất.

**Required implementation:** Allocation 0/25/50/75/100%, remainder theo SKU+đơn

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Chia lô 4 thành 1+1+1+1 ở 25% → cùng xuất 1 với remainder đúng.

**Acceptance criteria:** Bốn lô 1 món 25% tổng xuất 1 món

**Counterfactual tests · CF-P08.05:** Chia lô 4 thành 1+1+1+1 ở 25% → cùng xuất 1 với remainder đúng.

**Regression tests:** [EXP-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2830) · [EXP-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2833)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P08.05 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p08-06"></a>

### P08.06 · Inventory/export integration

**Dependencies:** [P08.05](TASKS.md#task-p08-05); cần các cổng phase [P17](../P17/OVERVIEW.md).

**Source:** [INVENTORY](../../gameplay/INVENTORY.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Khóa sample, giữ nguyên liệu rồi phân xuất; clamp quota để bảo vệ trải nghiệm của P08.

**Expected experience:** Sau Grand Opening, người chơi giao xuất khẩu và mua nghiên cứu đầu tiên bằng thành quả sản xuất.

**Required implementation:** Khóa sample, giữ nguyên liệu rồi phân xuất; clamp quota

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Giải phóng dần kho sau khi chia 100 → escrow vẫn 25, không chia lại 75.

**Acceptance criteria:** Ví dụ 120−20 reserve→xuất 10→còn 90 đúng tổng

**Counterfactual tests · CF-P08.06:** Giải phóng dần kho sau khi chia 100 → escrow vẫn 25, không chia lại 75.

**Regression tests:** [EXP-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2832) · [ALLOC-BLOCK-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2831)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P08.06 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p08-07"></a>

### P08.07 · ExportPanel/`DepositOrder`

**Dependencies:** [P08.06](TASKS.md#task-p08-06); cần các cổng phase [P17](../P17/OVERVIEW.md).

**Source:** [EXPORT](../../gameplay/EXPORT.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Manual deposit từ kho với preview và available check để bảo vệ trải nghiệm của P08.

**Expected experience:** Sau Grand Opening, người chơi giao xuất khẩu và mua nghiên cứu đầu tiên bằng thành quả sản xuất.

**Required implementation:** Manual deposit từ kho với preview và available check

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Đặt reserve sau preview → deposit từ chối lượng đã bị giữ.

**Acceptance criteria:** Không chuyển nhầm recipe input hoặc đồ khóa

**Counterfactual tests · CF-P08.07:** Đặt reserve sau preview → deposit từ chối lượng đã bị giữ.

**Regression tests:** [INV-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2802)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P08.07 và ca hồi quy.
- Screenshot thật đã mở và nhận xét ở cửa sổ desktop rộng và thu gọn, kiểm chữ tiếng Anh và focus khi có UI; animation cần quan sát chuyển động, không chỉ ảnh tĩnh.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p08-08"></a>

### P08.08 · `DispatchOrder`

**Dependencies:** [P08.04](TASKS.md#task-p08-04) · [P08.06](TASKS.md#task-p08-06); cần các cổng phase [P17](../P17/OVERVIEW.md).

**Source:** [EXPORT](../../gameplay/EXPORT.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Dispatch atomic, reward money/RP, lifetime, route stats để bảo vệ trải nghiệm của P08.

**Expected experience:** Sau Grand Opening, người chơi giao xuất khẩu và mua nghiên cứu đầu tiên bằng thành quả sản xuất.

**Required implementation:** Dispatch atomic, reward money/RP, lifetime, route stats

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Ngắt sau commit trước hiệu ứng rồi Dispatch lại → không thêm RP hoặc tiền.

**Acceptance criteria:** Spam/reload nhận đúng một lần

**Counterfactual tests · CF-P08.08:** Ngắt sau commit trước hiệu ứng rồi Dispatch lại → không thêm RP hoặc tiền.

**Regression tests:** [EXP-09](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2839) · [SAVE-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2873)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P08.08 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p08-09"></a>

### P08.09 · `CancelOrder`

**Dependencies:** [P08.04](TASKS.md#task-p08-04) · [P08.06](TASKS.md#task-p08-06); cần các cổng phase [P17](../P17/OVERVIEW.md).

**Source:** [EXPORT](../../gameplay/EXPORT.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Cancel/expire hoàn hàng, overflow vào pending claims để bảo vệ trải nghiệm của P08.

**Expected experience:** Sau Grand Opening, người chơi giao xuất khẩu và mua nghiên cứu đầu tiên bằng thành quả sản xuất.

**Required implementation:** Cancel/expire hoàn hàng, overflow vào pending claims

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Hủy khi kho đầy → nhận dần đủ lượng cũ, không RP.

**Acceptance criteria:** Không mất hàng nếu kho đầy; không RP

**Counterfactual tests · CF-P08.09:** Hủy khi kho đầy → nhận dần đủ lượng cũ, không RP.

**Regression tests:** [EXP-05](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2835)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P08.09 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p08-10"></a>

### P08.10 · Export selectors

**Dependencies:** [P08.05](TASKS.md#task-p08-05); cần các cổng phase [P17](../P17/OVERVIEW.md).

**Source:** [EXPORT](../../gameplay/EXPORT.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện ETA đọc supply graph sau chia; không báo thời gian hữu hạn khi rate 0 để bảo vệ trải nghiệm của P08.

**Expected experience:** Sau Grand Opening, người chơi giao xuất khẩu và mua nghiên cứu đầu tiên bằng thành quả sản xuất.

**Required implementation:** ETA đọc supply graph sau chia; không báo thời gian hữu hạn khi rate 0

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Tắt nguồn SKU cuối → không còn ETA hữu hạn, có lý do.

**Acceptance criteria:** Hiện cần trồng/mở máy/mở quyền trồng thay “0 phút” Test eligible odds, guaranteed discovery, gated Secret, supply-only offers and zero Planter spending at the relevant gate.

**Counterfactual tests · CF-P08.10:** Tắt nguồn SKU cuối → không còn ETA hữu hạn, có lý do.

**Regression tests:** [EXP-06](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2836) · [CHEST-03](../../testing/V3_TEST_CASES.md#L113)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P08.10 và ca hồi quy.
- CHEST-03 — record actual state and observed results for implemented scope. Keep later integration open.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p08-11"></a>

### P08.11 · Research module/UI

**Dependencies:** [P08.08](TASKS.md#task-p08-08); cần các cổng phase [P17](../P17/OVERVIEW.md).

**Source:** [RESEARCH](../../gameplay/RESEARCH.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Research đầu giá 10 RP, preview+apply+nút quay farm để bảo vệ trải nghiệm của P08.

**Expected experience:** Sau Grand Opening, người chơi giao xuất khẩu và mua nghiên cứu đầu tiên bằng thành quả sản xuất.

**Required implementation:** Research đầu giá 10 RP, preview+apply+nút quay farm

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Bấm mua hai lần với đúng 10 RP → một hiệu ứng đo được, ví RP về 0.

**Acceptance criteria:** Chuyến đầu đủ mua; chỉ số hiển thị thay đổi thật

**Counterfactual tests · CF-P08.11:** Bấm mua hai lần với đúng 10 RP → một hiệu ứng đo được, ví RP về 0.

**Regression tests:** [RES-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2846)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P08.11 và ca hồi quy.
- Screenshot thật đã mở và nhận xét ở cửa sổ desktop rộng và thu gọn, kiểm chữ tiếng Anh và focus khi có UI; animation cần quan sát chuyển động, không chỉ ảnh tĩnh.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p08-12"></a>

### P08.12 · `src/sim/events/vip.ts`

**Dependencies:** —; cần các cổng phase [P17](../P17/OVERVIEW.md).

**Source:** [CUSTOMERS](../../gameplay/CUSTOMERS.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện VIP offer giá/lượng/hạn, tự chọn chấp nhận; không lấy display để bảo vệ trải nghiệm của P08.

**Expected experience:** Sau Grand Opening, người chơi giao xuất khẩu và mua nghiên cứu đầu tiên bằng thành quả sản xuất.

**Required implementation:** VIP offer giá/lượng/hạn, tự chọn chấp nhận; không lấy display

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Một món ở kho và một trên kệ → giữ quyền, chưa tính giờ. Đủ 2 cùng SKU tại một nguồn thì phát 90 giây khi hết bận. Khóa hàng sau preview không được bán hoặc tự đổi nguồn.

**Acceptance criteria:** Từ chối không mất hàng; accept dùng availability mới

**Counterfactual tests · CF-P08.12:** Một món ở kho và một trên kệ → giữ quyền, chưa tính giờ. Đủ 2 cùng SKU tại một nguồn thì phát 90 giây khi hết bận. Khóa hàng sau preview không được bán hoặc tự đổi nguồn.

**Regression tests:** [INV-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2802) · [CMD-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2797)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P08.12 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p08-13"></a>

### P08.13 · Tutorial/weather

**Dependencies:** —; cần các cổng phase [P17](../P17/OVERVIEW.md).

**Source:** [EVENTS](../../gameplay/EVENTS.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Mưa hướng dẫn một lần nếu chưa gặp; nối same weather contract để bảo vệ trải nghiệm của P08.

**Expected experience:** Sau Grand Opening, người chơi giao xuất khẩu và mua nghiên cứu đầu tiên bằng thành quả sản xuất.

**Required implementation:** Mưa hướng dẫn một lần nếu chưa gặp; nối same weather contract

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Đã có mưa tự nhiên trước mốc → không buộc đợi hoặc tặng trùng mưa hướng dẫn.

**Acceptance criteria:** Không bị chờ lịch 15 phút mới tiến

**Counterfactual tests · CF-P08.13:** Đã có mưa tự nhiên trước mốc → không buộc đợi hoặc tặng trùng mưa hướng dẫn.

**Regression tests:** [SIM-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2795)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P08.13 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p08-14"></a>

### P08.14 · Tutorial coordinator

**Dependencies:** [P08.01](TASKS.md#task-p08-01) · [P08.10](TASKS.md#task-p08-10) · [P08.11](TASKS.md#task-p08-11) · [P08.12](TASKS.md#task-p08-12) · [P08.13](TASKS.md#task-p08-13); cần các cổng phase [P17](../P17/OVERVIEW.md).

**Source:** [ONBOARDING](../../gameplay/ONBOARDING.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Nối tutorial graph mục 8 với mọi action/grant/source fallback để bảo vệ trải nghiệm của P08.

**Expected experience:** Sau Grand Opening, người chơi giao xuất khẩu và mua nghiên cứu đầu tiên bằng thành quả sản xuất.

**Required implementation:** Nối tutorial graph mục 8 với mọi action/grant/source fallback. Review English tutorial objectives, dialogue and fallback hints.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Bỏ hint và hoàn thành sớm một nhánh → quyền mở theo hành động, không softlock.

**Acceptance criteria:** Skip hint không skip quyền mở và quà còn hợp lệ. Each active step has English guidance and a usable recovery path.

**Counterfactual tests · CF-P08.14:** Bỏ hint và hoàn thành sớm một nhánh → quyền mở theo hành động, không softlock.

**Regression tests:** [§11.8](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2924) · [COPY-EN-02](../../testing/V3_TEST_CASES.md#L98)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P08.14 và ca hồi quy.
- Record COPY-EN-02 on the applicable surfaces, including locale, desktop viewport, expected labels and actual results.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p08-15"></a>

### P08.15 · Balance harness + walkthrough

**Dependencies:** [P08.07](TASKS.md#task-p08-07) · [P08.09](TASKS.md#task-p08-09) · [P08.14](TASKS.md#task-p08-14); cần các cổng phase [P17](../P17/OVERVIEW.md).

**Source:** [WEB_BALANCE_V3](../../economy/WEB_BALANCE_V3.md) · **V2→V3:** updated — Thay giả định V2 không phù hợp với một plot khởi đầu, ba business stages, shared economy hoặc 72 ô; giữ ID để truy vết.

**Design intent:** Bảo đảm ghi thời gian, cashflow và điều kiện; không yêu cầu Research ở phút 30, không bỏ tutorial IDs cũ.

**Expected experience:** Sau Grand Opening, người chơi giao xuất khẩu và mua nghiên cứu đầu tiên bằng thành quả sản xuất.

**Required implementation:** Chạy hai nhật ký: first 30 Family Farm tự động+expansion preview; sau Grand Opening chạy export→10 RP→research đầu.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không giữ giả định một farm cố định hoặc cửa hàng một ô sau Grand Opening.
- Không làm sai phép đối chứng: Không Lucky/mutation tốt và bỏ truck → vẫn có lộ trình tới expansion 45–90 phút mục tiêu, research sau Stage 2.

**Acceptance criteria:** Ghi thời gian, cashflow và điều kiện; không yêu cầu Research ở phút 30, không bỏ tutorial IDs cũ.

**Counterfactual tests · CF-P08.15:** Không Lucky/mutation tốt và bỏ truck → vẫn có lộ trình tới expansion 45–90 phút mục tiêu, research sau Stage 2.

**Regression tests:** [§11.7](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2903)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P08.15 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p08-16"></a>

### P08.16 · Fixture các nhánh của phiên đầu

**Dependencies:** [P08.15](TASKS.md#task-p08-15); cần các cổng phase [P17](../P17/OVERVIEW.md).

**Source:** [ONBOARDING](../../gameplay/ONBOARDING.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Chạy lại biến thể bỏ xe, giữ Mega, mua sai, bán táo, reload từng mốc để bảo vệ trải nghiệm của P08.

**Expected experience:** Sau Grand Opening, người chơi giao xuất khẩu và mua nghiên cứu đầu tiên bằng thành quả sản xuất.

**Required implementation:** Chạy lại biến thể bỏ xe, giữ Mega, mua sai, bán táo, reload từng mốc

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Lỡ xe, bán táo và trưng bày Mega → vẫn mở đường tới Research khi tải lại.

**Acceptance criteria:** Không khóa tiến độ; có chỉ dẫn khôi phục

**Counterfactual tests · CF-P08.16:** Lỡ xe, bán táo và trưng bày Mega → vẫn mở đường tới Research khi tải lại.

**Regression tests:** [§11.8](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2924)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P08.16 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.
