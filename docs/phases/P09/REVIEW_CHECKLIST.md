# P09 · Independent review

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

- [ ] [P09.01](TASKS.md#task-p09-01) — Gỡ nguồn mở của một giống → validator báo đích không thể tới dù sprite đủ. Khi cả hai Legendary có ưu đãi, mua thanh long rồi reload → thanh long còn 0, khế sao còn 1. Xem §5.4.
- [ ] [P09.02](TASKS.md#task-p09-02) — Tạo điều kiện mở tự phụ thuộc → phát hiện vòng, không cấp free để vượt.
- [ ] [P09.03](TASKS.md#task-p09-03) — Đo ở hai phía điểm neo 250 → không tụt yield hay sai giá trị mốc.
- [ ] [P09.04](TASKS.md#task-p09-04) — So 1.000 và 1.100 cùng modifier → gấp đôi theo công thức số nguyên.
- [ ] [P09.05](TASKS.md#task-p09-05) — Tăng batch mà chỉ còn đủ một mẻ → không có mẻ miễn phí.
- [ ] [P09.06](TASKS.md#task-p09-06) — Chỉ tăng demand khi checkout nghẽn → bán không vượt trần checkout.
- [ ] [P09.07](TASKS.md#task-p09-07) — Đặt ví thiếu 1 để mua 100 → Max và mua từng cấp cho cùng số dư.
- [ ] [P09.08](TASKS.md#task-p09-08) — Chuyển lô qua ba kho và bán → mastery không tăng ngoài lần thu.
- [ ] [P09.09](TASKS.md#task-p09-09) — Hoàn hàng, nhận quà rồi chi tiền → rank không đổi do ba thao tác.
- [ ] [P09.10](TASKS.md#task-p09-10) — Tăng ví và năng suất sau nhận, đủ 5 chuyến thiếu mốc → quota giữ, tuyến kế khóa.
- [ ] [P09.11](TASKS.md#task-p09-11) — Tắt orchard phụ khi cần táo và nước → không đếm hai lần nguồn chung.
- [ ] [P09.12](TASKS.md#task-p09-12) — Đủ hàng sau 30 giây work khi lặp Express → không giao trước mốc 60 giây.
- [ ] [P09.13](TASKS.md#task-p09-13) — Mua tiếp ở trần offline → không vượt 90% hay làm chu kỳ 0.
- [ ] [P09.14](TASKS.md#task-p09-14) — Đủ 3 chuyến, chưa mua research → dùng được Dispatch cơ bản.
- [ ] [P09.15](TASKS.md#task-p09-15) — Đổi chia xuất 0→100% → kế hoạch chỉ rõ thiếu hàng bán nếu có.
- [ ] [P09.16](TASKS.md#task-p09-16) — Giữ rate 120/30/60, giảm chỗ trống từ 300 xuống 150 → ETA đầy từ 10 xuống 5 phút.

## Close

Sửa vấn đề chặn, chạy lại ca lỗi và regression. Cập nhật progress.json, sync, check. Chưa có bằng chứng thì giữ IN_REVIEW/BLOCKED đúng phạm vi.
