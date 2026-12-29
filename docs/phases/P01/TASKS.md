# P01 · Task contracts V3

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

Mọi thẻ có chín trường chất lượng bắt buộc. Source of truth là [v3-model.json](../../../tools/validation/v3-model.json). Không sửa trang sinh bằng tay hoặc thay acceptance để hợp thức hóa implementation.

<a id="task-p01-01"></a>

### P01.01 · `src/core/ids.ts`, `numeric.ts`, `time.ts`

**Dependencies:** —; cần các cổng phase [P00](../P00/OVERVIEW.md).

**Source:** [DATA_CONTRACTS](../../architecture/DATA_CONTRACTS.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Cài kiểu định danh, bigint, basis points, thời gian và codec theo mục 2–4 để bảo vệ trải nghiệm của P01.

**Expected experience:** Một hồ sơ giữ tài sản và tiến trình chính xác qua reload, lỗi lưu và nhiều tab.

**Required implementation:** Cài kiểu định danh, bigint, basis points, thời gian và codec theo mục 2–4

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Đổi ví thành 10²⁴+1 → codec giữ đúng chữ số cuối sau trừ 1.

**Acceptance criteria:** Cộng/trừ 1 ở số dư 10²⁴ không mất chính xác

**Counterfactual tests · CF-P01.01:** Đổi ví thành 10²⁴+1 → codec giữ đúng chữ số cuối sau trừ 1.

**Regression tests:** [NUM-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2810)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P01.01 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p01-02"></a>

### P01.02 · `src/sim/state.ts`, `newGame.ts`

**Dependencies:** [P01.01](TASKS.md#task-p01-01); cần các cổng phase [P00](../P00/OVERVIEW.md).

**Source:** [DATA_CONTRACTS](../../architecture/DATA_CONTRACTS.md) · **V2→V3:** updated — Thay giả định V2 không phù hợp với một plot khởi đầu, ba business stages, shared economy hoặc 72 ô; giữ ID để truy vết.

**Design intent:** Bảo đảm một plot sản xuất, một ledger và map registry hợp lệ; market/ranch chưa mở, không có automation/nhân viên cao cấp.

**Expected experience:** Một hồ sơ giữ tài sản và tiến trình chính xác qua reload, lỗi lưu và nhiều tab.

**Required implementation:** GameState/NewGame có businessStage 1, farm_home kind family, 1 production plot owned, một sạp hàng footprint riêng, wallet 0 và lượt gieo đầu.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không giữ giả định một farm cố định hoặc cửa hàng một ô sau Grand Opening.
- Không làm sai phép đối chứng: Khởi tạo rồi reload → đúng 1 plot owned, 1 quyền gieo, 0 tiền; không hiện market/ranch.

**Acceptance criteria:** Một plot sản xuất, một ledger và map registry hợp lệ; market/ranch chưa mở, không có automation/nhân viên cao cấp.

**Counterfactual tests · CF-P01.02:** Khởi tạo rồi reload → đúng 1 plot owned, 1 quyền gieo, 0 tiền; không hiện market/ranch.

**Regression tests:** [WEB-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2958)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P01.02 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p01-03"></a>

### P01.03 · `src/core/clock.ts`, `src/sim/scheduler.ts`

**Dependencies:** [P01.01](TASKS.md#task-p01-01); cần các cổng phase [P00](../P00/OVERVIEW.md).

**Source:** [SIMULATION](../../architecture/SIMULATION.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Dựng clock adapter, fake clock và scheduler tới deadline kế tiếp để bảo vệ trải nghiệm của P01.

**Expected experience:** Một hồ sơ giữ tài sản và tiến trình chính xác qua reload, lỗi lưu và nhiều tab.

**Required implementation:** Dựng clock adapter, fake clock và scheduler tới deadline kế tiếp

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Chia đôi đoạn tại deadline → không lặp event đúng biên.

**Acceptance criteria:** Advance theo đoạn nhỏ/lớn cho cùng state xác định

**Counterfactual tests · CF-P01.03:** Chia đôi đoạn tại deadline → không lặp event đúng biên.

**Regression tests:** [SIM-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2806)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P01.03 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p01-04"></a>

### P01.04 · `src/core/rng.ts`

**Dependencies:** [P01.01](TASKS.md#task-p01-01); cần các cổng phase [P00](../P00/OVERVIEW.md).

**Source:** [SIMULATION](../../architecture/SIMULATION.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Tách luồng RNG gameplay và RNG mỹ thuật; lưu version/state/index cần thiết để bảo vệ trải nghiệm của P01.

**Expected experience:** Một hồ sơ giữ tài sản và tiến trình chính xác qua reload, lỗi lưu và nhiều tab.

**Required implementation:** Tách luồng RNG gameplay và RNG mỹ thuật; lưu version/state/index cần thiết

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Tăng 100 particle → cursor RNG gameplay không đổi.

**Acceptance criteria:** Thêm particle không làm đổi kết quả vụ sau

**Counterfactual tests · CF-P01.04:** Tăng 100 particle → cursor RNG gameplay không đổi.

**Regression tests:** [SIM-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2805)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P01.04 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p01-05"></a>

### P01.05 · `src/sim/commands.ts`

**Dependencies:** [P01.02](TASKS.md#task-p01-02) · [P01.03](TASKS.md#task-p01-03) · [P01.04](TASKS.md#task-p01-04); cần các cổng phase [P00](../P00/OVERVIEW.md).

**Source:** [COMMAND_SYSTEM](../../architecture/COMMAND_SYSTEM.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Cài command envelope, validate, reducer, result/error, revision và dedup để bảo vệ trải nghiệm của P01.

**Expected experience:** Một hồ sơ giữ tài sản và tiến trình chính xác qua reload, lỗi lưu và nhiều tab.

**Required implementation:** Cài command envelope, validate, reducer, result/error, revision và dedup

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Gửi lại cùng commandId rồi hai lệnh khác cùng revision → không tiêu hai lần.

**Acceptance criteria:** Lệnh sai không đổi tiền/hàng; lệnh lặp không nhận hai lần

**Counterfactual tests · CF-P01.05:** Gửi lại cùng commandId rồi hai lệnh khác cùng revision → không tiêu hai lần.

**Regression tests:** [CMD-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2808) · [CMD-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2809)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P01.05 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p01-06"></a>

### P01.06 · `src/sim/inventory/`

**Dependencies:** [P01.05](TASKS.md#task-p01-05); cần các cổng phase [P00](../P00/OVERVIEW.md).

**Source:** [SHARED_ECONOMY](../../architecture/SHARED_ECONOMY.md) · **V2→V3:** updated — Thay giả định V2 không phù hợp với một plot khởi đầu, ba business stages, shared economy hoặc 72 ô; giữ ID để truy vết.

**Design intent:** Bảo đảm chuyển vị trí/logistics không tạo sản phẩm hoặc doanh thu; ledger cân bằng cả pending/reserved/locked.

**Expected experience:** Một hồ sơ giữ tài sản và tiến trình chính xác qua reload, lỗi lưu và nhiều tab.

**Required implementation:** Cài một inventory ledger với location/availability toàn cục; mapId là vị trí entity, không nhân đôi hàng theo map.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không giữ giả định một farm cố định hoặc cửa hàng một ô sau Grand Opening.
- Không làm sai phép đối chứng: Đổi hàng từ free sang reserved → available giảm, tổng sở hữu và tiền giữ.

**Acceptance criteria:** Chuyển vị trí/logistics không tạo sản phẩm hoặc doanh thu; ledger cân bằng cả pending/reserved/locked.

**Counterfactual tests · CF-P01.06:** Đổi hàng từ free sang reserved → available giảm, tổng sở hữu và tiền giữ.

**Regression tests:** [INV-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2813)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P01.06 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p01-07"></a>

### P01.07 · `src/platform/save/`

**Dependencies:** [P01.02](TASKS.md#task-p01-02); cần các cổng phase [P00](../P00/OVERVIEW.md).

**Source:** [SAVE_SYSTEM](../../architecture/SAVE_SYSTEM.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Tạo IndexedDB stores/adapter và commit atomic; chỉ báo lưu thành công khi transaction hoàn tất để bảo vệ trải nghiệm của P01.

**Expected experience:** Một hồ sơ giữ tài sản và tiến trình chính xác qua reload, lỗi lưu và nhiều tab.

**Required implementation:** Tạo IndexedDB stores/adapter và commit atomic; chỉ báo lưu thành công khi transaction hoàn tất

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Abort sau write trước complete → reload không thấy nửa giao dịch.

**Acceptance criteria:** Tải lại nhận toàn bộ trước hoặc toàn bộ sau giao dịch

**Counterfactual tests · CF-P01.07:** Abort sau write trước complete → reload không thấy nửa giao dịch.

**Regression tests:** [SAVE-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2885)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P01.07 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p01-08"></a>

### P01.08 · `src/platform/save/saveCoordinator.ts`

**Dependencies:** [P01.05](TASKS.md#task-p01-05) · [P01.07](TASKS.md#task-p01-07); cần các cổng phase [P00](../P00/OVERVIEW.md).

**Source:** [SAVE_SYSTEM](../../architecture/SAVE_SYSTEM.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Current/backup, autosave 10 s khi dirty, lưu ngay sau giao dịch quan trọng để bảo vệ trải nghiệm của P01.

**Expected experience:** Một hồ sơ giữ tài sản và tiến trình chính xác qua reload, lỗi lưu và nhiều tab.

**Required implementation:** Current/backup, autosave 10 s khi dirty, lưu ngay sau giao dịch quan trọng

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Cắt nguồn sau lệnh critical trước mốc 10 s → current hoặc backup nguyên vẹn.

**Acceptance criteria:** Reload sau mua/claim không tạo trạng thái nửa chừng

**Counterfactual tests · CF-P01.08:** Cắt nguồn sau lệnh critical trước mốc 10 s → current hoặc backup nguyên vẹn.

**Regression tests:** [SAVE-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2885)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P01.08 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p01-09"></a>

### P01.09 · `src/platform/ownership.ts`

**Dependencies:** [P01.07](TASKS.md#task-p01-07); cần các cổng phase [P00](../P00/OVERVIEW.md).

**Source:** [SAVE_SYSTEM](../../architecture/SAVE_SYSTEM.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Writer lease, revision guard và thông báo tab chỉ đọc để bảo vệ trải nghiệm của P01.

**Expected experience:** Một hồ sơ giữ tài sản và tiến trình chính xác qua reload, lỗi lưu và nhiều tab.

**Required implementation:** Writer lease, revision guard và thông báo tab chỉ đọc

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Đánh thức writer cũ sau đổi epoch → CAS cũ bị từ chối.

**Acceptance criteria:** Hai tab không cùng commit; nhận quyền sau tab cũ đóng có reload state

**Counterfactual tests · CF-P01.09:** Đánh thức writer cũ sau đổi epoch → CAS cũ bị từ chối.

**Regression tests:** [SAVE-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2883) · [SAVE-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2884)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P01.09 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p01-10"></a>

### P01.10 · `src/platform/saveTransfer.ts`, `src/ui/SavePanel.ts`

**Dependencies:** [P01.08](TASKS.md#task-p01-08) · [P01.09](TASKS.md#task-p01-09); cần các cổng phase [P00](../P00/OVERVIEW.md).

**Source:** [SAVE_SYSTEM](../../architecture/SAVE_SYSTEM.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Export JSON, validate/import preview, backup trước thay, từ chối schema mới hơn để bảo vệ trải nghiệm của P01.

**Expected experience:** Một hồ sơ giữ tài sản và tiến trình chính xác qua reload, lỗi lưu và nhiều tab.

**Required implementation:** Export JSON, validate/import preview, backup trước thay, từ chối schema mới hơn

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Nhập schema tương lai sau preview → main và backup giữ nguyên.

**Acceptance criteria:** Import sai không chạm save hiện tại

**Counterfactual tests · CF-P01.10:** Nhập schema tương lai sau preview → main và backup giữ nguyên.

**Regression tests:** [SAVE-04](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2886) · [SAVE-05](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2887) · [WEB-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2959)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P01.10 và ca hồi quy.
- Screenshot thật đã mở và nhận xét tại desktop/mobile bị tác động; animation cần quan sát chuyển động, không chỉ ảnh tĩnh.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p01-11"></a>

### P01.11 · `src/app/loadGame.ts`

**Dependencies:** [P01.08](TASKS.md#task-p01-08); cần các cổng phase [P00](../P00/OVERVIEW.md).

**Source:** [SAVE_SYSTEM](../../architecture/SAVE_SYSTEM.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Luồng current hỏng → backup; cả hai hỏng → phục hồi/xuất dữ liệu để bảo vệ trải nghiệm của P01.

**Expected experience:** Một hồ sơ giữ tài sản và tiến trình chính xác qua reload, lỗi lưu và nhiều tab.

**Required implementation:** Luồng current hỏng → backup; cả hai hỏng → phục hồi/xuất dữ liệu

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Làm hỏng cả hai bản → cho xuất bản lỗi, không tự NewGame.

**Acceptance criteria:** Không tự reset farm mà người chơi chưa chọn

**Counterfactual tests · CF-P01.11:** Làm hỏng cả hai bản → cho xuất bản lỗi, không tự NewGame.

**Regression tests:** [SAVE-07](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2889)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P01.11 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p01-12"></a>

### P01.12 · Save coordinator/UI

**Dependencies:** [P01.08](TASKS.md#task-p01-08) · [P01.09](TASKS.md#task-p01-09); cần các cổng phase [P00](../P00/OVERVIEW.md).

**Source:** [SAVE_SYSTEM](../../architecture/SAVE_SYSTEM.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Settings riêng; xử lý quota/permission/transaction abort, chặn hành động chưa được lưu bền khi cần để bảo vệ trải nghiệm của P01.

**Expected experience:** Một hồ sơ giữ tài sản và tiến trình chính xác qua reload, lỗi lưu và nhiều tab.

**Required implementation:** Settings riêng; xử lý quota/permission/transaction abort, chặn hành động chưa được lưu bền khi cần

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Rút quota lúc lưu → không báo Saved, vẫn có hành động phục hồi.

**Acceptance criteria:** Cảnh báo có hành động khắc phục, không báo Saved giả

**Counterfactual tests · CF-P01.12:** Rút quota lúc lưu → không báo Saved, vẫn có hành động phục hồi.

**Regression tests:** [SAVE-08](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2890)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P01.12 và ca hồi quy.
- Screenshot thật đã mở và nhận xét tại desktop/mobile bị tác động; animation cần quan sát chuyển động, không chỉ ảnh tĩnh.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p01-13"></a>

### P01.13 · `tests/fixtures/`, `tests/sim/`

**Dependencies:** [P01.05](TASKS.md#task-p01-05) · [P01.06](TASKS.md#task-p01-06); cần các cổng phase [P00](../P00/OVERVIEW.md).

**Source:** [FIXTURES](../../testing/FIXTURES.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Tạo fixture schema đầu và bộ replay nhỏ với command/clock đã biết để bảo vệ trải nghiệm của P01.

**Expected experience:** Một hồ sơ giữ tài sản và tiến trình chính xác qua reload, lỗi lưu và nhiều tab.

**Required implementation:** Tạo fixture schema đầu và bộ replay nhỏ với command/clock đã biết

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Replay lại seed với bước đồng hồ khác → state và RNG khớp.

**Acceptance criteria:** Test tái lập không dùng thời gian thật hoặc seed ngẫu nhiên

**Counterfactual tests · CF-P01.13:** Replay lại seed với bước đồng hồ khác → state và RNG khớp.

**Regression tests:** [SIM-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2806) · [SAVE-09](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2891)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P01.13 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p01-14"></a>

### P01.14 · `src/ui/TitleScreen.ts`

**Dependencies:** [P01.10](TASKS.md#task-p01-10) · [P01.11](TASKS.md#task-p01-11) · [P01.12](TASKS.md#task-p01-12); cần các cổng phase [P00](../P00/OVERVIEW.md).

**Source:** [SCREEN_SPECIFICATIONS](../../design/SCREEN_SPECIFICATIONS.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Dựng title screen Tiếp tục/Farm mới/Sao lưu/Nhập tệp để bảo vệ trải nghiệm của P01.

**Expected experience:** Một hồ sơ giữ tài sản và tiến trình chính xác qua reload, lỗi lưu và nhiều tab.

**Required implementation:** Dựng title screen Tiếp tục/Farm mới/Sao lưu/Nhập tệp

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Mở title từ tab chỉ đọc → không có đường ghi đè save.

**Acceptance criteria:** Luồng không có save, có save và save lỗi đều dùng được

**Counterfactual tests · CF-P01.14:** Mở title từ tab chỉ đọc → không có đường ghi đè save.

**Regression tests:** [WEB-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2959) · [WEB-04](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2960)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P01.14 và ca hồi quy.
- Screenshot thật đã mở và nhận xét tại desktop/mobile bị tác động; animation cần quan sát chuyển động, không chỉ ảnh tĩnh.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.
