# P06 · Công việc theo §10

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

Mỗi thẻ kế thừa mục tiêu, luồng vào → ra, quy tắc save và UI trong [tổng quan](OVERVIEW.md). Đọc điều kiện đạt cùng [nghiệm thu](ACCEPTANCE.md), [chống làm tắt](../../rules/NO_SHORTCUTS.md) và [chuẩn bằng chứng](../../rules/DEFINITION_OF_DONE.md).

Làm theo thứ tự dưới đây. “Đầu vào” ghi phụ thuộc bổ sung trong phase, luôn cần cổng phase trước. Xác định trường state thay đổi từ hành động và kết quả cần đạt. Với UI, tài liệu hoặc công cụ, chứng minh không tự thay state kinh tế. Lưu cả kết quả chuẩn lẫn phép thử CF. ID §11 là ca liên quan, áp dụng theo phạm vi đã có trong [kế hoạch test](TEST_PLAN.md).

<a id="task-p06-01"></a>

### P06.01 · `src/content/lucky.ts`, sampler

Cài 7 nhánh Lucky theo bảng basis points và intervals nửa mở

**Đạt khi** Tổng 10000; biên mỗi khoảng có fixture

**Đầu vào** cổng đầu phase · [§6.2](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1296-L1328) · [LUCKY_HARVEST](../../gameplay/LUCKY_HARVEST.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2952)

**CF-P06.01** Ép mẫu ở hai phía mọi ranh giới nửa mở → đúng một nhánh, bảng thật giữ nguyên.

**Đối chiếu** [LUCK-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3295)

<a id="task-p06-02"></a>

### P06.02 · Harvest resolution

Mỗi field cycle một lượt; tutorial Golden thay lượt thường một lần

**Đạt khi** Manual/harvester/reload không tạo lượt khác

**Đầu vào** P06.01 · [§3.9](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L662-L713) · [SIMULATION](../../architecture/SIMULATION.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2953)

**CF-P06.02** Reload sát lần Golden và thu lại → một grant thay roll thường.

**Đối chiếu** [FARM-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3292) · [FARM-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3294)

<a id="task-p06-03"></a>

### P06.03 · `src/sim/specimens/`

Roll size+mutation cho tối đa một candidate, Lucky forced attribute theo quy tắc

**Đạt khi** Không cộng hai sample khi Lucky Golden/Giant

**Đầu vào** P06.02 · [§6.3](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1329-L1361) · [MUTATIONS](../../gameplay/MUTATIONS.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2954)

**CF-P06.03** Ép nhánh Giant cùng mutation → tối đa một candidate.

**Đối chiếu** [FARM-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3293) · [LUCK-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3295)

<a id="task-p06-04"></a>

### P06.04 · Inventory integration

Tách 1 sản phẩm khi tạo sample; normal candidate không cần object riêng

**Đạt khi** Tổng ordinary+sample bằng yield được phép

**Đầu vào** P06.03 · [§6.5](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1398-L1418) · [COLLECTION](../../gameplay/COLLECTION.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2955)

**CF-P06.04** Ép mẫu trên yield 1 → ordinary 0, sample 1.

**Đối chiếu** [INV-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3286)

<a id="task-p06-05"></a>

### P06.05 · Lucky effects

Extra 25% min 1, DoubleMoney gắn mẫu một lần, Lucky/SecretSeed riêng seed inventory

**Đạt khi** Chia lô không làm tăng bonus; bonus không áp export

**Đầu vào** P06.04 · [§6.2](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1296-L1328) · [LUCKY_HARVEST](../../gameplay/LUCKY_HARVEST.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2956)

**CF-P06.05** Tách lô rồi nhập lại → không nhân bonus hay sinh hạt mới.

**Đối chiếu** [FARM-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3293)

<a id="task-p06-06"></a>

### P06.06 · Collection commands

Auto-protect Giant+ và mutation policy; Lock/Unlock/Display/Sell confirmation

**Đạt khi** Tất cả auto consumer loại mẫu khóa

**Đầu vào** P06.04 · [§6.5](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1398-L1418) · [COLLECTION](../../gameplay/COLLECTION.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2957)

**CF-P06.06** Khóa mẫu duy nhất và chạy mọi consumer → không nguồn tự động nào lấy được.

**Đối chiếu** [INV-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3287)

<a id="task-p06-07"></a>

### P06.07 · CollectionPanel

CollectionIndex, filter, mới, weight record, provenance và so sánh

**Đạt khi** Display giữ reference, không clone item

**Đầu vào** P06.06 · [§6.5](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1398-L1418) · [COLLECTION](../../gameplay/COLLECTION.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2958)

**CF-P06.07** Đổi mẫu trưng bày → không clone bản cũ và không mất kỷ lục.

**Đối chiếu** [INV-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3287)

<a id="task-p06-08"></a>

### P06.08 · Specimen storage

Compaction mẫu theo loại/record đúng mục 3–4; không hàng triệu objects

**Đạt khi** Không xóa record hay mẫu explicit lock để giảm size

**Đầu vào** P06.07 · [§3.10](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L714-L727) · [COLLECTION](../../gameplay/COLLECTION.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2959)

**CF-P06.08** Gộp pile lớn có record và lock riêng → giữ cả hai cùng tổng qty.

**Đối chiếu** [OFF-10](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3351)

<a id="task-p06-09"></a>

### P06.09 · `src/sim/shops/truck.ts`

Mystery Truck mỗi 5 phút/90 s, 3 offers, visible price/stock/purchase counter

**Đạt khi** Cùng kỳ reload ra đúng hàng và số đã mua

**Đầu vào** cổng đầu phase · [§6.8](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1468-L1483) · [EVENTS](../../gameplay/EVENTS.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2960)

**CF-P06.09** Reload giữa kỳ sau mua → giữ nguyên ba offer và stock đã trừ.

**Đối chiếu** [CMD-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3282)

<a id="task-p06-10"></a>

### P06.10 · Tutorial grants

Gift apple lần đầu và fallback Seed Shop cùng grantId

**Đạt khi** Nhận trên xe rồi shop không nhận lại

**Đầu vào** P06.09 · [§6.8](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1468-L1483) · [EVENTS](../../gameplay/EVENTS.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2961)

**CF-P06.10** Nhận táo tại shop rồi thử lại trên xe → chung grant, không phát lần hai.

**Đối chiếu** [CMD-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3281) · [§11.8](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3405-L3419)

<a id="task-p06-11"></a>

### P06.11 · Vehicles/view

Màu/silhouette/icon ba loại xe; xe hàng không cản path

**Đạt khi** Người chơi phân biệt mua đồ, mua hàng và giao hàng đi

**Đầu vào** P06.09 · [§9.8](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2549-L2558) · [GAME_FEEL](../../design/GAME_FEEL.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2962)

**CF-P06.11** Cho xe đỗ sát đường đi → không sửa walkability hoặc nhầm chức năng xe.

**Đối chiếu** [UI-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3429)

<a id="task-p06-12"></a>

### P06.12 · Feedback queue

Lưu sample/roll trước FX, record feedback có ưu tiên

**Đạt khi** Tắt FX không đổi tỷ lệ, báo cáo giữ đồ nổi bật

**Đầu vào** P06.02, P06.06 · [§9.4](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2481-L2497) · [ANIMATION](../../design/ANIMATION.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2963)

**CF-P06.12** Tắt FX trước lúc thu rồi reload → giữ mẫu, record, cursor và thông báo quan trọng.

**Đối chiếu** [LUCK-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3296)
