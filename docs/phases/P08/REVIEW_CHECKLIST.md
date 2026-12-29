# P08 · Independent review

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

- [ ] [P08.01](TASKS.md#task-p08-01) — Tier 3+3 SKU+chờ 2 giờ → export vẫn khóa; commit Grand Opening rồi đủ SKU → mở hợp lệ.
- [ ] [P08.02](TASKS.md#task-p08-02) — Đổi năng lực nguồn trước khi tạo thẻ → chuyến đầu theo snapshot riêng, không áp 1.000 cứng.
- [ ] [P08.03](TASKS.md#task-p08-03) — Nâng năng suất ngay sau Accept → quota, tuyến và thưởng vẫn cố định.
- [ ] [P08.04](TASKS.md#task-p08-04) — Hủy và giao tại cùng Ready → chỉ một trạng thái cuối.
- [ ] [P08.05](TASKS.md#task-p08-05) — Chia lô 4 thành 1+1+1+1 ở 25% → cùng xuất 1 với remainder đúng.
- [ ] [P08.06](TASKS.md#task-p08-06) — Giải phóng dần kho sau khi chia 100 → escrow vẫn 25, không chia lại 75.
- [ ] [P08.07](TASKS.md#task-p08-07) — Đặt reserve sau preview → deposit từ chối lượng đã bị giữ.
- [ ] [P08.08](TASKS.md#task-p08-08) — Ngắt sau commit trước hiệu ứng rồi Dispatch lại → không thêm RP hoặc tiền.
- [ ] [P08.09](TASKS.md#task-p08-09) — Hủy khi kho đầy → nhận dần đủ lượng cũ, không RP.
- [ ] [P08.10](TASKS.md#task-p08-10) — Tắt nguồn SKU cuối → không còn ETA hữu hạn, có lý do.
- [ ] [P08.11](TASKS.md#task-p08-11) — Bấm mua hai lần với đúng 10 RP → một hiệu ứng đo được, ví RP về 0.
- [ ] [P08.12](TASKS.md#task-p08-12) — Một món ở kho và một trên kệ → giữ quyền, chưa tính giờ. Đủ 2 cùng SKU tại một nguồn thì phát 90 giây khi hết bận. Khóa hàng sau preview không được bán hoặc tự đổi nguồn.
- [ ] [P08.13](TASKS.md#task-p08-13) — Đã có mưa tự nhiên trước mốc → không buộc đợi hoặc tặng trùng mưa hướng dẫn.
- [ ] [P08.14](TASKS.md#task-p08-14) — Bỏ hint và hoàn thành sớm một nhánh → quyền mở theo hành động, không softlock.
- [ ] [P08.15](TASKS.md#task-p08-15) — Không Lucky/mutation tốt và bỏ truck → vẫn có lộ trình tới expansion 45–90 phút mục tiêu, research sau Stage 2.
- [ ] [P08.16](TASKS.md#task-p08-16) — Lỡ xe, bán táo và trưng bày Mega → vẫn mở đường tới Research khi tải lại.

## Close

Sửa vấn đề chặn, chạy lại ca lỗi và regression. Cập nhật progress.json, sync, check. Chưa có bằng chứng thì giữ IN_REVIEW/BLOCKED đúng phạm vi.
