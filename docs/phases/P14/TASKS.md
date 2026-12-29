# P14 · Task contracts V3

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.1](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

Mọi thẻ có chín trường chất lượng bắt buộc. Source of truth là [v3-model.json](../../../tools/validation/v3-model.json). Không sửa trang sinh bằng tay hoặc thay acceptance để hợp thức hóa implementation.

<a id="task-p14-01"></a>

### P14.01 · `docs/release-qa.md`

**Dependencies:** —; cần các cổng phase [P13](../P13/OVERVIEW.md).

**Source:** [QUALITY_STANDARDS](../../rules/QUALITY_STANDARDS.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Chạy ma trận mục 11; phân loại blocker/major/minor để bảo vệ trải nghiệm của P14.

**Expected experience:** Bản phát hành có bằng chứng gameplay, hình ảnh, hiệu năng và phục hồi tương ứng đúng build.

**Required implementation:** Chạy ma trận mục 11; phân loại blocker/major/minor. Reconcile the full English copy inventory against the release candidate.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Bỏ một ca chặn release khỏi biên bản → không thể kết luận sẵn sàng.

**Acceptance criteria:** Mỗi ca có build, môi trường, kết quả và bằng chứng. All reachable English flows pass on desktop.

**Counterfactual tests · CF-P14.01:** Bỏ một ca chặn release khỏi biên bản → không thể kết luận sẵn sàng.

**Regression tests:** [§11.13](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3013) · [COPY-EN-01](../../testing/V3_TEST_CASES.md#L97) · [COPY-EN-02](../../testing/V3_TEST_CASES.md#L98)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P14.01 và ca hồi quy.
- Record COPY-EN-01, COPY-EN-02 on the applicable surfaces, including locale, desktop viewport, expected labels and actual results.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p14-02"></a>

### P14.02 · Playtest report

**Dependencies:** —; cần các cổng phase [P13](../P13/OVERVIEW.md).

**Source:** [FIRST_30_MINUTES](../../economy/FIRST_30_MINUTES.md) · **V2→V3:** updated — Retain the V2 ID while separating first-30 goals from the later V3 business expansions and post-expansion Export/Research milestones.

**Design intent:** Validate the playable V3 learning curve with honest human/automation provenance and retained tutorial continuity.

**Expected experience:** Bản phát hành có bằng chứng gameplay, hình ảnh, hiệu năng và phục hồi tương ứng đúng build.

**Required implementation:** Run the first 30-minute Family Farm playthrough and its low-luck/ignored-truck variants; separately continue through Grand Opening to the retained Export and first-Research tutorial milestones. Use real new players when available.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Do not omit the counterfactual: Ignore the truck and keep Mega during an unlucky playthrough: measure the first-30 outcome, then the later expansion and Research outcomes through real UI without moving Research back into minute 30.

**Acceptance criteria:** Record first-30 automation and expansion preview separately from the 45–90 minute Grand Opening target and post-expansion research. Distinguish actual new players, agent-driven UI sessions and model/headless runs. Include a complete Family Farm → Growing Business → Agricultural Empire sequence and later-tier/route progression using legitimate commands; separate real UI/campaign evidence from model or fixture-only results.

**Counterfactual tests · CF-P14.02:** Ignore the truck and keep Mega during an unlucky playthrough: measure the first-30 outcome, then the later expansion and Research outcomes through real UI without moving Research back into minute 30.

**Regression tests:** [§11.8](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2924)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P14.02 và ca hồi quy.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p14-03"></a>

### P14.03 · Balance harness, report

**Dependencies:** —; cần các cổng phase [P13](../P13/OVERVIEW.md).

**Source:** [BALANCE](../../economy/BALANCE.md) · **V2→V3:** updated — Retain the V2 ID while separating first-30 goals from the later V3 business expansions and post-expansion Export/Research milestones.

**Design intent:** Make V3 stage timing and investment tradeoffs testable while keeping model evidence distinct from actual player experience.

**Expected experience:** Bản phát hành có bằng chứng gameplay, hình ảnh, hiệu năng và phục hồi tương ứng đúng build.

**Required implementation:** Measure first-30 goals, Grand Opening at 45–90 active minutes, Great Ranch at 8–16 mixed-play hours, and later/endless investment outcomes under several strategies; compare the declared model with observed gameplay.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Do not omit the counterfactual: Change investment priority at the same seed and input budget: compare each stage gate, cashflow and ETA, and identify whether the result came from a model, automated UI or a human session.

**Acceptance criteria:** Cashflow, throughput, ROI, opportunity cost and ETA explain each result. Report assumptions, blockers and deviations without retuning expected values simply to claim the target is met. Include a complete Family Farm → Growing Business → Agricultural Empire sequence and later-tier/route progression using legitimate commands; separate real UI/campaign evidence from model or fixture-only results. Fence the writer, replay a batch and compare ordered IDs, costs, level crossings, RNG cursor and pending reveals after faults. Reconcile retail-only variety after duplicates against the current stage. No grant counts as a paid SKU.

**Counterfactual tests · CF-P14.03:** Change investment priority at the same seed and input budget: compare each stage gate, cashflow and ETA, and identify whether the result came from a model, automated UI or a human session.

**Regression tests:** [§11.7](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2903) · [CHEST-02](../../testing/V3_TEST_CASES.md#L112) · [CHEST-05](../../testing/V3_TEST_CASES.md#L115)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P14.03 và ca hồi quy.
- CHEST-02 — record actual state and observed results for implemented scope. Keep later integration open.
- CHEST-05 — record actual state and observed results for implemented scope. Keep later integration open.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p14-04"></a>

### P14.04 · Economic fixtures

**Dependencies:** [P14.03](TASKS.md#task-p14-03); cần các cổng phase [P13](../P13/OVERVIEW.md).

**Source:** [ECONOMY_FORMULAS](../../economy/ECONOMY_FORMULAS.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Rà tiền tệ, lạm phát và progression dài hạn; thử Buy Max ở cấp cao để bảo vệ trải nghiệm của P14.

**Expected experience:** Bản phát hành có bằng chứng gameplay, hình ảnh, hiệu năng và phục hồi tương ứng đúng build.

**Required implementation:** Rà tiền tệ, lạm phát và progression dài hạn; thử Buy Max ở cấp cao

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Mua Max rồi hoàn/hủy luân phiên → không tạo lợi nhuận rỗng hoặc tăng Rank.

**Acceptance criteria:** Không có vòng lợi nhuận vô hạn từ mua, bán lại hoặc hoàn tiền

**Counterfactual tests · CF-P14.04:** Mua Max rồi hoàn/hủy luân phiên → không tạo lợi nhuận rỗng hoặc tăng Rank.

**Regression tests:** [NUM-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2799) · [PROG-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2821)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P14.04 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p14-05"></a>

### P14.05 · Browser, device QA

**Dependencies:** —; cần các cổng phase [P13](../P13/OVERVIEW.md).

**Source:** [VISUAL_QA](../../testing/VISUAL_QA.md) · **V2→V3:** updated — WEB 3.1.0 · Kiểm engine và cấu hình desktop PC với giao diện tiếng Anh.

**Design intent:** Thực hiện Kiểm tra Chromium/Firefox/WebKit và các PC thật có sẵn để bảo vệ trải nghiệm của P14.

**Expected experience:** Bản phát hành có bằng chứng gameplay, hình ảnh, hiệu năng và phục hồi tương ứng đúng build.

**Required implementation:** Kiểm tra Chromium/Firefox/WebKit và các PC thật có sẵn. Repeat the English flows under en-US and vi-VN browser preferences on desktop.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Cùng save và viewport trên ba engine → ghi sai khác, ghi rõ PC thật và cấu hình.

**Acceptance criteria:** Môi trường chưa đo được ghi rõ. No locale-dependent copy, save, formatting or input regression. Inspect rare reveal and ordered result text. Skip, mute, turn on reduced motion and compare receipt identity. Verify smooth anchored wheel zoom, Fit Map, pan and the same hit ID at min/max and after resize. Profile culling under desktop budgets.

**Counterfactual tests · CF-P14.05:** Cùng save và viewport trên ba engine → ghi sai khác, ghi rõ PC thật và cấu hình.

**Regression tests:** [WEB-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2946) · [UI-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2949) · [COPY-EN-01](../../testing/V3_TEST_CASES.md#L97) · [COPY-EN-02](../../testing/V3_TEST_CASES.md#L98) · [CHEST-04](../../testing/V3_TEST_CASES.md#L114) · [MAP-ZOOM-01](../../testing/V3_TEST_CASES.md#L117)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P14.05 và ca hồi quy.
- Record COPY-EN-01, COPY-EN-02 on the applicable surfaces, including locale, desktop viewport, expected labels and actual results.
- CHEST-04 — record actual state and observed results for implemented scope. Keep later integration open.
- MAP-ZOOM-01 — record actual state and observed results for implemented scope. Keep later integration open.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p14-06"></a>

### P14.06 · Performance report

**Dependencies:** [P14.05](TASKS.md#task-p14-05); cần các cổng phase [P13](../P13/OVERVIEW.md).

**Source:** [PERFORMANCE](../../testing/PERFORMANCE.md) · **V2→V3:** updated — WEB 3.1.0 · Giữ nguyên ngân sách desktop và kiểm bộ nhớ dài hạn.

**Design intent:** Thực hiện Mục tiêu frame time p95: desktop 16.7 ms; theo dõi bộ nhớ 30 phút để bảo vệ trải nghiệm của P14.

**Expected experience:** Bản phát hành có bằng chứng gameplay, hình ảnh, hiệu năng và phục hồi tương ứng đúng build.

**Required implementation:** Mục tiêu frame time p95: desktop 16.7 ms; theo dõi bộ nhớ 30 phút

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: So cảnh nhẹ và nặng trên cùng preset → lưu mẫu p95 và diễn biến bộ nhớ 30 phút.

**Acceptance criteria:** Ghi preset, viewport, thiết bị, kịch bản; không ghi FPS ước đoán

**Counterfactual tests · CF-P14.06:** So cảnh nhẹ và nặng trên cùng preset → lưu mẫu p95 và diễn biến bộ nhớ 30 phút.

**Regression tests:** [VIEW-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2959)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P14.06 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p14-07"></a>

### P14.07 · Performance, offline report

**Dependencies:** [P14.06](TASKS.md#task-p14-06); cần các cổng phase [P13](../P13/OVERVIEW.md).

**Source:** [PERFORMANCE](../../testing/PERFORMANCE.md) · **V2→V3:** updated — Thay giả định V2 không phù hợp với một plot khởi đầu, ba business stages, shared economy hoặc 72 ô; giữ ID để truy vết.

**Design intent:** Bảo đảm báo runtime/memory riêng từng map và simulation; không bỏ features để đạt budget.

**Expected experience:** Bản phát hành có bằng chứng gameplay, hình ảnh, hiệu năng và phục hồi tương ứng đúng build.

**Required implementation:** Đo 72 production entities toàn cục nhưng render một map 36 plots hoặc đại siêu thị; full automation, Rush, rain và 30 ngày offline.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không giữ giả định một farm cố định hoặc cửa hàng một ô sau Grand Opening.
- Không làm sai phép đối chứng: Thêm Rush và mưa vào farm kín → đo lại chi phí, không gỡ nội dung.

**Acceptance criteria:** Báo runtime/memory riêng từng map và simulation; không bỏ features để đạt budget.

**Counterfactual tests · CF-P14.07:** Thêm Rush và mưa vào farm kín → đo lại chi phí, không gỡ nội dung.

**Regression tests:** [OFF-06](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2866) · [VIEW-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2959)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P14.07 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p14-08"></a>

### P14.08 · Save compatibility suite

**Dependencies:** —; cần các cổng phase [P13](../P13/OVERVIEW.md).

**Source:** [SAVE_SYSTEM](../../architecture/SAVE_SYSTEM.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Migration từ mọi schema đã phát hành; thử save mới hơn app và save sai để bảo vệ trải nghiệm của P14.

**Expected experience:** Bản phát hành có bằng chứng gameplay, hình ảnh, hiệu năng và phục hồi tương ứng đúng build.

**Required implementation:** Migration từ mọi schema đã phát hành; thử save mới hơn app và save sai

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Thử từng schema đã phát hành và schema tương lai → không reset hay ghi đè save lạ.

**Acceptance criteria:** Save hợp lệ không tự reset; có đường phục hồi

**Counterfactual tests · CF-P14.08:** Thử từng schema đã phát hành và schema tương lai → không reset hay ghi đè save lạ.

**Regression tests:** [SAVE-05](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2875) · [SAVE-06](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2876)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P14.08 và ca hồi quy.
- Screenshot thật đã mở và nhận xét ở cửa sổ desktop rộng và thu gọn, kiểm chữ tiếng Anh và focus khi có UI; animation cần quan sát chuyển động, không chỉ ảnh tĩnh.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p14-09"></a>

### P14.09 · Recovery QA

**Dependencies:** [P14.08](TASKS.md#task-p14-08); cần các cổng phase [P13](../P13/OVERVIEW.md).

**Source:** [SAVE_SYSTEM](../../architecture/SAVE_SYSTEM.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Thử quota, transaction abort, mất WebGL context, lỗi asset, hai tab và đóng giữa commit để bảo vệ trải nghiệm của P14.

**Expected experience:** Bản phát hành có bằng chứng gameplay, hình ảnh, hiệu năng và phục hồi tương ứng đúng build.

**Required implementation:** Thử quota, transaction abort, mất WebGL context, lỗi asset, hai tab và đóng giữa commit

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Ngắt giữa commit khi mất writer → không nhân tiền, có lối phục hồi.

**Acceptance criteria:** Không mất hàng, nhân RP hoặc kẹt màn trắng không có lối ra

**Counterfactual tests · CF-P14.09:** Ngắt giữa commit khi mất writer → không nhân tiền, có lối phục hồi.

**Regression tests:** [SAVE-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2873) · [SAVE-08](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2878) · [VIEW-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2958)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P14.09 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p14-10"></a>

### P14.10 · `test:content`, walkthrough

**Dependencies:** —; cần các cổng phase [P13](../P13/OVERVIEW.md).

**Source:** [RELEASE_CHECKLIST](../../testing/RELEASE_CHECKLIST.md) · **V2→V3:** updated — Thay giả định V2 không phù hợp với một plot khởi đầu, ba business stages, shared economy hoặc 72 ô; giữ ID để truy vết.

**Design intent:** Bảo đảm mỗi mục mở và dùng được thực tế; số lượng ID không đủ để chứng minh hoàn thành.

**Expected experience:** Bản phát hành có bằng chứng gameplay, hình ảnh, hiệu năng và phục hồi tương ứng đúng build.

**Required implementation:** Rà 17 cây, 9 tier, 7 loài+golden_hen, 6 máy, 7 automation, 10 routes+Galaxy, ba business stages và migration.

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không giữ giả định một farm cố định hoặc cửa hàng một ô sau Grand Opening.
- Không làm sai phép đối chứng: Xóa nguồn mở SKU trong bản thử → chặn dù vẫn đủ số ID.

**Acceptance criteria:** Mỗi mục mở và dùng được thực tế; số lượng ID không đủ để chứng minh hoàn thành.

**Counterfactual tests · CF-P14.10:** Xóa nguồn mở SKU trong bản thử → chặn dù vẫn đủ số ID.

**Regression tests:** [EXP-14](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2844)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P14.10 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p14-11"></a>

### P14.11 · Settings, help

**Dependencies:** —; cần các cổng phase [P13](../P13/OVERVIEW.md).

**Source:** [PERFORMANCE](../../testing/PERFORMANCE.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Rà quyền riêng tư, analytics cục bộ, xuất dữ liệu tự chọn và nội dung Settings để bảo vệ trải nghiệm của P14.

**Expected experience:** Bản phát hành có bằng chứng gameplay, hình ảnh, hiệu năng và phục hồi tương ứng đúng build.

**Required implementation:** Rà quyền riêng tư, analytics cục bộ, xuất dữ liệu tự chọn và nội dung Settings

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Từ chối xuất dữ liệu rồi xem request mạng → không có save hoặc telemetry tự gửi.

**Acceptance criteria:** Không gửi save/telemetry ra mạng khi chưa có tính năng được chấp nhận

**Counterfactual tests · CF-P14.11:** Từ chối xuất dữ liệu rồi xem request mạng → không có save hoặc telemetry tự gửi.

**Regression tests:** [WEB-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2947)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P14.11 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p14-12"></a>

### P14.12 · Release files, Git

**Dependencies:** [P14.01](TASKS.md#task-p14-01) · [P14.02](TASKS.md#task-p14-02) · [P14.04](TASKS.md#task-p14-04) · [P14.05](TASKS.md#task-p14-05) · [P14.07](TASKS.md#task-p14-07) · [P14.09](TASKS.md#task-p14-09) · [P14.10](TASKS.md#task-p14-10) · [P14.11](TASKS.md#task-p14-11); cần các cổng phase [P13](../P13/OVERVIEW.md).

**Source:** [RELEASE_CHECKLIST](../../testing/RELEASE_CHECKLIST.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Tạo release candidate, tag, version, changelog, known issues và hướng dẫn backup để bảo vệ trải nghiệm của P14.

**Expected experience:** Bản phát hành có bằng chứng gameplay, hình ảnh, hiệu năng và phục hồi tương ứng đúng build.

**Required implementation:** Tạo release candidate, tag, version, changelog, known issues và hướng dẫn backup

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Đổi build sau báo cáo → không dùng chứng cứ cũ cho candidate mới khi chưa đối chiếu.

**Acceptance criteria:** Version code/content/schema rõ ràng

**Counterfactual tests · CF-P14.12:** Đổi build sau báo cáo → không dùng chứng cứ cũ cho candidate mới khi chưa đối chiếu.

**Regression tests:** [§12.4](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3067)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P14.12 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p14-13"></a>

### P14.13 · CI, Pages

**Dependencies:** [P14.12](TASKS.md#task-p14-12); cần các cổng phase [P13](../P13/OVERVIEW.md).

**Source:** [SYSTEM_ARCHITECTURE](../../architecture/SYSTEM_ARCHITECTURE.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Build artifact, deploy main và smoke test HTTPS/base/buildId/save để bảo vệ trải nghiệm của P14.

**Expected experience:** Bản phát hành có bằng chứng gameplay, hình ảnh, hiệu năng và phục hồi tương ứng đúng build.

**Required implementation:** Build artifact, deploy main và smoke test HTTPS/base/buildId/save

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Mở URL HTTPS từ cache cũ rồi refresh → build ID và base đúng, save còn nguyên.

**Acceptance criteria:** URL thật chạy đúng build; asset không 404

**Counterfactual tests · CF-P14.13:** Mở URL HTTPS từ cache cũ rồi refresh → build ID và base đúng, save còn nguyên.

**Regression tests:** [WEB-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2945) · [WEB-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2946)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P14.13 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p14-14"></a>

### P14.14 · `docs/release.md`

**Dependencies:** [P14.12](TASKS.md#task-p14-12); cần các cổng phase [P13](../P13/OVERVIEW.md).

**Source:** [SAVE_SYSTEM](../../architecture/SAVE_SYSTEM.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Thực tập rollback app tương thích save hoặc hotfix; không âm thầm hạ schema để bảo vệ trải nghiệm của P14.

**Expected experience:** Bản phát hành có bằng chứng gameplay, hình ảnh, hiệu năng và phục hồi tương ứng đúng build.

**Required implementation:** Thực tập rollback app tương thích save hoặc hotfix; không âm thầm hạ schema

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Dùng artifact trước không đọc schema mới trong môi trường thử → ngăn ghi, thử hotfix tương thích.

**Acceptance criteria:** Có quy trình cụ thể và artifact tham chiếu

**Counterfactual tests · CF-P14.14:** Dùng artifact trước không đọc schema mới trong môi trường thử → ngăn ghi, thử hotfix tương thích.

**Regression tests:** [SAVE-10](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2880)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P14.14 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p14-15"></a>

### P14.15 · `docs/progress.md`

**Dependencies:** [P14.13](TASKS.md#task-p14-13) · [P14.14](TASKS.md#task-p14-14); cần các cổng phase [P13](../P13/OVERVIEW.md).

**Source:** [DEFINITION_OF_DONE](../../rules/DEFINITION_OF_DONE.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Chốt tiến độ phase; tách roadmap sau 1.0 để bảo vệ trải nghiệm của P14.

**Expected experience:** Bản phát hành có bằng chứng gameplay, hình ảnh, hiệu năng và phục hồi tương ứng đúng build.

**Required implementation:** Chốt tiến độ phase; tách roadmap sau 1.0

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Còn một blocker trong danh sách → không đóng P14 hay đẩy hạng mục bắt buộc qua roadmap.

**Acceptance criteria:** Không giấu hạng mục bắt buộc chưa đạt dưới nhãn “hoàn thiện sau”

**Counterfactual tests · CF-P14.15:** Còn một blocker trong danh sách → không đóng P14 hay đẩy hạng mục bắt buộc qua roadmap.

**Regression tests:** [§11.13](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3013)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P14.15 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.
