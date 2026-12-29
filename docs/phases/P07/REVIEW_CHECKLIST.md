# P07 · Independent review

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

- [ ] [P07.01](TASKS.md#task-p07-01) — Giao 7 rồi đủ 8 carrot trước khi có Export → chỉ đủ 8 mới nhận kit một lần.
- [ ] [P07.02](TASKS.md#task-p07-02) — Cắt feed giữa hai chu kỳ rồi thêm lại → không chết hoặc sản xuất miễn phí.
- [ ] [P07.03](TASKS.md#task-p07-03) — Dùng hết starter feed → còn đường mua lại, không tự cấp bộ mới.
- [ ] [P07.04](TASKS.md#task-p07-04) — Đổi recipe giữa mẻ và dời máy → 3 táo đã trừ chỉ ra 1 juice.
- [ ] [P07.05](TASKS.md#task-p07-05) — Hai máy cùng đòi 3 táo cuối → chỉ một máy nhận đủ nguyên liệu.
- [ ] [P07.06](TASKS.md#task-p07-06) — Kho đầy lúc máy xong, reload rồi giải phóng 1 chỗ → nhận đúng một juice.
- [ ] [P07.07](TASKS.md#task-p07-07) — Tắt giữa vụ rồi bật lại → không hồi tố hoặc tạo duration 0.
- [ ] [P07.08](TASKS.md#task-p07-08) — Lock selected type or fill output. No fallback, spending, chest roll or progress. Unlock and retry.
- [ ] [P07.09](TASKS.md#task-p07-09) — Thu tay trùng deadline auto → một cycleId chỉ ra một lần hàng.
- [ ] [P07.10](TASKS.md#task-p07-10) — Chỉ còn 3 táo giữ cho máy và mẫu khóa → kệ trống, máy vẫn có quyền dùng phần giữ.
- [ ] [P07.11](TASKS.md#task-p07-11) — Hai chuồng tranh feed sát mức giữ → đúng ưu tiên, không ăn vào dự trữ.
- [ ] [P07.12](TASKS.md#task-p07-12) — Chọn ô chín và chưa chín → chỉ ô hợp lệ thay đổi, có kết quả riêng.
- [ ] [P07.13](TASKS.md#task-p07-13) — Tắt công cụ rồi làm đầy kho → UI phân biệt Off và Blocked, mở đúng nơi sửa.
- [ ] [P07.14](TASKS.md#task-p07-14) — Bán táo trước hướng dẫn rồi reload → còn đường trồng lại, không nhận grant lặp.
- [ ] [P07.15](TASKS.md#task-p07-15) — Khóa toàn bộ input → actual giảm dù capacity lý thuyết giữ nguyên.
- [ ] [P07.16](TASKS.md#task-p07-16) — Cùng output nhưng kệ là nút thắt → gợi ý đổi theo bottleneck, không spam tăng yield.

## Close

Sửa vấn đề chặn, chạy lại ca lỗi và regression. Cập nhật progress.json, sync, check. Chưa có bằng chứng thì giữ IN_REVIEW/BLOCKED đúng phạm vi.
