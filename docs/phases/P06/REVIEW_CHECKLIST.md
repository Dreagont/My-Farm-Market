# P06 · Review trước khi chuyển

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

Đọc lại [nguồn gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2946-L2974), diff và artifact. Theo [quy trình review](../../rules/REVIEW_WORKFLOW.md). Ghi kết quả vào biên bản, giữ checklist này làm mẫu.

- [ ] Kiểm tra chu kỳ, RNG và lock trước mọi đường tiêu. Roll → tách candidate → protect → pile/record. Hai nơi cấp táo dùng cùng grant.
- [ ] Lưu sample và cursor trước FX. So reload trước và sau cấp, chạm biên kỳ và gộp pile có record.
- [ ] Đọc nguồn mẫu, cân nặng, khóa, xác nhận bán. Phân biệt ba loại xe bằng hình dạng.
- [ ] So số object theo loại và lượng. Không gộp mất lock hoặc sửa phân phối production để tạo kết quả thử.

## Tìm một kết quả giống đúng nhưng sai cơ chế

- [ ] [P06.01](TASKS.md#task-p06-01) · Ép mẫu ở hai phía mọi ranh giới nửa mở → đúng một nhánh, bảng thật giữ nguyên.
- [ ] [P06.02](TASKS.md#task-p06-02) · Reload sát lần Golden và thu lại → một grant thay roll thường.
- [ ] [P06.03](TASKS.md#task-p06-03) · Ép nhánh Giant cùng mutation → tối đa một candidate.
- [ ] [P06.04](TASKS.md#task-p06-04) · Ép mẫu trên yield 1 → ordinary 0, sample 1.
- [ ] [P06.05](TASKS.md#task-p06-05) · Tách lô rồi nhập lại → không nhân bonus hay sinh hạt mới.
- [ ] [P06.06](TASKS.md#task-p06-06) · Khóa mẫu duy nhất và chạy mọi consumer → không nguồn tự động nào lấy được.
- [ ] [P06.07](TASKS.md#task-p06-07) · Đổi mẫu trưng bày → không clone bản cũ và không mất kỷ lục.
- [ ] [P06.08](TASKS.md#task-p06-08) · Gộp pile lớn có record và lock riêng → giữ cả hai cùng tổng qty.
- [ ] [P06.09](TASKS.md#task-p06-09) · Reload giữa kỳ sau mua → giữ nguyên ba offer và stock đã trừ.
- [ ] [P06.10](TASKS.md#task-p06-10) · Nhận táo tại shop rồi thử lại trên xe → chung grant, không phát lần hai.
- [ ] [P06.11](TASKS.md#task-p06-11) · Cho xe đỗ sát đường đi → không sửa walkability hoặc nhầm chức năng xe.
- [ ] [P06.12](TASKS.md#task-p06-12) · Tắt FX trước lúc thu rồi reload → giữ mẫu, record, cursor và thông báo quan trọng.

## Đóng cổng

- [ ] Rà lại mọi mục [nghiệm thu](ACCEPTANCE.md) với kết quả và bằng chứng gắn build.
- [ ] Đã sửa và chạy lại từng lỗi chặn, xem ảnh mới khi có thay đổi nhìn thấy.
- [ ] Đối chiếu [sổ tiến độ](../../progress.md), scope, giới hạn, việc kế và trạng thái live theo [§11.12](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3470-L3488).
