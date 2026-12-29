# P07 · Công việc theo §10

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

Mỗi thẻ kế thừa mục tiêu, luồng vào → ra, quy tắc save và UI trong [tổng quan](OVERVIEW.md). Đọc điều kiện đạt cùng [nghiệm thu](ACCEPTANCE.md), [chống làm tắt](../../rules/NO_SHORTCUTS.md) và [chuẩn bằng chứng](../../rules/DEFINITION_OF_DONE.md).

Làm theo thứ tự dưới đây. “Đầu vào” ghi phụ thuộc bổ sung trong phase, luôn cần cổng phase trước. Xác định trường state thay đổi từ hành động và kết quả cần đạt. Với UI, tài liệu hoặc công cụ, chứng minh không tự thay state kinh tế. Lưu cả kết quả chuẩn lẫn phép thử CF. ID §11 là ca liên quan, áp dụng theo phạm vi đã có trong [kế hoạch test](TEST_PLAN.md).

<a id="task-p07-01"></a>

### P07.01 · Tutorial order handler

Đơn nhà hàng 8 carrot riêng tutorial, không yêu cầu mở Export

**Đạt khi** Hoàn thành nhận chicken kit đúng một lần

**Đầu vào** cổng đầu phase · [§6.11](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1553-L1573) · [CUSTOMERS](../../gameplay/CUSTOMERS.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2981)

**CF-P07.01** Giao 7 rồi đủ 8 carrot trước khi có Export → chỉ đủ 8 mới nhận kit một lần.

**Đối chiếu** [INV-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3286)

<a id="task-p07-02"></a>

### P07.02 · `src/sim/animals/`

Chicken/cow/bee: feed, work, ready buffer, capacity, upgrade

**Đạt khi** Thiếu feed tạm dừng; không chết offline

**Đầu vào** P07.01 · [§5.7](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1175-L1198) · [ANIMALS](../../gameplay/ANIMALS.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2982)

**CF-P07.02** Cắt feed giữa hai chu kỳ rồi thêm lại → không chết hoặc sản xuất miễn phí.

**Đối chiếu** [SIM-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3279)

<a id="task-p07-03"></a>

### P07.03 · AnimalShopPanel

Animal Shop, starter feed và cách mua lại thức ăn

**Đạt khi** Không bị kẹt vĩnh viễn vì hết thức ăn

**Đầu vào** P07.02 · [§5.7](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1175-L1198) · [ANIMALS](../../gameplay/ANIMALS.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2983)

**CF-P07.03** Dùng hết starter feed → còn đường mua lại, không tự cấp bộ mới.

**Đối chiếu** [UI-08](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3435)

<a id="task-p07-04"></a>

### P07.04 · `src/content/recipes.ts`, `src/sim/factory/`

Juicer/Bakery/CheeseMaker, recipes và batch size

**Đạt khi** Từng input trừ một lần lúc start; output một lần khi complete

**Đầu vào** cổng đầu phase · [§5.8](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1199-L1220) · [PROCESSING](../../gameplay/PROCESSING.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2984)

**CF-P07.04** Đổi recipe giữa mẻ và dời máy → 3 táo đã trừ chỉ ra 1 juice.

**Đối chiếu** [MACH-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3300) · [MACH-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3301)

<a id="task-p07-05"></a>

### P07.05 · Allocation module

Inventory reservations cho mẻ configured, tồn tối thiểu và competing consumers

**Đạt khi** Hai máy không dùng cùng 3 táo

**Đầu vào** P07.04 · [§3.6](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L611-L627) · [INVENTORY](../../gameplay/INVENTORY.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2985)

**CF-P07.05** Hai máy cùng đòi 3 táo cuối → chỉ một máy nhận đủ nguyên liệu.

**Đối chiếu** [INV-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3286)

<a id="task-p07-06"></a>

### P07.06 · Factory completion

Pending output giữ tại máy khi kho đầy; nhận khi có chỗ

**Đạt khi** Di chuyển/reload không chạy lại hoặc mất mẻ

**Đầu vào** P07.04, P07.05 · [§6.10](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1523-L1552) · [PROCESSING](../../gameplay/PROCESSING.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2986)

**CF-P07.06** Kho đầy lúc máy xong, reload rồi giải phóng 1 chỗ → nhận đúng một juice.

**Đối chiếu** [INV-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3288) · [MACH-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3300)

<a id="task-p07-07"></a>

### P07.07 · `src/sim/automation/`

Sprinkler và watering modifiers đúng domain, không rút duration về 0

**Đạt khi** Bật/tắt không hồi tố sản lượng

**Đầu vào** cổng đầu phase · [§5.9](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1221-L1246) · [AUTOMATION](../../gameplay/AUTOMATION.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2987)

**CF-P07.07** Tắt giữa vụ rồi bật lại → không hồi tố hoặc tạo duration 0.

**Đối chiếu** [SIM-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3279)

<a id="task-p07-08"></a>

### P07.08 · Planter policy

AutoPlanter: lựa giống, seed inventory, auto-buy opt-in, coin reserve/budget

**Đạt khi** Không trồng giống khác hoặc vượt ngân sách ngầm

**Đầu vào** P07.07 · [§5.9](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1221-L1246) · [AUTOMATION](../../gameplay/AUTOMATION.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2988)

**CF-P07.08** Thiếu hạt và còn tiền đúng bằng reserve → không mua hoặc đổi giống ngầm.

**Đối chiếu** [OFF-05](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3346)

<a id="task-p07-09"></a>

### P07.09 · Harvester policy

Harvester theo cycleId, dừng khi không route được hàng

**Đạt khi** Manual và auto cùng thời điểm chỉ thu một lần

**Đầu vào** P07.05 · [§6.1](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1269-L1295) · [FARMING](../../gameplay/FARMING.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2989)

**CF-P07.09** Thu tay trùng deadline auto → một cycleId chỉ ra một lần hàng.

**Đối chiếu** [FARM-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3292)

<a id="task-p07-10"></a>

### P07.10 · Stocker policy

AutoStocker theo SKU priority và lượng có thể lấy

**Đạt khi** Không lấy input reserved, specimen locked, order escrow

**Đầu vào** P07.05 · [§3.6](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L611-L627) · [INVENTORY](../../gameplay/INVENTORY.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2990)

**CF-P07.10** Chỉ còn 3 táo giữ cho máy và mẫu khóa → kệ trống, máy vẫn có quyền dùng phần giữ.

**Đối chiếu** [INV-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3287)

<a id="task-p07-11"></a>

### P07.11 · Feeder policy

AutoFeeder và feed reserve; nhóm chuồng theo priority

**Đạt khi** Không dùng toàn bộ nguyên liệu nếu user đặt giữ tối thiểu

**Đầu vào** P07.02, P07.05 · [§5.9](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1221-L1246) · [AUTOMATION](../../gameplay/AUTOMATION.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2991)

**CF-P07.11** Hai chuồng tranh feed sát mức giữ → đúng ưu tiên, không ăn vào dự trữ.

**Đối chiếu** [INV-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3286)

<a id="task-p07-12"></a>

### P07.12 · BulkHarvest command/UI

Máy kéo thao tác chủ động nhiều ô, kết quả per-field

**Đạt khi** Có success/failure từng ô; không cần rollback ô đã hợp lệ vì ô khác chưa chín

**Đầu vào** P07.09 · [§2.7](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L440-L471) · [COMMAND_SYSTEM](../../architecture/COMMAND_SYSTEM.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2992)

**CF-P07.12** Chọn ô chín và chưa chín → chỉ ô hợp lệ thay đổi, có kết quả riêng.

**Đối chiếu** [FARM-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3292)

<a id="task-p07-13"></a>

### P07.13 · UI + selectors

Factory/Animal/Automation panels: idle/running/starved/blocked/off

**Đạt khi** Nút xử lý mở đúng nguồn hàng hoặc cài đặt

**Đầu vào** P07.03, P07.06, P07.08, P07.09, P07.10, P07.11 · [§8.13](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2254-L2267) · [SCREEN_SPECIFICATIONS](../../design/SCREEN_SPECIFICATIONS.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2993)

**CF-P07.13** Tắt công cụ rồi làm đầy kho → UI phân biệt Off và Blocked, mở đúng nơi sửa.

**Đối chiếu** [UI-08](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3435)

<a id="task-p07-14"></a>

### P07.14 · Tutorial supplies

Juice tutorial 3 apple, reserve/grant 1 lần, fallback trồng lại

**Đạt khi** Bán nguyên liệu rồi reload không nhận vô hạn

**Đầu vào** P07.01, P07.04, P07.05 · [§7.13](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1949-L1983) · [ONBOARDING](../../gameplay/ONBOARDING.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2994)

**CF-P07.14** Bán táo trước hướng dẫn rồi reload → còn đường trồng lại, không nhận grant lặp.

**Đối chiếu** [§11.8](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3405-L3419)

<a id="task-p07-15"></a>

### P07.15 · `src/sim/queries/throughput.ts`

Throughput dashboard: production/input/export/retail/net và ETA full

**Đạt khi** Phân biệt rate tiềm năng và rate có hàng thật

**Đầu vào** P07.05, P07.10 · [§7.9](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1817-L1841) · [ECONOMY_FORMULAS](../../economy/ECONOMY_FORMULAS.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2995)

**CF-P07.15** Khóa toàn bộ input → actual giảm dù capacity lý thuyết giữ nguyên.

**Đối chiếu** [INV-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3286)

<a id="task-p07-16"></a>

### P07.16 · `bottleneck.ts`

Chọn một bottleneck chính có bằng chứng, cooldown gợi ý

**Đạt khi** Không gợi ý nâng output nếu shelf đang giới hạn doanh thu

**Đầu vào** P07.15 · [§8.17](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2323-L2335) · [SCREEN_SPECIFICATIONS](../../design/SCREEN_SPECIFICATIONS.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2996)

**CF-P07.16** Cùng output nhưng kệ là nút thắt → gợi ý đổi theo bottleneck, không spam tăng yield.

**Đối chiếu** [UI-08](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3435)
