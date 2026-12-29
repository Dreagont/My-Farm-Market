# P09 · Acceptance

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.1](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

## Phase outcomes

- Mixed Farm tăng đến 36 ô chung, siêu thị T4–6 và lựa chọn đầu tư dài hạn có đánh đổi.
- Khai báo ID tuyến và nguồn cùng graph trước, rà mở khóa tích hợp khi đủ tuyến. Kiểm tra các điểm neo và graph nguồn. Quote → mua → thay rate → ETA mới → template lặp theo cooldown.
- Giữ quota cũ và lợi ích nâng cấp. Thử supply chung táo/nước, hoàn đơn và đếm sai Rank.
- Xem trước Buy Max, thời gian hoàn vốn, nguyên nhân nghẽn, công suất và kế hoạch trước khi rời.
- Đo tìm Max và mức tăng object ở số lớn. Không lặp theo qty hoặc biến số rút gọn thành giá giao dịch.
- All required task evidence is current and inspected; a successful documentation validator does not verify runtime gameplay.

## Task acceptance

| Task | Kết quả cần quan sát |
|---|---|
| [P09.01](TASKS.md#task-p09-01) | Mỗi giống có nguồn, đầu ra, công dụng và sprite hợp lệ Test eligible odds, guaranteed discovery, gated Secret, supply-only offers and zero Planter spending at the relevant gate. |
| [P09.02](TASKS.md#task-p09-02) | Crop/animal cạnh tranh diện tích thật, cửa hàng nằm riêng market. |
| [P09.03](TASKS.md#task-p09-03) | Sản lượng tại từng mốc chính xác và tăng đơn điệu giữa các mốc |
| [P09.04](TASKS.md#task-p09-04) | Không dùng số thực dấu phẩy động để tính tiền hoặc sản lượng lớn |
| [P09.05](TASKS.md#task-p09-05) | Tăng công suất không tạo mẻ miễn phí |
| [P09.06](TASKS.md#task-p09-06) | Tốc độ bán chịu giới hạn của công đoạn chậm nhất; không cộng sai các tỷ lệ |
| [P09.07](TASKS.md#task-p09-07) | Giá mua nhiều bằng tổng mua lẻ; Max không làm âm ví |
| [P09.08](TASKS.md#task-p09-08) | Chuyển hàng không tăng mastery; tiến trình chính không yêu cầu trúng RNG |
| [P09.09](TASKS.md#task-p09-09) | Chi tiêu không giảm rank; hủy đơn không tăng rank |
| [P09.10](TASKS.md#task-p09-10) | Chỉ tiêu không chạy theo số dư hoặc lập tức triệt tiêu lợi ích nâng cấp |
| [P09.11](TASKS.md#task-p09-11) | Táo và nước táo không cùng sử dụng hai lần toàn bộ sản lượng táo |
| [P09.12](TASKS.md#task-p09-12) | Mỗi vòng có ID mới; không tự đổi tuyến hoặc nhận đơn event |
| [P09.13](TASKS.md#task-p09-13) | Thưởng +5% cùng nhánh cộng dồn; offline tối đa 90%; duration không về 0 |
| [P09.14](TASKS.md#task-p09-14) | Research mở chính sách và cải tiến đúng mục 7 |
| [P09.15](TASKS.md#task-p09-15) | Gợi ý dựa trên số liệu mà người chơi có thể xem lại |
| [P09.16](TASKS.md#task-p09-16) | Sản xuất 120/phút, xuất 30, bán 60 thì tồn tăng 30/phút; còn 300 chỗ thì đầy sau 10 phút |

## Required evidence

Tất cả task phải VERIFIED/DEPLOYED theo [DoD](../../rules/DEFINITION_OF_DONE.md), cùng build hoặc có phân tích tương thích rõ. Phase cần smoke 3–8 bước, automated/manual/save/balance/gaps/next và review thật. Không đánh dấu gameplay, hình ảnh, hiệu năng hay live đạt chỉ vì tài liệu hoặc validator pass.
