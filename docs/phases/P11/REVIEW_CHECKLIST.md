# P11 · Independent review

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

- [ ] [P11.01](TASKS.md#task-p11-01) — Dùng 36 animal pens trước split → grant đủ 36 ranch plots; home ownership giữ nguyên, crop slots được giải phóng.
- [ ] [P11.02](TASKS.md#task-p11-02) — At Stage 3 / Tier 6 with 50m but without earned route 4, Tier 7 purchase remains rejected. After the genuine route milestone, run 6→7→8→9 and route progression; no fixture unlock flag, scene event or expansion receipt substitutes for the required player achievements.
- [ ] [P11.03](TASKS.md#task-p11-03) — Không trúng hạt hiếm → vẫn mở được hai giống cuối bằng điều kiện chuẩn. So thêm hạn mức §5.4 cho cả 17 giống, từng giống Legendary, Mythic, Secret được chọn có 1 gói.
- [ ] [P11.04](TASKS.md#task-p11-04) — Ép ba kết quả muộn tại biên nguồn thích hợp → đúng protection và Collection.
- [ ] [P11.05](TASKS.md#task-p11-05) — Đổi trái cây sẵn có giữa mẻ kem → output không đổi theo kho mới.
- [ ] [P11.06](TASKS.md#task-p11-06) — Recipe sữa bò chỉ có sữa dê → không chạy; pig source truffle vắng → unlock/source validator báo đúng ID.
- [ ] [P11.07](TASKS.md#task-p11-07) — Áp preset cũ khi có đơn mới và mẫu khóa → revalidate, không tiêu khóa hoặc đổi quota.
- [ ] [P11.08](TASKS.md#task-p11-08) — Five deliveries without the route milestone must not unlock the next route. A fixture-provided Tier 9 flag must not be copied into an actual player save or count as evidence that routes 4–10 were earned.
- [ ] [P11.09](TASKS.md#task-p11-09) — Tăng bậc Galaxy nhiều lần rồi về tuyến cũ → vẫn chơi được, quota cũ giữ.
- [ ] [P11.10](TASKS.md#task-p11-10) — Mở skin ở ngưỡng mastery → không ép roll hiếm cho vụ sau.
- [ ] [P11.11](TASKS.md#task-p11-11) — So 10²⁴−1 với 10²⁴ và ×1000 → đúng ranh giới bậc.
- [ ] [P11.12](TASKS.md#task-p11-12) — Hai ví rút gọn giống nhau lệch 1 → tooltip và giao dịch vẫn phân biệt.
- [ ] [P11.13](TASKS.md#task-p11-13) — Đổi giữa ba preset với cùng input → thấy đánh đổi rate và nơi nghẽn.
- [ ] [P11.14](TASKS.md#task-p11-14) — Gặp ID lạ trong save P10 → giữ bản gốc, không xóa đơn hoặc mẻ.
- [ ] [P11.15](TASKS.md#task-p11-15) — Tăng qty 1.000→10²¹ cùng bố cục → số sprite không tăng theo qty.

## Close

Sửa vấn đề chặn, chạy lại ca lỗi và regression. Cập nhật progress.json, sync, check. Chưa có bằng chứng thì giữ IN_REVIEW/BLOCKED đúng phạm vi.
