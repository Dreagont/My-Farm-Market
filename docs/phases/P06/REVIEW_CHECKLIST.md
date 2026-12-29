# P06 · Independent review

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

- [ ] [P06.01](TASKS.md#task-p06-01) — Ép mẫu ở hai phía mọi ranh giới nửa mở → đúng một nhánh, bảng thật giữ nguyên.
- [ ] [P06.02](TASKS.md#task-p06-02) — Reload sát lần Golden và thu lại → một grant thay roll thường.
- [ ] [P06.03](TASKS.md#task-p06-03) — Ép nhánh Giant cùng mutation → tối đa một candidate.
- [ ] [P06.04](TASKS.md#task-p06-04) — Ép mẫu trên yield 1 → ordinary 0, sample 1.
- [ ] [P06.05](TASKS.md#task-p06-05) — Tách lô rồi nhập lại → không nhân bonus hay sinh hạt mới.
- [ ] [P06.06](TASKS.md#task-p06-06) — Khóa mẫu duy nhất và chạy mọi consumer → không nguồn tự động nào lấy được.
- [ ] [P06.07](TASKS.md#task-p06-07) — Đổi mẫu trưng bày → không clone bản cũ và không mất kỷ lục.
- [ ] [P06.08](TASKS.md#task-p06-08) — Gộp pile lớn có record và lock riêng → giữ cả hai cùng tổng qty.
- [ ] [P06.09](TASKS.md#task-p06-09) — Reload giữa kỳ sau mua → giữ nguyên ba offer và stock đã trừ.
- [ ] [P06.10](TASKS.md#task-p06-10) — Nhận táo tại shop rồi thử lại trên xe → chung grant, không phát lần hai.
- [ ] [P06.11](TASKS.md#task-p06-11) — Cho xe đỗ sát đường đi → không sửa walkability hoặc nhầm chức năng xe.
- [ ] [P06.12](TASKS.md#task-p06-12) — Tắt FX trước lúc thu rồi reload → giữ mẫu, record, cursor và thông báo quan trọng.

## Close

Sửa vấn đề chặn, chạy lại ca lỗi và regression. Cập nhật progress.json, sync, check. Chưa có bằng chứng thì giữ IN_REVIEW/BLOCKED đúng phạm vi.
