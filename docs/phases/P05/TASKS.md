# P05 · Task contracts V3

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.1](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

Mọi thẻ có chín trường chất lượng bắt buộc. Source of truth là [v3-model.json](../../../tools/validation/v3-model.json). Không sửa trang sinh bằng tay hoặc thay acceptance để hợp thức hóa implementation.

<a id="task-p05-01"></a>

### P05.01 · `src/sim/events/rush.ts`

**Dependencies:** —; cần các cổng phase [P04](../P04/OVERVIEW.md).

**Source:** [RETAIL](../../gameplay/RETAIL.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Rush state Idle/WaitingForStock/Warning/Active/Summary theo config để bảo vệ trải nghiệm của P05.

**Expected experience:** Rush và Mega Crop tạo lựa chọn và khoảnh khắc đáng nhớ từ trạng thái kinh tế thật.

**Required implementation:** Rush state Idle/WaitingForStock/Warning/Active/Summary theo config

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Bán hết trước khi gọi Rush → vé chưa dùng không mất.

**Acceptance criteria:** Tutorial ticket tồn tại đến lúc thực sự dùng, không mất vì hết hàng

**Counterfactual tests · CF-P05.01:** Bán hết trước khi gọi Rush → vé chưa dùng không mất.

**Regression tests:** [SHOP-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2812)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P05.01 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p05-02"></a>

### P05.02 · Rush scheduler

**Dependencies:** [P05.01](TASKS.md#task-p05-01); cần các cổng phase [P04](../P04/OVERVIEW.md).

**Source:** [RETAIL](../../gameplay/RETAIL.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Điều kiện vào lượt: đã có sale và có hàng; báo 30 s, active 60 s để bảo vệ trải nghiệm của P05.

**Expected experience:** Rush và Mega Crop tạo lựa chọn và khoảnh khắc đáng nhớ từ trạng thái kinh tế thật.

**Required implementation:** Điều kiện vào lượt: đã có sale và có hàng; báo 30 s, active 60 s

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Chờ qua mốc khi chưa có sale → không khởi chạy bằng giờ đơn thuần.

**Acceptance criteria:** Không tự chạy lượt miễn phí khi kho+kệ 0

**Counterfactual tests · CF-P05.02:** Chờ qua mốc khi chưa có sale → không khởi chạy bằng giờ đơn thuần.

**Regression tests:** [SHOP-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2812)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P05.02 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p05-03"></a>

### P05.03 · Retail modifiers/view

**Dependencies:** [P05.02](TASKS.md#task-p05-02); cần các cổng phase [P04](../P04/OVERVIEW.md).

**Source:** [RETAIL](../../gameplay/RETAIL.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Hệ số công suất tối đa ×10, 15 lượt khách theo nhóm; combo không là tiền để bảo vệ trải nghiệm của P05.

**Expected experience:** Rush và Mega Crop tạo lựa chọn và khoảnh khắc đáng nhớ từ trạng thái kinh tế thật.

**Required implementation:** Hệ số công suất tối đa ×10, 15 lượt khách theo nhóm; combo không là tiền

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Tăng NPC nhưng chỉ có một món → không trả tiền combo hoặc lượt dư.

**Acceptance criteria:** Đếm đúng units sold, không tiền nếu không hàng

**Counterfactual tests · CF-P05.03:** Tăng NPC nhưng chỉ có một món → không trả tiền combo hoặc lượt dư.

**Regression tests:** [SHOP-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2812) · [SHOP-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2814)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P05.03 và ca hồi quy.
- Screenshot thật đã mở và nhận xét ở cửa sổ desktop rộng và thu gọn, kiểm chữ tiếng Anh và focus khi có UI; animation cần quan sát chuyển động, không chỉ ảnh tĩnh.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p05-04"></a>

### P05.04 · RushPanel/selectors

**Dependencies:** [P05.03](TASKS.md#task-p05-03); cần các cổng phase [P04](../P04/OVERVIEW.md).

**Source:** [SCREEN_SPECIFICATIONS](../../design/SCREEN_SPECIFICATIONS.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Restock nhanh, cảnh báo kệ trống, tách actual và potential demand để bảo vệ trải nghiệm của P05.

**Expected experience:** Rush và Mega Crop tạo lựa chọn và khoảnh khắc đáng nhớ từ trạng thái kinh tế thật.

**Required implementation:** Restock nhanh, cảnh báo kệ trống, tách actual và potential demand

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Chỉ tiếp kệ nửa sau event → tách rõ nhu cầu hụt và lượng bán thật.

**Acceptance criteria:** Người chơi bổ sung hàng ngay trong event

**Counterfactual tests · CF-P05.04:** Chỉ tiếp kệ nửa sau event → tách rõ nhu cầu hụt và lượng bán thật.

**Regression tests:** [UI-08](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2956)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P05.04 và ca hồi quy.
- Screenshot thật đã mở và nhận xét ở cửa sổ desktop rộng và thu gọn, kiểm chữ tiếng Anh và focus khi có UI; animation cần quan sát chuyển động, không chỉ ảnh tĩnh.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p05-05"></a>

### P05.05 · RushReport

**Dependencies:** [P05.03](TASKS.md#task-p05-03); cần các cổng phase [P04](../P04/OVERVIEW.md).

**Source:** [RETAIL](../../gameplay/RETAIL.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Summary units/revenue/emptyShelfTime/gợi ý đầu tư để bảo vệ trải nghiệm của P05.

**Expected experience:** Rush và Mega Crop tạo lựa chọn và khoảnh khắc đáng nhớ từ trạng thái kinh tế thật.

**Required implementation:** Summary units/revenue/emptyShelfTime/gợi ý đầu tư

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Đóng/mở summary hai lần → tổng receipt không đổi, không thưởng thêm.

**Acceptance criteria:** Tổng khớp ledger, không claim thêm tiền từ nút Xong

**Counterfactual tests · CF-P05.05:** Đóng/mở summary hai lần → tổng receipt không đổi, không thưởng thêm.

**Regression tests:** [SHOP-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2812)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P05.05 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p05-06"></a>

### P05.06 · `src/sim/mega/`

**Dependencies:** —; cần các cổng phase [P04](../P04/OVERVIEW.md).

**Source:** [MEGA_CROP](../../gameplay/MEGA_CROP.md) · **V2→V3:** updated — Thay giả định V2 không phù hợp với một plot khởi đầu, ba business stages, shared economy hoặc 72 ô; giữ ID để truy vết.

**Design intent:** Bảo đảm không chiếm slot và không sinh cycle mới khi đổi stage.

**Expected experience:** Rush và Mega Crop tạo lựa chọn và khoảnh khắc đáng nhớ từ trạng thái kinh tế thật.

**Required implementation:** Một Mega pedestal riêng tại farm_home, ngoài các production slots 12/36; giữ entity ID khi farm đổi kind.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không giữ giả định một farm cố định hoặc cửa hàng một ô sau Grand Opening.
- Không làm sai phép đối chứng: Expand Family→Mixed→Crop khi Mega đang chạy → một pedestal, cùng cycle/progress/pending choice.

**Acceptance criteria:** Không chiếm slot và không sinh cycle mới khi đổi stage.

**Counterfactual tests · CF-P05.06:** Expand Family→Mixed→Crop khi Mega đang chạy → một pedestal, cùng cycle/progress/pending choice.

**Regression tests:** [MEGA-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2818)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P05.06 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p05-07"></a>

### P05.07 · Mega clock/content

**Dependencies:** [P05.06](TASKS.md#task-p05-06); cần các cổng phase [P04](../P04/OVERVIEW.md).

**Source:** [MEGA_CROP](../../gameplay/MEGA_CROP.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Gieo Mega và tăng trưởng đủ cẩu sau 7 phút cơ bản cho lượt đầu để bảo vệ trải nghiệm của P05.

**Expected experience:** Rush và Mega Crop tạo lựa chọn và khoảnh khắc đáng nhớ từ trạng thái kinh tế thật.

**Required implementation:** Gieo Mega và tăng trưởng đủ cẩu sau 7 phút cơ bản cho lượt đầu

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Không chăm lượt đầu → đủ cẩu theo thời gian cơ bản 7 phút.

**Acceptance criteria:** Không cần thao tác xã hội hoặc mua đồ bắt buộc

**Counterfactual tests · CF-P05.07:** Không chăm lượt đầu → đủ cẩu theo thời gian cơ bản 7 phút.

**Regression tests:** [SIM-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2794)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P05.07 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p05-08"></a>

### P05.08 · MegaPanel/commands

**Dependencies:** [P05.07](TASKS.md#task-p05-07); cần các cổng phase [P04](../P04/OVERVIEW.md).

**Source:** [MEGA_CROP](../../gameplay/MEGA_CROP.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Water/feed/fertilize theo ngân sách và công thức mục 6, preview trước tiêu để bảo vệ trải nghiệm của P05.

**Expected experience:** Rush và Mega Crop tạo lựa chọn và khoảnh khắc đáng nhớ từ trạng thái kinh tế thật.

**Required implementation:** Water/feed/fertilize theo ngân sách và công thức mục 6, preview trước tiêu

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Feed khi chỉ có sample khóa hoặc hàng escrow → không tiêu.

**Acceptance criteria:** Chỉ lấy hàng rảnh; không lấy shelf/escrow/locked

**Counterfactual tests · CF-P05.08:** Feed khi chỉ có sample khóa hoặc hàng escrow → không tiêu.

**Regression tests:** [MEGA-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2820)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P05.08 và ca hồi quy.
- Screenshot thật đã mở và nhận xét ở cửa sổ desktop rộng và thu gọn, kiểm chữ tiếng Anh và focus khi có UI; animation cần quan sát chuyển động, không chỉ ảnh tĩnh.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p05-09"></a>

### P05.09 · MegaRenderer

**Dependencies:** [P05.07](TASKS.md#task-p05-07); cần các cổng phase [P04](../P04/OVERVIEW.md).

**Source:** [MEGA_CROP](../../gameplay/MEGA_CROP.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Mốc 1/10/100/1000/10000 kg; visual scale có trần để bảo vệ trải nghiệm của P05.

**Expected experience:** Rush và Mega Crop tạo lựa chọn và khoảnh khắc đáng nhớ từ trạng thái kinh tế thật.

**Required implementation:** Mốc 1/10/100/1000/10000 kg; visual scale có trần

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Đổi cân nặng qua 10.000 kg → số thật tăng, bounds hiển thị chịu trần.

**Acceptance criteria:** Tăng số cân lớn không che toàn map

**Counterfactual tests · CF-P05.09:** Đổi cân nặng qua 10.000 kg → số thật tăng, bounds hiển thị chịu trần.

**Regression tests:** [§11.11](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2982)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P05.09 và ca hồi quy.
- Screenshot thật đã mở và nhận xét ở cửa sổ desktop rộng và thu gọn, kiểm chữ tiếng Anh và focus khi có UI; animation cần quan sát chuyển động, không chỉ ảnh tĩnh.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p05-10"></a>

### P05.10 · Mega harvest transaction

**Dependencies:** [P05.07](TASKS.md#task-p05-07); cần các cổng phase [P04](../P04/OVERVIEW.md).

**Source:** [MEGA_CROP](../../gameplay/MEGA_CROP.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Harvest latch trước cutscene, PendingChoice, Sell/Display để bảo vệ trải nghiệm của P05.

**Expected experience:** Rush và Mega Crop tạo lựa chọn và khoảnh khắc đáng nhớ từ trạng thái kinh tế thật.

**Required implementation:** Harvest latch trước cutscene, PendingChoice, Sell/Display

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Reload giữa cẩu và Resolve → một PendingChoice, không tự bán.

**Acceptance criteria:** Crash giữa cẩu và chọn mở lại một lựa chọn

**Counterfactual tests · CF-P05.10:** Reload giữa cẩu và Resolve → một PendingChoice, không tự bán.

**Regression tests:** [MEGA-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2818) · [MEGA-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2819)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P05.10 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p05-11"></a>

### P05.11 · CraneScene/RecordPanel

**Dependencies:** [P05.10](TASKS.md#task-p05-10); cần các cổng phase [P04](../P04/OVERVIEW.md).

**Source:** [ANIMATION](../../design/ANIMATION.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Cutscene cẩu có skip, kỷ lục cũ/mới, bệ dùng lại để bảo vệ trải nghiệm của P05.

**Expected experience:** Rush và Mega Crop tạo lựa chọn và khoảnh khắc đáng nhớ từ trạng thái kinh tế thật.

**Required implementation:** Cutscene cẩu có skip, kỷ lục cũ/mới, bệ dùng lại

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Skip hai lần rồi trưng bày → không trả tiền hay reroll.

**Acceptance criteria:** Skip không reroll hoặc bán tự động

**Counterfactual tests · CF-P05.11:** Skip hai lần rồi trưng bày → không trả tiền hay reroll.

**Regression tests:** [MEGA-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2819) · [UI-07](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2955)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P05.11 và ca hồi quy.
- Screenshot thật đã mở và nhận xét ở cửa sổ desktop rộng và thu gọn, kiểm chữ tiếng Anh và focus khi có UI; animation cần quan sát chuyển động, không chỉ ảnh tĩnh.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p05-12"></a>

### P05.12 · Event coordinator

**Dependencies:** [P05.03](TASKS.md#task-p05-03) · [P05.10](TASKS.md#task-p05-10); cần các cổng phase [P04](../P04/OVERVIEW.md).

**Source:** [GAME_FEEL](../../design/GAME_FEEL.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Chồng event: xe hàng không giật camera; không hai Rush đồng thời để bảo vệ trải nghiệm của P05.

**Expected experience:** Rush và Mega Crop tạo lựa chọn và khoảnh khắc đáng nhớ từ trạng thái kinh tế thật.

**Required implementation:** Chồng event: xe hàng không giật camera; không hai Rush đồng thời

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Ép xe ghé khi chọn Mega → không giật camera hoặc làm mất lựa chọn.

**Acceptance criteria:** Một summary không đè một lựa chọn Mega quan trọng

**Counterfactual tests · CF-P05.12:** Ép xe ghé khi chọn Mega → không giật camera hoặc làm mất lựa chọn.

**Regression tests:** [SIM-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2795)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P05.12 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.
