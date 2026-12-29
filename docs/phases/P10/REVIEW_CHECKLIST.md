# P10 · Independent review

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

- [ ] [P10.01](TASKS.md#task-p10-01) — Phát hide hai lần trước resume → chỉ tính một đoạn vắng.
- [ ] [P10.02](TASKS.md#task-p10-02) — So F30 ở 70% và 90% trong 8 giờ → đúng 5h36 và 7h12 work.
- [ ] [P10.03](TASKS.md#task-p10-03) — Buff hết giữa khoảng vắng → sau deadline dùng tốc độ mới, không kéo dài buff.
- [ ] [P10.04](TASKS.md#task-p10-04) — Chia 24 giờ thành 24 đoạn offline cùng lịch/seed, giữ remainder → cùng state kinh tế.
- [ ] [P10.05](TASKS.md#task-p10-05) — So batch với engine tham chiếu trước và sau ngưỡng đầy kho → ledger và cursor trùng.
- [ ] [P10.06](TASKS.md#task-p10-06) — Đổi kích thước chunk → cùng record, protected qty và trạng thái RNG.
- [ ] [P10.07](TASKS.md#task-p10-07) — Có Harvester nhưng tắt so với chưa mua → cùng dừng ở một vụ chín.
- [ ] [P10.08](TASKS.md#task-p10-08) — Đầy kho, Auto Stocker bật và kệ đang bán → consumer giải phóng chỗ, nguồn chạy lại, không chia lặp.
- [ ] [P10.09](TASKS.md#task-p10-09) — Tắt worker sau READY trước COMMITTED → resume từ mốc durable gần nhất.
- [ ] [P10.10](TASKS.md#task-p10-10) — Lùi đồng hồ một ngày rồi trả lại → không giảm watermark hoặc cấp lại quà.
- [ ] [P10.11](TASKS.md#task-p10-11) — Thêm chi phí feed trong khoảng vắng → báo net khớp ví, không nhầm gross.
- [ ] [P10.12](TASKS.md#task-p10-12) — Tắt FX sau 30 ngày → còn lựa chọn chờ và record thật, không phát từng chuyến.
- [ ] [P10.13](TASKS.md#task-p10-13) — Abort commit report → không có watermark mới với state cũ hoặc nhân thưởng.
- [ ] [P10.14](TASKS.md#task-p10-14) — So 30 ngày với 1+7+22 cùng mode → cùng kinh tế, ghi cả thời gian và bộ nhớ.
- [ ] [P10.15](TASKS.md#task-p10-15) — Tách chunk trước/sau biên giờ → chỉ reset theo kỳ, không theo số lần mở lại.
- [ ] [P10.16](TASKS.md#task-p10-16) — Mở browser khác với profile trống → thấy đường backup/import và giải thích save cục bộ.

## Close

Sửa vấn đề chặn, chạy lại ca lỗi và regression. Cập nhật progress.json, sync, check. Chưa có bằng chứng thì giữ IN_REVIEW/BLOCKED đúng phạm vi.
