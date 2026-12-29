# P02 · Thế giới 2D, nhân vật và điều khiển

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

**Phụ thuộc:** P01. **Đầu ra:** map một farm có tọa độ, đi lại và tương tác chính xác trên PC/mobile; layout có khả năng chứa toàn bộ 36 ô.

## Dữ liệu cần mở

Đọc [nguyên mục P02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2822-L2850) và [quy tắc thực thi](../../rules/AUTONOMOUS_EXECUTION.md). Kiểm biên bản [P01](../P01/ACCEPTANCE.md) và đối chiếu implementation trước khi nối.

Tra theo từng dòng trong TASKS. Các hướng dẫn liên quan gồm [WORLD_DESIGN](../../design/WORLD_DESIGN.md) · [UI_DESIGN_SYSTEM](../../design/UI_DESIGN_SYSTEM.md) · [VFX](../../design/VFX.md).

## Luồng cần bảo vệ

Kiểm tra state headless và lifecycle. Pointer → screen/world → path endpoint → xác minh target → command qua app.

Chỉ thay các module của task đang làm và phần tích hợp cần thiết cho luồng trên. Đối chiếu [ranh giới](../../architecture/MODULE_BOUNDARIES.md), [hợp đồng lệnh](../../architecture/COMMAND_SYSTEM.md) và [giới hạn](../../rules/HARD_CONSTRAINTS.md). Ghi mapping nếu dùng lại module khác tên.

## Save và rủi ro hồi quy

Camera và path tạm không tạo giao dịch. Mất context không reset save hoặc nhân lệnh pending.

## Thao tác và hình ảnh

Thử chạm khi pan, pinch, modal, textbox, resize. So Y-sort, hitbox và điểm đứng tại cầu, shop, bến.

## Ngân sách và giới hạn

Profile culling khi zoom, DPR, bounds và khi đổi scene. Không giảm tốc di chuyển để giả khoảng cách.

## Chuyển phase

**Cửa đóng phase:** một người chưa biết game có thể tìm ruộng/quầy/shop bằng nhãn và đi tới bằng chuột hoặc chạm. Hình tạm được chấp nhận ở phase này nếu đọc được; đường vẽ và footprint cuối phải đúng.

Chỉ đóng khi toàn bộ 12 task có bằng chứng đạt và walkthrough, checklist, biên bản phase đều đạt. Xem [điều kiện](../../rules/DEFINITION_OF_DONE.md).
