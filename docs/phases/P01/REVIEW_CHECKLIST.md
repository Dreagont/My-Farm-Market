# P01 · Independent review

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

Đọc yêu cầu gốc, source contract, diff và artifacts thật; không dựa riêng vào tóm tắt người viết. Theo [review workflow](../../rules/REVIEW_WORKFLOW.md).

## Scope and evidence

- [ ] Dependency và trạng thái tiến độ khớp implementation.
- [ ] Không bỏ features, không sửa giá/odds/expected để qua gate.
- [ ] Save/ledger/production IDs được bảo vệ và có ca từ chối.
- [ ] Ảnh bắt buộc đã mở, có viewport/build/observations; animation và performance được đo thật.
- [ ] Người review được ghi đúng; độc lập chỉ khi người khác thực sự đọc bản cuối.

## Try to disprove

- [ ] [P01.01](TASKS.md#task-p01-01) — Đổi ví thành 10²⁴+1 → codec giữ đúng chữ số cuối sau trừ 1.
- [ ] [P01.02](TASKS.md#task-p01-02) — Khởi tạo rồi reload → đúng 1 plot owned, 1 quyền gieo, 0 tiền; không hiện market/ranch.
- [ ] [P01.03](TASKS.md#task-p01-03) — Chia đôi đoạn tại deadline → không lặp event đúng biên.
- [ ] [P01.04](TASKS.md#task-p01-04) — Tăng 100 particle → cursor RNG gameplay không đổi.
- [ ] [P01.05](TASKS.md#task-p01-05) — Gửi lại cùng commandId rồi hai lệnh khác cùng revision → không tiêu hai lần.
- [ ] [P01.06](TASKS.md#task-p01-06) — Đổi hàng từ free sang reserved → available giảm, tổng sở hữu và tiền giữ.
- [ ] [P01.07](TASKS.md#task-p01-07) — Abort sau write trước complete → reload không thấy nửa giao dịch.
- [ ] [P01.08](TASKS.md#task-p01-08) — Cắt nguồn sau lệnh critical trước mốc 10 s → current hoặc backup nguyên vẹn.
- [ ] [P01.09](TASKS.md#task-p01-09) — Đánh thức writer cũ sau đổi epoch → CAS cũ bị từ chối.
- [ ] [P01.10](TASKS.md#task-p01-10) — Nhập schema tương lai sau preview → main và backup giữ nguyên.
- [ ] [P01.11](TASKS.md#task-p01-11) — Làm hỏng cả hai bản → cho xuất bản lỗi, không tự NewGame.
- [ ] [P01.12](TASKS.md#task-p01-12) — Rút quota lúc lưu → không báo Saved, vẫn có hành động phục hồi.
- [ ] [P01.13](TASKS.md#task-p01-13) — Replay lại seed với bước đồng hồ khác → state và RNG khớp.
- [ ] [P01.14](TASKS.md#task-p01-14) — Mở title từ tab chỉ đọc → không có đường ghi đè save.

## Close

Sửa vấn đề chặn, chạy lại ca lỗi và regression. Cập nhật progress.json, sync, check. Chưa có bằng chứng thì giữ IN_REVIEW/BLOCKED đúng phạm vi.
