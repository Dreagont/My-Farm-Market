# P10 · Công việc theo §10

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

Mỗi thẻ kế thừa mục tiêu, luồng vào → ra, quy tắc save và UI trong [tổng quan](OVERVIEW.md). Đọc điều kiện đạt cùng [nghiệm thu](ACCEPTANCE.md), [chống làm tắt](../../rules/NO_SHORTCUTS.md) và [chuẩn bằng chứng](../../rules/DEFINITION_OF_DONE.md).

Làm theo thứ tự dưới đây. “Đầu vào” ghi phụ thuộc bổ sung trong phase, luôn cần cổng phase trước. Xác định trường state thay đổi từ hành động và kết quả cần đạt. Với UI, tài liệu hoặc công cụ, chứng minh không tự thay state kinh tế. Lưu cả kết quả chuẩn lẫn phép thử CF. ID §11 là ca liên quan, áp dụng theo phạm vi đã có trong [kế hoạch test](TEST_PLAN.md).

<a id="task-p10-01"></a>

### P10.01 · `src/platform/lifecycle.ts`

Xử lý lifecycle hiện, ẩn và đóng tab; chốt mốc đổi mode đúng một lần

**Đạt khi** Không tính đoạn ẩn ở 100% rồi cộng thêm 70%

**Đầu vào** cổng đầu phase · [§4.8](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L883-L894) · [OFFLINE_SYSTEM](../../architecture/OFFLINE_SYSTEM.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3076)

**CF-P10.01** Phát hide hai lần trước resume → chỉ tính một đoạn vắng.

**Đối chiếu** [OFF-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3342)

<a id="task-p10-02"></a>

### P10.02 · `src/sim/offline/`

Tách đồng hồ thực và đồng hồ sản xuất; áp hiệu suất 70–90% một lần cho toàn chuỗi

**Đạt khi** Không nhân 70% thêm lần nữa ở mỗi máy

**Đầu vào** P10.01 · [§3.3](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L535-L563) · [SIMULATION](../../architecture/SIMULATION.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3077)

**CF-P10.02** So F30 ở 70% và 90% trong 8 giờ → đúng 5h36 và 7h12 work.

**Đối chiếu** [OFF-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3342)

<a id="task-p10-03"></a>

### P10.03 · Offline engine

Chia đoạn tại buff, deadline, event và kỳ thị trường; dùng cùng quy tắc với online

**Đạt khi** Không lấy giá lúc quay lại áp cho cả đêm

**Đầu vào** P10.02 · [§4.10](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L903-L917) · [OFFLINE_SYSTEM](../../architecture/OFFLINE_SYSTEM.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3078)

**CF-P10.03** Buff hết giữa khoảng vắng → sau deadline dùng tốc độ mới, không kéo dài buff.

**Đối chiếu** [OFF-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3343) · [SIM-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3280)

<a id="task-p10-04"></a>

### P10.04 · `advanceTo`

Nhảy theo biến cố, giữ phần dư và xử lý batch với thứ tự ổn định

**Đạt khi** Không lặp theo từng giây hoặc từng món

**Đầu vào** P10.03 · [§3.2](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L513-L534) · [SIMULATION](../../architecture/SIMULATION.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3079)

**CF-P10.04** Chia 24 giờ thành 24 đoạn offline cùng lịch/seed, giữ remainder → cùng state kinh tế.

**Đối chiếu** [SIM-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3279)

<a id="task-p10-05"></a>

### P10.05 · Batch planner

Chỉ dùng đường tính gộp khi đã chứng minh tương đương; còn lại dùng engine chính xác

**Đạt khi** Trace nhỏ khớp engine tham chiếu

**Đầu vào** P10.04 · [§4.11](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L918-L936) · [OFFLINE_SYSTEM](../../architecture/OFFLINE_SYSTEM.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3080)

**CF-P10.05** So batch với engine tham chiếu trước và sau ngưỡng đầy kho → ledger và cursor trùng.

**Đối chiếu** [SIM-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3279)

<a id="task-p10-06"></a>

### P10.06 · Harvest, offline integration

Giữ phân phối và trạng thái RNG; gộp record theo quy tắc giới hạn số object

**Đạt khi** Không âm thầm thay lượt roll hiếm bằng xác suất nhân số vụ

**Đầu vào** P10.04 · [§3.9](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L662-L713) · [SIMULATION](../../architecture/SIMULATION.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3081)

**CF-P10.06** Đổi kích thước chunk → cùng record, protected qty và trạng thái RNG.

**Đối chiếu** [OFF-10](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3351)

<a id="task-p10-07"></a>

### P10.07 · Automation planner

Chỉ chạy công cụ đã sở hữu và bật; dừng đúng ở vụ chín hoặc lựa chọn thủ công

**Đạt khi** Chưa có Harvester thì chỉ có một vụ chín chờ, không tự thu tiếp

**Đầu vào** P10.02 · [§4.9](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L895-L902) · [OFFLINE_SYSTEM](../../architecture/OFFLINE_SYSTEM.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3082)

**CF-P10.07** Có Harvester nhưng tắt so với chưa mua → cùng dừng ở một vụ chín.

**Đối chiếu** [OFF-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3344)

<a id="task-p10-08"></a>

### P10.08 · Block/unblock scheduling

Khi kho đầy, consumer tiếp tục lấy hàng; producer hoạt động lại khi có chỗ

**Đạt khi** Kho đầy không làm đóng băng cả quầy bán

**Đầu vào** P10.04, P10.07 · [§4.10](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L903-L917) · [OFFLINE_SYSTEM](../../architecture/OFFLINE_SYSTEM.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3083)

**CF-P10.08** Đầy kho, Auto Stocker bật và kệ đang bán → consumer giải phóng chỗ, nguồn chạy lại, không chia lặp.

**Đối chiếu** [OFF-04](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3345) · [ALLOC-BLOCK-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3314)

<a id="task-p10-09"></a>

### P10.09 · `src/platform/worker/`

Worker có tiến độ, dừng/tiếp tục và checkpoint theo chunk

**Đạt khi** UI không bị treo; đóng giữa chừng không nhận thưởng lặp

**Đầu vào** P10.04 · [§4.12](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L937-L958) · [OFFLINE_SYSTEM](../../architecture/OFFLINE_SYSTEM.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3084)

**CF-P10.09** Tắt worker sau READY trước COMMITTED → resume từ mốc durable gần nhất.

**Đối chiếu** [OFF-08](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3349)

<a id="task-p10-10"></a>

### P10.10 · Clock reconciliation

Xử lý đồng hồ lùi, nhảy và timestamp không hợp lệ theo mục 4

**Đạt khi** Không hạ watermark hoặc reset kỳ đã nhận quà

**Đầu vào** P10.01 · [§4.8](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L883-L894) · [OFFLINE_SYSTEM](../../architecture/OFFLINE_SYSTEM.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3085)

**CF-P10.10** Lùi đồng hồ một ngày rồi trả lại → không giảm watermark hoặc cấp lại quà.

**Đối chiếu** [OFF-09](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3350)

<a id="task-p10-11"></a>

### P10.11 · Offline Report

Báo cáo trước/sau: tiền ròng, chi phí hạt/thức ăn, sản lượng, RP, chuyến và thời gian bị chặn

**Đạt khi** Tổng khớp state; nút đóng chỉ đánh dấu đã xem

**Đầu vào** P10.07, P10.08 · [§4.13](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L959-L979) · [OFFLINE_SYSTEM](../../architecture/OFFLINE_SYSTEM.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3086)

**CF-P10.11** Thêm chi phí feed trong khoảng vắng → báo net khớp ví, không nhầm gross.

**Đối chiếu** [OFF-07](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3348)

<a id="task-p10-12"></a>

### P10.12 · Feedback, report

Chọn một mẫu vật và hoạt cảnh giao hàng đại diện; giữ lựa chọn còn chờ

**Đạt khi** Không phát 1000 cutscene sau 30 ngày vắng

**Đầu vào** P10.06, P10.11 · [§4.13](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L959-L979) · [OFFLINE_SYSTEM](../../architecture/OFFLINE_SYSTEM.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3087)

**CF-P10.12** Tắt FX sau 30 ngày → còn lựa chọn chờ và record thật, không phát từng chuyến.

**Đối chiếu** [UI-07](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3434)

<a id="task-p10-13"></a>

### P10.13 · Save coordinator

Commit state, watermark và reportId trong cùng transaction

**Đạt khi** Reload ngay sau tính bù không tính lại khoảng vừa xử lý

**Đầu vào** P10.09, P10.11 · [§4.3](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L783-L796) · [SAVE_SYSTEM](../../architecture/SAVE_SYSTEM.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3088)

**CF-P10.13** Abort commit report → không có watermark mới với state cũ hoặc nhân thưởng.

**Đối chiếu** [OFF-07](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3348) · [OFF-08](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3349)

<a id="task-p10-14"></a>

### P10.14 · Offline tests

Fixture 8 giờ, 1 ngày, 7 ngày và 30 ngày; thử đầy, trống, nghẽn và tự lặp đơn

**Đạt khi** Báo cáo ghi kết quả, thời gian xử lý và bộ nhớ đã đo

**Đầu vào** P10.05, P10.06, P10.08, P10.10, P10.13 · [§4.14](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L980-L1001) · [FIXTURES](../../testing/FIXTURES.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3089)

**CF-P10.14** So 30 ngày với 1+7+22 cùng mode → cùng kinh tế, ghi cả thời gian và bộ nhớ.

**Đối chiếu** [OFF-06](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3347)

<a id="task-p10-15"></a>

### P10.15 · Auto-buy budgets

Kiểm tra mốc reset ngân sách tự mua theo giờ lịch và hiệu ứng Research

**Đạt khi** Không reset budget theo từng chunk hoặc từng lần reload

**Đầu vào** P10.07 · [§5.9](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1221-L1246) · [AUTOMATION](../../gameplay/AUTOMATION.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3090)

**CF-P10.15** Tách chunk trước/sau biên giờ → chỉ reset theo kỳ, không theo số lần mở lại.

**Đối chiếu** [OFF-05](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3346)

<a id="task-p10-16"></a>

### P10.16 · Settings, Plan Panel

Giải thích lưu cục bộ trong màn Save và bảng kế hoạch trước khi rời game

**Đạt khi** Người chơi biết cần backup để chuyển máy

**Đầu vào** P10.11 · [§8.18](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2336-L2351) · [SCREEN_SPECIFICATIONS](../../design/SCREEN_SPECIFICATIONS.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3091)

**CF-P10.16** Mở browser khác với profile trống → thấy đường backup/import và giải thích save cục bộ.

**Đối chiếu** [WEB-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3426)
