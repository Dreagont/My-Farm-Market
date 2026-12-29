# P05 · Công việc theo §10

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

Mỗi thẻ kế thừa mục tiêu, luồng vào → ra, quy tắc save và UI trong [tổng quan](OVERVIEW.md). Đọc điều kiện đạt cùng [nghiệm thu](ACCEPTANCE.md), [chống làm tắt](../../rules/NO_SHORTCUTS.md) và [chuẩn bằng chứng](../../rules/DEFINITION_OF_DONE.md).

Làm theo thứ tự dưới đây. “Đầu vào” ghi phụ thuộc bổ sung trong phase, luôn cần cổng phase trước. Xác định trường state thay đổi từ hành động và kết quả cần đạt. Với UI, tài liệu hoặc công cụ, chứng minh không tự thay state kinh tế. Lưu cả kết quả chuẩn lẫn phép thử CF. ID §11 là ca liên quan, áp dụng theo phạm vi đã có trong [kế hoạch test](TEST_PLAN.md).

<a id="task-p05-01"></a>

### P05.01 · `src/sim/events/rush.ts`

Rush state Idle/WaitingForStock/Warning/Active/Summary theo config

**Đạt khi** Tutorial ticket tồn tại đến lúc thực sự dùng, không mất vì hết hàng

**Đầu vào** cổng đầu phase · [§6.7](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1446-L1467) · [RETAIL](../../gameplay/RETAIL.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2923)

**CF-P05.01** Bán hết trước khi gọi Rush → vé chưa dùng không mất.

**Đối chiếu** [SHOP-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3297)

<a id="task-p05-02"></a>

### P05.02 · Rush scheduler

Điều kiện vào lượt: đã có sale và có hàng; báo 30 s, active 60 s

**Đạt khi** Không tự chạy lượt miễn phí khi kho+kệ 0

**Đầu vào** P05.01 · [§6.7](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1446-L1467) · [RETAIL](../../gameplay/RETAIL.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2924)

**CF-P05.02** Chờ qua mốc khi chưa có sale → không khởi chạy bằng giờ đơn thuần.

**Đối chiếu** [SHOP-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3297)

<a id="task-p05-03"></a>

### P05.03 · Retail modifiers/view

Hệ số công suất tối đa ×10, 15 lượt khách theo nhóm; combo không là tiền

**Đạt khi** Đếm đúng units sold, không tiền nếu không hàng

**Đầu vào** P05.02 · [§6.7](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1446-L1467) · [RETAIL](../../gameplay/RETAIL.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2925)

**CF-P05.03** Tăng NPC nhưng chỉ có một món → không trả tiền combo hoặc lượt dư.

**Đối chiếu** [SHOP-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3297) · [SHOP-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3299)

<a id="task-p05-04"></a>

### P05.04 · RushPanel/selectors

Restock nhanh, cảnh báo kệ trống, tách actual và potential demand

**Đạt khi** Người chơi bổ sung hàng ngay trong event

**Đầu vào** P05.03 · [§8.11](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2224-L2237) · [SCREEN_SPECIFICATIONS](../../design/SCREEN_SPECIFICATIONS.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2926)

**CF-P05.04** Chỉ tiếp kệ nửa sau event → tách rõ nhu cầu hụt và lượng bán thật.

**Đối chiếu** [UI-08](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3435)

<a id="task-p05-05"></a>

### P05.05 · RushReport

Summary units/revenue/emptyShelfTime/gợi ý đầu tư

**Đạt khi** Tổng khớp ledger, không claim thêm tiền từ nút Xong

**Đầu vào** P05.03 · [§6.7](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1446-L1467) · [RETAIL](../../gameplay/RETAIL.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2927)

**CF-P05.05** Đóng/mở summary hai lần → tổng receipt không đổi, không thưởng thêm.

**Đối chiếu** [SHOP-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3297)

<a id="task-p05-06"></a>

### P05.06 · `src/sim/mega/`

Mega pedestal ngoài 36 ô, một crop active, cycleId và progress

**Đạt khi** Không chiếm slot đất, không nhầm specimen Giant

**Đầu vào** cổng đầu phase · [§6.9](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1484-L1522) · [MEGA_CROP](../../gameplay/MEGA_CROP.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2928)

**CF-P05.06** Đặt bệ trên map có lưới 36 ô, thử lại F20 ở P11 → bệ vẫn riêng, không có chu kỳ thứ hai đồng thời.

**Đối chiếu** [MEGA-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3303)

<a id="task-p05-07"></a>

### P05.07 · Mega clock/content

Gieo Mega và tăng trưởng đủ cẩu sau 7 phút cơ bản cho lượt đầu

**Đạt khi** Không cần thao tác xã hội hoặc mua đồ bắt buộc

**Đầu vào** P05.06 · [§6.9](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1484-L1522) · [MEGA_CROP](../../gameplay/MEGA_CROP.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2929)

**CF-P05.07** Không chăm lượt đầu → đủ cẩu theo thời gian cơ bản 7 phút.

**Đối chiếu** [SIM-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3279)

<a id="task-p05-08"></a>

### P05.08 · MegaPanel/commands

Water/feed/fertilize theo ngân sách và công thức mục 6, preview trước tiêu

**Đạt khi** Chỉ lấy hàng rảnh; không lấy shelf/escrow/locked

**Đầu vào** P05.07 · [§6.9](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1484-L1522) · [MEGA_CROP](../../gameplay/MEGA_CROP.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2930)

**CF-P05.08** Feed khi chỉ có sample khóa hoặc hàng escrow → không tiêu.

**Đối chiếu** [MEGA-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3305)

<a id="task-p05-09"></a>

### P05.09 · MegaRenderer

Mốc 1/10/100/1000/10000 kg; visual scale có trần

**Đạt khi** Tăng số cân lớn không che toàn map

**Đầu vào** P05.07 · [§6.9](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1484-L1522) · [MEGA_CROP](../../gameplay/MEGA_CROP.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2931)

**CF-P05.09** Đổi cân nặng qua 10.000 kg → số thật tăng, bounds hiển thị chịu trần.

**Đối chiếu** [§11.11](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3457-L3469)

<a id="task-p05-10"></a>

### P05.10 · Mega harvest transaction

Harvest latch trước cutscene, PendingChoice, Sell/Display

**Đạt khi** Crash giữa cẩu và chọn mở lại một lựa chọn

**Đầu vào** P05.07 · [§6.9](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1484-L1522) · [MEGA_CROP](../../gameplay/MEGA_CROP.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2932)

**CF-P05.10** Reload giữa cẩu và Resolve → một PendingChoice, không tự bán.

**Đối chiếu** [MEGA-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3303) · [MEGA-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3304)

<a id="task-p05-11"></a>

### P05.11 · CraneScene/RecordPanel

Cutscene cẩu có skip, kỷ lục cũ/mới, bệ dùng lại

**Đạt khi** Skip không reroll hoặc bán tự động

**Đầu vào** P05.10 · [§9.4](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2481-L2497) · [ANIMATION](../../design/ANIMATION.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2933)

**CF-P05.11** Skip hai lần rồi trưng bày → không trả tiền hay reroll.

**Đối chiếu** [MEGA-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3304) · [UI-07](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3434)

<a id="task-p05-12"></a>

### P05.12 · Event coordinator

Chồng event: xe hàng không giật camera; không hai Rush đồng thời

**Đạt khi** Một summary không đè một lựa chọn Mega quan trọng

**Đầu vào** P05.03, P05.10 · [§9.8](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2549-L2558) · [GAME_FEEL](../../design/GAME_FEEL.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2934)

**CF-P05.12** Ép xe ghé khi chọn Mega → không giật camera hoặc làm mất lựa chọn.

**Đối chiếu** [SIM-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3280)
