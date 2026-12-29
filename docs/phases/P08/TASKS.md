# P08 · Công việc theo §10

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

Mỗi thẻ kế thừa mục tiêu, luồng vào → ra, quy tắc save và UI trong [tổng quan](OVERVIEW.md). Đọc điều kiện đạt cùng [nghiệm thu](ACCEPTANCE.md), [chống làm tắt](../../rules/NO_SHORTCUTS.md) và [chuẩn bằng chứng](../../rules/DEFINITION_OF_DONE.md).

Làm theo thứ tự dưới đây. “Đầu vào” ghi phụ thuộc bổ sung trong phase, luôn cần cổng phase trước. Xác định trường state thay đổi từ hành động và kết quả cần đạt. Với UI, tài liệu hoặc công cụ, chứng minh không tự thay state kinh tế. Lưu cả kết quả chuẩn lẫn phép thử CF. ID §11 là ca liên quan, áp dụng theo phạm vi đã có trong [kế hoạch test](TEST_PLAN.md).

<a id="task-p08-01"></a>

### P08.01 · `src/sim/unlocks/`, Export entry

Unlock tier ≥ 4 + đã bán 3 SKU; progress card cho từng điều kiện

**Đạt khi** Cà rốt/trứng/nước ép có đường đạt; chuyển kho không tính là bán

**Đầu vào** cổng đầu phase · [§7.1](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1606-L1618) · [EXPORT](../../gameplay/EXPORT.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3012)

**CF-P08.01** Có tier 4 và ba SKU chỉ chuyển kho → bến chưa mở cho tới khi đủ SKU thực bán.

**Đối chiếu** [INV-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3286)

<a id="task-p08-02"></a>

### P08.02 · `src/sim/export/offers.ts`

Tạo 3 offer visible và tutorial order khả thi 3–5 phút theo config

**Đạt khi** Không áp mốc 1000 món tuyến mẫu lên chuyến hướng dẫn

**Đầu vào** P08.01 · [§7.4](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1693-L1706) · [EXPORT](../../gameplay/EXPORT.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3013)

**CF-P08.02** Đổi năng lực nguồn trước khi tạo thẻ → chuyến đầu theo snapshot riêng, không áp 1.000 cứng.

**Đối chiếu** [EXP-13](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3326)

<a id="task-p08-03"></a>

### P08.03 · `AcceptOrder` handler

AcceptOrder chốt quota/rewards/type/route/base-price/snapshot

**Đạt khi** Level tăng sau accept không tăng số phải giao

**Đầu vào** P08.02 · [§7.3](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1646-L1692) · [EXPORT](../../gameplay/EXPORT.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3014)

**CF-P08.03** Nâng năng suất ngay sau Accept → quota, tuyến và thưởng vẫn cố định.

**Đối chiếu** [EXP-06](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3319)

<a id="task-p08-04"></a>

### P08.04 · Export state machine

State Offered→Active→Ready→Delivered, Cancelled/Expired khi hợp lệ

**Đạt khi** Mỗi order có một terminal outcome

**Đầu vào** P08.03 · [§7.5](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1707-L1734) · [EXPORT](../../gameplay/EXPORT.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3015)

**CF-P08.04** Hủy và giao tại cùng Ready → chỉ một trạng thái cuối.

**Đối chiếu** [EXP-04](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3317)

<a id="task-p08-05"></a>

### P08.05 · `allocation.ts`

Allocation 0/25/50/75/100%, remainder theo SKU+đơn

**Đạt khi** Bốn lô 1 món 25% tổng xuất 1 món

**Đầu vào** P08.03 · [§3.7](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L628-L647) · [INVENTORY](../../gameplay/INVENTORY.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3016)

**CF-P08.05** Chia lô 4 thành 1+1+1+1 ở 25% → cùng xuất 1 với remainder đúng.

**Đối chiếu** [EXP-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3313) · [EXP-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3316)

<a id="task-p08-06"></a>

### P08.06 · Inventory/export integration

Khóa sample, giữ nguyên liệu rồi phân xuất; clamp quota

**Đạt khi** Ví dụ 120−20 reserve→xuất 10→còn 90 đúng tổng

**Đầu vào** P08.05 · [§3.6](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L611-L627) · [INVENTORY](../../gameplay/INVENTORY.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3017)

**CF-P08.06** Giải phóng dần kho sau khi chia 100 → escrow vẫn 25, không chia lại 75.

**Đối chiếu** [EXP-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3315) · [ALLOC-BLOCK-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3314)

<a id="task-p08-07"></a>

### P08.07 · ExportPanel/`DepositOrder`

Manual deposit từ kho với preview và available check

**Đạt khi** Không chuyển nhầm recipe input hoặc đồ khóa

**Đầu vào** P08.06 · [§7.5](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1707-L1734) · [EXPORT](../../gameplay/EXPORT.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3018)

**CF-P08.07** Đặt reserve sau preview → deposit từ chối lượng đã bị giữ.

**Đối chiếu** [INV-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3287)

<a id="task-p08-08"></a>

### P08.08 · `DispatchOrder`

Dispatch atomic, reward money/RP, lifetime, route stats

**Đạt khi** Spam/reload nhận đúng một lần

**Đầu vào** P08.04, P08.06 · [§7.5](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1707-L1734) · [EXPORT](../../gameplay/EXPORT.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3019)

**CF-P08.08** Ngắt sau commit trước hiệu ứng rồi Dispatch lại → không thêm RP hoặc tiền.

**Đối chiếu** [EXP-09](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3322) · [SAVE-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3354)

<a id="task-p08-09"></a>

### P08.09 · `CancelOrder`

Cancel/expire hoàn hàng, overflow vào pending claims

**Đạt khi** Không mất hàng nếu kho đầy; không RP

**Đầu vào** P08.04, P08.06 · [§7.5](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1707-L1734) · [EXPORT](../../gameplay/EXPORT.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3020)

**CF-P08.09** Hủy khi kho đầy → nhận dần đủ lượng cũ, không RP.

**Đối chiếu** [EXP-05](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3318)

<a id="task-p08-10"></a>

### P08.10 · Export selectors

ETA đọc supply graph sau chia; không báo thời gian hữu hạn khi rate 0

**Đạt khi** Hiện cần trồng/mở máy/mua hạt thay “0 phút”

**Đầu vào** P08.05 · [§7.6](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1735-L1752) · [EXPORT](../../gameplay/EXPORT.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3021)

**CF-P08.10** Tắt nguồn SKU cuối → không còn ETA hữu hạn, có lý do.

**Đối chiếu** [EXP-06](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3319)

<a id="task-p08-11"></a>

### P08.11 · Research module/UI

Research đầu giá 10 RP, preview+apply+nút quay farm

**Đạt khi** Chuyến đầu đủ mua; chỉ số hiển thị thay đổi thật

**Đầu vào** P08.08 · [§7.11](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1893-L1935) · [RESEARCH](../../gameplay/RESEARCH.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3022)

**CF-P08.11** Bấm mua hai lần với đúng 10 RP → một hiệu ứng đo được, ví RP về 0.

**Đối chiếu** [RES-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3329)

<a id="task-p08-12"></a>

### P08.12 · `src/sim/events/vip.ts`

VIP offer giá/lượng/hạn, tự chọn chấp nhận; không lấy display

**Đạt khi** Từ chối không mất hàng; accept dùng availability mới

**Đầu vào** cổng đầu phase · [§6.11](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1553-L1573) · [CUSTOMERS](../../gameplay/CUSTOMERS.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3023)

**CF-P08.12** Một món ở kho và một trên kệ → giữ quyền, chưa tính giờ. Đủ 2 cùng SKU tại một nguồn thì phát 90 giây khi hết bận. Khóa hàng sau preview không được bán hoặc tự đổi nguồn.

**Đối chiếu** [INV-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3287) · [CMD-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3282)

<a id="task-p08-13"></a>

### P08.13 · Tutorial/weather

Mưa hướng dẫn một lần nếu chưa gặp; nối same weather contract

**Đạt khi** Không bị chờ lịch 15 phút mới tiến

**Đầu vào** cổng đầu phase · [§9.14](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2631-L2736) · [EVENTS](../../gameplay/EVENTS.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3024)

**CF-P08.13** Đã có mưa tự nhiên trước mốc → không buộc đợi hoặc tặng trùng mưa hướng dẫn.

**Đối chiếu** [SIM-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3280)

<a id="task-p08-14"></a>

### P08.14 · Tutorial coordinator

Nối tutorial graph mục 8 với mọi action/grant/source fallback

**Đạt khi** Skip hint không skip quyền mở và quà còn hợp lệ

**Đầu vào** P08.01, P08.10, P08.11, P08.12, P08.13 · [§8.20](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2373-L2402) · [ONBOARDING](../../gameplay/ONBOARDING.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3025)

**CF-P08.14** Bỏ hint và hoàn thành sớm một nhánh → quyền mở theo hành động, không softlock.

**Đối chiếu** [§11.8](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3405-L3419)

<a id="task-p08-15"></a>

### P08.15 · Balance harness + walkthrough

Chạy phiên 30 phút đầu không Lucky bonus/mutation/demand thuận lợi và ghi cashflow

**Đạt khi** Có lịch hành động, mua sắm, lượng bán và time từng milestone

**Đầu vào** P08.07, P08.09, P08.14 · [§7.14](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1984-L2035) · [FIRST_30_MINUTES](../../economy/FIRST_30_MINUTES.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3026)

**CF-P08.15** Không có bonus ngoài lượt bắt buộc → ghi giờ thật và cashflow đến Research, giữ quà tutorial, cấm dev grant.

**Đối chiếu** [§11.7](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3380-L3404)

<a id="task-p08-16"></a>

### P08.16 · Fixture các nhánh của phiên đầu

Chạy lại biến thể bỏ xe, giữ Mega, mua sai, bán táo, reload từng mốc

**Đạt khi** Không khóa tiến độ; có chỉ dẫn khôi phục

**Đầu vào** P08.15 · [§8.21](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2403-L2417) · [ONBOARDING](../../gameplay/ONBOARDING.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3027)

**CF-P08.16** Lỡ xe, bán táo và trưng bày Mega → vẫn mở đường tới Research khi tải lại.

**Đối chiếu** [§11.8](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3405-L3419)
