# P12 · Acceptance

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.1](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

## Phase outcomes

- Thời tiết, sự kiện và nhiệm vụ bổ sung nhịp chơi mà không khóa tiến trình chính.
- Kiểm tra UTC, ưu tiên sự kiện và entitlement. Epoch → snapshot → hành động → deadline/claim → lịch sử.
- Lưu grantId, quyền đã earned và watermark. Thử hai phía nửa đêm, qua tuần, lùi đồng hồ và bỏ sự kiện.
- Khi Rush, VIP và xe trùng, không giật camera. Đọc hạn, giá, đóng góp và kết quả hoàn trước xác nhận.
- Đo số bản ghi sau nhiều kỳ. Không replay từng thông báo, không xóa quyền chưa claim để giảm bộ nhớ.
- All required task evidence is current and inspected; a successful documentation validator does not verify runtime gameplay.

## Task acceptance

| Task | Kết quả cần quan sát |
|---|---|
| [P12.01](TASKS.md#task-p12-01) | Cùng save và thời điểm cho cùng kỳ |
| [P12.02](TASKS.md#task-p12-02) | Preset hiệu ứng thấp không đổi tăng trưởng hoặc mutation |
| [P12.03](TASKS.md#task-p12-03) | Bản release không có nút chỉnh thời tiết thủ công |
| [P12.04](TASKS.md#task-p12-04) | Rush, truck và VIP không tranh camera hoặc tiêu trùng vật phẩm |
| [P12.05](TASKS.md#task-p12-05) | Có thể truy lại từng hệ số giá và tốc độ |
| [P12.06](TASKS.md#task-p12-06) | Không tự bán Collection |
| [P12.07](TASKS.md#task-p12-07) | Chỉ lấy lượng đã xác nhận; hoàn trả và hết hạn có quy tắc rõ |
| [P12.08](TASKS.md#task-p12-08) | Không giao muộn hoặc mất escrow |
| [P12.09](TASKS.md#task-p12-09) | Không yêu cầu xuất khẩu trước khi mở bến |
| [P12.10](TASKS.md#task-p12-10) | Sang tuần không xóa thành tích trọn đời |
| [P12.11](TASKS.md#task-p12-11) | Lùi đồng hồ không nhận lại thưởng |
| [P12.12](TASKS.md#task-p12-12) | Save không tăng vô hạn theo số notification |
| [P12.13](TASKS.md#task-p12-13) | Nghỉ 7 ngày không khóa một công thức cốt lõi Test eligible odds, guaranteed discovery, gated Secret, supply-only offers and zero Planter spending at the relevant gate. |

## Required evidence

Tất cả task phải VERIFIED/DEPLOYED theo [DoD](../../rules/DEFINITION_OF_DONE.md), cùng build hoặc có phân tích tương thích rõ. Phase cần smoke 3–8 bước, automated/manual/save/balance/gaps/next và review thật. Không đánh dấu gameplay, hình ảnh, hiệu năng hay live đạt chỉ vì tài liệu hoặc validator pass.
