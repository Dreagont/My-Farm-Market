# P12 · Công việc theo §10

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

Mỗi thẻ kế thừa mục tiêu, luồng vào → ra, quy tắc save và UI trong [tổng quan](OVERVIEW.md). Đọc điều kiện đạt cùng [nghiệm thu](ACCEPTANCE.md), [chống làm tắt](../../rules/NO_SHORTCUTS.md) và [chuẩn bằng chứng](../../rules/DEFINITION_OF_DONE.md).

Làm theo thứ tự dưới đây. “Đầu vào” ghi phụ thuộc bổ sung trong phase, luôn cần cổng phase trước. Xác định trường state thay đổi từ hành động và kết quả cần đạt. Với UI, tài liệu hoặc công cụ, chứng minh không tự thay state kinh tế. Lưu cả kết quả chuẩn lẫn phép thử CF. ID §11 là ca liên quan, áp dụng theo phạm vi đã có trong [kế hoạch test](TEST_PLAN.md).

<a id="task-p12-01"></a>

### P12.01 · `src/sim/schedules.ts`

Lịch UTC có epoch/version; tách weather/event khỏi hiệu ứng hình ảnh

**Đạt khi** Cùng save và thời điểm cho cùng kỳ

**Đầu vào** cổng đầu phase · [§9.14](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2631-L2736) · [EVENTS](../../gameplay/EVENTS.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3139)

**CF-P12.01** Cùng UTC khác timezone → cùng epoch và entitlement.

**Đối chiếu** [OFF-09](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3350)

<a id="task-p12-02"></a>

### P12.02 · Weather content, service

Lịch weather 12 phút: 9 phút Clear +3 phút profile Rain/Snow/Thunder/Rainbow/Meteor/Aurora/Galaxy Storm theo 9.14

**Đạt khi** Preset hiệu ứng thấp không đổi tăng trưởng hoặc mutation

**Đầu vào** P12.01 · [§9.14](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2631-L2736) · [EVENTS](../../gameplay/EVENTS.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3140)

**CF-P12.02** So phút 9 và phút 12 với FX tắt → đổi weather đúng biên thật.

**Đối chiếu** [LUCK-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3296)

<a id="task-p12-03"></a>

### P12.03 · Harvest, Mega

Nối timeline weather vào kết quả crop và Mega theo quy tắc đã chốt

**Đạt khi** Bản release không có nút chỉnh thời tiết thủ công

**Đầu vào** P12.02 · [§6.4](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1362-L1397) · [MUTATIONS](../../gameplay/MUTATIONS.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3141)

**CF-P12.03** Vụ đi qua biên mưa rồi reload → đúng timeline và chỉ một kết quả mẫu.

**Đối chiếu** [SIM-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3280)

<a id="task-p12-04"></a>

### P12.04 · Event coordinator

Scheduler 15 phút, active 5 phút; luân phiên 4 sự kiện và Bus Visit theo 9.14; xử lý ưu tiên và trùng lịch

**Đạt khi** Rush, truck và VIP không tranh camera hoặc tiêu trùng vật phẩm

**Đầu vào** P12.01 · [§9.14](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2631-L2736) · [EVENTS](../../gameplay/EVENTS.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3142)

**CF-P12.04** A vắng 60 phút → Rush hết, không bù lượt. B trở lại trước khi Rush hết, đi qua mốc phút khi đang chơi → xét một lượt chờ lúc hết bận, phát thì có đủ 90 giây. Ẩn lại trước khi xét phải bỏ lượt. Xem hai nhánh trong INTEGRATION_TESTS.

**Đối chiếu** [VIP-OFF-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3335)

<a id="task-p12-05"></a>

### P12.05 · Retail modifiers

Black Friday checkout ×2, cap multiplier sự kiện ×10 khi trùng Rush; không nhân giá theo 9.14

**Đạt khi** Có thể truy lại từng hệ số giá và tốc độ

**Đầu vào** P12.04 · [§9.14](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2631-L2736) · [EVENTS](../../gameplay/EVENTS.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3143)

**CF-P12.05** Ghép Black Friday với Rush → checkout event tối đa ×10 và giá không nhân.

**Đối chiếu** [EVENT-CAP-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3332)

<a id="task-p12-06"></a>

### P12.06 · Night Market Panel

Night Market tối đa 3 offer/kỳ, snapshot giá ×1,5 quality theo 9.14; kiểm nguồn và xác nhận đồ bảo vệ

**Đạt khi** Không tự bán Collection

**Đầu vào** P12.04 · [§9.14](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2631-L2736) · [EVENTS](../../gameplay/EVENTS.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3144)

**CF-P12.06** Khóa hoặc chuyển mẫu sau snapshot → không bán mẫu thay thế, cần đúng xác nhận.

**Đối chiếu** [NIGHT-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3333)

<a id="task-p12-07"></a>

### P12.07 · Festival module

Harvest Festival snapshot quota 3 phút ×25% baseline, góp tự nguyện; grant 110% base +2 phân, không RP/Rank theo 9.14

**Đạt khi** Chỉ lấy lượng đã xác nhận; hoàn trả và hết hạn có quy tắc rõ

**Đầu vào** P12.04 · [§9.14](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2631-L2736) · [EVENTS](../../gameplay/EVENTS.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3145)

**CF-P12.07** Đổi lượng góp từ thiếu 1 sang đủ trước hạn → hoàn hoặc grant, không cả hai.

**Đối chiếu** [FEST-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3334)

<a id="task-p12-08"></a>

### P12.08 · Export integration

Đơn event dùng deadline thật; hoàn hàng dư vào chờ nhận; hết hạn ưu tiên khi trùng thời điểm

**Đạt khi** Không giao muộn hoặc mất escrow

**Đầu vào** P12.04 · [§7.5](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1707-L1734) · [EXPORT](../../gameplay/EXPORT.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3146)

**CF-P12.08** Hai bản sao cùng state, thử riêng ngay trước và đúng deadline → hết hạn thắng khi trùng, đơn thường vẫn mở.

**Đối chiếu** [EXP-08](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3321)

<a id="task-p12-09"></a>

### P12.09 · Quest module

Tạo đúng 3 daily +3 weekly với target/reward/fallback tại 9.14; snapshot theo unlock, giữ earned entitlement qua kỳ

**Đạt khi** Không yêu cầu xuất khẩu trước khi mở bến

**Đầu vào** P12.01 · [§9.14](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2631-L2736) · [EVENTS](../../gameplay/EVENTS.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3147)

**CF-P12.09** Đủ mục tiêu trước 00:00 UTC 1 ms, claim sau → giữ quyền cũ, chưa mở Export không nhận RP.

**Đối chiếu** [QUEST-ROLL-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3336)

<a id="task-p12-10"></a>

### P12.10 · Records module, UI

Kỷ lục Mega/xuất khẩu tuần độc lập trọn đời; 3 achievement cosmetic và điều kiện đúng 9.14

**Đạt khi** Sang tuần không xóa thành tích trọn đời

**Đầu vào** P12.09 · [§9.14](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2631-L2736) · [EVENTS](../../gameplay/EVENTS.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3148)

**CF-P12.10** Sang tuần sau kỷ lục → chỉ reset bảng tuần, không mất lifetime.

**Đối chiếu** [QUEST-ROLL-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3336)

<a id="task-p12-11"></a>

### P12.11 · Quest claims, save

Claim atomic, watermark kỳ và quy tắc đồng hồ lùi

**Đạt khi** Lùi đồng hồ không nhận lại thưởng

**Đầu vào** P12.09 · [§4.3](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L783-L796) · [SAVE_SYSTEM](../../architecture/SAVE_SYSTEM.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3149)

**CF-P12.11** Lùi giờ rồi claim cùng kỳ từ tab khác → không nhân quà.

**Đối chiếu** [OFF-09](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3350) · [CMD-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3281)

<a id="task-p12-12"></a>

### P12.12 · History, UI

Giới hạn log lịch sử, tổng hợp kỳ cũ và hiển thị ngày theo locale

**Đạt khi** Save không tăng vô hạn theo số notification

**Đầu vào** P12.09 · [§9.10](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2576-L2586) · [EVENTS](../../gameplay/EVENTS.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3150)

**CF-P12.12** Tăng lịch sử qua nhiều kỳ → gộp log không xóa earned entitlement.

**Đối chiếu** [QUEST-ROLL-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3336)

<a id="task-p12-13"></a>

### P12.13 · Unlock, shop review

Có đường nhận quà tutorial tại shop khi lỡ xe; hạt cốt lõi luôn có nguồn

**Đạt khi** Nghỉ 7 ngày không khóa một công thức cốt lõi

**Đầu vào** P12.04 · [§8.21](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2403-L2417) · [ONBOARDING](../../gameplay/ONBOARDING.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3151)

**CF-P12.13** Vắng 7 ngày, bỏ qua xe → nhận táo ở shop đúng một lần, còn nguồn hạt cơ bản.

**Đối chiếu** [§11.8](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3405-L3419)
