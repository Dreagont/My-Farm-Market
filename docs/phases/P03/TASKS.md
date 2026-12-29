# P03 · Công việc theo §10

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

Mỗi thẻ kế thừa mục tiêu, luồng vào → ra, quy tắc save và UI trong [tổng quan](OVERVIEW.md). Đọc điều kiện đạt cùng [nghiệm thu](ACCEPTANCE.md), [chống làm tắt](../../rules/NO_SHORTCUTS.md) và [chuẩn bằng chứng](../../rules/DEFINITION_OF_DONE.md).

Làm theo thứ tự dưới đây. “Đầu vào” ghi phụ thuộc bổ sung trong phase, luôn cần cổng phase trước. Xác định trường state thay đổi từ hành động và kết quả cần đạt. Với UI, tài liệu hoặc công cụ, chứng minh không tự thay state kinh tế. Lưu cả kết quả chuẩn lẫn phép thử CF. ID §11 là ca liên quan, áp dụng theo phạm vi đã có trong [kế hoạch test](TEST_PLAN.md).

<a id="task-p03-01"></a>

### P03.01 · `src/content/crops.ts`, `stores.ts`

Tạo config carrot/seed/tier 1 và validator công thức

**Đạt khi** 4 carrot/15 s, 40 mỗi món, gieo lại 10 theo DEFAULT_V2

**Đầu vào** cổng đầu phase · [§5.3](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1067-L1101) · [CONTENT_CATALOG](../../economy/CONTENT_CATALOG.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2857)

**CF-P03.01** Đặt duration bằng 0 trong fixture → validator bắt đúng carrot.

**Đối chiếu** [§11.6](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3363-L3379)

<a id="task-p03-02"></a>

### P03.02 · `src/sim/farming/`

Field state Empty/Growing/Ready/Blocked và cycleId

**Đạt khi** Không đổi giống giữa vụ để nhận lãi kép

**Đầu vào** P03.01 · [§6.1](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1269-L1295) · [FARMING](../../gameplay/FARMING.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2858)

**CF-P03.02** Yêu cầu đổi giống khi Growing rồi hủy xác nhận → giữ cycleId và snapshot. Xác nhận hủy vụ thì mất hạt, không yield/XP.

**Đối chiếu** [FARM-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3292)

<a id="task-p03-03"></a>

### P03.03 · `Plant` handler

Plant kiểm tra hạt/quyền gieo, tiêu đúng một lần; first sow miễn phí một lần

**Đạt khi** Spam gieo không tiêu hai lần hoặc tạo hai vụ

**Đầu vào** P03.02 · [§6.1](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1269-L1295) · [FARMING](../../gameplay/FARMING.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2859)

**CF-P03.03** Gieo hai lần ở cùng ô → không có hai quyền gieo đầu.

**Đối chiếu** [CMD-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3281)

<a id="task-p03-04"></a>

### P03.04 · Growth scheduler

Advance growth, preview thời gian, Ready; đi/zoom không thay đồng hồ

**Đạt khi** 15 s theo simulation, không theo số frame

**Đầu vào** P03.03 · [§3.3](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L535-L563) · [SIMULATION](../../architecture/SIMULATION.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2860)

**CF-P03.04** So 14.999 ms và 15.000 ms khi không buff ở ba FPS → đúng một biên chín.

**Đối chiếu** [SIM-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3278)

<a id="task-p03-05"></a>

### P03.05 · `Harvest` handler

Harvest đưa lô vào luồng inventory, kiểm tra cycleId/capacity

**Đạt khi** Thu chưa chín bị từ chối; thu lặp không sinh thêm

**Đầu vào** P03.04 · [§3.5](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L583-L610) · [INVENTORY](../../gameplay/INVENTORY.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2861)

**CF-P03.05** Thu khi kho chật, tắt animation và thử lại → sản phẩm còn tại nguồn hoặc đúng một lô.

**Đối chiếu** [FARM-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3292) · [INV-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3286)

<a id="task-p03-06"></a>

### P03.06 · `InventoryPanel`, `StockShelf`

Kho phổ thông, số lượng available, nút StockShelf toàn lô/nhập số

**Đạt khi** Kho giảm đúng bằng kệ tăng, không cộng tiền

**Đầu vào** P03.05 · [§3.6](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L611-L627) · [INVENTORY](../../gameplay/INVENTORY.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2862)

**CF-P03.06** Stock vượt available một món → không âm kho, không tăng tiền.

**Đối chiếu** [INV-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3286)

<a id="task-p03-07"></a>

### P03.07 · `src/sim/retail/`

Retail service rate 1/5 s, cap 10, remainder và giá giao dịch

**Đạt khi** 4 món bán hết trả 160; kệ 0 thì doanh thu 0

**Đầu vào** P03.06 · [§3.8](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L648-L661) · [CUSTOMERS](../../gameplay/CUSTOMERS.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2863)

**CF-P03.07** Để kệ rỗng qua nhiều lượt rồi nạp 4 → không tích lượt bán khống, tối đa 160 ở giá gốc.

**Đối chiếu** [SHOP-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3298) · [INV-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3286)

<a id="task-p03-08"></a>

### P03.08 · `src/view/customers/`

NPC vào/chọn/chờ/rời, giỏ hiển thị theo sự kiện sale đã commit

**Đạt khi** Tắt NPC vẫn ra cùng doanh thu; NPC không gọi cộng tiền

**Đầu vào** P03.07 · [§6.6](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1419-L1445) · [RETAIL](../../gameplay/RETAIL.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2864)

**CF-P03.08** Tắt NPC hoặc đổi pool 8→16 → tổng món bán, tồn và tiền như nhau, giỏ phải khớp khi bật.

**Đối chiếu** [SHOP-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3299)

<a id="task-p03-09"></a>

### P03.09 · `src/sim/tutorial/`, selectors

Lần bán đầu, lifetime retail stats và mục tiêu mua đất

**Đạt khi** Mốc theo action/event, không đợi timer nếu đã làm xong

**Đầu vào** P03.07 · [§8.20](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2373-L2402) · [ONBOARDING](../../gameplay/ONBOARDING.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2865)

**CF-P03.09** Chờ lâu mà chưa bán → mục tiêu sale chưa hoàn thành.

**Đối chiếu** [WEB-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3425)

<a id="task-p03-10"></a>

### P03.10 · Recovery command

Rescue sow theo điều kiện không còn đường kiếm tiền; không cấp hạt nếu còn hàng/cây

**Đạt khi** Không farm quà bằng giấu hàng trên kệ hoặc hủy mẻ

**Đầu vào** P03.05, P03.07 · [§8.21](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2403-L2417) · [ONBOARDING](../../gameplay/ONBOARDING.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2866)

**CF-P03.10** Giữ món cuối trên kệ → không nhận rescue, sau đó thử tình huống thực sự cạn nguồn.

**Đối chiếu** [WEB-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3425)

<a id="task-p03-11"></a>

### P03.11 · Sprite state, UI

Thêm animation tối thiểu gieo/lớn/chín/thu, kệ và sale feedback

**Đạt khi** Chín/trống/dang bán dễ đọc ở mobile

**Đầu vào** P03.05, P03.07 · [§9.4](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2481-L2497) · [ANIMATION](../../design/ANIMATION.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2867)

**CF-P03.11** Bỏ frame thu cuối → kho vẫn nhận đúng một lô, kệ đọc được.

**Đối chiếu** [UI-07](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3434)

<a id="task-p03-12"></a>

### P03.12 · Save fixtures/E2E

Reload ở từng bước và kiểm tra state tiền/kho/kệ/dấu quà

**Đạt khi** Không nhân hàng còn trên kệ, không nhận sow đầu lần nữa

**Đầu vào** P03.07, P03.09, P03.10 · [§4.2](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L768-L782) · [SAVE_SYSTEM](../../architecture/SAVE_SYSTEM.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2868)

**CF-P03.12** Reload từng bước khi còn 3 món trên kệ → không tái cấp lượt gieo hoặc trả lại món đã bán.

**Đối chiếu** [WEB-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3425) · [SAVE-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3354)

<a id="task-p03-13"></a>

### P03.13 · HTML entries, deploy

Đưa game mới ra root; chuyển demo vào đường tham khảo riêng

**Đạt khi** Root build mới hoạt động; có tag/artifact quay lại; DB release tách khỏi preview

**Đầu vào** P03.08, P03.11, P03.12 · [§4.1](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L753-L767) · [SAVE_SYSTEM](../../architecture/SAVE_SYSTEM.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2869)

**CF-P03.13** Đã có save preview → root tách hồ sơ, nhập theo xác nhận mới đổi dữ liệu.

**Đối chiếu** [WEB-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3424) · [WEB-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3425)
