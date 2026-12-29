# P03 · Independent review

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

- [ ] [P03.01](TASKS.md#task-p03-01) — Đặt duration bằng 0 trong fixture → validator bắt đúng carrot.
- [ ] [P03.02](TASKS.md#task-p03-02) — Yêu cầu đổi giống khi Growing rồi hủy xác nhận → giữ cycleId và snapshot. Xác nhận hủy vụ thì mất tiến độ vụ, không yield/XP.
- [ ] [P03.03](TASKS.md#task-p03-03) — Spam Plant, replay after reload and try an unavailable type. No second cycle, charge or unlock.
- [ ] [P03.04](TASKS.md#task-p03-04) — So 14.999 ms và 15.000 ms khi không buff ở ba FPS → đúng một biên chín.
- [ ] [P03.05](TASKS.md#task-p03-05) — Thu khi kho chật, tắt animation và thử lại → sản phẩm còn tại nguồn hoặc đúng một lô.
- [ ] [P03.06](TASKS.md#task-p03-06) — Stock vượt available một món → không âm kho, không tăng tiền.
- [ ] [P03.07](TASKS.md#task-p03-07) — Để kệ rỗng qua nhiều lượt rồi nạp 4 → không tích lượt bán khống, tối đa 160 ở giá gốc.
- [ ] [P03.08](TASKS.md#task-p03-08) — Tắt NPC hoặc đổi pool 8→16 → tổng món bán, tồn và tiền như nhau, giỏ phải khớp khi bật.
- [ ] [P03.09](TASKS.md#task-p03-09) — Chờ lâu mà chưa bán → mục tiêu sale chưa hoàn thành.
- [ ] [P03.10](TASKS.md#task-p03-10) — Hide stock, cancel and reload at zero. Never award a second chest. Pending output still blocks Plant.
- [ ] [P03.11](TASKS.md#task-p03-11) — Bỏ frame thu cuối → kho vẫn nhận đúng một lô, kệ đọc được.
- [ ] [P03.12](TASKS.md#task-p03-12) — Reload từng bước khi còn 3 món trên kệ → không cấp lại rương hoặc trả lại món đã bán.
- [ ] [P03.13](TASKS.md#task-p03-13) — Đã có save preview → root tách hồ sơ, nhập theo xác nhận mới đổi dữ liệu.

## Close

Sửa vấn đề chặn, chạy lại ca lỗi và regression. Cập nhật progress.json, sync, check. Chưa có bằng chứng thì giữ IN_REVIEW/BLOCKED đúng phạm vi.
