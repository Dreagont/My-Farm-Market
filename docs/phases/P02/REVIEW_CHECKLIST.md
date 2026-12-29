# P02 · Review trước khi chuyển

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

Đọc lại [nguồn gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2822-L2850), diff và artifact. Theo [quy trình review](../../rules/REVIEW_WORKFLOW.md). Ghi kết quả vào biên bản, giữ checklist này làm mẫu.

- [ ] Kiểm tra state headless và lifecycle. Pointer → screen/world → path endpoint → xác minh target → command qua app.
- [ ] Camera và path tạm không tạo giao dịch. Mất context không reset save hoặc nhân lệnh pending.
- [ ] Thử chạm khi pan, pinch, modal, textbox, resize. So Y-sort, hitbox và điểm đứng tại cầu, shop, bến.
- [ ] Profile culling khi zoom, DPR, bounds và khi đổi scene. Không giảm tốc di chuyển để giả khoảng cách.

## Tìm một kết quả giống đúng nhưng sai cơ chế

- [ ] [P02.01](TASKS.md#task-p02-01) · Dịch một shop thử ra ngoài bounds → báo footprint lỗi.
- [ ] [P02.02](TASKS.md#task-p02-02) · Đi từ sau ra trước tán → đổi thứ tự vẽ theo chân, HUD luôn trên.
- [ ] [P02.03](TASKS.md#task-p02-03) · Đổi ô sát cạnh thành chỉ chạm góc → mất viền mua được.
- [ ] [P02.04](TASKS.md#task-p02-04) · Đi và đứng yên cùng elapsed → kinh tế như nhau.
- [ ] [P02.05](TASKS.md#task-p02-05) · Click bờ bên kia rồi đổi đích giữa đường → bỏ path cũ và chỉ qua cầu.
- [ ] [P02.06](TASKS.md#task-p02-06) · Gõ W/E trong textbox → player đứng yên.
- [ ] [P02.07](TASKS.md#task-p02-07) · Hủy pointer sau pinch → không phát tap lúc thả ngón cuối.
- [ ] [P02.08](TASKS.md#task-p02-08) · Đổi DPR khi zoom rồi resize → trỏ đúng cùng plot.
- [ ] [P02.09](TASKS.md#task-p02-09) · Xóa mục tiêu lúc đang đi → không thực hiện lệnh tới ID cũ.
- [ ] [P02.10](TASKS.md#task-p02-10) · Cuộn modal trên vị trí ruộng → không zoom hoặc tương tác world.
- [ ] [P02.11](TASKS.md#task-p02-11) · Mờ mái và hiện mái tại cùng điểm chạm → hitbox không đổi.
- [ ] [P02.12](TASKS.md#task-p02-12) · Mất context khi pan → khôi phục camera và state, không tạo farm mới.

## Đóng cổng

- [ ] Rà lại mọi mục [nghiệm thu](ACCEPTANCE.md) với kết quả và bằng chứng gắn build.
- [ ] Đã sửa và chạy lại từng lỗi chặn, xem ảnh mới khi có thay đổi nhìn thấy.
- [ ] Đối chiếu [sổ tiến độ](../../progress.md), scope, giới hạn, việc kế và trạng thái live theo [§11.12](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3470-L3488).
