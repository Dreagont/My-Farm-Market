# P13 · Công việc theo §10

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

Mỗi thẻ kế thừa mục tiêu, luồng vào → ra, quy tắc save và UI trong [tổng quan](OVERVIEW.md). Đọc điều kiện đạt cùng [nghiệm thu](ACCEPTANCE.md), [chống làm tắt](../../rules/NO_SHORTCUTS.md) và [chuẩn bằng chứng](../../rules/DEFINITION_OF_DONE.md).

Làm theo thứ tự dưới đây. “Đầu vào” ghi phụ thuộc bổ sung trong phase, luôn cần cổng phase trước. Xác định trường state thay đổi từ hành động và kết quả cần đạt. Với UI, tài liệu hoặc công cụ, chứng minh không tự thay state kinh tế. Lưu cả kết quả chuẩn lẫn phép thử CF. ID §11 là ca liên quan, áp dụng theo phạm vi đã có trong [kế hoạch test](TEST_PLAN.md).

<a id="task-p13-01"></a>

### P13.01 · `public/assets/manifest.json`

Rà manifest theo từng contentId và mọi trạng thái

**Đạt khi** Không thiếu sprite hoặc còn đường dẫn dành riêng cho máy phát triển

**Đầu vào** cổng đầu phase · [§9.2](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2439-L2467) · [ASSET_PIPELINE](../../design/ASSET_PIPELINE.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3167)

**CF-P13.01** Xóa một frame ready khỏi manifest thử → phát hiện đúng contentId và state.

**Đối chiếu** [§11.6](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3363-L3379)

<a id="task-p13-02"></a>

### P13.02 · Atlas, source art

Hoàn thiện tileset đất, đường, bờ, cầu, nước, hàng rào và trang trí

**Đạt khi** Mép ghép không hở; bảng màu nhất quán

**Đầu vào** P13.01 · [§9.1](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2420-L2438) · [ART_DIRECTION](../../design/ART_DIRECTION.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3168)

**CF-P13.02** Pan ở các zoom qua bờ sông và cầu → không hở đường ghép, hit vẫn đúng.

**Đối chiếu** [UI-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3429)

<a id="task-p13-03"></a>

### P13.03 · Crop visual system

17 giống có đủ giai đoạn và lớp size/mutation; tối đa 49 cây minh họa mỗi ruộng gần

**Đạt khi** Nhận biết cây chín, đang lớn và hiếm mà không cần mở panel

**Đầu vào** P13.01 · [§9.5](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2498-L2508) · [ART_DIRECTION](../../design/ART_DIRECTION.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3169)

**CF-P13.03** Đổi sản lượng và preset cùng cây hiếm → giữ dấu chín, tối đa 49 cây minh họa mỗi ruộng gần.

**Đối chiếu** [LUCK-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3296)

<a id="task-p13-04"></a>

### P13.04 · Building, animal atlases

Hoàn thiện 9 tier quầy, 6 máy, 6 loài, shop, biểu tượng kho, bến và phương tiện cuối game

**Đạt khi** Ngoại hình và biểu tượng phân biệt được chức năng

**Đầu vào** P13.01 · [§9.5](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2498-L2508) · [ART_DIRECTION](../../design/ART_DIRECTION.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3170)

**CF-P13.04** Bỏ nhãn màu và đối chiếu từng tier/máy/loài → còn phân biệt bằng hình và icon.

**Đối chiếu** [§11.6](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3363-L3379)

<a id="task-p13-05"></a>

### P13.05 · Animation, actor pool

Player có 4 hướng, đi/đứng/tưới/thu/mang; NPC và xe dùng pool

**Đạt khi** Không rò object sau 100 lượt Rush/giao hàng

**Đầu vào** P13.01 · [§9.4](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2481-L2497) · [ANIMATION](../../design/ANIMATION.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3171)

**CF-P13.05** Sau 100 lượt, về cảnh nhẹ → actor/pool không tăng vô hạn.

**Đối chiếu** [VIEW-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3438)

<a id="task-p13-06"></a>

### P13.06 · Machine Renderer

Máy phân biệt idle/running/starved/blocked/ready bằng biểu tượng

**Đạt khi** Không truyền trạng thái chỉ bằng màu

**Đầu vào** P13.04 · [§8.13](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2254-L2267) · [SCREEN_SPECIFICATIONS](../../design/SCREEN_SPECIFICATIONS.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3172)

**CF-P13.06** Chuyển starved↔blocked với màu bị loại → đọc được bằng biểu tượng và lý do.

**Đối chiếu** [UI-08](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3435)

<a id="task-p13-07"></a>

### P13.07 · Environment FX

Nước, gió, ngày đêm, đèn và bóng có preset thấp

**Đạt khi** Tắt shader không đổi gameplay; cảnh vẫn đọc được

**Đầu vào** P13.02 · [§9.6](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2509-L2524) · [VFX](../../design/VFX.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3173)

**CF-P13.07** Tắt shader trong mưa và ban đêm → vẫn đọc world, cùng tiến trình thu.

**Đối chiếu** [SIM-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3278)

<a id="task-p13-08"></a>

### P13.08 · Audio assets, platform

SFX, ambience và nhạc gốc nếu có; lưu license và nhóm âm lượng

**Đạt khi** Âm thanh bật sau tương tác, tắt khi ẩn; thông tin có hình/chữ thay thế

**Đầu vào** P13.09 · [§9.7](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2525-L2548) · [AUDIO](../../design/AUDIO.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3174)

**CF-P13.08** Mute rồi ẩn/hiện tab → không dồn âm và còn feedback bằng hình.

**Đối chiếu** [AUDIO-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3436)

<a id="task-p13-09"></a>

### P13.09 · Asset production log

Mặc định dùng Sound plugin khi tạo nhạc/âm thanh gốc; không tải nhạc bảo hộ

**Đạt khi** Mỗi file âm thanh có nguồn và quyền sử dụng rõ

**Đầu vào** cổng đầu phase · [§9.7](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2525-L2548) · [AUDIO](../../design/AUDIO.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3175)

**CF-P13.09** Bỏ chứng từ nguồn một track thử → không đưa track đó vào artifact.

**Đối chiếu** [§11.13](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3489-L3502)

<a id="task-p13-10"></a>

### P13.10 · UI styles, layout

Safe area, vùng chạm 44 CSS px, thao tác một tay phía dưới và panel responsive

**Đạt khi** Nút quan trọng không nằm dưới notch hoặc thanh cử chỉ

**Đầu vào** cổng đầu phase · [§8.6](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2142-L2167) · [UI_DESIGN_SYSTEM](../../design/UI_DESIGN_SYSTEM.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3176)

**CF-P13.10** Xoay ngang và bật bàn phím ở panel dài → còn CTA, không chạm nhầm.

**Đối chiếu** [UI-05](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3432) · [UI-06](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3433)

<a id="task-p13-11"></a>

### P13.11 · Accessibility, UI

Keyboard focus, Esc/Back, giảm chuyển động, mute, format số và text overflow

**Đạt khi** Hoàn thành vòng chơi cốt lõi không cần âm thanh hoặc chỉ phân biệt màu

**Đầu vào** P13.10 · [§8.4](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2108-L2127) · [UI_DESIGN_SYSTEM](../../design/UI_DESIGN_SYSTEM.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3177)

**CF-P13.11** Dùng phím và tắt tiếng/chuyển động → vẫn hoàn thành loop, focus trở về.

**Đối chiếu** [UI-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3430) · [UI-04](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3431) · [UI-07](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3434)

<a id="task-p13-12"></a>

### P13.12 · Feedback coordinator

Gộp feedback thường, ưu tiên kỷ lục, bảo vệ lựa chọn chờ khỏi toast che

**Đạt khi** Rush, harvest và VIP đồng thời không làm tràn màn hình

**Đầu vào** P13.05, P13.06 · [§9.4](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2481-L2497) · [ANIMATION](../../design/ANIMATION.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3178)

**CF-P13.12** Cho Rush, record và VIP trùng lúc → không mất hoặc che lựa chọn.

**Đối chiếu** [UI-07](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3434)

<a id="task-p13-13"></a>

### P13.13 · `docs/visual-review/`

Chụp farm mới/giữa/cuối game, mưa, đêm và Rush ở dọc/ngang

**Đạt khi** Rà sprite, UI và vùng che khuất trên nhiều cảnh

**Đầu vào** P13.02, P13.03, P13.04, P13.05, P13.06, P13.07, P13.08, P13.11, P13.12 · [§11.10](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3442-L3456) · [VISUAL_QA](../../testing/VISUAL_QA.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3179)

**CF-P13.13** Giữ seed/camera khi đổi viewport và preset → đọc ảnh mới, ghi clipping và chụp lại sau sửa.

**Đối chiếu** [UI-05](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3432) · [VIEW-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3437)

<a id="task-p13-14"></a>

### P13.14 · Build flags

Loại menu debug, chỉnh giờ và nút cấp quà khỏi bản release

**Đạt khi** Bundle release không có đường UI sinh tiền

**Đầu vào** cổng đầu phase · [§9.11](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2587-L2607) · [PERFORMANCE](../../testing/PERFORMANCE.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3180)

**CF-P13.14** Dùng production bundle từ profile sạch → không mở được debug/grant từ UI.

**Đối chiếu** [§11.13](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3489-L3502)
