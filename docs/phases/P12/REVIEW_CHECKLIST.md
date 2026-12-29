# P12 · Independent review

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.0](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

Đọc yêu cầu gốc, source contract, diff và artifacts thật; không dựa riêng vào tóm tắt người viết. Theo [review workflow](../../rules/REVIEW_WORKFLOW.md).

## Scope and evidence

- [ ] Dependency và trạng thái tiến độ khớp implementation.
- [ ] Không bỏ features, không sửa giá/odds/expected để qua gate.
- [ ] Save/ledger/production IDs được bảo vệ và có ca từ chối.
- [ ] Ảnh bắt buộc đã mở, có viewport/build/observations; animation và performance được đo thật.
- [ ] Người review được ghi đúng; độc lập chỉ khi người khác thực sự đọc bản cuối.

## Try to disprove

- [ ] [P12.01](TASKS.md#task-p12-01) — Cùng UTC khác timezone → cùng epoch và entitlement.
- [ ] [P12.02](TASKS.md#task-p12-02) — So phút 9 và phút 12 với FX tắt → đổi weather đúng biên thật.
- [ ] [P12.03](TASKS.md#task-p12-03) — Vụ đi qua biên mưa rồi reload → đúng timeline và chỉ một kết quả mẫu.
- [ ] [P12.04](TASKS.md#task-p12-04) — A vắng 60 phút → Rush hết, không bù lượt. B trở lại trước khi Rush hết, đi qua mốc phút khi đang chơi → xét một lượt chờ lúc hết bận, phát thì có đủ 90 giây. Ẩn lại trước khi xét phải bỏ lượt. Xem hai nhánh trong INTEGRATION_TESTS.
- [ ] [P12.05](TASKS.md#task-p12-05) — Ghép Black Friday với Rush → checkout event tối đa ×10 và giá không nhân.
- [ ] [P12.06](TASKS.md#task-p12-06) — Khóa hoặc chuyển mẫu sau snapshot → không bán mẫu thay thế, cần đúng xác nhận.
- [ ] [P12.07](TASKS.md#task-p12-07) — Đổi lượng góp từ thiếu 1 sang đủ trước hạn → hoàn hoặc grant, không cả hai.
- [ ] [P12.08](TASKS.md#task-p12-08) — Hai bản sao cùng state, thử riêng ngay trước và đúng deadline → hết hạn thắng khi trùng, đơn thường vẫn mở.
- [ ] [P12.09](TASKS.md#task-p12-09) — Đủ mục tiêu trước 00:00 UTC 1 ms, claim sau → giữ quyền cũ, chưa mở Export không nhận RP.
- [ ] [P12.10](TASKS.md#task-p12-10) — Sang tuần sau kỷ lục → chỉ reset bảng tuần, không mất lifetime.
- [ ] [P12.11](TASKS.md#task-p12-11) — Lùi giờ rồi claim cùng kỳ từ tab khác → không nhân quà.
- [ ] [P12.12](TASKS.md#task-p12-12) — Tăng lịch sử qua nhiều kỳ → gộp log không xóa earned entitlement.
- [ ] [P12.13](TASKS.md#task-p12-13) — Vắng 7 ngày, bỏ qua xe → nhận táo ở shop đúng một lần, còn nguồn hạt cơ bản.

## Close

Sửa vấn đề chặn, chạy lại ca lỗi và regression. Cập nhật progress.json, sync, check. Chưa có bằng chứng thì giữ IN_REVIEW/BLOCKED đúng phạm vi.
