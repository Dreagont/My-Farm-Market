# P13 · Independent review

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

- [ ] [P13.01](TASKS.md#task-p13-01) — Xóa một frame ready khỏi manifest thử → phát hiện đúng contentId và state.
- [ ] [P13.02](TASKS.md#task-p13-02) — Pan ở các zoom qua bờ sông và cầu → không hở đường ghép, hit vẫn đúng.
- [ ] [P13.03](TASKS.md#task-p13-03) — Đổi sản lượng và preset cùng cây hiếm → giữ dấu chín, tối đa 49 cây minh họa mỗi ruộng gần.
- [ ] [P13.04](TASKS.md#task-p13-04) — Bỏ nhãn màu và đối chiếu từng tier/máy/loài → còn phân biệt bằng hình và icon.
- [ ] [P13.05](TASKS.md#task-p13-05) — Sau 100 lượt, về cảnh nhẹ → actor/pool không tăng vô hạn.
- [ ] [P13.06](TASKS.md#task-p13-06) — Chuyển starved↔blocked với màu bị loại → đọc được bằng biểu tượng và lý do.
- [ ] [P13.07](TASKS.md#task-p13-07) — Tắt shader trong mưa và ban đêm → vẫn đọc world, cùng tiến trình thu.
- [ ] [P13.08](TASKS.md#task-p13-08) — Mute rồi ẩn/hiện tab → không dồn âm và còn feedback bằng hình.
- [ ] [P13.09](TASKS.md#task-p13-09) — Bỏ chứng từ nguồn một track thử → không đưa track đó vào artifact.
- [ ] [P13.10](TASKS.md#task-p13-10) — Resize khi đang gõ ở panel dài → còn CTA, giữ focus, cuộn không zoom world.
- [ ] [P13.11](TASKS.md#task-p13-11) — Dùng phím và tắt tiếng/chuyển động → vẫn hoàn thành loop, focus trở về. Remove an English label in an isolated fixture. Coverage must fail even if the UI falls back silently.
- [ ] [P13.12](TASKS.md#task-p13-12) — Cho Rush, record và VIP trùng lúc → không mất hoặc che lựa chọn.
- [ ] [P13.13](TASKS.md#task-p13-13) — Giữ seed/camera khi đổi viewport và preset → đọc ảnh mới, ghi clipping và chụp lại sau sửa.
- [ ] [P13.14](TASKS.md#task-p13-14) — Dùng production bundle từ profile sạch → không mở được debug/grant từ UI.

## Close

Sửa vấn đề chặn, chạy lại ca lỗi và regression. Cập nhật progress.json, sync, check. Chưa có bằng chứng thì giữ IN_REVIEW/BLOCKED đúng phạm vi.
