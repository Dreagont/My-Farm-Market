# P10 · AFK, offline không giới hạn ngày và báo cáo quay lại

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

**Phụ thuộc:** P09. **Đầu ra:** rời game có ý nghĩa; khi quay lại, kết quả chính xác và điểm nghẽn dễ hiểu.

## Dữ liệu cần mở

Đọc [nguyên mục P10](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3070-L3102) và [quy tắc thực thi](../../rules/AUTONOMOUS_EXECUTION.md). Kiểm biên bản [P09](../P09/ACCEPTANCE.md) và đối chiếu implementation trước khi nối.

Tra theo từng dòng trong TASKS. Các hướng dẫn liên quan gồm [OFFLINE_SYSTEM](../../architecture/OFFLINE_SYSTEM.md) · [SIMULATION](../../architecture/SIMULATION.md) · [SAVE_SYSTEM](../../architecture/SAVE_SYSTEM.md) · [FIXTURES](../../testing/FIXTURES.md) · [AUTOMATION](../../gameplay/AUTOMATION.md) · [SCREEN_SPECIFICATIONS](../../design/SCREEN_SPECIFICATIONS.md).

## Luồng cần bảo vệ

Kiểm tra schedule, owner và reducer online. Wall interval → phân đoạn → workQ → events → durable chunk → report.

Chỉ thay các module của task đang làm và phần tích hợp cần thiết cho luồng trên. Đối chiếu [ranh giới](../../architecture/MODULE_BOUNDARIES.md), [hợp đồng lệnh](../../architecture/COMMAND_SYSTEM.md) và [giới hạn](../../rules/HARD_CONSTRAINTS.md). Ghi mapping nếu dùng lại module khác tên.

## Save và rủi ro hồi quy

Commit state, watermark và reportId cùng nhau. Kiểm bản config cũ, crash worker, lùi giờ và resume khi writer đổi.

## Thao tác và hình ảnh

Progress nếu lâu, chi phí thật, nguyên nhân dừng, mẫu nổi bật và lựa chọn chờ. Nút đóng chỉ đánh dấu đã xem.

## Ngân sách và giới hạn

Đo 1/7/30 ngày, CPU, bộ nhớ và đoạn chặn UI. So engine chuẩn. Không cap hoặc thay RNG bằng kỳ vọng.

## Chuyển phase

**Cửa đóng phase:** người chơi có thể chọn đơn, cấu hình farm rồi đóng game; báo cáo quay lại nói đúng farm đã làm gì và vì sao có lúc ngừng.

Chỉ đóng khi toàn bộ 16 task có bằng chứng đạt và walkthrough, checklist, biên bản phase đều đạt. Xem [điều kiện](../../rules/DEFINITION_OF_DONE.md).
