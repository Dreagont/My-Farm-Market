# P10 · Acceptance

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.1](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

## Phase outcomes

- Toàn doanh nghiệp tiếp tục mô phỏng khi vắng, báo cáo khớp tài sản thật và không giới hạn ngày.
- Kiểm tra schedule, owner và reducer online. Wall interval → phân đoạn → workQ → events → durable chunk → report.
- Commit state, watermark và reportId cùng nhau. Kiểm bản config cũ, crash worker, lùi giờ và resume khi writer đổi.
- Progress nếu lâu, chi phí thật, nguyên nhân dừng, mẫu nổi bật và lựa chọn chờ. Nút đóng chỉ đánh dấu đã xem.
- Đo 1/7/30 ngày, CPU, bộ nhớ và đoạn chặn UI. So engine chuẩn. Không cap hoặc thay RNG bằng kỳ vọng.
- All required task evidence is current and inspected; a successful documentation validator does not verify runtime gameplay.

## Task acceptance

| Task | Kết quả cần quan sát |
|---|---|
| [P10.01](TASKS.md#task-p10-01) | Không tính đoạn ẩn ở 100% rồi cộng thêm 70% |
| [P10.02](TASKS.md#task-p10-02) | Không nhân 70% thêm lần nữa ở mỗi máy |
| [P10.03](TASKS.md#task-p10-03) | Không lấy giá lúc quay lại áp cho cả đêm |
| [P10.04](TASKS.md#task-p10-04) | Không lặp theo từng giây hoặc từng món |
| [P10.05](TASKS.md#task-p10-05) | Trace nhỏ khớp engine tham chiếu |
| [P10.06](TASKS.md#task-p10-06) | Không âm thầm thay lượt roll hiếm bằng xác suất nhân số vụ |
| [P10.07](TASKS.md#task-p10-07) | Chưa có Harvester thì chỉ có một vụ chín chờ, không tự thu tiếp |
| [P10.08](TASKS.md#task-p10-08) | Kho đầy không làm đóng băng cả quầy bán |
| [P10.09](TASKS.md#task-p10-09) | UI không bị treo; đóng giữa chừng không nhận thưởng lặp |
| [P10.10](TASKS.md#task-p10-10) | Không hạ watermark hoặc reset kỳ đã nhận quà |
| [P10.11](TASKS.md#task-p10-11) | Tổng khớp state; nút đóng chỉ đánh dấu đã xem Fence the writer, replay a batch and compare ordered IDs, costs, level crossings, RNG cursor and pending reveals after faults. |
| [P10.12](TASKS.md#task-p10-12) | Không phát 1000 cutscene sau 30 ngày vắng |
| [P10.13](TASKS.md#task-p10-13) | Reload ngay sau tính bù không tính lại khoảng vừa xử lý |
| [P10.14](TASKS.md#task-p10-14) | Báo cáo ghi kết quả, thời gian xử lý và bộ nhớ đã đo |
| [P10.15](TASKS.md#task-p10-15) | Không reset budget theo từng chunk hoặc từng lần reload |
| [P10.16](TASKS.md#task-p10-16) | Người chơi biết cần backup để chuyển máy |

## Required evidence

Tất cả task phải VERIFIED/DEPLOYED theo [DoD](../../rules/DEFINITION_OF_DONE.md), cùng build hoặc có phân tích tương thích rõ. Phase cần smoke 3–8 bước, automated/manual/save/balance/gaps/next và review thật. Không đánh dấu gameplay, hình ảnh, hiệu năng hay live đạt chỉ vì tài liệu hoặc validator pass.
