# P04 · Công việc theo §10

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

Mỗi thẻ kế thừa mục tiêu, luồng vào → ra, quy tắc save và UI trong [tổng quan](OVERVIEW.md). Đọc điều kiện đạt cùng [nghiệm thu](ACCEPTANCE.md), [chống làm tắt](../../rules/NO_SHORTCUTS.md) và [chuẩn bằng chứng](../../rules/DEFINITION_OF_DONE.md).

Làm theo thứ tự dưới đây. “Đầu vào” ghi phụ thuộc bổ sung trong phase, luôn cần cổng phase trước. Xác định trường state thay đổi từ hành động và kết quả cần đạt. Với UI, tài liệu hoặc công cụ, chứng minh không tự thay state kinh tế. Lưu cả kết quả chuẩn lẫn phép thử CF. ID §11 là ca liên quan, áp dụng theo phạm vi đã có trong [kế hoạch test](TEST_PLAN.md).

<a id="task-p04-01"></a>

### P04.01 · `src/sim/building/land.ts`

Cài bảng giá ô 3–36 theo thứ tự mua, lưới 6 × 6 và adjacency 4 cạnh

**Đạt khi** Ô chéo không mua được, giá không phụ thuộc tọa độ

**Đầu vào** cổng đầu phase · [§5.2](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1030-L1066) · [BUILDING](../../gameplay/BUILDING.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2896)

**CF-P04.01** Mua ô thứ ba ở tọa độ cạnh khác → cùng giá 250, ô chéo bị chặn.

**Đối chiếu** [§11.6](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3363-L3379)

<a id="task-p04-02"></a>

### P04.02 · Build panel/`PurchasePlot`

Preview ô/giá/số dư, command mua atomic

**Đạt khi** Double-click chỉ mua một lần, không âm tiền

**Đầu vào** P04.01 · [§8.12](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2238-L2253) · [SCREEN_SPECIFICATIONS](../../design/SCREEN_SPECIFICATIONS.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2897)

**CF-P04.02** Giảm ví sau preview và double-click → không mua theo ví cũ.

**Đối chiếu** [CMD-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3282)

<a id="task-p04-03"></a>

### P04.03 · `PlaceBuilding`, `MoveBuilding`, `PackBuilding`, `PlaceStoredBuilding`

Đặt field/orchard và footprint chung; di chuyển, cất và đặt lại giữ ID/level

**Đạt khi** Mẻ/vụ không reset khi dời; cất chỉ khi nguồn đã trống/ngừng, đặt lại không hoàn tiền hoặc tạo bản sao

**Đầu vào** P04.02 · [§6.13](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1589-L1603) · [BUILDING](../../gameplay/BUILDING.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2898)

**CF-P04.03** Dời ruộng đang lớn rồi thử cất → giữ vụ khi dời, chặn cất.

**Đối chiếu** [BUILD-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3289) · [BUILD-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3291)

<a id="task-p04-04"></a>

### P04.04 · Placement validator

Hủy placement không mất tiền; cấm chồng, ngoài đất, chặn điểm đứng

**Đạt khi** Mọi lỗi có overlay vị trí và lý do

**Đầu vào** P04.03 · [§8.2](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2075-L2093) · [WORLD_DESIGN](../../design/WORLD_DESIGN.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2899)

**CF-P04.04** Chắn điểm tiếp cận cuối rồi Cancel → không mất phí hay kẹt nhân vật.

**Đối chiếu** [BUILD-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3289)

<a id="task-p04-05"></a>

### P04.05 · Retail upgrade module

Tier 2–4 đủ giá/prereq/capacity/rate/silhouette

**Đạt khi** Nâng tier giữ hàng hiện có và cùng ô mặt tiền

**Đầu vào** cổng đầu phase · [§5.5](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1123-L1145) · [RETAIL](../../gameplay/RETAIL.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2900)

**CF-P04.05** Nâng khi kệ đầy → còn đúng số hàng ở chính frontage cũ.

**Đối chiếu** [INV-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3286)

<a id="task-p04-06"></a>

### P04.06 · Crop content, Plant handlers

Thêm dữ liệu apple/wheat và cây lâu năm với yield/cost chính xác; wheat chỉ mở chơi sau `tut.restaurant` ở P07

**Đạt khi** Apple ra lại quả; thay cây có xác nhận mất cây đang trồng; wheat không mở sớm sai điều kiện

**Đầu vào** P04.03 · [§5.3](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1067-L1101) · [CONTENT_CATALOG](../../economy/CONTENT_CATALOG.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2901)

**CF-P04.06** Chưa có tut.restaurant → wheat chưa mở, apple tái vụ không clone cây.

**Đối chiếu** [FARM-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3292)

<a id="task-p04-07"></a>

### P04.07 · `src/sim/shops/`, SeedShopPanel

Seed Shop: 3 nhóm luôn bán/stock theo kỳ/chưa mở; epoch 5 phút

**Đạt khi** Reload không đổi stock/kỳ hoặc phục hồi lượt mua

**Đầu vào** P04.06 · [§5.4](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1102-L1122) · [CONTENT_CATALOG](../../economy/CONTENT_CATALOG.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2902)

**CF-P04.07** Để panel mở xuyên kỳ, thử Max khi còn 1 gói rồi reload → từ chối offer cũ, không hồi stock hoặc tự bù giá chuẩn. Kiểm hai Legendary khi P09 mở.

**Đối chiếu** [CMD-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3282) · [§11.6](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3363-L3379)

<a id="task-p04-08"></a>

### P04.08 · `marketDemand.ts`

Market Demand cùng epoch 5 phút, giá hiện hành và biên lai breakdown

**Đạt khi** Chỉ áp giá khi sale; không cộng vào export tương lai

**Đầu vào** cổng đầu phase · [§6.6](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1419-L1445) · [RETAIL](../../gameplay/RETAIL.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2903)

**CF-P04.08** Đổi kỳ giữa hai sale → receipt cũ giữ giá, món sau theo kỳ mới.

**Đối chiếu** [SHOP-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3298)

<a id="task-p04-09"></a>

### P04.09 · StorePanel

Kệ ưu tiên SKU, tình trạng trống/ít/vừa/đầy, restock theo available

**Đạt khi** Đồ khóa/giữ trước không xuất hiện là hàng rảnh

**Đầu vào** P04.05 · [§8.11](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2224-L2237) · [SCREEN_SPECIFICATIONS](../../design/SCREEN_SPECIFICATIONS.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2904)

**CF-P04.09** Chỉ còn hàng reserved → restock không rút nguyên liệu.

**Đối chiếu** [INV-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3287)

<a id="task-p04-10"></a>

### P04.10 · Inventory selectors

Warehouse capacity 400 và đường nâng; phân actual/used/free/blocked

**Đạt khi** Đầy kho giữ sản phẩm tại nguồn đúng quy tắc

**Đầu vào** cổng đầu phase · [§5.6](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1146-L1174) · [INVENTORY](../../gameplay/INVENTORY.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2905)

**CF-P04.10** Kho 400/400 rồi giải phóng chỗ → giữ và nhận output đúng một lần.

**Đối chiếu** [INV-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3288)

<a id="task-p04-11"></a>

### P04.11 · Objective selector

Chỉ báo đất/nâng cấp tiếp theo theo khả năng thật

**Đạt khi** Không gợi ý mua bằng tiền đang giữ cho giao dịch khác

**Đầu vào** P04.02, P04.05 · [§8.8](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2178-L2192) · [SCREEN_SPECIFICATIONS](../../design/SCREEN_SPECIFICATIONS.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2906)

**CF-P04.11** Trừ tiền khả dụng bằng giao dịch khác → gợi ý mua cập nhật ngay.

**Đối chiếu** [UI-08](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3435)

<a id="task-p04-12"></a>

### P04.12 · Migrations

Save migration nếu schema mở rộng, fixture từ P03

**Đạt khi** Save cũ giữ đúng hàng/quầy/đất

**Đầu vào** P04.03, P04.05, P04.07, P04.10 · [§4.7](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L862-L882) · [SAVE_SYSTEM](../../architecture/SAVE_SYSTEM.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2907)

**CF-P04.12** Mở lại fixture P03 với kệ dở → giữ ownership, tier và đất.

**Đối chiếu** [SAVE-06](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3357)
