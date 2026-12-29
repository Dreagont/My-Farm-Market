# P17 · Independent review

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

- [ ] [P17.01](TASKS.md#task-p17-01) — Wait beyond 90 minutes without meeting requirements: expansion stays locked. Meet all conditions earlier: a quote becomes available.
- [ ] [P17.02](TASKS.md#task-p17-02) — Change an entity or the wallet after preview: confirmation revalidates or requests a fresh quote.
- [ ] [P17.03](TASKS.md#task-p17-03) — Double-click and reload at each injected boundary: recovery is a valid before-state or after-state with conserved assets.
- [ ] [P17.04](TASKS.md#task-p17-04) — Move a machine after its 3 apples were consumed while juice is pending: it remains one batch with no reset or reminted output.
- [ ] [P17.05](TASKS.md#task-p17-05) — Inject a quota error during commit: wallet, stage and assets all remain before-state; retrying the same ID commits once.
- [ ] [P17.06](TASKS.md#task-p17-06) — Switch 100 times on the same timeline: authoritative state matches a fixed-view run and counters/listeners stabilize.
- [ ] [P17.07](TASKS.md#task-p17-07) — Prioritize a shelf whose stock is reserved or locked: the stocker cannot take it and the panel explains why.
- [ ] [P17.08](TASKS.md#task-p17-08) — Increase demand while checkout is saturated: sales cannot exceed checkout capacity; changing visual pool size preserves totals.
- [ ] [P17.09](TASKS.md#task-p17-09) — Disable the relevant employee policy in a fixture: its benefit disappears from the correct bottleneck rather than remaining hidden.
- [ ] [P17.10](TASKS.md#task-p17-10) — Follow an old notification after its entity moved: focus the current location or report staleness, without creating a duplicate.
- [ ] [P17.11](TASKS.md#task-p17-11) — Skip twice and reload: fees, stage and stock match the full presentation and only one opening ticket exists.
- [ ] [P17.12](TASKS.md#task-p17-12) — Remove one asset class from a migration plan: conservation validation fails even when the wallet total still matches.

## Close

Sửa vấn đề chặn, chạy lại ca lỗi và regression. Cập nhật progress.json, sync, check. Chưa có bằng chứng thì giữ IN_REVIEW/BLOCKED đúng phạm vi.
