# P03 · Review trước khi chuyển

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

Đọc lại [nguồn gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2851-L2889), diff và artifact. Theo [quy trình review](../../rules/REVIEW_WORKFLOW.md). Ghi kết quả vào biên bản, giữ checklist này làm mẫu.

- [ ] Kiểm tra quyền gieo, kho và target. Plant → cycle → Harvest → storage → StockShelf → sale → wallet → receipt → NPC.
- [ ] Giữ cycleId, quyền gieo, kệ và remainder qua reload. Thử crash sau sale. Tách DB preview và release.
- [ ] Nhìn rõ chín, kho, kệ vơi và 40 tiền sau món đầu. Đi và chạm thật từ F00 tới sale.
- [ ] So 30/60/120 FPS, NPC 0/8/16 và không FX. Đo sale đầu bằng thời gian thực. Không hạ duration để bù UI.

## Tìm một kết quả giống đúng nhưng sai cơ chế

- [ ] [P03.01](TASKS.md#task-p03-01) · Đặt duration bằng 0 trong fixture → validator bắt đúng carrot.
- [ ] [P03.02](TASKS.md#task-p03-02) · Yêu cầu đổi giống khi Growing rồi hủy xác nhận → giữ cycleId và snapshot. Xác nhận hủy vụ thì mất hạt, không yield/XP.
- [ ] [P03.03](TASKS.md#task-p03-03) · Gieo hai lần ở cùng ô → không có hai quyền gieo đầu.
- [ ] [P03.04](TASKS.md#task-p03-04) · So 14.999 ms và 15.000 ms khi không buff ở ba FPS → đúng một biên chín.
- [ ] [P03.05](TASKS.md#task-p03-05) · Thu khi kho chật, tắt animation và thử lại → sản phẩm còn tại nguồn hoặc đúng một lô.
- [ ] [P03.06](TASKS.md#task-p03-06) · Stock vượt available một món → không âm kho, không tăng tiền.
- [ ] [P03.07](TASKS.md#task-p03-07) · Để kệ rỗng qua nhiều lượt rồi nạp 4 → không tích lượt bán khống, tối đa 160 ở giá gốc.
- [ ] [P03.08](TASKS.md#task-p03-08) · Tắt NPC hoặc đổi pool 8→16 → tổng món bán, tồn và tiền như nhau, giỏ phải khớp khi bật.
- [ ] [P03.09](TASKS.md#task-p03-09) · Chờ lâu mà chưa bán → mục tiêu sale chưa hoàn thành.
- [ ] [P03.10](TASKS.md#task-p03-10) · Giữ món cuối trên kệ → không nhận rescue, sau đó thử tình huống thực sự cạn nguồn.
- [ ] [P03.11](TASKS.md#task-p03-11) · Bỏ frame thu cuối → kho vẫn nhận đúng một lô, kệ đọc được.
- [ ] [P03.12](TASKS.md#task-p03-12) · Reload từng bước khi còn 3 món trên kệ → không tái cấp lượt gieo hoặc trả lại món đã bán.
- [ ] [P03.13](TASKS.md#task-p03-13) · Đã có save preview → root tách hồ sơ, nhập theo xác nhận mới đổi dữ liệu.

## Đóng cổng

- [ ] Rà lại mọi mục [nghiệm thu](ACCEPTANCE.md) với kết quả và bằng chứng gắn build.
- [ ] Đã sửa và chạy lại từng lỗi chặn, xem ảnh mới khi có thay đổi nhìn thấy.
- [ ] Đối chiếu [sổ tiến độ](../../progress.md), scope, giới hạn, việc kế và trạng thái live theo [§11.12](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3470-L3488).
