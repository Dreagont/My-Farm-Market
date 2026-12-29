# P13 · Task contracts V3

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.1](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

Mọi thẻ có chín trường chất lượng bắt buộc. Source of truth là [v3-model.json](../../../tools/validation/v3-model.json). Không sửa trang sinh bằng tay hoặc thay acceptance để hợp thức hóa implementation.

<a id="task-p13-01"></a>

### P13.01 · `public/assets/manifest.json`

**Dependencies:** —; cần các cổng phase [P19](../P19/OVERVIEW.md).

**Source:** [ASSET_PIPELINE](../../design/ASSET_PIPELINE.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Rà manifest theo từng contentId và mọi trạng thái để bảo vệ trải nghiệm của P13.

**Expected experience:** Từng map có hình ảnh, âm thanh và thao tác bàn phím và chuột hoàn chỉnh, dễ đọc và nhất quán.

**Required implementation:** Rà manifest theo từng contentId và mọi trạng thái

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Xóa một frame ready khỏi manifest thử → phát hiện đúng contentId và state.

**Acceptance criteria:** Không thiếu sprite hoặc còn đường dẫn dành riêng cho máy phát triển

**Counterfactual tests · CF-P13.01:** Xóa một frame ready khỏi manifest thử → phát hiện đúng contentId và state.

**Regression tests:** [§11.6](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2884)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P13.01 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p13-02"></a>

### P13.02 · Atlas, source art

**Dependencies:** [P13.01](TASKS.md#task-p13-01); cần các cổng phase [P19](../P19/OVERVIEW.md).

**Source:** [ART_DIRECTION](../../design/ART_DIRECTION.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Hoàn thiện tileset đất, đường, bờ, cầu, nước, hàng rào và trang trí để bảo vệ trải nghiệm của P13.

**Expected experience:** Từng map có hình ảnh, âm thanh và thao tác bàn phím và chuột hoàn chỉnh, dễ đọc và nhất quán.

**Required implementation:** Hoàn thiện tileset đất, đường, bờ, cầu, nước, hàng rào và trang trí

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Pan ở các zoom qua bờ sông và cầu → không hở đường ghép, hit vẫn đúng.

**Acceptance criteria:** Mép ghép không hở; bảng màu nhất quán

**Counterfactual tests · CF-P13.02:** Pan ở các zoom qua bờ sông và cầu → không hở đường ghép, hit vẫn đúng.

**Regression tests:** [UI-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2950)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P13.02 và ca hồi quy.
- Screenshot thật đã mở và nhận xét ở cửa sổ desktop rộng và thu gọn, kiểm chữ tiếng Anh và focus khi có UI; animation cần quan sát chuyển động, không chỉ ảnh tĩnh.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p13-03"></a>

### P13.03 · Crop visual system

**Dependencies:** [P13.01](TASKS.md#task-p13-01); cần các cổng phase [P19](../P19/OVERVIEW.md).

**Source:** [ART_DIRECTION](../../design/ART_DIRECTION.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện 17 giống có đủ giai đoạn và lớp size/mutation; tối đa 49 cây minh họa mỗi ruộng gần để bảo vệ trải nghiệm của P13.

**Expected experience:** Từng map có hình ảnh, âm thanh và thao tác bàn phím và chuột hoàn chỉnh, dễ đọc và nhất quán.

**Required implementation:** 17 giống có đủ giai đoạn và lớp size/mutation; tối đa 49 cây minh họa mỗi ruộng gần

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Đổi sản lượng và preset cùng cây hiếm → giữ dấu chín, tối đa 49 cây minh họa mỗi ruộng gần.

**Acceptance criteria:** Nhận biết cây chín, đang lớn và hiếm mà không cần mở panel Inspect rare reveal and ordered result text. Skip, mute, turn on reduced motion and compare receipt identity.

**Counterfactual tests · CF-P13.03:** Đổi sản lượng và preset cùng cây hiếm → giữ dấu chín, tối đa 49 cây minh họa mỗi ruộng gần.

**Regression tests:** [LUCK-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2811) · [CHEST-04](../../testing/V3_TEST_CASES.md#L114)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P13.03 và ca hồi quy.
- CHEST-04 — record actual state and observed results for implemented scope. Keep later integration open.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p13-04"></a>

### P13.04 · Building, animal atlases

**Dependencies:** [P13.01](TASKS.md#task-p13-01); cần các cổng phase [P19](../P19/OVERVIEW.md).

**Source:** [ASSET_MANIFEST](../../design/ASSET_MANIFEST.md) · **V2→V3:** updated — Thay giả định V2 không phù hợp với một plot khởi đầu, ba business stages, shared economy hoặc 72 ô; giữ ID để truy vết.

**Design intent:** Bảo đảm silhouette và trạng thái phân biệt được; pixel density thống nhất và license đầy đủ.

**Expected experience:** Từng map có hình ảnh, âm thanh và thao tác bàn phím và chuột hoàn chỉnh, dễ đọc và nhất quán.

**Required implementation:** Hoàn thiện 9 tier retail, 6 máy, 7 loài+golden_hen, shop, vehicles và atlas riêng từng map.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không giữ giả định một farm cố định hoặc cửa hàng một ô sau Grand Opening.
- Không làm sai phép đối chứng: Bỏ nhãn màu và đối chiếu từng tier/máy/loài → còn phân biệt bằng hình và icon.

**Acceptance criteria:** Silhouette và trạng thái phân biệt được; pixel density thống nhất và license đầy đủ.

**Counterfactual tests · CF-P13.04:** Bỏ nhãn màu và đối chiếu từng tier/máy/loài → còn phân biệt bằng hình và icon.

**Regression tests:** [§11.6](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2884)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P13.04 và ca hồi quy.
- Screenshot thật đã mở và nhận xét ở cửa sổ desktop rộng và thu gọn, kiểm chữ tiếng Anh và focus khi có UI; animation cần quan sát chuyển động, không chỉ ảnh tĩnh.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p13-05"></a>

### P13.05 · Animation, actor pool

**Dependencies:** [P13.01](TASKS.md#task-p13-01); cần các cổng phase [P19](../P19/OVERVIEW.md).

**Source:** [ANIMATION](../../design/ANIMATION.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Player có 4 hướng, đi/đứng/tưới/thu/mang; NPC và xe dùng pool để bảo vệ trải nghiệm của P13.

**Expected experience:** Từng map có hình ảnh, âm thanh và thao tác bàn phím và chuột hoàn chỉnh, dễ đọc và nhất quán.

**Required implementation:** Player có 4 hướng, đi/đứng/tưới/thu/mang; NPC và xe dùng pool

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Sau 100 lượt, về cảnh nhẹ → actor/pool không tăng vô hạn.

**Acceptance criteria:** Không rò object sau 100 lượt Rush/giao hàng

**Counterfactual tests · CF-P13.05:** Sau 100 lượt, về cảnh nhẹ → actor/pool không tăng vô hạn.

**Regression tests:** [VIEW-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2959)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P13.05 và ca hồi quy.
- Screenshot thật đã mở và nhận xét ở cửa sổ desktop rộng và thu gọn, kiểm chữ tiếng Anh và focus khi có UI; animation cần quan sát chuyển động, không chỉ ảnh tĩnh.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p13-06"></a>

### P13.06 · Machine Renderer

**Dependencies:** [P13.04](TASKS.md#task-p13-04); cần các cổng phase [P19](../P19/OVERVIEW.md).

**Source:** [SCREEN_SPECIFICATIONS](../../design/SCREEN_SPECIFICATIONS.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Máy phân biệt idle/running/starved/blocked/ready bằng biểu tượng để bảo vệ trải nghiệm của P13.

**Expected experience:** Từng map có hình ảnh, âm thanh và thao tác bàn phím và chuột hoàn chỉnh, dễ đọc và nhất quán.

**Required implementation:** Máy phân biệt idle/running/starved/blocked/ready bằng biểu tượng

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Chuyển starved↔blocked với màu bị loại → đọc được bằng biểu tượng và lý do.

**Acceptance criteria:** Không truyền trạng thái chỉ bằng màu

**Counterfactual tests · CF-P13.06:** Chuyển starved↔blocked với màu bị loại → đọc được bằng biểu tượng và lý do.

**Regression tests:** [UI-08](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2956)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P13.06 và ca hồi quy.
- Screenshot thật đã mở và nhận xét ở cửa sổ desktop rộng và thu gọn, kiểm chữ tiếng Anh và focus khi có UI; animation cần quan sát chuyển động, không chỉ ảnh tĩnh.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p13-07"></a>

### P13.07 · Environment FX

**Dependencies:** [P13.02](TASKS.md#task-p13-02); cần các cổng phase [P19](../P19/OVERVIEW.md).

**Source:** [VFX](../../design/VFX.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Nước, gió, ngày đêm, đèn và bóng có preset thấp để bảo vệ trải nghiệm của P13.

**Expected experience:** Từng map có hình ảnh, âm thanh và thao tác bàn phím và chuột hoàn chỉnh, dễ đọc và nhất quán.

**Required implementation:** Nước, gió, ngày đêm, đèn và bóng có preset thấp

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Tắt shader trong mưa và ban đêm → vẫn đọc world, cùng tiến trình thu.

**Acceptance criteria:** Tắt shader không đổi gameplay; cảnh vẫn đọc được

**Counterfactual tests · CF-P13.07:** Tắt shader trong mưa và ban đêm → vẫn đọc world, cùng tiến trình thu.

**Regression tests:** [SIM-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2793)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P13.07 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p13-08"></a>

### P13.08 · Audio assets, platform

**Dependencies:** [P13.09](TASKS.md#task-p13-09); cần các cổng phase [P19](../P19/OVERVIEW.md).

**Source:** [AUDIO](../../design/AUDIO.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện SFX, ambience và nhạc gốc nếu có; lưu license và nhóm âm lượng để bảo vệ trải nghiệm của P13.

**Expected experience:** Từng map có hình ảnh, âm thanh và thao tác bàn phím và chuột hoàn chỉnh, dễ đọc và nhất quán.

**Required implementation:** SFX, ambience và nhạc gốc nếu có; lưu license và nhóm âm lượng

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Mute rồi ẩn/hiện tab → không dồn âm và còn feedback bằng hình.

**Acceptance criteria:** Âm thanh bật sau tương tác, tắt khi ẩn; thông tin có hình/chữ thay thế

**Counterfactual tests · CF-P13.08:** Mute rồi ẩn/hiện tab → không dồn âm và còn feedback bằng hình.

**Regression tests:** [AUDIO-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2957)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P13.08 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p13-09"></a>

### P13.09 · Asset production log

**Dependencies:** —; cần các cổng phase [P19](../P19/OVERVIEW.md).

**Source:** [AUDIO](../../design/AUDIO.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Mặc định dùng Sound plugin khi tạo nhạc/âm thanh gốc; không tải nhạc bảo hộ để bảo vệ trải nghiệm của P13.

**Expected experience:** Từng map có hình ảnh, âm thanh và thao tác bàn phím và chuột hoàn chỉnh, dễ đọc và nhất quán.

**Required implementation:** Mặc định dùng Sound plugin khi tạo nhạc/âm thanh gốc; không tải nhạc bảo hộ

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Bỏ chứng từ nguồn một track thử → không đưa track đó vào artifact.

**Acceptance criteria:** Mỗi file âm thanh có nguồn và quyền sử dụng rõ

**Counterfactual tests · CF-P13.09:** Bỏ chứng từ nguồn một track thử → không đưa track đó vào artifact.

**Regression tests:** [§11.13](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3013)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P13.09 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p13-10"></a>

### P13.10 · UI styles, layout

**Dependencies:** —; cần các cổng phase [P19](../P19/OVERVIEW.md).

**Source:** [UI_DESIGN_SYSTEM](../../design/UI_DESIGN_SYSTEM.md) · **V2→V3:** updated — WEB 3.1.0 · Giữ responsive và thay nghiệm thu bằng resize cửa sổ desktop và bàn phím.

**Design intent:** Thực hiện Giữ panel responsive, nút chính 44 CSS px, menu và focus khi resize cửa sổ desktop qua 1280 px để bảo vệ trải nghiệm của P13.

**Expected experience:** Từng map có hình ảnh, âm thanh và thao tác bàn phím và chuột hoàn chỉnh, dễ đọc và nhất quán.

**Required implementation:** Giữ panel responsive, nút chính 44 CSS px, menu và focus khi resize cửa sổ desktop qua 1280 px. Inspect each management panel during live desktop resize.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Resize khi đang gõ ở panel dài → còn CTA, giữ focus, cuộn không zoom world.

**Acceptance criteria:** Tại 1024×768, 1366×768 và 1920×1080, menu tiếng Anh đọc rõ, CTA và lỗi truy cập được bằng chuột và bàn phím. Visible actions, scrolling and focus survive resize. Verify smooth anchored wheel zoom, Fit Map, pan and the same hit ID at min/max and after resize. Profile culling under desktop budgets.

**Counterfactual tests · CF-P13.10:** Resize khi đang gõ ở panel dài → còn CTA, giữ focus, cuộn không zoom world.

**Regression tests:** [UI-05](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2953) · [UI-06](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2954) · [VIS-V3-12](../../testing/VISUAL_QA.md#L36) · [VIS-V3-13](../../testing/VISUAL_QA.md#L37) · [MAP-ZOOM-01](../../testing/V3_TEST_CASES.md#L117)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P13.10 và ca hồi quy.
- Screenshot thật đã mở và nhận xét ở cửa sổ desktop rộng và thu gọn, kiểm chữ tiếng Anh và focus khi có UI; animation cần quan sát chuyển động, không chỉ ảnh tĩnh.
- Record VIS-V3-12, VIS-V3-13 on the applicable surfaces, including locale, desktop viewport, expected labels and actual results.
- MAP-ZOOM-01 — record actual state and observed results for implemented scope. Keep later integration open.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p13-11"></a>

### P13.11 · Accessibility, UI

**Dependencies:** [P13.10](TASKS.md#task-p13-10); cần các cổng phase [P19](../P19/OVERVIEW.md).

**Source:** [UI_DESIGN_SYSTEM](../../design/UI_DESIGN_SYSTEM.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Keyboard focus, Esc/Back, giảm chuyển động, mute, format số và text overflow để bảo vệ trải nghiệm của P13.

**Expected experience:** Từng map có hình ảnh, âm thanh và thao tác bàn phím và chuột hoàn chỉnh, dễ đọc và nhất quán.

**Required implementation:** Keyboard focus, Esc/Back, giảm chuyển động, mute, format số và text overflow. Audit all English copy including dialog, catalog labels, errors and accessible names.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Dùng phím và tắt tiếng/chuyển động → vẫn hoàn thành loop, focus trở về.

**Acceptance criteria:** Hoàn thành vòng chơi cốt lõi không cần âm thanh hoặc chỉ phân biệt màu. No missing, mixed or clipped game text in either browser locale. Inspect rare reveal and ordered result text. Skip, mute, turn on reduced motion and compare receipt identity.

**Counterfactual tests · CF-P13.11:** Dùng phím và tắt tiếng/chuyển động → vẫn hoàn thành loop, focus trở về. Remove an English label in an isolated fixture. Coverage must fail even if the UI falls back silently.

**Regression tests:** [UI-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2951) · [UI-04](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2952) · [UI-07](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2955) · [COPY-EN-01](../../testing/V3_TEST_CASES.md#L97) · [COPY-EN-02](../../testing/V3_TEST_CASES.md#L98) · [VIS-V3-15](../../testing/VISUAL_QA.md#L39) · [CHEST-04](../../testing/V3_TEST_CASES.md#L114)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P13.11 và ca hồi quy.
- Screenshot thật đã mở và nhận xét ở cửa sổ desktop rộng và thu gọn, kiểm chữ tiếng Anh và focus khi có UI; animation cần quan sát chuyển động, không chỉ ảnh tĩnh.
- Record COPY-EN-01, COPY-EN-02, VIS-V3-15 on the applicable surfaces, including locale, desktop viewport, expected labels and actual results.
- CHEST-04 — record actual state and observed results for implemented scope. Keep later integration open.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p13-12"></a>

### P13.12 · Feedback coordinator

**Dependencies:** [P13.05](TASKS.md#task-p13-05) · [P13.06](TASKS.md#task-p13-06); cần các cổng phase [P19](../P19/OVERVIEW.md).

**Source:** [ANIMATION](../../design/ANIMATION.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Gộp feedback thường, ưu tiên kỷ lục, bảo vệ lựa chọn chờ khỏi toast che để bảo vệ trải nghiệm của P13.

**Expected experience:** Từng map có hình ảnh, âm thanh và thao tác bàn phím và chuột hoàn chỉnh, dễ đọc và nhất quán.

**Required implementation:** Gộp feedback thường, ưu tiên kỷ lục, bảo vệ lựa chọn chờ khỏi toast che

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Cho Rush, record và VIP trùng lúc → không mất hoặc che lựa chọn.

**Acceptance criteria:** Rush, harvest và VIP đồng thời không làm tràn màn hình Inspect rare reveal and ordered result text. Skip, mute, turn on reduced motion and compare receipt identity.

**Counterfactual tests · CF-P13.12:** Cho Rush, record và VIP trùng lúc → không mất hoặc che lựa chọn.

**Regression tests:** [UI-07](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2955) · [CHEST-04](../../testing/V3_TEST_CASES.md#L114)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P13.12 và ca hồi quy.
- CHEST-04 — record actual state and observed results for implemented scope. Keep later integration open.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p13-13"></a>

### P13.13 · `docs/visual-review/`

**Dependencies:** [P13.02](TASKS.md#task-p13-02) · [P13.03](TASKS.md#task-p13-03) · [P13.04](TASKS.md#task-p13-04) · [P13.05](TASKS.md#task-p13-05) · [P13.06](TASKS.md#task-p13-06) · [P13.07](TASKS.md#task-p13-07) · [P13.08](TASKS.md#task-p13-08) · [P13.11](TASKS.md#task-p13-11) · [P13.12](TASKS.md#task-p13-12); cần các cổng phase [P19](../P19/OVERVIEW.md).

**Source:** [VISUAL_QA](../../testing/VISUAL_QA.md) · **V2→V3:** updated — Thay giả định V2 không phù hợp với một plot khởi đầu, ba business stages, shared economy hoặc 72 ô; giữ ID để truy vết.

**Design intent:** Bảo đảm mỗi ảnh gắn build/camera/viewport, đã mở và nhận xét; không lấy concept làm screenshot gameplay.

**Expected experience:** Từng map có hình ảnh, âm thanh và thao tác bàn phím và chuột hoàn chỉnh, dễ đọc và nhất quán.

**Required implementation:** Chụp new/developed Family, market T4/T9, mixed 36, crop 36, ranch 36, night, rain, Rush, Low/Ultra trên desktop rộng và thu gọn.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không giữ giả định một farm cố định hoặc cửa hàng một ô sau Grand Opening.
- Không làm sai phép đối chứng: Giữ seed/camera khi đổi viewport và preset → đọc ảnh mới, ghi clipping và chụp lại sau sửa.

**Acceptance criteria:** Mỗi ảnh gắn build/camera/viewport, đã mở và nhận xét; không lấy concept làm screenshot gameplay.

**Counterfactual tests · CF-P13.13:** Giữ seed/camera khi đổi viewport và preset → đọc ảnh mới, ghi clipping và chụp lại sau sửa.

**Regression tests:** [UI-05](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2953) · [VIEW-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2958)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P13.13 và ca hồi quy.
- Screenshot thật đã mở và nhận xét ở cửa sổ desktop rộng và thu gọn, kiểm chữ tiếng Anh và focus khi có UI; animation cần quan sát chuyển động, không chỉ ảnh tĩnh.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p13-14"></a>

### P13.14 · Build flags

**Dependencies:** —; cần các cổng phase [P19](../P19/OVERVIEW.md).

**Source:** [PERFORMANCE](../../testing/PERFORMANCE.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Loại menu debug, chỉnh giờ và nút cấp quà khỏi bản release để bảo vệ trải nghiệm của P13.

**Expected experience:** Từng map có hình ảnh, âm thanh và thao tác bàn phím và chuột hoàn chỉnh, dễ đọc và nhất quán.

**Required implementation:** Loại menu debug, chỉnh giờ và nút cấp quà khỏi bản release

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Dùng production bundle từ profile sạch → không mở được debug/grant từ UI.

**Acceptance criteria:** Bundle release không có đường UI sinh tiền

**Counterfactual tests · CF-P13.14:** Dùng production bundle từ profile sạch → không mở được debug/grant từ UI.

**Regression tests:** [§11.13](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3013)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P13.14 và ca hồi quy.
- Screenshot thật đã mở và nhận xét ở cửa sổ desktop rộng và thu gọn, kiểm chữ tiếng Anh và focus khi có UI; animation cần quan sát chuyển động, không chỉ ảnh tĩnh.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.
