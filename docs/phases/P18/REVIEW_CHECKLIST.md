# P18 · Independent review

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

- [ ] [P18.01](TASKS.md#task-p18-01) — Use two legal layouts with equivalent qualifications: both may expand. Waiting alone never grants the stage.
- [ ] [P18.02](TASKS.md#task-p18-02) — Compare zero, one and 36 occupied pen-cell fixtures: grants and freed home plots follow the same rule.
- [ ] [P18.03](TASKS.md#task-p18-03) — Split during animal cycles and machine batches: each source ID has one outcome and recovery produces a valid complete state.
- [ ] [P18.04](TASKS.md#task-p18-04) — Request better feed without its inputs: no free productivity is granted; happiness changes do not create unaccounted inventory.
- [ ] [P18.05](TASKS.md#task-p18-05) — Run a tractor against ineligible plots: no yield is invented, and its activity corresponds to actual eligible work.
- [ ] [P18.06](TASKS.md#task-p18-06) — Fill all 36 pen slots and inspect each entity: none becomes unreachable or leaves legal bounds.
- [ ] [P18.07](TASKS.md#task-p18-07) — Finish Great Ranch without route 4: the Tier 7 preview remains locked with the correct reason and P18 can still close after its own requirements.
- [ ] [P18.08](TASKS.md#task-p18-08) — Let retail, export and a machine compete for the same incoming batch: conservation and priority remain correct.
- [ ] [P18.09](TASKS.md#task-p18-09) — Follow a pre-migration notification about a home pen after commit: it opens that same entity in ranch.
- [ ] [P18.10](TASKS.md#task-p18-10) — Close the browser during transport: reload recovers the valid before-state or after-state without missing animals.
- [ ] [P18.11](TASKS.md#task-p18-11) — Fail immediately before and after atomic completion: there is one valid stage and at most one expansion charge.
- [ ] [P18.12](TASKS.md#task-p18-12) — Change only activeMap, preset or rendering frequency: all economic state must match, not just the wallet.

## Close

Sửa vấn đề chặn, chạy lại ca lỗi và regression. Cập nhật progress.json, sync, check. Chưa có bằng chứng thì giữ IN_REVIEW/BLOCKED đúng phạm vi.
