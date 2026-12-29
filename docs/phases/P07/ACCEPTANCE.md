# P07 · Acceptance

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.1](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

## Phase outcomes

- Chuỗi nông sản–chăn nuôi–chế biến tự chạy có điểm nghẽn và cách sửa rõ ràng.
- Dựng chuỗi 5 ô §10/P07, chạy lại F10 ở P09. Kiểm tra reserve, pending, order tutorial. Apple → giữ 3 → start trừ 3 → 1 juice → kệ → sale. Tranh nguồn với máy thứ hai.
- Lưu recipe snapshot, feed, ngân sách và output chờ. Ngắt lúc kho đầy, dời máy và reload hai lần.
- Phân biệt máy thiếu input, bị chặn và tắt. Từ cảnh báo phải tới được nơi sửa. Chơi chuỗi 5 ô.
- Đo throughput thực và tiềm năng tách biệt. Không polling từng món, không cấp đầu vào dự phòng giả.
- All required task evidence is current and inspected; a successful documentation validator does not verify runtime gameplay.

## Task acceptance

| Task | Kết quả cần quan sát |
|---|---|
| [P07.01](TASKS.md#task-p07-01) | Hoàn thành nhận chicken kit đúng một lần |
| [P07.02](TASKS.md#task-p07-02) | Không chết offline, không sản xuất khi thiếu feed; mọi hiệu ứng định lượng theo V3. |
| [P07.03](TASKS.md#task-p07-03) | Không bị kẹt vĩnh viễn vì hết thức ăn |
| [P07.04](TASKS.md#task-p07-04) | Từng input trừ một lần lúc start; output một lần khi complete |
| [P07.05](TASKS.md#task-p07-05) | Hai máy không dùng cùng 3 táo |
| [P07.06](TASKS.md#task-p07-06) | Di chuyển/reload không chạy lại hoặc mất mẻ |
| [P07.07](TASKS.md#task-p07-07) | Bật/tắt không hồi tố sản lượng |
| [P07.08](TASKS.md#task-p07-08) | Replant at zero without any purchase or implicit crop substitution. Keep feed budget separate. Test eligible odds, guaranteed discovery, gated Secret, supply-only offers and zero Planter spending at the relevant gate. |
| [P07.09](TASKS.md#task-p07-09) | Manual và auto cùng thời điểm chỉ thu một lần |
| [P07.10](TASKS.md#task-p07-10) | Không lấy input reserved, specimen locked, order escrow |
| [P07.11](TASKS.md#task-p07-11) | Không dùng toàn bộ nguyên liệu nếu user đặt giữ tối thiểu |
| [P07.12](TASKS.md#task-p07-12) | Có success/failure từng ô; không cần rollback ô đã hợp lệ vì ô khác chưa chín |
| [P07.13](TASKS.md#task-p07-13) | Bấm cảnh báo đưa đúng map/entity; sửa policy từ overview không cần chuyển map lặp. |
| [P07.14](TASKS.md#task-p07-14) | Bán nguyên liệu rồi reload không nhận vô hạn Reconcile retail-only variety after duplicates against the current stage. No grant counts as a paid SKU. |
| [P07.15](TASKS.md#task-p07-15) | Phân biệt rate tiềm năng và rate có hàng thật |
| [P07.16](TASKS.md#task-p07-16) | Không gợi ý nâng output nếu shelf đang giới hạn doanh thu |

## Required evidence

Tất cả task phải VERIFIED/DEPLOYED theo [DoD](../../rules/DEFINITION_OF_DONE.md), cùng build hoặc có phân tích tương thích rõ. Phase cần smoke 3–8 bước, automated/manual/save/balance/gaps/next và review thật. Không đánh dấu gameplay, hình ảnh, hiệu năng hay live đạt chỉ vì tài liệu hoặc validator pass.
