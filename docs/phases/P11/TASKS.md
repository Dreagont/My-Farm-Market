# P11 · Công việc theo §10

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

Mỗi thẻ kế thừa mục tiêu, luồng vào → ra, quy tắc save và UI trong [tổng quan](OVERVIEW.md). Đọc điều kiện đạt cùng [nghiệm thu](ACCEPTANCE.md), [chống làm tắt](../../rules/NO_SHORTCUTS.md) và [chuẩn bằng chứng](../../rules/DEFINITION_OF_DONE.md).

Làm theo thứ tự dưới đây. “Đầu vào” ghi phụ thuộc bổ sung trong phase, luôn cần cổng phase trước. Xác định trường state thay đổi từ hành động và kết quả cần đạt. Với UI, tài liệu hoặc công cụ, chứng minh không tự thay state kinh tế. Lưu cả kết quả chuẩn lẫn phép thử CF. ID §11 là ca liên quan, áp dụng theo phạm vi đã có trong [kế hoạch test](TEST_PLAN.md).

<a id="task-p11-01"></a>

### P11.01 · Land, building, view

Mở ô 25–36 và kiểm tra bố cục, vùng đi khi kín farm

**Đạt khi** Nhân vật vẫn di chuyển và tương tác với mọi công trình

**Đầu vào** cổng đầu phase · [§8.2](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2075-L2093) · [WORLD_DESIGN](../../design/WORLD_DESIGN.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3109)

**CF-P11.01** Lấp 36 ô rồi đổi bố trí → vẫn tương tác được mọi công trình.

**Đối chiếu** [UI-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3429)

<a id="task-p11-02"></a>

### P11.02 · Store content, art

Tier 7–9 có ngoại hình nhiều tầng nhưng giữ một ô chức năng

**Đạt khi** Nâng tier không làm mất hàng, sức chứa hoặc cấu hình thanh toán

**Đầu vào** P11.01 · [§5.5](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1123-L1145) · [RETAIL](../../gameplay/RETAIL.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3110)

**CF-P11.02** Nâng tuần tự 6→7→8→9 khi đất kín → quầy không lấn ô, còn hàng và chính sách.

**Đối chiếu** [BUILD-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3291)

<a id="task-p11-03"></a>

### P11.03 · Crops, unlocks, Collection

Thêm Sunflower King và Galaxy Fruit để đủ 17 giống

**Đạt khi** Có đường mở không bắt buộc trúng RNG hiếm

**Đầu vào** cổng đầu phase · [§5.3](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1067-L1101) · [CONTENT_CATALOG](../../economy/CONTENT_CATALOG.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3111)

**CF-P11.03** Không trúng hạt hiếm → vẫn mở được hai giống cuối bằng điều kiện chuẩn. So thêm hạn mức §5.4 cho cả 17 giống, từng giống Legendary, Mythic, Secret được chọn có 1 gói.

**Đối chiếu** [§11.6](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3363-L3379)

<a id="task-p11-04"></a>

### P11.04 · Mutation config, view

Thêm Angelic, Celestial và Galaxy để đủ 9 mutation; định nghĩa nguồn, trọng số, hiệu ứng và bảo vệ

**Đạt khi** Điều kiện mở kiểm được bằng seed ép kết quả và Collection

**Đầu vào** P11.03 · [§6.4](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1362-L1397) · [MUTATIONS](../../gameplay/MUTATIONS.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3112)

**CF-P11.04** Ép ba kết quả muộn tại biên nguồn thích hợp → đúng protection và Collection.

**Đối chiếu** [LUCK-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3295) · [INV-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3287)

<a id="task-p11-05"></a>

### P11.05 · Recipe config, supply graph

Thêm mứt, kem và pizza; khai báo cây công thức và loại trái cây cụ thể cho kem

**Đạt khi** Không dùng lại nguyên liệu đã tiêu; loại trái cây của mẻ kem được chốt

**Đầu vào** P11.03 · [§5.8](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1199-L1220) · [PROCESSING](../../gameplay/PROCESSING.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3113)

**CF-P11.05** Đổi trái cây sẵn có giữa mẻ kem → output không đổi theo kho mới.

**Đối chiếu** [MACH-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3301)

<a id="task-p11-06"></a>

### P11.06 · Animal content

Thêm cừu, vịt, dê cùng sản phẩm; thêm biến thể Golden Hen nếu catalog quy định

**Đạt khi** Không tự thay sữa bò bằng sữa dê khi recipe chưa cho phép

**Đầu vào** cổng đầu phase · [§5.7](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1175-L1198) · [ANIMALS](../../gameplay/ANIMALS.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3114)

**CF-P11.06** Chỉ có sữa dê với recipe yêu cầu sữa bò → không tự thay SKU.

**Đối chiếu** [INV-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3286)

<a id="task-p11-07"></a>

### P11.07 · Automation module, UI

Bộ lọc Drone và preset Farm Manager; revalidate các command khi áp dụng

**Đạt khi** Có preview tác động; không lấy đồ khóa hoặc tăng quota đơn đang chạy

**Đầu vào** P11.01, P11.05 · [§5.9](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1221-L1246) · [AUTOMATION](../../gameplay/AUTOMATION.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3115)

**CF-P11.07** Áp preset cũ khi có đơn mới và mẫu khóa → revalidate, không tiêu khóa hoặc đổi quota.

**Đối chiếu** [INV-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3287) · [EXP-06](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3319)

<a id="task-p11-08"></a>

### P11.08 · Export content, view

Mở tuyến 4–10 và các phương tiện/cảnh giao dùng chung bến

**Đạt khi** Mỗi tuyến có yêu cầu 5 chuyến và đơn mốc thật; vẫn quay lại tuyến cũ được

**Đầu vào** P11.03, P11.05, P11.06 · [§7.2](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1619-L1645) · [EXPORT](../../gameplay/EXPORT.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3116)

**CF-P11.08** Đủ 5 chuyến nhưng chưa xong đơn mốc → không mở tắt tuyến kế.

**Đối chiếu** [EXP-14](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3327)

<a id="task-p11-09"></a>

### P11.09 · Galaxy progression

Galaxy I trở đi tăng quota ×1,25; RP và huy hiệu theo công thức

**Đạt khi** Tăng bậc không tràn số; mọi quota được snapshot khi nhận

**Đầu vào** P11.08 · [§7.12](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1936-L1948) · [PROGRESSION](../../gameplay/PROGRESSION.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3117)

**CF-P11.09** Tăng bậc Galaxy nhiều lần rồi về tuyến cũ → vẫn chơi được, quota cũ giữ.

**Đối chiếu** [EXP-15](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3328)

<a id="task-p11-10"></a>

### P11.10 · Mastery config

Mastery có mốc 1000/2500/5000 và phần thưởng sau đó

**Đạt khi** Skin và quyền tiếp cận không âm thầm biến thành bảo đảm đồ hiếm

**Đầu vào** P11.03 · [§7.10](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1842-L1892) · [PROGRESSION](../../gameplay/PROGRESSION.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3118)

**CF-P11.10** Mở skin ở ngưỡng mastery → không ép roll hiếm cho vụ sau.

**Đối chiếu** [PROG-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3307)

<a id="task-p11-11"></a>

### P11.11 · Rank math

Divine Farmer từ 10²⁴; doanh thu tăng ×1000 thì thêm một bậc

**Đạt khi** So sánh 10²⁴ + 1 vẫn chính xác

**Đầu vào** cổng đầu phase · [§7.10](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1842-L1892) · [PROGRESSION](../../gameplay/PROGRESSION.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3119)

**CF-P11.11** So 10²⁴−1 với 10²⁴ và ×1000 → đúng ranh giới bậc.

**Đối chiếu** [PROG-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3306) · [NUM-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3283)

<a id="task-p11-12"></a>

### P11.12 · Format, UI, upgrade math

Hiển thị số lớn ngắn gọn với tooltip đầy đủ; Buy Max dùng tìm kiếm hiệu quả

**Đạt khi** UI phản hồi nhanh; giao dịch vẫn giữ số nguyên chính xác

**Đầu vào** P11.11 · [§8.7](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2168-L2177) · [UI_DESIGN_SYSTEM](../../design/UI_DESIGN_SYSTEM.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3120)

**CF-P11.12** Hai ví rút gọn giống nhau lệch 1 → tooltip và giao dịch vẫn phân biệt.

**Đối chiếu** [NUM-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3284) · [UI-05](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3432)

<a id="task-p11-13"></a>

### P11.13 · Farm Manager Panel

Preset farm kín đất cho chuyên canh, chế biến và phối hợp tuyến

**Đạt khi** Ít nhất 3 cấu hình có ưu và nhược điểm đọc được

**Đầu vào** P11.07, P11.08 · [§8.17](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2323-L2335) · [SCREEN_SPECIFICATIONS](../../design/SCREEN_SPECIFICATIONS.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3121)

**CF-P11.13** Đổi giữa ba preset với cùng input → thấy đánh đổi rate và nơi nghẽn.

**Đối chiếu** [UI-08](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3435)

<a id="task-p11-14"></a>

### P11.14 · Save, content loader

Migration nội dung mới giữ ID và version của bảng; không tự xóa ID chưa nhận diện

**Đạt khi** Save P10 lên P11 giữ nguyên đơn, mẫu và mẻ đang xử lý

**Đầu vào** P11.04, P11.05, P11.06, P11.07, P11.09 · [§4.7](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L862-L882) · [SAVE_SYSTEM](../../architecture/SAVE_SYSTEM.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3122)

**CF-P11.14** Gặp ID lạ trong save P10 → giữ bản gốc, không xóa đơn hoặc mẻ.

**Đối chiếu** [SAVE-06](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3357)

<a id="task-p11-15"></a>

### P11.15 · Numeric, performance checks

Fixture level 1000/5000, quantity 10²¹ và 30 ngày offline

**Đạt khi** Số object không tăng theo lượng hàng

**Đầu vào** P11.09, P11.10, P11.12, P11.14 · [§9.6](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2509-L2524) · [VFX](../../design/VFX.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3123)

**CF-P11.15** Tăng qty 1.000→10²¹ cùng bố cục → số sprite không tăng theo qty.

**Đối chiếu** [OFF-10](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3351) · [VIEW-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3438)
