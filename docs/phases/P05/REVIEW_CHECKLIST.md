# P05 · Independent review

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

- [ ] [P05.01](TASKS.md#task-p05-01) — Bán hết trước khi gọi Rush → vé chưa dùng không mất.
- [ ] [P05.02](TASKS.md#task-p05-02) — Chờ qua mốc khi chưa có sale → không khởi chạy bằng giờ đơn thuần.
- [ ] [P05.03](TASKS.md#task-p05-03) — Tăng NPC nhưng chỉ có một món → không trả tiền combo hoặc lượt dư.
- [ ] [P05.04](TASKS.md#task-p05-04) — Chỉ tiếp kệ nửa sau event → tách rõ nhu cầu hụt và lượng bán thật.
- [ ] [P05.05](TASKS.md#task-p05-05) — Đóng/mở summary hai lần → tổng receipt không đổi, không thưởng thêm.
- [ ] [P05.06](TASKS.md#task-p05-06) — Expand Family→Mixed→Crop khi Mega đang chạy → một pedestal, cùng cycle/progress/pending choice.
- [ ] [P05.07](TASKS.md#task-p05-07) — Không chăm lượt đầu → đủ cẩu theo thời gian cơ bản 7 phút.
- [ ] [P05.08](TASKS.md#task-p05-08) — Feed khi chỉ có sample khóa hoặc hàng escrow → không tiêu.
- [ ] [P05.09](TASKS.md#task-p05-09) — Đổi cân nặng qua 10.000 kg → số thật tăng, bounds hiển thị chịu trần.
- [ ] [P05.10](TASKS.md#task-p05-10) — Reload giữa cẩu và Resolve → một PendingChoice, không tự bán.
- [ ] [P05.11](TASKS.md#task-p05-11) — Skip hai lần rồi trưng bày → không trả tiền hay reroll.
- [ ] [P05.12](TASKS.md#task-p05-12) — Ép xe ghé khi chọn Mega → không giật camera hoặc làm mất lựa chọn.

## Close

Sửa vấn đề chặn, chạy lại ca lỗi và regression. Cập nhật progress.json, sync, check. Chưa có bằng chứng thì giữ IN_REVIEW/BLOCKED đúng phạm vi.
