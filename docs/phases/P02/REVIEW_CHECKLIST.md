# P02 · Independent review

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

- [ ] [P02.01](TASKS.md#task-p02-01) — Chuyển fixture sang Stage 1 khi market chưa mở → switch bị từ chối; đổi footprint ra ngoài bounds → validator bắt lỗi.
- [ ] [P02.02](TASKS.md#task-p02-02) — Đi từ sau ra trước tán → đổi thứ tự vẽ theo chân, HUD luôn trên.
- [ ] [P02.03](TASKS.md#task-p02-03) — Remove a link but keep the same coordinates. The trail and purchase option must disappear.
- [ ] [P02.04](TASKS.md#task-p02-04) — Đi và đứng yên cùng elapsed → kinh tế như nhau.
- [ ] [P02.05](TASKS.md#task-p02-05) — Click bờ bên kia rồi đổi đích giữa đường → bỏ path cũ và chỉ qua cầu.
- [ ] [P02.06](TASKS.md#task-p02-06) — Gõ W/E trong textbox → player đứng yên.
- [ ] [P02.07](TASKS.md#task-p02-07) — Resize khi kéo hoặc mất capture → thả chuột không phát lệnh, click mới chỉ thực hiện một lần.
- [ ] [P02.08](TASKS.md#task-p02-08) — Đổi map rồi resize → camera riêng được phục hồi và target world đúng; camera không phát giao dịch.
- [ ] [P02.09](TASKS.md#task-p02-09) — Xóa mục tiêu lúc đang đi → không thực hiện lệnh tới ID cũ.
- [ ] [P02.10](TASKS.md#task-p02-10) — Cuộn modal trên vị trí ruộng → không zoom hoặc tương tác world.
- [ ] [P02.11](TASKS.md#task-p02-11) — Mờ mái và hiện mái tại cùng điểm click → hitbox không đổi.
- [ ] [P02.12](TASKS.md#task-p02-12) — Mất context khi pan → khôi phục camera và state, không tạo farm mới.

## Close

Sửa vấn đề chặn, chạy lại ca lỗi và regression. Cập nhật progress.json, sync, check. Chưa có bằng chứng thì giữ IN_REVIEW/BLOCKED đúng phạm vi.
