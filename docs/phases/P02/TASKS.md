# P02 · Công việc theo §10

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

Mỗi thẻ kế thừa mục tiêu, luồng vào → ra, quy tắc save và UI trong [tổng quan](OVERVIEW.md). Đọc điều kiện đạt cùng [nghiệm thu](ACCEPTANCE.md), [chống làm tắt](../../rules/NO_SHORTCUTS.md) và [chuẩn bằng chứng](../../rules/DEFINITION_OF_DONE.md).

Làm theo thứ tự dưới đây. “Đầu vào” ghi phụ thuộc bổ sung trong phase, luôn cần cổng phase trước. Xác định trường state thay đổi từ hành động và kết quả cần đạt. Với UI, tài liệu hoặc công cụ, chứng minh không tự thay state kinh tế. Lưu cả kết quả chuẩn lẫn phép thử CF. ID §11 là ca liên quan, áp dụng theo phạm vi đã có trong [kế hoạch test](TEST_PLAN.md).

<a id="task-p02-01"></a>

### P02.01 · `src/content/world.ts`

Cài map data theo tọa độ mục 8; phân terrain, plot, đường, sông, cầu, shop, dock, Mega

**Đạt khi** Tất cả vị trí nằm trong bounds, không trùng footprint cấm

**Đầu vào** cổng đầu phase · [§8.1](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2040-L2074) · [WORLD_DESIGN](../../design/WORLD_DESIGN.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2828)

**CF-P02.01** Dịch một shop thử ra ngoài bounds → báo footprint lỗi.

**Đối chiếu** [§11.6](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3363-L3379)

<a id="task-p02-02"></a>

### P02.02 · `src/view/world/WorldScene.ts`

Dựng scene layers nền/nước/đường/đổ bóng/vật thể/tán/FX

**Đạt khi** Y-sort theo chân, cây cao không vẽ đè HUD

**Đầu vào** P02.01 · [§9.3](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2468-L2480) · [WORLD_DESIGN](../../design/WORLD_DESIGN.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2829)

**CF-P02.02** Đi từ sau ra trước tán → đổi thứ tự vẽ theo chân, HUD luôn trên.

**Đối chiếu** [VIEW-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3437)

<a id="task-p02-03"></a>

### P02.03 · `PlotLayer.ts`

Vẽ ô đã mua, ô khóa, viền liền cạnh mua được và footprint

**Đạt khi** Nhìn phân biệt đất xây được và nền cảnh

**Đầu vào** P02.01, P02.02 · [§8.2](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2075-L2093) · [WORLD_DESIGN](../../design/WORLD_DESIGN.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2830)

**CF-P02.03** Đổi ô sát cạnh thành chỉ chạm góc → mất viền mua được.

**Đối chiếu** [UI-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3429)

<a id="task-p02-04"></a>

### P02.04 · `src/view/player/`

Tạo player presentation và input state; tách vị trí nhìn thấy khỏi giao dịch

**Đạt khi** Đi không cộng tiền hoặc tăng sản xuất

**Đầu vào** P02.01 · [§8.3](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2094-L2107) · [WORLD_DESIGN](../../design/WORLD_DESIGN.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2831)

**CF-P02.04** Đi và đứng yên cùng elapsed → kinh tế như nhau.

**Đối chiếu** [SIM-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3278)

<a id="task-p02-05"></a>

### P02.05 · `src/view/navigation/`

Walkability grid, A*, path endpoint tương tác và hủy đường cũ

**Đạt khi** Không xuyên sông; đi tới cạnh mục tiêu thay vì tâm nhà

**Đầu vào** P02.01, P02.04 · [§8.3](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2094-L2107) · [WORLD_DESIGN](../../design/WORLD_DESIGN.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2832)

**CF-P02.05** Click bờ bên kia rồi đổi đích giữa đường → bỏ path cũ và chỉ qua cầu.

**Đối chiếu** [UI-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3429)

<a id="task-p02-06"></a>

### P02.06 · `src/platform/input/keyboard.ts`

PC: WASD, click đi, E, Esc, cuộn zoom; xử lý focus trong textbox

**Đạt khi** Gõ tên farm không điều khiển nhân vật

**Đầu vào** P02.04 · [§8.4](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2108-L2127) · [UI_DESIGN_SYSTEM](../../design/UI_DESIGN_SYSTEM.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2833)

**CF-P02.06** Gõ W/E trong textbox → player đứng yên.

**Đối chiếu** [UI-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3430)

<a id="task-p02-07"></a>

### P02.07 · `src/platform/input/pointer.ts`

Mobile: tap/drag/pinch theo ngưỡng mục 8; pointer capture và cancel

**Đạt khi** Kéo map không mua đất hoặc thu nhầm

**Đầu vào** P02.04 · [§8.4](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2108-L2127) · [UI_DESIGN_SYSTEM](../../design/UI_DESIGN_SYSTEM.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2834)

**CF-P02.07** Hủy pointer sau pinch → không phát tap lúc thả ngón cuối.

**Đối chiếu** [UI-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3428)

<a id="task-p02-08"></a>

### P02.08 · `src/view/CameraController.ts`

Camera follow/free-pan, clamp, focus farm và giữ vị trí dưới con trỏ khi zoom

**Đạt khi** Screen↔world đúng sau resize/zoom/DPR

**Đầu vào** P02.02 · [§8.5](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2128-L2141) · [WORLD_DESIGN](../../design/WORLD_DESIGN.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2835)

**CF-P02.08** Đổi DPR khi zoom rồi resize → trỏ đúng cùng plot.

**Đối chiếu** [UI-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3429)

<a id="task-p02-09"></a>

### P02.09 · `InteractionController.ts`

Interaction target registry, highlight, prompt và kiểm tra lại khi tới nơi

**Đạt khi** Mục tiêu đổi/đã hết hàng trong lúc đi không giao dịch với dữ liệu cũ

**Đầu vào** P02.05, P02.08 · [§8.3](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2094-L2107) · [WORLD_DESIGN](../../design/WORLD_DESIGN.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2836)

**CF-P02.09** Xóa mục tiêu lúc đang đi → không thực hiện lệnh tới ID cũ.

**Đối chiếu** [CMD-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3282)

<a id="task-p02-10"></a>

### P02.10 · `src/ui/Hud.ts`, `PanelManager.ts`

HUD shell: tiền, mục tiêu, kho, xây, thiết lập; panel stack HTML

**Đạt khi** Canvas không nhận click phía sau panel

**Đầu vào** P02.06, P02.07 · [§8.6](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2142-L2167) · [UI_DESIGN_SYSTEM](../../design/UI_DESIGN_SYSTEM.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2837)

**CF-P02.10** Cuộn modal trên vị trí ruộng → không zoom hoặc tương tác world.

**Đối chiếu** [UI-04](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3431) · [UI-06](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3433)

<a id="task-p02-11"></a>

### P02.11 · `OcclusionSystem.ts`

Chế độ che khuất: mờ mái/cây khi player phía sau, hitbox không thay đổi

**Đạt khi** Nhân vật thấy được, không nhấp xuyên sai đối tượng

**Đầu vào** P02.02, P02.04 · [§9.3](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2468-L2480) · [WORLD_DESIGN](../../design/WORLD_DESIGN.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2838)

**CF-P02.11** Mờ mái và hiện mái tại cùng điểm chạm → hitbox không đổi.

**Đối chiếu** [UI-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3429)

<a id="task-p02-12"></a>

### P02.12 · Renderer bootstrap

Render budget/culling/pixel sampling; resize và mất WebGL context có UI

**Đạt khi** Scene phục hồi không NewGame

**Đầu vào** P02.02, P02.08 · [§9.6](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2509-L2524) · [VFX](../../design/VFX.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2839)

**CF-P02.12** Mất context khi pan → khôi phục camera và state, không tạo farm mới.

**Đối chiếu** [VIEW-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3437)
