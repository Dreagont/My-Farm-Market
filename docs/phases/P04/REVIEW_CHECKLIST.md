# P04 · Review trước khi chuyển

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

Đọc lại [nguồn gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2890-L2916), diff và artifact. Theo [quy trình review](../../rules/REVIEW_WORKFLOW.md). Ghi kết quả vào biên bản, giữ checklist này làm mẫu.

- [ ] Kiểm tra đất, alloc và kệ từ P03. Chọn ô → kiểm cạnh, footprint, giá → mua/đặt → thay nguồn cung → kệ theo epoch.
- [ ] Giữ identity và vụ khi dời. Thử cất đang chạy, hủy placement, reload khi shop đổi kỳ và nâng quầy đầy.
- [ ] Hiện giá, số dư sau mua, ô hợp lệ, nguyên nhân từ chối. Test hẹp với kho đầy và bảng stock.
- [ ] Đo tính lại vùng đặt khi kéo trên 36 ô. Không quét từng món, không reset mẻ để dời.

## Tìm một kết quả giống đúng nhưng sai cơ chế

- [ ] [P04.01](TASKS.md#task-p04-01) · Mua ô thứ ba ở tọa độ cạnh khác → cùng giá 250, ô chéo bị chặn.
- [ ] [P04.02](TASKS.md#task-p04-02) · Giảm ví sau preview và double-click → không mua theo ví cũ.
- [ ] [P04.03](TASKS.md#task-p04-03) · Dời ruộng đang lớn rồi thử cất → giữ vụ khi dời, chặn cất.
- [ ] [P04.04](TASKS.md#task-p04-04) · Chắn điểm tiếp cận cuối rồi Cancel → không mất phí hay kẹt nhân vật.
- [ ] [P04.05](TASKS.md#task-p04-05) · Nâng khi kệ đầy → còn đúng số hàng ở chính frontage cũ.
- [ ] [P04.06](TASKS.md#task-p04-06) · Chưa có tut.restaurant → wheat chưa mở, apple tái vụ không clone cây.
- [ ] [P04.07](TASKS.md#task-p04-07) · Để panel mở xuyên kỳ, thử Max khi còn 1 gói rồi reload → từ chối offer cũ, không hồi stock hoặc tự bù giá chuẩn. Kiểm hai Legendary khi P09 mở.
- [ ] [P04.08](TASKS.md#task-p04-08) · Đổi kỳ giữa hai sale → receipt cũ giữ giá, món sau theo kỳ mới.
- [ ] [P04.09](TASKS.md#task-p04-09) · Chỉ còn hàng reserved → restock không rút nguyên liệu.
- [ ] [P04.10](TASKS.md#task-p04-10) · Kho 400/400 rồi giải phóng chỗ → giữ và nhận output đúng một lần.
- [ ] [P04.11](TASKS.md#task-p04-11) · Trừ tiền khả dụng bằng giao dịch khác → gợi ý mua cập nhật ngay.
- [ ] [P04.12](TASKS.md#task-p04-12) · Mở lại fixture P03 với kệ dở → giữ ownership, tier và đất.

## Đóng cổng

- [ ] Rà lại mọi mục [nghiệm thu](ACCEPTANCE.md) với kết quả và bằng chứng gắn build.
- [ ] Đã sửa và chạy lại từng lỗi chặn, xem ảnh mới khi có thay đổi nhìn thấy.
- [ ] Đối chiếu [sổ tiến độ](../../progress.md), scope, giới hạn, việc kế và trạng thái live theo [§11.12](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3470-L3488).
