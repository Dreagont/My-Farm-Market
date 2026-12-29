# P12 · Review trước khi chuyển

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

Đọc lại [nguồn gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3133-L3160), diff và artifact. Theo [quy trình review](../../rules/REVIEW_WORKFLOW.md). Ghi kết quả vào biên bản, giữ checklist này làm mẫu.

- [ ] Kiểm tra UTC, ưu tiên sự kiện và entitlement. Epoch → snapshot → hành động → deadline/claim → lịch sử.
- [ ] Lưu grantId, quyền đã earned và watermark. Thử hai phía nửa đêm, qua tuần, lùi đồng hồ và bỏ sự kiện.
- [ ] Khi Rush, VIP và xe trùng, không giật camera. Đọc hạn, giá, đóng góp và kết quả hoàn trước xác nhận.
- [ ] Đo số bản ghi sau nhiều kỳ. Không replay từng thông báo, không xóa quyền chưa claim để giảm bộ nhớ.

## Tìm một kết quả giống đúng nhưng sai cơ chế

- [ ] [P12.01](TASKS.md#task-p12-01) · Cùng UTC khác timezone → cùng epoch và entitlement.
- [ ] [P12.02](TASKS.md#task-p12-02) · So phút 9 và phút 12 với FX tắt → đổi weather đúng biên thật.
- [ ] [P12.03](TASKS.md#task-p12-03) · Vụ đi qua biên mưa rồi reload → đúng timeline và chỉ một kết quả mẫu.
- [ ] [P12.04](TASKS.md#task-p12-04) · A vắng 60 phút → Rush hết, không bù lượt. B trở lại trước khi Rush hết, đi qua mốc phút khi đang chơi → xét một lượt chờ lúc hết bận, phát thì có đủ 90 giây. Ẩn lại trước khi xét phải bỏ lượt. Xem hai nhánh trong INTEGRATION_TESTS.
- [ ] [P12.05](TASKS.md#task-p12-05) · Ghép Black Friday với Rush → checkout event tối đa ×10 và giá không nhân.
- [ ] [P12.06](TASKS.md#task-p12-06) · Khóa hoặc chuyển mẫu sau snapshot → không bán mẫu thay thế, cần đúng xác nhận.
- [ ] [P12.07](TASKS.md#task-p12-07) · Đổi lượng góp từ thiếu 1 sang đủ trước hạn → hoàn hoặc grant, không cả hai.
- [ ] [P12.08](TASKS.md#task-p12-08) · Hai bản sao cùng state, thử riêng ngay trước và đúng deadline → hết hạn thắng khi trùng, đơn thường vẫn mở.
- [ ] [P12.09](TASKS.md#task-p12-09) · Đủ mục tiêu trước 00:00 UTC 1 ms, claim sau → giữ quyền cũ, chưa mở Export không nhận RP.
- [ ] [P12.10](TASKS.md#task-p12-10) · Sang tuần sau kỷ lục → chỉ reset bảng tuần, không mất lifetime.
- [ ] [P12.11](TASKS.md#task-p12-11) · Lùi giờ rồi claim cùng kỳ từ tab khác → không nhân quà.
- [ ] [P12.12](TASKS.md#task-p12-12) · Tăng lịch sử qua nhiều kỳ → gộp log không xóa earned entitlement.
- [ ] [P12.13](TASKS.md#task-p12-13) · Vắng 7 ngày, bỏ qua xe → nhận táo ở shop đúng một lần, còn nguồn hạt cơ bản.

## Đóng cổng

- [ ] Rà lại mọi mục [nghiệm thu](ACCEPTANCE.md) với kết quả và bằng chứng gắn build.
- [ ] Đã sửa và chạy lại từng lỗi chặn, xem ảnh mới khi có thay đổi nhìn thấy.
- [ ] Đối chiếu [sổ tiến độ](../../progress.md), scope, giới hạn, việc kế và trạng thái live theo [§11.12](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3470-L3488).
