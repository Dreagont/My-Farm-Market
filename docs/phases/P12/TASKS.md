# P12 · Task contracts V3

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.1](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

Mọi thẻ có chín trường chất lượng bắt buộc. Source of truth là [v3-model.json](../../../tools/validation/v3-model.json). Không sửa trang sinh bằng tay hoặc thay acceptance để hợp thức hóa implementation.

<a id="task-p12-01"></a>

### P12.01 · `src/sim/schedules.ts`

**Dependencies:** —; cần các cổng phase [P11](../P11/OVERVIEW.md).

**Source:** [EVENTS](../../gameplay/EVENTS.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Lịch UTC có epoch/version; tách weather/event khỏi hiệu ứng hình ảnh để bảo vệ trải nghiệm của P12.

**Expected experience:** Thời tiết, sự kiện và nhiệm vụ bổ sung nhịp chơi mà không khóa tiến trình chính.

**Required implementation:** Lịch UTC có epoch/version; tách weather/event khỏi hiệu ứng hình ảnh

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Cùng UTC khác timezone → cùng epoch và entitlement.

**Acceptance criteria:** Cùng save và thời điểm cho cùng kỳ

**Counterfactual tests · CF-P12.01:** Cùng UTC khác timezone → cùng epoch và entitlement.

**Regression tests:** [OFF-09](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2869)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P12.01 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p12-02"></a>

### P12.02 · Weather content, service

**Dependencies:** [P12.01](TASKS.md#task-p12-01); cần các cổng phase [P11](../P11/OVERVIEW.md).

**Source:** [EVENTS](../../gameplay/EVENTS.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Lịch weather 12 phút: 9 phút Clear +3 phút profile Rain/Snow/Thunder/Rainbow/Meteor/Aurora/Galaxy Storm theo 9.14 để bảo vệ trải nghiệm của P12.

**Expected experience:** Thời tiết, sự kiện và nhiệm vụ bổ sung nhịp chơi mà không khóa tiến trình chính.

**Required implementation:** Lịch weather 12 phút: 9 phút Clear +3 phút profile Rain/Snow/Thunder/Rainbow/Meteor/Aurora/Galaxy Storm theo 9.14

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: So phút 9 và phút 12 với FX tắt → đổi weather đúng biên thật.

**Acceptance criteria:** Preset hiệu ứng thấp không đổi tăng trưởng hoặc mutation

**Counterfactual tests · CF-P12.02:** So phút 9 và phút 12 với FX tắt → đổi weather đúng biên thật.

**Regression tests:** [LUCK-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2811)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P12.02 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p12-03"></a>

### P12.03 · Harvest, Mega

**Dependencies:** [P12.02](TASKS.md#task-p12-02); cần các cổng phase [P11](../P11/OVERVIEW.md).

**Source:** [MUTATIONS](../../gameplay/MUTATIONS.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Nối timeline weather vào kết quả crop và Mega theo quy tắc đã chốt để bảo vệ trải nghiệm của P12.

**Expected experience:** Thời tiết, sự kiện và nhiệm vụ bổ sung nhịp chơi mà không khóa tiến trình chính.

**Required implementation:** Nối timeline weather vào kết quả crop và Mega theo quy tắc đã chốt

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Vụ đi qua biên mưa rồi reload → đúng timeline và chỉ một kết quả mẫu.

**Acceptance criteria:** Bản release không có nút chỉnh thời tiết thủ công

**Counterfactual tests · CF-P12.03:** Vụ đi qua biên mưa rồi reload → đúng timeline và chỉ một kết quả mẫu.

**Regression tests:** [SIM-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2795)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P12.03 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p12-04"></a>

### P12.04 · Event coordinator

**Dependencies:** [P12.01](TASKS.md#task-p12-01); cần các cổng phase [P11](../P11/OVERVIEW.md).

**Source:** [EVENTS](../../gameplay/EVENTS.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Scheduler 15 phút, active 5 phút; luân phiên 4 sự kiện và Bus Visit theo 9.14; xử lý ưu tiên và trùng lịch để bảo vệ trải nghiệm của P12.

**Expected experience:** Thời tiết, sự kiện và nhiệm vụ bổ sung nhịp chơi mà không khóa tiến trình chính.

**Required implementation:** Scheduler 15 phút, active 5 phút; luân phiên 4 sự kiện và Bus Visit theo 9.14; xử lý ưu tiên và trùng lịch

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: A vắng 60 phút → Rush hết, không bù lượt. B trở lại trước khi Rush hết, đi qua mốc phút khi đang chơi → xét một lượt chờ lúc hết bận, phát thì có đủ 90 giây. Ẩn lại trước khi xét phải bỏ lượt. Xem hai nhánh trong INTEGRATION_TESTS.

**Acceptance criteria:** Rush, truck và VIP không tranh camera hoặc tiêu trùng vật phẩm

**Counterfactual tests · CF-P12.04:** A vắng 60 phút → Rush hết, không bù lượt. B trở lại trước khi Rush hết, đi qua mốc phút khi đang chơi → xét một lượt chờ lúc hết bận, phát thì có đủ 90 giây. Ẩn lại trước khi xét phải bỏ lượt. Xem hai nhánh trong INTEGRATION_TESTS.

**Regression tests:** [VIP-OFF-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2852)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P12.04 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p12-05"></a>

### P12.05 · Retail modifiers

**Dependencies:** [P12.04](TASKS.md#task-p12-04); cần các cổng phase [P11](../P11/OVERVIEW.md).

**Source:** [EVENTS](../../gameplay/EVENTS.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Black Friday checkout ×2, cap multiplier sự kiện ×10 khi trùng Rush; không nhân giá theo 9.14 để bảo vệ trải nghiệm của P12.

**Expected experience:** Thời tiết, sự kiện và nhiệm vụ bổ sung nhịp chơi mà không khóa tiến trình chính.

**Required implementation:** Black Friday checkout ×2, cap multiplier sự kiện ×10 khi trùng Rush; không nhân giá theo 9.14

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Ghép Black Friday với Rush → checkout event tối đa ×10 và giá không nhân.

**Acceptance criteria:** Có thể truy lại từng hệ số giá và tốc độ

**Counterfactual tests · CF-P12.05:** Ghép Black Friday với Rush → checkout event tối đa ×10 và giá không nhân.

**Regression tests:** [EVENT-CAP-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2849)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P12.05 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p12-06"></a>

### P12.06 · Night Market Panel

**Dependencies:** [P12.04](TASKS.md#task-p12-04); cần các cổng phase [P11](../P11/OVERVIEW.md).

**Source:** [EVENTS](../../gameplay/EVENTS.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Night Market tối đa 3 offer/kỳ, snapshot giá ×1.5 quality theo 9.14; kiểm nguồn và xác nhận đồ bảo vệ để bảo vệ trải nghiệm của P12.

**Expected experience:** Thời tiết, sự kiện và nhiệm vụ bổ sung nhịp chơi mà không khóa tiến trình chính.

**Required implementation:** Night Market tối đa 3 offer/kỳ, snapshot giá ×1.5 quality theo 9.14; kiểm nguồn và xác nhận đồ bảo vệ

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Khóa hoặc chuyển mẫu sau snapshot → không bán mẫu thay thế, cần đúng xác nhận.

**Acceptance criteria:** Không tự bán Collection

**Counterfactual tests · CF-P12.06:** Khóa hoặc chuyển mẫu sau snapshot → không bán mẫu thay thế, cần đúng xác nhận.

**Regression tests:** [NIGHT-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2850)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P12.06 và ca hồi quy.
- Screenshot thật đã mở và nhận xét ở cửa sổ desktop rộng và thu gọn, kiểm chữ tiếng Anh và focus khi có UI; animation cần quan sát chuyển động, không chỉ ảnh tĩnh.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p12-07"></a>

### P12.07 · Festival module

**Dependencies:** [P12.04](TASKS.md#task-p12-04); cần các cổng phase [P11](../P11/OVERVIEW.md).

**Source:** [EVENTS](../../gameplay/EVENTS.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Harvest Festival snapshot quota 3 phút ×25% baseline, góp tự nguyện; grant 110% base +2 phân, không RP/Rank theo 9.14 để bảo vệ trải nghiệm của P12.

**Expected experience:** Thời tiết, sự kiện và nhiệm vụ bổ sung nhịp chơi mà không khóa tiến trình chính.

**Required implementation:** Harvest Festival snapshot quota 3 phút ×25% baseline, góp tự nguyện; grant 110% base +2 phân, không RP/Rank theo 9.14

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Đổi lượng góp từ thiếu 1 sang đủ trước hạn → hoàn hoặc grant, không cả hai.

**Acceptance criteria:** Chỉ lấy lượng đã xác nhận; hoàn trả và hết hạn có quy tắc rõ

**Counterfactual tests · CF-P12.07:** Đổi lượng góp từ thiếu 1 sang đủ trước hạn → hoàn hoặc grant, không cả hai.

**Regression tests:** [FEST-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2851)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P12.07 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p12-08"></a>

### P12.08 · Export integration

**Dependencies:** [P12.04](TASKS.md#task-p12-04); cần các cổng phase [P11](../P11/OVERVIEW.md).

**Source:** [EXPORT](../../gameplay/EXPORT.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Đơn event dùng deadline thật; hoàn hàng dư vào chờ nhận; hết hạn ưu tiên khi trùng thời điểm để bảo vệ trải nghiệm của P12.

**Expected experience:** Thời tiết, sự kiện và nhiệm vụ bổ sung nhịp chơi mà không khóa tiến trình chính.

**Required implementation:** Đơn event dùng deadline thật; hoàn hàng dư vào chờ nhận; hết hạn ưu tiên khi trùng thời điểm

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Hai bản sao cùng state, thử riêng ngay trước và đúng deadline → hết hạn thắng khi trùng, đơn thường vẫn mở.

**Acceptance criteria:** Không giao muộn hoặc mất escrow

**Counterfactual tests · CF-P12.08:** Hai bản sao cùng state, thử riêng ngay trước và đúng deadline → hết hạn thắng khi trùng, đơn thường vẫn mở.

**Regression tests:** [EXP-08](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2838)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P12.08 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p12-09"></a>

### P12.09 · Quest module

**Dependencies:** [P12.01](TASKS.md#task-p12-01); cần các cổng phase [P11](../P11/OVERVIEW.md).

**Source:** [EVENTS](../../gameplay/EVENTS.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Tạo đúng 3 daily +3 weekly với target/reward/fallback tại 9.14; snapshot theo unlock, giữ earned entitlement qua kỳ để bảo vệ trải nghiệm của P12.

**Expected experience:** Thời tiết, sự kiện và nhiệm vụ bổ sung nhịp chơi mà không khóa tiến trình chính.

**Required implementation:** Tạo đúng 3 daily +3 weekly với target/reward/fallback tại 9.14; snapshot theo unlock, giữ earned entitlement qua kỳ

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Đủ mục tiêu trước 00:00 UTC 1 ms, claim sau → giữ quyền cũ, chưa mở Export không nhận RP.

**Acceptance criteria:** Không yêu cầu xuất khẩu trước khi mở bến

**Counterfactual tests · CF-P12.09:** Đủ mục tiêu trước 00:00 UTC 1 ms, claim sau → giữ quyền cũ, chưa mở Export không nhận RP.

**Regression tests:** [QUEST-ROLL-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2853)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P12.09 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p12-10"></a>

### P12.10 · Records module, UI

**Dependencies:** [P12.09](TASKS.md#task-p12-09); cần các cổng phase [P11](../P11/OVERVIEW.md).

**Source:** [EVENTS](../../gameplay/EVENTS.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Kỷ lục Mega/xuất khẩu tuần độc lập trọn đời; 3 achievement cosmetic và điều kiện đúng 9.14 để bảo vệ trải nghiệm của P12.

**Expected experience:** Thời tiết, sự kiện và nhiệm vụ bổ sung nhịp chơi mà không khóa tiến trình chính.

**Required implementation:** Kỷ lục Mega/xuất khẩu tuần độc lập trọn đời; 3 achievement cosmetic và điều kiện đúng 9.14

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Sang tuần sau kỷ lục → chỉ reset bảng tuần, không mất lifetime.

**Acceptance criteria:** Sang tuần không xóa thành tích trọn đời

**Counterfactual tests · CF-P12.10:** Sang tuần sau kỷ lục → chỉ reset bảng tuần, không mất lifetime.

**Regression tests:** [QUEST-ROLL-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2853)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P12.10 và ca hồi quy.
- Screenshot thật đã mở và nhận xét ở cửa sổ desktop rộng và thu gọn, kiểm chữ tiếng Anh và focus khi có UI; animation cần quan sát chuyển động, không chỉ ảnh tĩnh.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p12-11"></a>

### P12.11 · Quest claims, save

**Dependencies:** [P12.09](TASKS.md#task-p12-09); cần các cổng phase [P11](../P11/OVERVIEW.md).

**Source:** [SAVE_SYSTEM](../../architecture/SAVE_SYSTEM.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Claim atomic, watermark kỳ và quy tắc đồng hồ lùi để bảo vệ trải nghiệm của P12.

**Expected experience:** Thời tiết, sự kiện và nhiệm vụ bổ sung nhịp chơi mà không khóa tiến trình chính.

**Required implementation:** Claim atomic, watermark kỳ và quy tắc đồng hồ lùi

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Lùi giờ rồi claim cùng kỳ từ tab khác → không nhân quà.

**Acceptance criteria:** Lùi đồng hồ không nhận lại thưởng

**Counterfactual tests · CF-P12.11:** Lùi giờ rồi claim cùng kỳ từ tab khác → không nhân quà.

**Regression tests:** [OFF-09](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2869) · [CMD-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2796)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P12.11 và ca hồi quy.

**Visual gate:** Ghi `na: lý do cụ thể` chỉ nếu diff thực sự không đổi thứ người chơi nhìn thấy; nếu có thay đổi hình ảnh phải kiểm ảnh.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p12-12"></a>

### P12.12 · History, UI

**Dependencies:** [P12.09](TASKS.md#task-p12-09); cần các cổng phase [P11](../P11/OVERVIEW.md).

**Source:** [EVENTS](../../gameplay/EVENTS.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Giới hạn log lịch sử, tổng hợp kỳ cũ và hiển thị ngày theo locale en-US để bảo vệ trải nghiệm của P12.

**Expected experience:** Thời tiết, sự kiện và nhiệm vụ bổ sung nhịp chơi mà không khóa tiến trình chính.

**Required implementation:** Giới hạn log lịch sử, tổng hợp kỳ cũ và hiển thị ngày theo locale en-US

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Tăng lịch sử qua nhiều kỳ → gộp log không xóa earned entitlement.

**Acceptance criteria:** Save không tăng vô hạn theo số notification

**Counterfactual tests · CF-P12.12:** Tăng lịch sử qua nhiều kỳ → gộp log không xóa earned entitlement.

**Regression tests:** [QUEST-ROLL-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2853)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P12.12 và ca hồi quy.
- Screenshot thật đã mở và nhận xét ở cửa sổ desktop rộng và thu gọn, kiểm chữ tiếng Anh và focus khi có UI; animation cần quan sát chuyển động, không chỉ ảnh tĩnh.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.



<a id="task-p12-13"></a>

### P12.13 · Unlock, shop review

**Dependencies:** [P12.04](TASKS.md#task-p12-04); cần các cổng phase [P11](../P11/OVERVIEW.md).

**Source:** [ONBOARDING](../../gameplay/ONBOARDING.md) · **V2→V3:** retained — Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3.

**Design intent:** Thực hiện Có đường nhận quà tutorial tại shop khi lỡ xe; event chests and deterministic crop discovery share the seed book để bảo vệ trải nghiệm của P12.

**Expected experience:** Thời tiết, sự kiện và nhiệm vụ bổ sung nhịp chơi mà không khóa tiến trình chính.

**Required implementation:** Có đường nhận quà tutorial tại shop khi lỡ xe; event chests and deterministic crop discovery share the seed book

**Hard constraints**

- Mọi thay đổi kinh tế đi qua command/simulation; view, animation, NPC presentation và map đang xem không quyết định reward.
- Một wallet và một inventory ledger toàn cục; giữ locked/reserved/pending/escrow và ID ổn định.
- Dùng WEB_BALANCE_V3 có version; không sửa giá/xác suất/acceptance để đạt mốc thời gian hoặc FPS.

**Forbidden shortcuts**

- Không thay luồng thật bằng toast, dữ liệu hardcode, timer cấp thưởng hoặc test bỏ qua điều kiện từ chối.
- Không bỏ ca đối chứng: Vắng 7 ngày, bỏ qua xe → nhận táo ở shop đúng một lần, giữ quyền trồng.

**Acceptance criteria:** Nghỉ 7 ngày không khóa một công thức cốt lõi Test eligible odds, guaranteed discovery, gated Secret, supply-only offers and zero Planter spending at the relevant gate.

**Counterfactual tests · CF-P12.13:** Vắng 7 ngày, bỏ qua xe → nhận táo ở shop đúng một lần, giữ quyền trồng.

**Regression tests:** [§11.8](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2924) · [CHEST-03](../../testing/V3_TEST_CASES.md#L113)

**Evidence requirements**

- Build/schema/content/seed và input cụ thể; lệnh kiểm thực đã chạy, expected/actual và phần chưa kiểm.
- Trace command/ledger hoặc artifact đúng loại; ghi kết quả CF-P12.13 và ca hồi quy.
- Screenshot thật đã mở và nhận xét ở cửa sổ desktop rộng và thu gọn, kiểm chữ tiếng Anh và focus khi có UI; animation cần quan sát chuyển động, không chỉ ảnh tĩnh.
- CHEST-03 — record actual state and observed results for implemented scope. Keep later integration open.

**Visual gate:** Bắt buộc ảnh thật đã mở, observations và build đúng.

**Review gate:** Record self-review or actual independent review honestly.
