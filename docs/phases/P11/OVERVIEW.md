# P11 · Toàn bộ nội dung 1.0, 36 ô và progression sau tuyến 10

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

**Phụ thuộc:** P10. **Đầu ra:** hoàn thiện nội dung sau mốc giữa kỳ; hệ thống tiếp tục tăng trưởng sau khi mở hết đất.

## Dữ liệu cần mở

Đọc [nguyên mục P11](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3103-L3132) và [quy tắc thực thi](../../rules/AUTONOMOUS_EXECUTION.md). Kiểm biên bản [P10](../P10/ACCEPTANCE.md) và đối chiếu implementation trước khi nối.

Tra theo từng dòng trong TASKS. Các hướng dẫn liên quan gồm [WORLD_DESIGN](../../design/WORLD_DESIGN.md) · [RETAIL](../../gameplay/RETAIL.md) · [CONTENT_CATALOG](../../economy/CONTENT_CATALOG.md) · [MUTATIONS](../../gameplay/MUTATIONS.md) · [PROCESSING](../../gameplay/PROCESSING.md) · [ANIMALS](../../gameplay/ANIMALS.md) · [AUTOMATION](../../gameplay/AUTOMATION.md) · [EXPORT](../../gameplay/EXPORT.md) · [PROGRESSION](../../gameplay/PROGRESSION.md) · [UI_DESIGN_SYSTEM](../../design/UI_DESIGN_SYSTEM.md) · [SCREEN_SPECIFICATIONS](../../design/SCREEN_SPECIFICATIONS.md) · [SAVE_SYSTEM](../../architecture/SAVE_SYSTEM.md) · [VFX](../../design/VFX.md).

## Luồng cần bảo vệ

Khai báo ID tuyến và nguồn cùng graph trước, rà mở khóa tích hợp khi đủ tuyến. Kiểm tra registry nguồn, đất kín, unlock và tuyến. Content → source graph → chuỗi máy → route milestone → Galaxy.

Chỉ thay các module của task đang làm và phần tích hợp cần thiết cho luồng trên. Đối chiếu [ranh giới](../../architecture/MODULE_BOUNDARIES.md), [hợp đồng lệnh](../../architecture/COMMAND_SYSTEM.md) và [giới hạn](../../rules/HARD_CONSTRAINTS.md). Ghi mapping nếu dùng lại module khác tên.

## Save và rủi ro hồi quy

Giữ ID cũ, preset, đơn, mẫu và mẻ P10. Thử migration có ID lạ và preset cũ sau mở tuyến.

## Thao tác và hình ảnh

Đi hết farm 36 ô. Phân biệt ba chiến lược, tooltip số chính xác và lối quay tuyến cũ.

## Ngân sách và giới hạn

So số sprite 1.000 và 10²¹, profile Buy Max và offline. Không bỏ loài, công thức hoặc đường mở để đạt FPS.

## Chuyển phase

**Cửa đóng phase:** đủ phạm vi 1.0; người chơi đã mở hết đất vẫn có mục tiêu cụ thể và thấy lợi ích thực của từng lựa chọn nâng cấp.

Chỉ đóng khi toàn bộ 15 task có bằng chứng đạt và walkthrough, checklist, biên bản phase đều đạt. Xem [điều kiện](../../rules/DEFINITION_OF_DONE.md).
