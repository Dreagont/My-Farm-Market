# P16 · Independent review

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

- [ ] [P16.01](TASKS.md#task-p16-01) — Disable rendering: the same authoritative entities still exist, rather than disappearing with a backdrop image.
- [ ] [P16.02](TASKS.md#task-p16-02) — Skip the final work frame: the command result is unchanged and the pose returns to its correct state.
- [ ] [P16.03](TASKS.md#task-p16-03) — Leave shelves empty across service slots: customers may move, but no revenue receipt is created.
- [ ] [P16.04](TASKS.md#task-p16-04) — Disable harvest effects and harvest the same cycle: the result is still exactly 4 carrots.
- [ ] [P16.05](TASKS.md#task-p16-05) — Block the bridge in a test fixture and target the opposite bank: navigation must not cross water.
- [ ] [P16.06](TASKS.md#task-p16-06) — Fill storage when the batch completes, reload twice, then free one slot: exactly 1 juice is received.
- [ ] [P16.07](TASKS.md#task-p16-07) — Reduce the wallet to one less than a quote: both UI and command handler reject the purchase consistently.
- [ ] [P16.08](TASKS.md#task-p16-08) — Mute audio, reduce motion and skip coin travel: wallet and inventory match the full-effects run.
- [ ] [P16.09](TASKS.md#task-p16-09) — Run the same scene and timeline on Low and Ultra: authoritative snapshots match and only specified presentation features differ.
- [ ] [P16.10](TASKS.md#task-p16-10) — Terminate before and after a sale commit: recovery yields the complete before-state or after-state with no duplicate receipt.
- [ ] [P16.11](TASKS.md#task-p16-11) — Hide a critical button or insert a sprite with the wrong density in an isolated review fixture: the reviewer identifies it and inspects the corrected capture.
- [ ] [P16.12](TASKS.md#task-p16-12) — Remove a required compact desktop capture or its build identity: the gate remains unverified until the correct evidence is inspected.

## Close

Sửa vấn đề chặn, chạy lại ca lỗi và regression. Cập nhật progress.json, sync, check. Chưa có bằng chứng thì giữ IN_REVIEW/BLOCKED đúng phạm vi.
