# P13 · Kiểm thử

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

Chạy ca tương ứng với diff, thử lại từ dữ liệu sạch và kiểm cổng gốc trước khi đóng. Mã §11 chỉ phép kiểm trong bảng gốc. Khi thiếu hệ thống ở phase sau, ghi rõ phần chưa chạy và phase phải chạy lại. P14 đối chiếu toàn ma trận.

## Thiết lập

Kiểm tra manifest, layer, pool và accessibility. State/receipt → atlas, pose, feedback, audio → trả actor về pool.

Setting âm, reduced motion và lựa chọn quan trọng tồn tại qua reload. So state trước và sau tắt shader/FX.

Dựng theo [F00_NEW](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3257) · [F01_EARLY_STORE](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3258) · [F02_RUSH_READY](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3259) · [F03_MEGA_PENDING](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3260) · [F10_MIDGAME](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3262) · [F20_FULL_FARM](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3263). Với fixture giai đoạn sau chỉ dùng tiền điều kiện có thể tạo hợp lệ. Tra [fixture kỹ thuật và trạng thái](../../testing/FIXTURES.md).

## Ma trận nguồn

| ID | Thao tác | Kết quả yêu cầu | Cổng gốc |
|---|---|---|---|
| [UI-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3429) | Zoom 0.6/1/2/4, pan, resize rồi chọn cùng ô | Hit đúng ID ô; panel hiện đúng đối tượng | web |
| [LUCK-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3296) | Đổi chế độ full/reduced-quality | Distribution và state kinh tế không đổi | P06/P13 |
| [VIEW-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3438) | Spawn/destroy NPC/particles liên tục 30 phút | Không tăng đối tượng sống vô hạn; ngân sách render giữ giới hạn | web |
| [UI-08](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3435) | Kệ trống/máy thiếu hàng/kho đầy/xe chưa về | Mỗi trạng thái có lý do và một action sửa được | web |
| [SIM-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3278) | Cùng seed/commands, render 30/60/120 FPS | Ví, hàng, đơn, record và RNG giống nhau | P01, mọi lần sửa scheduler |
| [AUDIO-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3436) | Mở trang chưa chạm, sau đó Play, ẩn/hiện tab | Không lỗi khởi động; tôn trọng setting; không dồn âm offline | web |
| [UI-05](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3432) | Mở export ở 360 px, qty 10²¹ và tên dài | Không tràn ngang, đầy đủ CTA, xem được số nguyên đầy đủ | web |
| [UI-06](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3433) | Cuộn kho dài khi world phía sau | Panel cuộn, camera không zoom/pan theo | web |
| [UI-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3430) | Mở input số rồi giữ W/E/Space | Không đi/tương tác world; không gửi nhiều giao dịch do repeat | web |
| [UI-04](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3431) | Tab tới nút, mở modal, đóng Esc | Focus không mất và quay đúng nút; không click xuyên | web |
| [UI-07](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3434) | Tắt âm/giảm chuyển động rồi Rush/Mega/kỷ lục | Mọi thông tin và phần thưởng vẫn đủ; hình không nháy mạnh | web |
| [VIEW-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3437) | Mất và khôi phục WebGL context trong fixture | State giữ, có panel xử lý; không sinh farm mới | web |
| [SHOP-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3299) | Cùng hàng và elapsed, 8 hoặc 16 NPC hiển thị | Doanh thu và qty bán bằng nhau | P03/P13 |

## Thử phản chứng

| Task | Thay điều kiện và kiểm kết quả |
|---|---|
| [P13.01](TASKS.md#task-p13-01) | Xóa một frame ready khỏi manifest thử → phát hiện đúng contentId và state. |
| [P13.02](TASKS.md#task-p13-02) | Pan ở các zoom qua bờ sông và cầu → không hở đường ghép, hit vẫn đúng. |
| [P13.03](TASKS.md#task-p13-03) | Đổi sản lượng và preset cùng cây hiếm → giữ dấu chín, tối đa 49 cây minh họa mỗi ruộng gần. |
| [P13.04](TASKS.md#task-p13-04) | Bỏ nhãn màu và đối chiếu từng tier/máy/loài → còn phân biệt bằng hình và icon. |
| [P13.05](TASKS.md#task-p13-05) | Sau 100 lượt, về cảnh nhẹ → actor/pool không tăng vô hạn. |
| [P13.06](TASKS.md#task-p13-06) | Chuyển starved↔blocked với màu bị loại → đọc được bằng biểu tượng và lý do. |
| [P13.07](TASKS.md#task-p13-07) | Tắt shader trong mưa và ban đêm → vẫn đọc world, cùng tiến trình thu. |
| [P13.08](TASKS.md#task-p13-08) | Mute rồi ẩn/hiện tab → không dồn âm và còn feedback bằng hình. |
| [P13.09](TASKS.md#task-p13-09) | Bỏ chứng từ nguồn một track thử → không đưa track đó vào artifact. |
| [P13.10](TASKS.md#task-p13-10) | Xoay ngang và bật bàn phím ở panel dài → còn CTA, không chạm nhầm. |
| [P13.11](TASKS.md#task-p13-11) | Dùng phím và tắt tiếng/chuyển động → vẫn hoàn thành loop, focus trở về. |
| [P13.12](TASKS.md#task-p13-12) | Cho Rush, record và VIP trùng lúc → không mất hoặc che lựa chọn. |
| [P13.13](TASKS.md#task-p13-13) | Giữ seed/camera khi đổi viewport và preset → đọc ảnh mới, ghi clipping và chụp lại sau sửa. |
| [P13.14](TASKS.md#task-p13-14) | Dùng production bundle từ profile sạch → không mở được debug/grant từ UI. |

## Walkthrough và hồi quy

Chụp mới, giữa, cuối, mưa, đêm và Rush. So safe area, text, keyboard, thói quen một tay, nhận biết khi mute.

Đo sau 100 lượt và 30 phút. Tối ưu atlas/culling theo profile, không xóa nội dung hoặc làm sai feedback.

Theo [Visual QA](../../testing/VISUAL_QA.md) khi có hình ảnh. Chạy [hồi quy](../../testing/REGRESSION_TESTS.md), ghi build, setup, seed, lệnh, kết quả thực, ảnh đã đọc và giới hạn. Rà [nghiệm thu](ACCEPTANCE.md) trước khi đóng.
