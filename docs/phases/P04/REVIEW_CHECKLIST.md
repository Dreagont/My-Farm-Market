# P04 · Independent review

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

- [ ] [P04.01](TASKS.md#task-p04-01) — Ở Stage 1 mua plot 13 → từ chối; ở Stage 2 mua cùng ordinal ở tọa độ hợp lệ khác → cùng giá.
- [ ] [P04.02](TASKS.md#task-p04-02) — Giảm ví sau preview và double-click → không mua theo ví cũ.
- [ ] [P04.03](TASKS.md#task-p04-03) — Dời ruộng đang lớn rồi thử cất → giữ vụ khi dời, chặn cất.
- [ ] [P04.04](TASKS.md#task-p04-04) — Chắn điểm tiếp cận cuối rồi Cancel → không mất phí hay kẹt nhân vật.
- [ ] [P04.05](TASKS.md#task-p04-05) — Đủ tiền nhưng chưa Grand Opening → không nâng riêng tier 4; nâng tier 3 đầy kệ vẫn bảo toàn hàng.
- [ ] [P04.06](TASKS.md#task-p04-06) — Chưa có tut.restaurant → wheat chưa mở, apple tái vụ không clone cây.
- [ ] [P04.07](TASKS.md#task-p04-07) — Race two tabs, reload after commit before reveal, retry and skip twice. Recover exactly one order. Reject stale supply quotes and prevent quota refill across rollback.
- [ ] [P04.08](TASKS.md#task-p04-08) — Đổi kỳ giữa hai sale → receipt cũ giữ giá, món sau theo kỳ mới.
- [ ] [P04.09](TASKS.md#task-p04-09) — Chỉ còn hàng reserved → restock không rút nguyên liệu.
- [ ] [P04.10](TASKS.md#task-p04-10) — Kho 400/400 rồi giải phóng chỗ → giữ và nhận output đúng một lần.
- [ ] [P04.11](TASKS.md#task-p04-11) — Trừ tiền khả dụng bằng giao dịch khác → gợi ý mua cập nhật ngay.
- [ ] [P04.12](TASKS.md#task-p04-12) — Mở lại fixture P03 với kệ dở → giữ ownership, tier và đất.

## Close

Sửa vấn đề chặn, chạy lại ca lỗi và regression. Cập nhật progress.json, sync, check. Chưa có bằng chứng thì giữ IN_REVIEW/BLOCKED đúng phạm vi.
