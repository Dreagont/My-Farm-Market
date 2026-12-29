# P10 · Task contracts V3

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.1](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

Mọi thẻ có chín trường chất lượng bắt buộc. Source of truth là [v3-model.json](../../../tools/validation/v3-model.json). Không sửa trang sinh bằng tay hoặc thay acceptance để hợp thức hóa implementation.

<a id="task-p10-01"></a>

### P10.01 · `src/platform/lifecycle.ts`

**Dependencies:** —; cần các cổng phase [P18](../P18/OVERVIEW.md).

**Source:** [OFFLINE_SYSTEM](../../architecture/OFFLINE_SYSTEM.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Xử lý lifecycle hiện, ẩn và đóng tab; chốt mốc đổi mode đúng một lần để bảo vệ trải nghiệm của P10.

**Expected experience:** Toàn doanh nghiệp tiếp tục mô phỏng khi vắng, báo cáo khớp tài sản thật và không giới hạn ngày.

**Required implementation:** Xử lý lifecycle hiện, ẩn và đóng tab; chốt mốc đổi mode đúng một lần

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Phát hide hai lần trước resume → chỉ tính một đoạn vắng.

**Acceptance criteria:** Không tính đoạn ẩn ở 100% rồi cộng thêm 70%

**Counterfactual tests · CF-P10.01:** Phát hide hai lần trước resume → chỉ tính một đoạn vắng.

**Regression tests:** [OFF-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2861)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P10.01 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p10-02"></a>

### P10.02 · `src/sim/offline/`

**Dependencies:** [P10.01](TASKS.md#task-p10-01); cần các cổng phase [P18](../P18/OVERVIEW.md).

**Source:** [SIMULATION](../../architecture/SIMULATION.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Tách đồng hồ thực và đồng hồ sản xuất; áp hiệu suất 70–90% một lần cho toàn chuỗi để bảo vệ trải nghiệm của P10.

**Expected experience:** Toàn doanh nghiệp tiếp tục mô phỏng khi vắng, báo cáo khớp tài sản thật và không giới hạn ngày.

**Required implementation:** Tách đồng hồ thực và đồng hồ sản xuất; áp hiệu suất 70–90% một lần cho toàn chuỗi

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: So F30 ở 70% và 90% trong 8 giờ → đúng 5h36 và 7h12 work.

**Acceptance criteria:** Không nhân 70% thêm lần nữa ở mỗi máy

**Counterfactual tests · CF-P10.02:** So F30 ở 70% và 90% trong 8 giờ → đúng 5h36 và 7h12 work.

**Regression tests:** [OFF-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2861)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P10.02 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p10-03"></a>

### P10.03 · Offline engine

**Dependencies:** [P10.02](TASKS.md#task-p10-02); cần các cổng phase [P18](../P18/OVERVIEW.md).

**Source:** [OFFLINE_SYSTEM](../../architecture/OFFLINE_SYSTEM.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Chia đoạn tại buff, deadline, event và kỳ thị trường; dùng cùng quy tắc với online để bảo vệ trải nghiệm của P10.

**Expected experience:** Toàn doanh nghiệp tiếp tục mô phỏng khi vắng, báo cáo khớp tài sản thật và không giới hạn ngày.

**Required implementation:** Chia đoạn tại buff, deadline, event và kỳ thị trường; dùng cùng quy tắc với online

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Buff hết giữa khoảng vắng → sau deadline dùng tốc độ mới, không kéo dài buff.

**Acceptance criteria:** Không lấy giá lúc quay lại áp cho cả đêm

**Counterfactual tests · CF-P10.03:** Buff hết giữa khoảng vắng → sau deadline dùng tốc độ mới, không kéo dài buff.

**Regression tests:** [OFF-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2862) · [SIM-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2795)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P10.03 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p10-04"></a>

### P10.04 · `advanceTo`

**Dependencies:** [P10.03](TASKS.md#task-p10-03); cần các cổng phase [P18](../P18/OVERVIEW.md).

**Source:** [SIMULATION](../../architecture/SIMULATION.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Nhảy theo biến cố, giữ phần dư và xử lý batch với thứ tự ổn định để bảo vệ trải nghiệm của P10.

**Expected experience:** Toàn doanh nghiệp tiếp tục mô phỏng khi vắng, báo cáo khớp tài sản thật và không giới hạn ngày.

**Required implementation:** Nhảy theo biến cố, giữ phần dư và xử lý batch với thứ tự ổn định

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Chia 24 giờ thành 24 đoạn offline cùng lịch/seed, giữ remainder → cùng state kinh tế.

**Acceptance criteria:** Không lặp theo từng giây hoặc từng món

**Counterfactual tests · CF-P10.04:** Chia 24 giờ thành 24 đoạn offline cùng lịch/seed, giữ remainder → cùng state kinh tế.

**Regression tests:** [SIM-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2794)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P10.04 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p10-05"></a>

### P10.05 · Batch planner

**Dependencies:** [P10.04](TASKS.md#task-p10-04); cần các cổng phase [P18](../P18/OVERVIEW.md).

**Source:** [OFFLINE_SYSTEM](../../architecture/OFFLINE_SYSTEM.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Chỉ dùng đường tính gộp khi đã chứng minh tương đương; còn lại dùng engine chính xác để bảo vệ trải nghiệm của P10.

**Expected experience:** Toàn doanh nghiệp tiếp tục mô phỏng khi vắng, báo cáo khớp tài sản thật và không giới hạn ngày.

**Required implementation:** Chỉ dùng đường tính gộp khi đã chứng minh tương đương; còn lại dùng engine chính xác

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: So batch với engine tham chiếu trước và sau ngưỡng đầy kho → ledger và cursor trùng.

**Acceptance criteria:** Trace nhỏ khớp engine tham chiếu

**Counterfactual tests · CF-P10.05:** So batch với engine tham chiếu trước và sau ngưỡng đầy kho → ledger và cursor trùng.

**Regression tests:** [SIM-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2794)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P10.05 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p10-06"></a>

### P10.06 · Harvest, offline integration

**Dependencies:** [P10.04](TASKS.md#task-p10-04); cần các cổng phase [P18](../P18/OVERVIEW.md).

**Source:** [SIMULATION](../../architecture/SIMULATION.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Giữ phân phối và trạng thái RNG; gộp record theo quy tắc giới hạn số object để bảo vệ trải nghiệm của P10.

**Expected experience:** Toàn doanh nghiệp tiếp tục mô phỏng khi vắng, báo cáo khớp tài sản thật và không giới hạn ngày.

**Required implementation:** Giữ phân phối và trạng thái RNG; gộp record theo quy tắc giới hạn số object

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Đổi kích thước chunk → cùng record, protected qty và trạng thái RNG.

**Acceptance criteria:** Không âm thầm thay lượt roll hiếm bằng xác suất nhân số vụ

**Counterfactual tests · CF-P10.06:** Đổi kích thước chunk → cùng record, protected qty và trạng thái RNG.

**Regression tests:** [OFF-10](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2870)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P10.06 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p10-07"></a>

### P10.07 · Automation planner

**Dependencies:** [P10.02](TASKS.md#task-p10-02); cần các cổng phase [P18](../P18/OVERVIEW.md).

**Source:** [OFFLINE_SYSTEM](../../architecture/OFFLINE_SYSTEM.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Chỉ chạy công cụ đã sở hữu và bật; dừng đúng ở vụ chín hoặc lựa chọn thủ công để bảo vệ trải nghiệm của P10.

**Expected experience:** Toàn doanh nghiệp tiếp tục mô phỏng khi vắng, báo cáo khớp tài sản thật và không giới hạn ngày.

**Required implementation:** Chỉ chạy công cụ đã sở hữu và bật; dừng đúng ở vụ chín hoặc lựa chọn thủ công

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Có Harvester nhưng tắt so với chưa mua → cùng dừng ở một vụ chín.

**Acceptance criteria:** Chưa có Harvester thì chỉ có một vụ chín chờ, không tự thu tiếp

**Counterfactual tests · CF-P10.07:** Có Harvester nhưng tắt so với chưa mua → cùng dừng ở một vụ chín.

**Regression tests:** [OFF-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2863)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P10.07 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p10-08"></a>

### P10.08 · Block/unblock scheduling

**Dependencies:** [P10.04](TASKS.md#task-p10-04) · [P10.07](TASKS.md#task-p10-07); cần các cổng phase [P18](../P18/OVERVIEW.md).

**Source:** [OFFLINE_SYSTEM](../../architecture/OFFLINE_SYSTEM.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Khi kho đầy, consumer tiếp tục lấy hàng; producer hoạt động lại khi có chỗ để bảo vệ trải nghiệm của P10.

**Expected experience:** Toàn doanh nghiệp tiếp tục mô phỏng khi vắng, báo cáo khớp tài sản thật và không giới hạn ngày.

**Required implementation:** Khi kho đầy, consumer tiếp tục lấy hàng; producer hoạt động lại khi có chỗ

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Đầy kho, Auto Stocker bật và kệ đang bán → consumer giải phóng chỗ, nguồn chạy lại, không chia lặp.

**Acceptance criteria:** Kho đầy không làm đóng băng cả quầy bán

**Counterfactual tests · CF-P10.08:** Đầy kho, Auto Stocker bật và kệ đang bán → consumer giải phóng chỗ, nguồn chạy lại, không chia lặp.

**Regression tests:** [OFF-04](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2864) · [ALLOC-BLOCK-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2831)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P10.08 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p10-09"></a>

### P10.09 · `src/platform/worker/`

**Dependencies:** [P10.04](TASKS.md#task-p10-04); cần các cổng phase [P18](../P18/OVERVIEW.md).

**Source:** [OFFLINE_SYSTEM](../../architecture/OFFLINE_SYSTEM.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Worker có tiến độ, dừng/tiếp tục và checkpoint theo chunk để bảo vệ trải nghiệm của P10.

**Expected experience:** Toàn doanh nghiệp tiếp tục mô phỏng khi vắng, báo cáo khớp tài sản thật và không giới hạn ngày.

**Required implementation:** Worker có tiến độ, dừng/tiếp tục và checkpoint theo chunk

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Tắt worker sau READY trước COMMITTED → resume từ mốc durable gần nhất.

**Acceptance criteria:** UI không bị treo; đóng giữa chừng không nhận thưởng lặp

**Counterfactual tests · CF-P10.09:** Tắt worker sau READY trước COMMITTED → resume từ mốc durable gần nhất.

**Regression tests:** [OFF-08](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2868)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P10.09 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p10-10"></a>

### P10.10 · Clock reconciliation

**Dependencies:** [P10.01](TASKS.md#task-p10-01); cần các cổng phase [P18](../P18/OVERVIEW.md).

**Source:** [OFFLINE_SYSTEM](../../architecture/OFFLINE_SYSTEM.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Xử lý đồng hồ lùi, nhảy và timestamp không hợp lệ theo mục 4 để bảo vệ trải nghiệm của P10.

**Expected experience:** Toàn doanh nghiệp tiếp tục mô phỏng khi vắng, báo cáo khớp tài sản thật và không giới hạn ngày.

**Required implementation:** Xử lý đồng hồ lùi, nhảy và timestamp không hợp lệ theo mục 4

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Lùi đồng hồ một ngày rồi trả lại → không giảm watermark hoặc cấp lại quà.

**Acceptance criteria:** Không hạ watermark hoặc reset kỳ đã nhận quà

**Counterfactual tests · CF-P10.10:** Lùi đồng hồ một ngày rồi trả lại → không giảm watermark hoặc cấp lại quà.

**Regression tests:** [OFF-09](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2869)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P10.10 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p10-11"></a>

### P10.11 · Offline Report

**Dependencies:** [P10.07](TASKS.md#task-p10-07) · [P10.08](TASKS.md#task-p10-08); cần các cổng phase [P18](../P18/OVERVIEW.md).

**Source:** [OFFLINE_SYSTEM](../../architecture/OFFLINE_SYSTEM.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Báo cáo trước/sau: tiền ròng, chi phí rương/thức ăn, sản lượng, RP, chuyến và thời gian bị chặn để bảo vệ trải nghiệm của P10.

**Expected experience:** Toàn doanh nghiệp tiếp tục mô phỏng khi vắng, báo cáo khớp tài sản thật và không giới hạn ngày.

**Required implementation:** Báo cáo trước/sau: tiền ròng, chi phí rương/thức ăn, sản lượng, RP, chuyến và thời gian bị chặn

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Thêm chi phí feed trong khoảng vắng → báo net khớp ví, không nhầm gross.

**Acceptance criteria:** Tổng khớp state; nút đóng chỉ đánh dấu đã xem Fence the writer, replay a batch and compare ordered IDs, costs, level crossings, RNG cursor and pending reveals after faults.

**Counterfactual tests · CF-P10.11:** Thêm chi phí feed trong khoảng vắng → báo net khớp ví, không nhầm gross.

**Regression tests:** [OFF-07](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2867) · [CHEST-02](../../testing/V3_TEST_CASES.md#L112)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P10.11 và ca hồi quy.
- CHEST-02 — record actual state and observed results for implemented scope. Keep later integration open.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p10-12"></a>

### P10.12 · Feedback, report

**Dependencies:** [P10.06](TASKS.md#task-p10-06) · [P10.11](TASKS.md#task-p10-11); cần các cổng phase [P18](../P18/OVERVIEW.md).

**Source:** [OFFLINE_SYSTEM](../../architecture/OFFLINE_SYSTEM.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Chọn một mẫu vật và hoạt cảnh giao hàng đại diện; giữ lựa chọn còn chờ để bảo vệ trải nghiệm của P10.

**Expected experience:** Toàn doanh nghiệp tiếp tục mô phỏng khi vắng, báo cáo khớp tài sản thật và không giới hạn ngày.

**Required implementation:** Chọn một mẫu vật và hoạt cảnh giao hàng đại diện; giữ lựa chọn còn chờ

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Tắt FX sau 30 ngày → còn lựa chọn chờ và record thật, không phát từng chuyến.

**Acceptance criteria:** Không phát 1000 cutscene sau 30 ngày vắng

**Counterfactual tests · CF-P10.12:** Tắt FX sau 30 ngày → còn lựa chọn chờ và record thật, không phát từng chuyến.

**Regression tests:** [UI-07](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2955)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P10.12 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p10-13"></a>

### P10.13 · Save coordinator

**Dependencies:** [P10.09](TASKS.md#task-p10-09) · [P10.11](TASKS.md#task-p10-11); cần các cổng phase [P18](../P18/OVERVIEW.md).

**Source:** [SAVE_SYSTEM](../../architecture/SAVE_SYSTEM.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Commit state, watermark và reportId trong cùng transaction để bảo vệ trải nghiệm của P10.

**Expected experience:** Toàn doanh nghiệp tiếp tục mô phỏng khi vắng, báo cáo khớp tài sản thật và không giới hạn ngày.

**Required implementation:** Commit state, watermark và reportId trong cùng transaction

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Abort commit report → không có watermark mới với state cũ hoặc nhân thưởng.

**Acceptance criteria:** Reload ngay sau tính bù không tính lại khoảng vừa xử lý

**Counterfactual tests · CF-P10.13:** Abort commit report → không có watermark mới với state cũ hoặc nhân thưởng.

**Regression tests:** [OFF-07](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2867) · [OFF-08](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2868)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P10.13 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p10-14"></a>

### P10.14 · Offline tests

**Dependencies:** [P10.05](TASKS.md#task-p10-05) · [P10.06](TASKS.md#task-p10-06) · [P10.08](TASKS.md#task-p10-08) · [P10.10](TASKS.md#task-p10-10) · [P10.13](TASKS.md#task-p10-13); cần các cổng phase [P18](../P18/OVERVIEW.md).

**Source:** [FIXTURES](../../testing/FIXTURES.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Fixture 8 giờ, 1 ngày, 7 ngày và 30 ngày; thử đầy, trống, nghẽn và tự lặp đơn để bảo vệ trải nghiệm của P10.

**Expected experience:** Toàn doanh nghiệp tiếp tục mô phỏng khi vắng, báo cáo khớp tài sản thật và không giới hạn ngày.

**Required implementation:** Fixture 8 giờ, 1 ngày, 7 ngày và 30 ngày; thử đầy, trống, nghẽn và tự lặp đơn

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: So 30 ngày với 1+7+22 cùng mode → cùng kinh tế, ghi cả thời gian và bộ nhớ.

**Acceptance criteria:** Báo cáo ghi kết quả, thời gian xử lý và bộ nhớ đã đo

**Counterfactual tests · CF-P10.14:** So 30 ngày với 1+7+22 cùng mode → cùng kinh tế, ghi cả thời gian và bộ nhớ.

**Regression tests:** [OFF-06](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2866) · [SIM-MAP-04](../../testing/V3_TEST_CASES.md#L69) · [SIM-MAP-05](../../testing/V3_TEST_CASES.md#L70)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P10.14 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p10-15"></a>

### P10.15 · Auto-buy budgets

**Dependencies:** [P10.07](TASKS.md#task-p10-07); cần các cổng phase [P18](../P18/OVERVIEW.md).

**Source:** [AUTOMATION](../../gameplay/AUTOMATION.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Kiểm tra mốc reset ngân sách tự mua theo giờ lịch và hiệu ứng Research để bảo vệ trải nghiệm của P10.

**Expected experience:** Toàn doanh nghiệp tiếp tục mô phỏng khi vắng, báo cáo khớp tài sản thật và không giới hạn ngày.

**Required implementation:** Kiểm tra mốc reset ngân sách tự mua theo giờ lịch và hiệu ứng Research

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Tách chunk trước/sau biên giờ → chỉ reset theo kỳ, không theo số lần mở lại.

**Acceptance criteria:** Không reset budget theo từng chunk hoặc từng lần reload

**Counterfactual tests · CF-P10.15:** Tách chunk trước/sau biên giờ → chỉ reset theo kỳ, không theo số lần mở lại.

**Regression tests:** [OFF-05](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2865)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P10.15 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p10-16"></a>

### P10.16 · Settings, Plan Panel

**Dependencies:** [P10.11](TASKS.md#task-p10-11); cần các cổng phase [P18](../P18/OVERVIEW.md).

**Source:** [SCREEN_SPECIFICATIONS](../../design/SCREEN_SPECIFICATIONS.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Giải thích lưu cục bộ trong màn Save và bảng kế hoạch trước khi rời game để bảo vệ trải nghiệm của P10.

**Expected experience:** Toàn doanh nghiệp tiếp tục mô phỏng khi vắng, báo cáo khớp tài sản thật và không giới hạn ngày.

**Required implementation:** Giải thích lưu cục bộ trong màn Save và bảng kế hoạch trước khi rời game

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Mở browser khác với profile trống → thấy đường backup/import và giải thích save cục bộ.

**Acceptance criteria:** Người chơi biết cần backup để chuyển máy

**Counterfactual tests · CF-P10.16:** Mở browser khác với profile trống → thấy đường backup/import và giải thích save cục bộ.

**Regression tests:** [WEB-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2947)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P10.16 và ca hồi quy.
- Screenshot thật đã mở và nhận xét ở cửa sổ desktop rộng và thu gọn, kiểm chữ tiếng Anh và focus khi có UI; animation cần quan sát chuyển động, không chỉ ảnh tĩnh.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.
