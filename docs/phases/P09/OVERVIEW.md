# P09 · Progression dài hạn và đầy đủ nội dung giữa kỳ

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

**Phụ thuộc:** P08. **Đầu ra:** người chơi có mục tiêu sau phiên đầu; mốc trung gian đạt 24 ô, 15 giống, 6 tier và 3 tuyến.

## Dữ liệu cần mở

Đọc [nguyên mục P09](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3039-L3069) và [quy tắc thực thi](../../rules/AUTONOMOUS_EXECUTION.md). Kiểm biên bản [P08](../P08/ACCEPTANCE.md) và đối chiếu implementation trước khi nối.

Tra theo từng dòng trong TASKS. Các hướng dẫn liên quan gồm [CONTENT_CATALOG](../../economy/CONTENT_CATALOG.md) · [RETAIL](../../gameplay/RETAIL.md) · [ECONOMY_FORMULAS](../../economy/ECONOMY_FORMULAS.md) · [PROGRESSION](../../gameplay/PROGRESSION.md) · [EXPORT](../../gameplay/EXPORT.md) · [RESEARCH](../../gameplay/RESEARCH.md) · [SCREEN_SPECIFICATIONS](../../design/SCREEN_SPECIFICATIONS.md).

## Luồng cần bảo vệ

Khai báo ID tuyến và nguồn cùng graph trước, rà mở khóa tích hợp khi đủ tuyến. Kiểm tra các điểm neo và graph nguồn. Quote → mua → thay rate → ETA mới → template lặp theo cooldown.

Chỉ thay các module của task đang làm và phần tích hợp cần thiết cho luồng trên. Đối chiếu [ranh giới](../../architecture/MODULE_BOUNDARIES.md), [hợp đồng lệnh](../../architecture/COMMAND_SYSTEM.md) và [giới hạn](../../rules/HARD_CONSTRAINTS.md). Ghi mapping nếu dùng lại module khác tên.

## Save và rủi ro hồi quy

Giữ quota cũ và lợi ích nâng cấp. Thử supply chung táo/nước, hoàn đơn và đếm sai Rank.

## Thao tác và hình ảnh

Xem trước Buy Max, thời gian hoàn vốn, nguyên nhân nghẽn, công suất và kế hoạch trước khi rời.

## Ngân sách và giới hạn

Đo tìm Max và mức tăng object ở số lớn. Không lặp theo qty hoặc biến số rút gọn thành giá giao dịch.

## Chuyển phase

**Cửa đóng phase:** các ô và tier giữa kỳ đều có lý do mở; khi đã có 24 ô, người chơi vẫn nâng được sản lượng, công suất và quy mô đơn mà không tăng số sprite theo số hàng.

Chỉ đóng khi toàn bộ 16 task có bằng chứng đạt và walkthrough, checklist, biên bản phase đều đạt. Xem [điều kiện](../../rules/DEFINITION_OF_DONE.md).
