# P00 · Task contracts V3

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

Mọi thẻ có chín trường chất lượng bắt buộc. Source of truth là [v3-model.json](../../../tools/validation/v3-model.json). Không sửa trang sinh bằng tay hoặc thay acceptance để hợp thức hóa implementation.

<a id="task-p00-01"></a>

### P00.01 · `docs/baseline.md`

**Dependencies:** —; cần các cổng phase —.

**Source:** [CONTEXT_MANAGEMENT](../../rules/CONTEXT_MANAGEMENT.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Đọc HEAD, branch, diff, nội dung root, hướng dẫn repo, nguồn Pages, workflow và các thay đổi chưa commit để bảo vệ trải nghiệm của P00.

**Expected experience:** Một checkout sạch khởi động và có đường kiểm chứng build; công việc cũ được giữ nguyên.

**Required implementation:** Đọc HEAD, branch, diff, nội dung root, hướng dẫn repo, nguồn Pages, workflow và các thay đổi chưa commit

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Đổi HEAD trong checkout thử → biên bản lấy SHA mới và phát hiện diff cũ.

**Acceptance criteria:** Ghi commit gốc, file có sẵn, hành vi demo, trạng thái build/deploy đã biết

**Counterfactual tests · CF-P00.01:** Đổi HEAD trong checkout thử → biên bản lấy SHA mới và phát hiện diff cũ.

**Regression tests:** [§12.2](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3055)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P00.01 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p00-02"></a>

### P00.02 · Git, `docs/baseline.md`

**Dependencies:** [P00.01](TASKS.md#task-p00-01); cần các cổng phase —.

**Source:** [CONTEXT_MANAGEMENT](../../rules/CONTEXT_MANAGEMENT.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Giữ nguyên bản demo làm mốc tham khảo trước khi sửa; tạo commit/tag tham chiếu khi có quyền ghi để bảo vệ trải nghiệm của P00.

**Expected experience:** Một checkout sạch khởi động và có đường kiểm chứng build; công việc cũ được giữ nguyên.

**Required implementation:** Giữ nguyên bản demo làm mốc tham khảo trước khi sửa; tạo commit/tag tham chiếu khi có quyền ghi

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Mở lại snapshot trước scaffold → khớp byte demo và hai nguồn.

**Acceptance criteria:** Có cách xem lại đúng mã gốc; không ghi đè thay đổi ngoài phạm vi

**Counterfactual tests · CF-P00.02:** Mở lại snapshot trước scaffold → khớp byte demo và hai nguồn.

**Regression tests:** [§12.4](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3079)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P00.02 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p00-03"></a>

### P00.03 · `package.json`, `package-lock.json`, `tsconfig.json`

**Dependencies:** [P00.01](TASKS.md#task-p00-01); cần các cổng phase —.

**Source:** [SYSTEM_ARCHITECTURE](../../architecture/SYSTEM_ARCHITECTURE.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Khởi tạo npm project TypeScript strict, Vite, Pixi v8, công cụ kiểm tra và lockfile để bảo vệ trải nghiệm của P00.

**Expected experience:** Một checkout sạch khởi động và có đường kiểm chứng build; công việc cũ được giữ nguyên.

**Required implementation:** Khởi tạo npm project TypeScript strict, Vite, Pixi v8, công cụ kiểm tra và lockfile

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Xoá node_modules ở checkout thử → npm ci và build bằng lockfile.

**Acceptance criteria:** Cài bằng npm ci trên checkout sạch, build được

**Counterfactual tests · CF-P00.03:** Xoá node_modules ở checkout thử → npm ci và build bằng lockfile.

**Regression tests:** [§11.6](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2896)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P00.03 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p00-04"></a>

### P00.04 · `src/`

**Dependencies:** [P00.03](TASKS.md#task-p00-03); cần các cổng phase —.

**Source:** [MODULE_BOUNDARIES](../../architecture/MODULE_BOUNDARIES.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Dựng thư mục core/sim/content/platform/view/ui/app theo mục 2 để bảo vệ trải nghiệm của P00.

**Expected experience:** Một checkout sạch khởi động và có đường kiểm chứng build; công việc cũ được giữ nguyên.

**Required implementation:** Dựng thư mục core/sim/content/platform/view/ui/app theo mục 2

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Import sim trong tiến trình thiếu window → không nạp Pixi hoặc DOM.

**Acceptance criteria:** Module mẫu import một chiều; không có gameplay trong renderer

**Counterfactual tests · CF-P00.04:** Import sim trong tiến trình thiếu window → không nạp Pixi hoặc DOM.

**Regression tests:** [SIM-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2805)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P00.04 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p00-05"></a>

### P00.05 · `package.json`, cấu hình test

**Dependencies:** [P00.03](TASKS.md#task-p00-03); cần các cổng phase —.

**Source:** [SYSTEM_ARCHITECTURE](../../architecture/SYSTEM_ARCHITECTURE.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Thêm scripts có ý nghĩa: dev, typecheck, lint, test, test:content, build, preview, test:e 2 e để bảo vệ trải nghiệm của P00.

**Expected experience:** Một checkout sạch khởi động và có đường kiểm chứng build; công việc cũ được giữ nguyên.

**Required implementation:** Thêm scripts có ý nghĩa: dev, typecheck, lint, test, test:content, build, preview, test:e 2 e

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Cài lỗi kiểu trên nhánh thử → typecheck phải trả mã lỗi.

**Acceptance criteria:** Mỗi script chạy đúng việc, lỗi trả exit code khác 0

**Counterfactual tests · CF-P00.05:** Cài lỗi kiểu trên nhánh thử → typecheck phải trả mã lỗi.

**Regression tests:** [§11.6](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2896)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P00.05 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p00-06"></a>

### P00.06 · `vite.config.ts`, `preview/index.html`

**Dependencies:** [P00.02](TASKS.md#task-p00-02) · [P00.03](TASKS.md#task-p00-03); cần các cổng phase —.

**Source:** [SYSTEM_ARCHITECTURE](../../architecture/SYSTEM_ARCHITECTURE.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Thiết lập base `/My-Farm-Market/`; build hai HTML entry: root demo và `preview/index.html` bản mới để bảo vệ trải nghiệm của P00.

**Expected experience:** Một checkout sạch khởi động và có đường kiểm chứng build; công việc cũ được giữ nguyên.

**Required implementation:** Thiết lập base `/My-Farm-Market/`; build hai HTML entry: root demo và `preview/index.html` bản mới

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Serve dưới thư mục con → hai entry tải asset không quay về origin root.

**Acceptance criteria:** Cả hai URL hoạt động dưới đường dẫn repo, không giả định origin root

**Counterfactual tests · CF-P00.06:** Serve dưới thư mục con → hai entry tải asset không quay về origin root.

**Regression tests:** [WEB-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2957)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P00.06 và ca hồi quy.
- Screenshot thật đã mở và nhận xét tại desktop/mobile bị tác động; animation cần quan sát chuyển động, không chỉ ảnh tĩnh.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p00-07"></a>

### P00.07 · `src/app/bootstrap.ts`, `src/ui/BootScreen.ts`

**Dependencies:** [P00.06](TASKS.md#task-p00-06); cần các cổng phase —.

**Source:** [SYSTEM_ARCHITECTURE](../../architecture/SYSTEM_ARCHITECTURE.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Thêm bootstrap loading/error screen và build metadata để bảo vệ trải nghiệm của P00.

**Expected experience:** Một checkout sạch khởi động và có đường kiểm chứng build; công việc cũ được giữ nguyên.

**Required implementation:** Thêm bootstrap loading/error screen và build metadata

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Ngắt một asset lúc boot rồi Retry → đúng build ID, chỉ một app sống.

**Acceptance criteria:** Thấy build ID, lỗi tải có Retry, không trắng màn hình

**Counterfactual tests · CF-P00.07:** Ngắt một asset lúc boot rồi Retry → đúng build ID, chỉ một app sống.

**Regression tests:** [WEB-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2957)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P00.07 và ca hồi quy.
- Screenshot thật đã mở và nhận xét tại desktop/mobile bị tác động; animation cần quan sát chuyển động, không chỉ ảnh tĩnh.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p00-08"></a>

### P00.08 · `tools/validate-content.ts`

**Dependencies:** [P00.04](TASKS.md#task-p00-04) · [P00.05](TASKS.md#task-p00-05); cần các cổng phase —.

**Source:** [TEST_STRATEGY](../../testing/TEST_STRATEGY.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Lập config và validator tối thiểu cho ID, số không âm, khóa tham chiếu, asset key để bảo vệ trải nghiệm của P00.

**Expected experience:** Một checkout sạch khởi động và có đường kiểm chứng build; công việc cũ được giữ nguyên.

**Required implementation:** Lập config và validator tối thiểu cho ID, số không âm, khóa tham chiếu, asset key

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Thay một asset key bằng ID lạ → chỉ rõ file, ID và field.

**Acceptance criteria:** Fixture content sai làm test thất bại với ID gây lỗi

**Counterfactual tests · CF-P00.08:** Thay một asset key bằng ID lạ → chỉ rõ file, ID và field.

**Regression tests:** [§11.6](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2896)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P00.08 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p00-09"></a>

### P00.09 · `.github/workflows/ci.yml`

**Dependencies:** [P00.05](TASKS.md#task-p00-05) · [P00.06](TASKS.md#task-p00-06) · [P00.08](TASKS.md#task-p00-08); cần các cổng phase —.

**Source:** [SYSTEM_ARCHITECTURE](../../architecture/SYSTEM_ARCHITECTURE.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Tạo CI cho PR: npm ci → typecheck/lint → unit/content → build → smoke đúng base để bảo vệ trải nghiệm của P00.

**Expected experience:** Một checkout sạch khởi động và có đường kiểm chứng build; công việc cũ được giữ nguyên.

**Required implementation:** Tạo CI cho PR: npm ci → typecheck/lint → unit/content → build → smoke đúng base

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Làm hỏng một import trong PR thử → check đỏ, sửa xong mới xanh.

**Acceptance criteria:** Một lỗi cố ý trên nhánh thử chặn check; bỏ lỗi sau khi kiểm chứng

**Counterfactual tests · CF-P00.09:** Làm hỏng một import trong PR thử → check đỏ, sửa xong mới xanh.

**Regression tests:** [WEB-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2957)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P00.09 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p00-10"></a>

### P00.10 · `.github/workflows/deploy.yml`

**Dependencies:** [P00.09](TASKS.md#task-p00-09); cần các cổng phase —.

**Source:** [SYSTEM_ARCHITECTURE](../../architecture/SYSTEM_ARCHITECTURE.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Tạo deploy cho main sau check, upload đúng dist, một cơ chế publish duy nhất để bảo vệ trải nghiệm của P00.

**Expected experience:** Một checkout sạch khởi động và có đường kiểm chứng build; công việc cũ được giữ nguyên.

**Required implementation:** Tạo deploy cho main sau check, upload đúng dist, một cơ chế publish duy nhất

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Check thất bại → không publish artifact lỗi, kiểm build ID bản đang chạy.

**Acceptance criteria:** Workflow phát hành có artifact và URL; không lộ khóa hoặc file tạm

**Counterfactual tests · CF-P00.10:** Check thất bại → không publish artifact lỗi, kiểm build ID bản đang chạy.

**Regression tests:** [WEB-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2957)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P00.10 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p00-11"></a>

### P00.11 · `public/assets/`, `docs/`, `tests/fixtures/`

**Dependencies:** [P00.01](TASKS.md#task-p00-01); cần các cổng phase —.

**Source:** [ASSET_PIPELINE](../../design/ASSET_PIPELINE.md) · **V2→V3:** updated — Thay giả định V2 không phù hợp với một plot khởi đầu, ba business stages, shared economy hoặc 72 ô; giữ ID để truy vết.

**Design intent:** Bảo đảm không tạo file ảnh giả hoặc coi concept là sprite runtime; mọi asset có origin và approval.

**Expected experience:** Một checkout sạch khởi động và có đường kiểm chứng build; công việc cũ được giữ nguyên.

**Required implementation:** Xác định source/export/atlas, manifest metadata, fixture save và progress ledger; nối foundation P15.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không giữ giả định một farm cố định hoặc cửa hàng một ô sau Grand Opening.
- Không làm sai phép đối chứng: Bỏ quyền dùng một sprite khỏi manifest thử → rà soát chặn đưa vào release.

**Acceptance criteria:** Không tạo file ảnh giả hoặc coi concept là sprite runtime; mọi asset có origin và approval.

**Counterfactual tests · CF-P00.11:** Bỏ quyền dùng một sprite khỏi manifest thử → rà soát chặn đưa vào release.

**Regression tests:** [§11.2](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2778)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P00.11 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p00-12"></a>

### P00.12 · `README.md`, `docs/release.md`

**Dependencies:** [P00.06](TASKS.md#task-p00-06) · [P00.10](TASKS.md#task-p00-10); cần các cổng phase —.

**Source:** [REVIEW_WORKFLOW](../../rules/REVIEW_WORKFLOW.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Ghi cách chạy local, preview, publish, quay lại artifact trước để bảo vệ trải nghiệm của P00.

**Expected experience:** Một checkout sạch khởi động và có đường kiểm chứng build; công việc cũ được giữ nguyên.

**Required implementation:** Ghi cách chạy local, preview, publish, quay lại artifact trước

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Mở hướng dẫn từ checkout sạch và phục hồi artifact cũ ở môi trường thử → xem đúng build.

**Acceptance criteria:** Người khác làm lại được từ checkout sạch

**Counterfactual tests · CF-P00.12:** Mở hướng dẫn từ checkout sạch và phục hồi artifact cũ ở môi trường thử → xem đúng build.

**Regression tests:** [WEB-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2957)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P00.12 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.
