# P19 · Independent review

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

- [ ] [P19.01](TASKS.md#task-p19-01) — Run all four presets with one seed and timeline: authoritative state is identical and only declared visual features differ.
- [ ] [P19.02](TASKS.md#task-p19-02) — Change time/weather while another map is active: returning uses the current clock without running hidden-map lighting updates.
- [ ] [P19.03](TASKS.md#task-p19-03) — Move a tree or building: only the affected shadow area is invalidated and render targets do not leak.
- [ ] [P19.04](TASKS.md#task-p19-04) — Resize, zoom and restore context: reflection/shore alignment stays correct and cosmetic water never consumes gameplay RNG.
- [ ] [P19.05](TASKS.md#task-p19-05) — Enable reduced motion and switch away: cosmetic work falls or stops, but the weather timeline and mutation rules remain unchanged.
- [ ] [P19.06](TASKS.md#task-p19-06) — Use the highest valid bloom setting: text stays sharp, and turning effects off still leaves alternative information.
- [ ] [P19.07](TASKS.md#task-p19-07) — Lose WebGL context during a map switch: Retry restores a legal scene at the same revision without NewGame.
- [ ] [P19.08](TASKS.md#task-p19-08) — Switch repeatedly and then hide the tab: only the active-map ambience existed beforehand and cosmetic activity stops afterward.
- [ ] [P19.09](TASKS.md#task-p19-09) — Extend the same sequence from 100 to 200 switches: live resources do not rise linearly and exactly one map renders.
- [ ] [P19.10](TASKS.md#task-p19-10) — Render the same sales trace on Low and Ultra: actor counts differ but receipt totals and shelf depletion agree.
- [ ] [P19.11](TASKS.md#task-p19-11) — Remove a required feature from a comparison run: coverage rejects the run as evidence of an equivalent optimization.
- [ ] [P19.12](TASKS.md#task-p19-12) — Remove the resized desktop evidence. The review stays incomplete even when full-window captures are present.

## Close

Sửa vấn đề chặn, chạy lại ca lỗi và regression. Cập nhật progress.json, sync, check. Chưa có bằng chứng thì giữ IN_REVIEW/BLOCKED đúng phạm vi.
