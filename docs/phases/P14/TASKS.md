# P14 · Công việc theo §10

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

Mỗi thẻ kế thừa mục tiêu, luồng vào → ra, quy tắc save và UI trong [tổng quan](OVERVIEW.md). Đọc điều kiện đạt cùng [nghiệm thu](ACCEPTANCE.md), [chống làm tắt](../../rules/NO_SHORTCUTS.md) và [chuẩn bằng chứng](../../rules/DEFINITION_OF_DONE.md).

Làm theo thứ tự dưới đây. “Đầu vào” ghi phụ thuộc bổ sung trong phase, luôn cần cổng phase trước. Xác định trường state thay đổi từ hành động và kết quả cần đạt. Với UI, tài liệu hoặc công cụ, chứng minh không tự thay state kinh tế. Lưu cả kết quả chuẩn lẫn phép thử CF. ID §11 là ca liên quan, áp dụng theo phạm vi đã có trong [kế hoạch test](TEST_PLAN.md).

<a id="task-p14-01"></a>

### P14.01 · `docs/release-qa.md`

Chạy ma trận mục 11; phân loại blocker/major/minor

**Đạt khi** Mỗi ca có build, môi trường, kết quả và bằng chứng

**Đầu vào** cổng đầu phase · [§11.1](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3240-L3252) · [QUALITY_STANDARDS](../../rules/QUALITY_STANDARDS.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3194)

**CF-P14.01** Bỏ một ca chặn release khỏi biên bản → không thể kết luận sẵn sàng.

**Đối chiếu** [§11.13](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3489-L3502)

<a id="task-p14-02"></a>

### P14.02 · Playtest report

Chạy 30 phút đầu chuẩn và các biến thể; thử với người mới thật nếu có

**Đạt khi** Không gọi bot hoặc headless là người chơi mới

**Đầu vào** cổng đầu phase · [§11.7](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3380-L3404) · [FIRST_30_MINUTES](../../economy/FIRST_30_MINUTES.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3195)

**CF-P14.02** Bỏ xe và giữ Mega trong đường không may → đo tới Research bằng UI và ghi chỗ kẹt.

**Đối chiếu** [§11.8](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3405-L3419)

<a id="task-p14-03"></a>

### P14.03 · Balance harness, report

Đo các mốc 20 phút–4 giờ, 4–30 giờ và sau 30 giờ với nhiều chiến lược farm

**Đạt khi** Dòng tiền, thời gian hoàn vốn và ETA đủ để giải thích thay đổi

**Đầu vào** cổng đầu phase · [§12.6](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3676-L3685) · [BALANCE](../../economy/BALANCE.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3196)

**CF-P14.03** Đổi chiến lược đầu tư ở cùng seed → ghi dòng tiền và ETA cho từng mốc, phân biệt người và bot.

**Đối chiếu** [§11.7](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3380-L3404)

<a id="task-p14-04"></a>

### P14.04 · Economic fixtures

Rà tiền tệ, lạm phát và progression dài hạn; thử Buy Max ở cấp cao

**Đạt khi** Không có vòng lợi nhuận vô hạn từ mua, bán lại hoặc hoàn tiền

**Đầu vào** P14.03 · [§7.8](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1770-L1816) · [ECONOMY_FORMULAS](../../economy/ECONOMY_FORMULAS.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3197)

**CF-P14.04** Mua Max rồi hoàn/hủy luân phiên → không tạo lợi nhuận rỗng hoặc tăng Rank.

**Đối chiếu** [NUM-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3284) · [PROG-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3306)

<a id="task-p14-05"></a>

### P14.05 · Browser, device QA

Kiểm tra Chromium/Firefox/WebKit và các thiết bị thật có sẵn

**Đạt khi** Môi trường chưa đo được ghi rõ

**Đầu vào** cổng đầu phase · [§11.10](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3442-L3456) · [VISUAL_QA](../../testing/VISUAL_QA.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3198)

**CF-P14.05** Cùng save và viewport trên ba engine → ghi sai khác, tách thiết bị thật.

**Đối chiếu** [WEB-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3425) · [UI-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3428)

<a id="task-p14-06"></a>

### P14.06 · Performance report

Mục tiêu frame time p95: desktop 16,7 ms, mobile 33,3 ms; theo dõi bộ nhớ 30 phút

**Đạt khi** Ghi preset, viewport, thiết bị, kịch bản; không ghi FPS ước đoán

**Đầu vào** P14.05 · [§11.11](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3457-L3469) · [PERFORMANCE](../../testing/PERFORMANCE.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3199)

**CF-P14.06** So cảnh nhẹ và nặng trên cùng preset → lưu mẫu p95 và diễn biến bộ nhớ 30 phút.

**Đối chiếu** [VIEW-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3438)

<a id="task-p14-07"></a>

### P14.07 · Performance, offline report

Farm kín, Rush, mưa, nhiều máy đồng thời và 30 ngày offline

**Đạt khi** Đo thời gian xử lý, bộ nhớ, độ phản hồi UI và tính đúng đắn

**Đầu vào** P14.06 · [§11.11](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3457-L3469) · [PERFORMANCE](../../testing/PERFORMANCE.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3200)

**CF-P14.07** Thêm Rush và mưa vào farm kín → đo lại chi phí, không gỡ nội dung.

**Đối chiếu** [OFF-06](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3347) · [VIEW-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3438)

<a id="task-p14-08"></a>

### P14.08 · Save compatibility suite

Migration từ mọi schema đã phát hành; thử save mới hơn app và save sai

**Đạt khi** Save hợp lệ không tự reset; có đường phục hồi

**Đầu vào** cổng đầu phase · [§4.7](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L862-L882) · [SAVE_SYSTEM](../../architecture/SAVE_SYSTEM.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3201)

**CF-P14.08** Thử từng schema đã phát hành và schema tương lai → không reset hay ghi đè save lạ.

**Đối chiếu** [SAVE-05](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3356) · [SAVE-06](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3357)

<a id="task-p14-09"></a>

### P14.09 · Recovery QA

Thử quota, transaction abort, mất WebGL context, lỗi asset, hai tab và đóng giữa commit

**Đạt khi** Không mất hàng, nhân RP hoặc kẹt màn trắng không có lối ra

**Đầu vào** P14.08 · [§4.4](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L797-L811) · [SAVE_SYSTEM](../../architecture/SAVE_SYSTEM.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3202)

**CF-P14.09** Ngắt giữa commit khi mất writer → không nhân tiền, có lối phục hồi.

**Đối chiếu** [SAVE-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3354) · [SAVE-08](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3359) · [VIEW-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3437)

<a id="task-p14-10"></a>

### P14.10 · `test:content`, walkthrough

Rà đủ các mốc 17/9/6/7/10 + Galaxy và khả năng mở nội dung

**Đạt khi** Mỗi mục có cách mở và sử dụng thực tế, không chỉ có tên trong bảng

**Đầu vào** cổng đầu phase · [§11.6](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3363-L3379) · [TEST_STRATEGY](../../testing/TEST_STRATEGY.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3203)

**CF-P14.10** Xóa nguồn mở SKU trong bản thử → chặn dù vẫn đủ số ID.

**Đối chiếu** [EXP-14](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3327)

<a id="task-p14-11"></a>

### P14.11 · Settings, help

Rà quyền riêng tư, analytics cục bộ, xuất dữ liệu tự chọn và nội dung Settings

**Đạt khi** Không gửi save/telemetry ra mạng khi chưa có tính năng được chấp nhận

**Đầu vào** cổng đầu phase · [§9.11](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2587-L2607) · [PERFORMANCE](../../testing/PERFORMANCE.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3204)

**CF-P14.11** Từ chối xuất dữ liệu rồi xem request mạng → không có save hoặc telemetry tự gửi.

**Đối chiếu** [WEB-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3426)

<a id="task-p14-12"></a>

### P14.12 · Release files, Git

Tạo release candidate, tag, version, changelog, known issues và hướng dẫn backup

**Đạt khi** Version code/content/schema rõ ràng

**Đầu vào** P14.01, P14.02, P14.04, P14.05, P14.07, P14.09, P14.10, P14.11 · [§11.13](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3489-L3502) · [RELEASE_CHECKLIST](../../testing/RELEASE_CHECKLIST.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3205)

**CF-P14.12** Đổi build sau báo cáo → không dùng chứng cứ cũ cho candidate mới khi chưa đối chiếu.

**Đối chiếu** [§12.4](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3622-L3656)

<a id="task-p14-13"></a>

### P14.13 · CI, Pages

Build artifact, deploy main và smoke test HTTPS/base/buildId/save

**Đạt khi** URL thật chạy đúng build; asset không 404

**Đầu vào** P14.12 · [§2.1](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L194-L215) · [SYSTEM_ARCHITECTURE](../../architecture/SYSTEM_ARCHITECTURE.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3206)

**CF-P14.13** Mở URL HTTPS từ cache cũ rồi refresh → build ID và base đúng, save còn nguyên.

**Đối chiếu** [WEB-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3424) · [WEB-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3425)

<a id="task-p14-14"></a>

### P14.14 · `docs/release.md`

Thực tập rollback app tương thích save hoặc hotfix; không âm thầm hạ schema

**Đạt khi** Có quy trình cụ thể và artifact tham chiếu

**Đầu vào** P14.12 · [§4.7](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L862-L882) · [SAVE_SYSTEM](../../architecture/SAVE_SYSTEM.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3207)

**CF-P14.14** Dùng artifact trước không đọc schema mới trong môi trường thử → ngăn ghi, thử hotfix tương thích.

**Đối chiếu** [SAVE-10](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3361)

<a id="task-p14-15"></a>

### P14.15 · `docs/progress.md`

Chốt tiến độ phase; tách roadmap sau 1.0

**Đạt khi** Không giấu hạng mục bắt buộc chưa đạt dưới nhãn “hoàn thiện sau”

**Đầu vào** P14.13, P14.14 · [§11.12](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3470-L3488) · [DEFINITION_OF_DONE](../../rules/DEFINITION_OF_DONE.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3208)

**CF-P14.15** Còn một blocker trong danh sách → không đóng P14 hay đẩy hạng mục bắt buộc qua roadmap.

**Đối chiếu** [§11.13](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3489-L3502)
