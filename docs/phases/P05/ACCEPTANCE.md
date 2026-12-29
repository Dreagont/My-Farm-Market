# P05 · Acceptance

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.0](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

## Phase outcomes

- Rush và Mega Crop tạo lựa chọn và khoảnh khắc đáng nhớ từ trạng thái kinh tế thật.
- Kiểm tra rate, vé và item free. Stock → Warning → Active → receipt → Summary. Bệ → chăm → latch → Resolve.
- Giữ vé và lựa chọn qua reload. So cẩu bị skip với hoạt cảnh đủ, thử bán và trưng bày cạnh tranh.
- Đối chiếu báo kệ trống và restock với receipt. Đặt camera khi xe và cẩu trùng nhau.
- Đo pool khách và FX khi Rush. Giới hạn scale, không cắt số giao dịch hay dùng combo làm tiền.
- All required task evidence is current and inspected; a successful documentation validator does not verify runtime gameplay.

## Task acceptance

| Task | Kết quả cần quan sát |
|---|---|
| [P05.01](TASKS.md#task-p05-01) | Tutorial ticket tồn tại đến lúc thực sự dùng, không mất vì hết hàng |
| [P05.02](TASKS.md#task-p05-02) | Không tự chạy lượt miễn phí khi kho+kệ 0 |
| [P05.03](TASKS.md#task-p05-03) | Đếm đúng units sold, không tiền nếu không hàng |
| [P05.04](TASKS.md#task-p05-04) | Người chơi bổ sung hàng ngay trong event |
| [P05.05](TASKS.md#task-p05-05) | Tổng khớp ledger, không claim thêm tiền từ nút Xong |
| [P05.06](TASKS.md#task-p05-06) | Không chiếm slot và không sinh cycle mới khi đổi stage. |
| [P05.07](TASKS.md#task-p05-07) | Không cần thao tác xã hội hoặc mua đồ bắt buộc |
| [P05.08](TASKS.md#task-p05-08) | Chỉ lấy hàng rảnh; không lấy shelf/escrow/locked |
| [P05.09](TASKS.md#task-p05-09) | Tăng số cân lớn không che toàn map |
| [P05.10](TASKS.md#task-p05-10) | Crash giữa cẩu và chọn mở lại một lựa chọn |
| [P05.11](TASKS.md#task-p05-11) | Skip không reroll hoặc bán tự động |
| [P05.12](TASKS.md#task-p05-12) | Một summary không đè một lựa chọn Mega quan trọng |

## Required evidence

Tất cả task phải VERIFIED/DEPLOYED theo [DoD](../../rules/DEFINITION_OF_DONE.md), cùng build hoặc có phân tích tương thích rõ. Phase cần smoke 3–8 bước, automated/manual/save/balance/gaps/next và review thật. Không đánh dấu gameplay, hình ảnh, hiệu năng hay live đạt chỉ vì tài liệu hoặc validator pass.
