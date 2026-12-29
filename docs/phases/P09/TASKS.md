# P09 · Công việc theo §10

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

Mỗi thẻ kế thừa mục tiêu, luồng vào → ra, quy tắc save và UI trong [tổng quan](OVERVIEW.md). Đọc điều kiện đạt cùng [nghiệm thu](ACCEPTANCE.md), [chống làm tắt](../../rules/NO_SHORTCUTS.md) và [chuẩn bằng chứng](../../rules/DEFINITION_OF_DONE.md).

Làm theo thứ tự dưới đây. “Đầu vào” ghi phụ thuộc bổ sung trong phase, luôn cần cổng phase trước. Xác định trường state thay đổi từ hành động và kết quả cần đạt. Với UI, tài liệu hoặc công cụ, chứng minh không tự thay state kinh tế. Lưu cả kết quả chuẩn lẫn phép thử CF. ID §11 là ca liên quan, áp dụng theo phạm vi đã có trong [kế hoạch test](TEST_PLAN.md).

<a id="task-p09-01"></a>

### P09.01 · Content registries

Đưa 15 giống đầu vào shop, unlock, Collection và bộ hình; hoàn thiện 6 size và 6 mutation đầu

**Đạt khi** Mỗi giống có nguồn, đầu ra, công dụng và sprite hợp lệ

**Đầu vào** cổng đầu phase · [§5.3](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1067-L1101) · [CONTENT_CATALOG](../../economy/CONTENT_CATALOG.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3045)

**CF-P09.01** Gỡ nguồn mở của một giống → validator báo đích không thể tới dù sprite đủ. Khi cả hai Legendary có ưu đãi, mua thanh long rồi reload → thanh long còn 0, khế sao còn 1. Xem §5.4.

**Đối chiếu** [§11.6](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3363-L3379)

<a id="task-p09-02"></a>

### P09.02 · Store, land, unlocks

Mở tier 5–6 và đất tới ô 24; kiểm tra điều kiện mở không tạo vòng phụ thuộc

**Đạt khi** Không có giống yêu cầu tuyến chỉ mở được bằng chính giống đó

**Đầu vào** P09.01 · [§5.5](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1123-L1145) · [RETAIL](../../gameplay/RETAIL.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3046)

**CF-P09.02** Tạo điều kiện mở tự phụ thuộc → phát hiện vòng, không cấp free để vượt.

**Đối chiếu** [§11.6](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3363-L3379) · [BUILD-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3290)

<a id="task-p09-03"></a>

### P09.03 · Upgrade math

Cài Field Level đúng các điểm neo 1/10/25/50/100/250/500/1000

**Đạt khi** Sản lượng tại từng mốc chính xác và tăng đơn điệu giữa các mốc

**Đầu vào** cổng đầu phase · [§7.8](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1770-L1816) · [ECONOMY_FORMULAS](../../economy/ECONOMY_FORMULAS.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3047)

**CF-P09.03** Đo ở hai phía điểm neo 250 → không tụt yield hay sai giá trị mốc.

**Đối chiếu** [NUM-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3285)

<a id="task-p09-04"></a>

### P09.04 · `src/core/progressionMath.ts`

Nội suy và tính giá nâng bằng phép tính xác định; sau cấp 1000, nhân đôi sản lượng mỗi 100 cấp

**Đạt khi** Không dùng số thực dấu phẩy động để tính tiền hoặc sản lượng lớn

**Đầu vào** P09.03 · [§7.8](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1770-L1816) · [ECONOMY_FORMULAS](../../economy/ECONOMY_FORMULAS.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3048)

**CF-P09.04** So 1.000 và 1.100 cùng modifier → gấp đôi theo công thức số nguyên.

**Đối chiếu** [NUM-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3285)

<a id="task-p09-05"></a>

### P09.05 · Factory upgrades

Factory Level tăng số mẻ song song và trả đủ nguyên liệu cho từng mẻ

**Đạt khi** Tăng công suất không tạo mẻ miễn phí

**Đầu vào** cổng đầu phase · [§7.8](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1770-L1816) · [ECONOMY_FORMULAS](../../economy/ECONOMY_FORMULAS.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3049)

**CF-P09.05** Tăng batch mà chỉ còn đủ một mẻ → không có mẻ miễn phí.

**Đối chiếu** [MACH-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3302)

<a id="task-p09-06"></a>

### P09.06 · Commerce upgrades

Store Level có chỉ số riêng cho nhu cầu, giỏ hàng, thanh toán, sức chứa, giá trị và tiếp thị

**Đạt khi** Tốc độ bán chịu giới hạn của công đoạn chậm nhất; không cộng sai các tỷ lệ

**Đầu vào** cổng đầu phase · [§7.9](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1817-L1841) · [ECONOMY_FORMULAS](../../economy/ECONOMY_FORMULAS.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3050)

**CF-P09.06** Chỉ tăng demand khi checkout nghẽn → bán không vượt trần checkout.

**Đối chiếu** [SHOP-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3299)

<a id="task-p09-07"></a>

### P09.07 · Upgrade Panel, bulk quote

Mua 1/10/100/Max; xem tổng giá, thay đổi chỉ số và thời gian hoàn vốn

**Đạt khi** Giá mua nhiều bằng tổng mua lẻ; Max không làm âm ví

**Đầu vào** P09.04, P09.05, P09.06 · [§7.8](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1770-L1816) · [ECONOMY_FORMULAS](../../economy/ECONOMY_FORMULAS.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3051)

**CF-P09.07** Đặt ví thiếu 1 để mua 100 → Max và mua từng cấp cho cùng số dư.

**Đối chiếu** [NUM-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3284)

<a id="task-p09-08"></a>

### P09.08 · Mastery module

Crop Mastery nhận XP từ vụ thu hợp lệ; cài mốc lợi ích và skin

**Đạt khi** Chuyển hàng không tăng mastery; tiến trình chính không yêu cầu trúng RNG

**Đầu vào** P09.01 · [§7.10](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1842-L1892) · [PROGRESSION](../../gameplay/PROGRESSION.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3052)

**CF-P09.08** Chuyển lô qua ba kho và bán → mastery không tăng ngoài lần thu.

**Đối chiếu** [PROG-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3307)

<a id="task-p09-09"></a>

### P09.09 · Rank module

Farm Rank dùng doanh thu thực, loại quà và hoàn tiền

**Đạt khi** Chi tiêu không giảm rank; hủy đơn không tăng rank

**Đầu vào** cổng đầu phase · [§7.10](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1842-L1892) · [PROGRESSION](../../gameplay/PROGRESSION.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3053)

**CF-P09.09** Hoàn hàng, nhận quà rồi chi tiền → rank không đổi do ba thao tác.

**Đối chiếu** [PROG-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3306)

<a id="task-p09-10"></a>

### P09.10 · Export generator

Hoàn thiện tuyến 1–3, Express/Standard/Bulk và năng suất tham chiếu theo tuyến

**Đạt khi** Chỉ tiêu không chạy theo số dư hoặc lập tức triệt tiêu lợi ích nâng cấp

**Đầu vào** P09.01, P09.02 · [§7.3](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1646-L1692) · [EXPORT](../../gameplay/EXPORT.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3054)

**CF-P09.10** Tăng ví và năng suất sau nhận, đủ 5 chuyến thiếu mốc → quota giữ, tuyến kế khóa.

**Đối chiếu** [EXP-06](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3319) · [EXP-14](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3327)

<a id="task-p09-11"></a>

### P09.11 · Supply graph

Tính ETA đơn nhiều SKU có chung nguyên liệu; luôn có một offer cơ bản khả thi

**Đạt khi** Táo và nước táo không cùng sử dụng hai lần toàn bộ sản lượng táo

**Đầu vào** P09.10 · [§7.6](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1735-L1752) · [EXPORT](../../gameplay/EXPORT.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3055)

**CF-P09.11** Tắt orchard phụ khi cần táo và nước → không đếm hai lần nguồn chung.

**Đối chiếu** [EXP-07](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3320) · [EXP-12](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3325)

<a id="task-p09-12"></a>

### P09.12 · Export automation

Mở Auto Dispatch sau 3 chuyến; queue tối đa 3 đơn hoặc lặp một mẫu đã hoàn thành

**Đạt khi** Mỗi vòng có ID mới; không tự đổi tuyến hoặc nhận đơn event

**Đầu vào** P09.10, P09.11 · [§7.7](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1753-L1769) · [EXPORT](../../gameplay/EXPORT.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3056)

**CF-P09.12** Đủ hàng sau 30 giây work khi lặp Express → không giao trước mốc 60 giây.

**Đối chiếu** [EXP-10](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3323) · [EXP-11](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3324) · [EXP-13](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3326)

<a id="task-p09-13"></a>

### P09.13 · Research config, module

Hoàn thiện 3 nhánh Research với giá, hiệu ứng, trần và preset

**Đạt khi** Thưởng +5% cùng nhánh cộng dồn; offline tối đa 90%; duration không về 0

**Đầu vào** cổng đầu phase · [§7.11](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1893-L1935) · [RESEARCH](../../gameplay/RESEARCH.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3057)

**CF-P09.13** Mua tiếp ở trần offline → không vượt 90% hay làm chu kỳ 0.

**Đối chiếu** [RES-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3330)

<a id="task-p09-14"></a>

### P09.14 · Unlock consistency

Loại điều kiện mở trùng: Stocker và Dispatch cơ bản không phải mua lại bằng RP

**Đạt khi** Research mở chính sách và cải tiến đúng mục 7

**Đầu vào** P09.12, P09.13 · [§7.11](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1893-L1935) · [RESEARCH](../../gameplay/RESEARCH.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3058)

**CF-P09.14** Đủ 3 chuyến, chưa mua research → dùng được Dispatch cơ bản.

**Đối chiếu** [RES-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3331)

<a id="task-p09-15"></a>

### P09.15 · Management UI

Bảng kế hoạch trước khi rời game và phân tích điểm nghẽn sản xuất, bán lẻ, xuất khẩu

**Đạt khi** Gợi ý dựa trên số liệu mà người chơi có thể xem lại

**Đầu vào** P09.06, P09.11, P09.12 · [§8.17](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2323-L2335) · [SCREEN_SPECIFICATIONS](../../design/SCREEN_SPECIFICATIONS.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3059)

**CF-P09.15** Đổi chia xuất 0→100% → kế hoạch chỉ rõ thiếu hàng bán nếu có.

**Đối chiếu** [UI-08](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3435)

<a id="task-p09-16"></a>

### P09.16 · Tests, balance harness

Fixture giữa game, số lớn và replay snapshot

**Đạt khi** Sản xuất 120/phút, xuất 30, bán 60 thì tồn tăng 30/phút; còn 300 chỗ thì đầy sau 10 phút

**Đầu vào** P09.07, P09.08, P09.09, P09.14, P09.15 · [§7.9](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1817-L1841) · [ECONOMY_FORMULAS](../../economy/ECONOMY_FORMULAS.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3060)

**CF-P09.16** Giữ rate 120/30/60, giảm chỗ trống từ 300 xuống 150 → ETA đầy từ 10 xuống 5 phút.

**Đối chiếu** [NUM-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3283) · [INV-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3286)
