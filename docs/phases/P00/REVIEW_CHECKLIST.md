# P00 · Independent review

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

- [ ] [P00.01](TASKS.md#task-p00-01) — Đổi HEAD trong checkout thử → biên bản lấy SHA mới và phát hiện diff cũ.
- [ ] [P00.02](TASKS.md#task-p00-02) — Mở lại snapshot trước scaffold → khớp byte demo và hai nguồn.
- [ ] [P00.03](TASKS.md#task-p00-03) — Xoá node_modules ở checkout thử → npm ci và build bằng lockfile.
- [ ] [P00.04](TASKS.md#task-p00-04) — Import sim trong tiến trình thiếu window → không nạp Pixi hoặc DOM.
- [ ] [P00.05](TASKS.md#task-p00-05) — Cài lỗi kiểu trên nhánh thử → typecheck phải trả mã lỗi.
- [ ] [P00.06](TASKS.md#task-p00-06) — Serve dưới thư mục con → hai entry tải asset không quay về origin root.
- [ ] [P00.07](TASKS.md#task-p00-07) — Ngắt một asset lúc boot rồi Retry → đúng build ID, chỉ một app sống.
- [ ] [P00.08](TASKS.md#task-p00-08) — Thay một asset key bằng ID lạ → chỉ rõ file, ID và field.
- [ ] [P00.09](TASKS.md#task-p00-09) — Làm hỏng một import trong PR thử → check đỏ, sửa xong mới xanh.
- [ ] [P00.10](TASKS.md#task-p00-10) — Check thất bại → không publish artifact lỗi, kiểm build ID bản đang chạy.
- [ ] [P00.11](TASKS.md#task-p00-11) — Bỏ quyền dùng một sprite khỏi manifest thử → rà soát chặn đưa vào release.
- [ ] [P00.12](TASKS.md#task-p00-12) — Mở hướng dẫn từ checkout sạch và phục hồi artifact cũ ở môi trường thử → xem đúng build.

## Close

Sửa vấn đề chặn, chạy lại ca lỗi và regression. Cập nhật progress.json, sync, check. Chưa có bằng chứng thì giữ IN_REVIEW/BLOCKED đúng phạm vi.
