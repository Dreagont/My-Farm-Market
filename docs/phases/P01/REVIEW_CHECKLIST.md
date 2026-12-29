# P01 · Review trước khi chuyển

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

Đọc lại [nguồn gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2785-L2821), diff và artifact. Theo [quy trình review](../../rules/REVIEW_WORKFLOW.md). Ghi kết quả vào biên bản, giữ checklist này làm mẫu.

- [ ] Kiểm tra bootstrap P00 và chiều import. JSON/clock/intent → validate → reducer/RNG → ledger → CAS → selector.
- [ ] Tách schema/content/revision/epoch. Làm hỏng current, backup, quota và tab cũ. Chỉ báo bền sau complete.
- [ ] Title, khôi phục và preview import phải có đường quay lại. Thử tab read-only, cảnh báo lưu và tên farm dạng text.
- [ ] Đo replay chia đoạn, số bản ghi, không lặp qua từng món hoặc ghi DB mỗi frame.

## Tìm một kết quả giống đúng nhưng sai cơ chế

- [ ] [P01.01](TASKS.md#task-p01-01) · Đổi ví thành 10²⁴+1 → codec giữ đúng chữ số cuối sau trừ 1.
- [ ] [P01.02](TASKS.md#task-p01-02) · Khởi tạo hai farm liên tiếp → mỗi saveId chỉ có quyền gieo của chính nó, không có tiền demo.
- [ ] [P01.03](TASKS.md#task-p01-03) · Chia đôi đoạn tại deadline → không lặp event đúng biên.
- [ ] [P01.04](TASKS.md#task-p01-04) · Tăng 100 particle → cursor RNG gameplay không đổi.
- [ ] [P01.05](TASKS.md#task-p01-05) · Gửi lại cùng commandId rồi hai lệnh khác cùng revision → không tiêu hai lần.
- [ ] [P01.06](TASKS.md#task-p01-06) · Đổi hàng từ free sang reserved → available giảm, tổng sở hữu và tiền giữ.
- [ ] [P01.07](TASKS.md#task-p01-07) · Abort sau write trước complete → reload không thấy nửa giao dịch.
- [ ] [P01.08](TASKS.md#task-p01-08) · Cắt nguồn sau lệnh critical trước mốc 10 s → current hoặc backup nguyên vẹn.
- [ ] [P01.09](TASKS.md#task-p01-09) · Đánh thức writer cũ sau đổi epoch → CAS cũ bị từ chối.
- [ ] [P01.10](TASKS.md#task-p01-10) · Nhập schema tương lai sau preview → main và backup giữ nguyên.
- [ ] [P01.11](TASKS.md#task-p01-11) · Làm hỏng cả hai bản → cho xuất bản lỗi, không tự NewGame.
- [ ] [P01.12](TASKS.md#task-p01-12) · Rút quota lúc lưu → không báo Saved, vẫn có hành động phục hồi.
- [ ] [P01.13](TASKS.md#task-p01-13) · Replay lại seed với bước đồng hồ khác → state và RNG khớp.
- [ ] [P01.14](TASKS.md#task-p01-14) · Mở title từ tab chỉ đọc → không có đường ghi đè save.

## Đóng cổng

- [ ] Rà lại mọi mục [nghiệm thu](ACCEPTANCE.md) với kết quả và bằng chứng gắn build.
- [ ] Đã sửa và chạy lại từng lỗi chặn, xem ảnh mới khi có thay đổi nhìn thấy.
- [ ] Đối chiếu [sổ tiến độ](../../progress.md), scope, giới hạn, việc kế và trạng thái live theo [§11.12](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3470-L3488).
