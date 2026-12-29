# P14 · Independent review

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.1](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

Đọc yêu cầu gốc, source contract, diff và artifacts thật; không dựa riêng vào tóm tắt người viết. Theo [review workflow](../../rules/REVIEW_WORKFLOW.md).

## Scope and evidence

- [ ] Dependency và trạng thái tiến độ khớp implementation.
- [ ] Không bỏ features, không sửa giá/odds/expected để qua gate.
- [ ] Save/ledger/production IDs được bảo vệ và có ca từ chối.
- [ ] Ảnh bắt buộc đã mở, có viewport/build/observations; animation và performance được đo thật.
- [ ] Người review được ghi đúng; độc lập chỉ khi người khác thực sự đọc bản cuối.

## Try to disprove

- [ ] [P14.01](TASKS.md#task-p14-01) — Bỏ một ca chặn release khỏi biên bản → không thể kết luận sẵn sàng.
- [ ] [P14.02](TASKS.md#task-p14-02) — Ignore the truck and keep Mega during an unlucky playthrough: measure the first-30 outcome, then the later expansion and Research outcomes through real UI without moving Research back into minute 30.
- [ ] [P14.03](TASKS.md#task-p14-03) — Change investment priority at the same seed and input budget: compare each stage gate, cashflow and ETA, and identify whether the result came from a model, automated UI or a human session.
- [ ] [P14.04](TASKS.md#task-p14-04) — Mua Max rồi hoàn/hủy luân phiên → không tạo lợi nhuận rỗng hoặc tăng Rank.
- [ ] [P14.05](TASKS.md#task-p14-05) — Cùng save và viewport trên ba engine → ghi sai khác, ghi rõ PC thật và cấu hình.
- [ ] [P14.06](TASKS.md#task-p14-06) — So cảnh nhẹ và nặng trên cùng preset → lưu mẫu p95 và diễn biến bộ nhớ 30 phút.
- [ ] [P14.07](TASKS.md#task-p14-07) — Thêm Rush và mưa vào farm kín → đo lại chi phí, không gỡ nội dung.
- [ ] [P14.08](TASKS.md#task-p14-08) — Thử từng schema đã phát hành và schema tương lai → không reset hay ghi đè save lạ.
- [ ] [P14.09](TASKS.md#task-p14-09) — Ngắt giữa commit khi mất writer → không nhân tiền, có lối phục hồi.
- [ ] [P14.10](TASKS.md#task-p14-10) — Xóa nguồn mở SKU trong bản thử → chặn dù vẫn đủ số ID.
- [ ] [P14.11](TASKS.md#task-p14-11) — Từ chối xuất dữ liệu rồi xem request mạng → không có save hoặc telemetry tự gửi.
- [ ] [P14.12](TASKS.md#task-p14-12) — Đổi build sau báo cáo → không dùng chứng cứ cũ cho candidate mới khi chưa đối chiếu.
- [ ] [P14.13](TASKS.md#task-p14-13) — Mở URL HTTPS từ cache cũ rồi refresh → build ID và base đúng, save còn nguyên.
- [ ] [P14.14](TASKS.md#task-p14-14) — Dùng artifact trước không đọc schema mới trong môi trường thử → ngăn ghi, thử hotfix tương thích.
- [ ] [P14.15](TASKS.md#task-p14-15) — Còn một blocker trong danh sách → không đóng P14 hay đẩy hạng mục bắt buộc qua roadmap.

## Close

Sửa vấn đề chặn, chạy lại ca lỗi và regression. Cập nhật progress.json, sync, check. Chưa có bằng chứng thì giữ IN_REVIEW/BLOCKED đúng phạm vi.
