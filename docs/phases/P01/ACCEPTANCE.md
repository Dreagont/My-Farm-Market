# P01 · Acceptance

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

## Phase outcomes

- Một hồ sơ giữ tài sản và tiến trình chính xác qua reload, lỗi lưu và nhiều tab.
- Kiểm tra bootstrap P00 và chiều import. JSON/clock/intent → validate → reducer/RNG → ledger → CAS → selector.
- Tách schema/content/revision/epoch. Làm hỏng current, backup, quota và tab cũ. Chỉ báo bền sau complete.
- Title, khôi phục và preview import phải có đường quay lại. Thử tab read-only, cảnh báo lưu và tên farm dạng text.
- Đo replay chia đoạn, số bản ghi, không lặp qua từng món hoặc ghi DB mỗi frame.
- All required task evidence is current and inspected; a successful documentation validator does not verify runtime gameplay.

## Task acceptance

| Task | Kết quả cần quan sát |
|---|---|
| [P01.01](TASKS.md#task-p01-01) | Cộng/trừ 1 ở số dư 10²⁴ không mất chính xác |
| [P01.02](TASKS.md#task-p01-02) | Một plot sản xuất, một ledger và map registry hợp lệ; market/ranch chưa mở, không có automation/nhân viên cao cấp. |
| [P01.03](TASKS.md#task-p01-03) | Advance theo đoạn nhỏ/lớn cho cùng state xác định |
| [P01.04](TASKS.md#task-p01-04) | Thêm particle không làm đổi kết quả vụ sau |
| [P01.05](TASKS.md#task-p01-05) | Lệnh sai không đổi tiền/hàng; lệnh lặp không nhận hai lần |
| [P01.06](TASKS.md#task-p01-06) | Chuyển vị trí/logistics không tạo sản phẩm hoặc doanh thu; ledger cân bằng cả pending/reserved/locked. |
| [P01.07](TASKS.md#task-p01-07) | Tải lại nhận toàn bộ trước hoặc toàn bộ sau giao dịch |
| [P01.08](TASKS.md#task-p01-08) | Reload sau mua/claim không tạo trạng thái nửa chừng |
| [P01.09](TASKS.md#task-p01-09) | Hai tab không cùng commit; nhận quyền sau tab cũ đóng có reload state |
| [P01.10](TASKS.md#task-p01-10) | Import sai không chạm save hiện tại |
| [P01.11](TASKS.md#task-p01-11) | Không tự reset farm mà người chơi chưa chọn |
| [P01.12](TASKS.md#task-p01-12) | Cảnh báo có hành động khắc phục, không báo Saved giả |
| [P01.13](TASKS.md#task-p01-13) | Test tái lập không dùng thời gian thật hoặc seed ngẫu nhiên |
| [P01.14](TASKS.md#task-p01-14) | Luồng không có save, có save và save lỗi đều dùng được |

## Required evidence

Tất cả task phải VERIFIED/DEPLOYED theo [DoD](../../rules/DEFINITION_OF_DONE.md), cùng build hoặc có phân tích tương thích rõ. Phase cần smoke 3–8 bước, automated/manual/save/balance/gaps/next và review thật. Không đánh dấu gameplay, hình ảnh, hiệu năng hay live đạt chỉ vì tài liệu hoặc validator pass.
