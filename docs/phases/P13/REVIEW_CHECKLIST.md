# P13 · Review trước khi chuyển

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

Đọc lại [nguồn gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3161-L3187), diff và artifact. Theo [quy trình review](../../rules/REVIEW_WORKFLOW.md). Ghi kết quả vào biên bản, giữ checklist này làm mẫu.

- [ ] Kiểm tra manifest, layer, pool và accessibility. State/receipt → atlas, pose, feedback, audio → trả actor về pool.
- [ ] Setting âm, reduced motion và lựa chọn quan trọng tồn tại qua reload. So state trước và sau tắt shader/FX.
- [ ] Chụp mới, giữa, cuối, mưa, đêm và Rush. So safe area, text, keyboard, thói quen một tay, nhận biết khi mute.
- [ ] Đo sau 100 lượt và 30 phút. Tối ưu atlas/culling theo profile, không xóa nội dung hoặc làm sai feedback.

## Tìm một kết quả giống đúng nhưng sai cơ chế

- [ ] [P13.01](TASKS.md#task-p13-01) · Xóa một frame ready khỏi manifest thử → phát hiện đúng contentId và state.
- [ ] [P13.02](TASKS.md#task-p13-02) · Pan ở các zoom qua bờ sông và cầu → không hở đường ghép, hit vẫn đúng.
- [ ] [P13.03](TASKS.md#task-p13-03) · Đổi sản lượng và preset cùng cây hiếm → giữ dấu chín, tối đa 49 cây minh họa mỗi ruộng gần.
- [ ] [P13.04](TASKS.md#task-p13-04) · Bỏ nhãn màu và đối chiếu từng tier/máy/loài → còn phân biệt bằng hình và icon.
- [ ] [P13.05](TASKS.md#task-p13-05) · Sau 100 lượt, về cảnh nhẹ → actor/pool không tăng vô hạn.
- [ ] [P13.06](TASKS.md#task-p13-06) · Chuyển starved↔blocked với màu bị loại → đọc được bằng biểu tượng và lý do.
- [ ] [P13.07](TASKS.md#task-p13-07) · Tắt shader trong mưa và ban đêm → vẫn đọc world, cùng tiến trình thu.
- [ ] [P13.08](TASKS.md#task-p13-08) · Mute rồi ẩn/hiện tab → không dồn âm và còn feedback bằng hình.
- [ ] [P13.09](TASKS.md#task-p13-09) · Bỏ chứng từ nguồn một track thử → không đưa track đó vào artifact.
- [ ] [P13.10](TASKS.md#task-p13-10) · Xoay ngang và bật bàn phím ở panel dài → còn CTA, không chạm nhầm.
- [ ] [P13.11](TASKS.md#task-p13-11) · Dùng phím và tắt tiếng/chuyển động → vẫn hoàn thành loop, focus trở về.
- [ ] [P13.12](TASKS.md#task-p13-12) · Cho Rush, record và VIP trùng lúc → không mất hoặc che lựa chọn.
- [ ] [P13.13](TASKS.md#task-p13-13) · Giữ seed/camera khi đổi viewport và preset → đọc ảnh mới, ghi clipping và chụp lại sau sửa.
- [ ] [P13.14](TASKS.md#task-p13-14) · Dùng production bundle từ profile sạch → không mở được debug/grant từ UI.

## Đóng cổng

- [ ] Rà lại mọi mục [nghiệm thu](ACCEPTANCE.md) với kết quả và bằng chứng gắn build.
- [ ] Đã sửa và chạy lại từng lỗi chặn, xem ảnh mới khi có thay đổi nhìn thấy.
- [ ] Đối chiếu [sổ tiến độ](../../progress.md), scope, giới hạn, việc kế và trạng thái live theo [§11.12](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3470-L3488).
