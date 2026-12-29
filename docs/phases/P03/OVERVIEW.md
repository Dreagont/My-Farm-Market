# P03 · Vòng trồng → thu → bày hàng → khách trả tiền

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

**Phụ thuộc:** P01–P02. **Đầu ra:** vòng gameplay đầu tiên có inventory thật, retail thật và save thật; thay bản mới vào URL chính sau khi đạt.

## Dữ liệu cần mở

Đọc [nguyên mục P03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2851-L2889) và [quy tắc thực thi](../../rules/AUTONOMOUS_EXECUTION.md). Kiểm biên bản [P01](../P01/ACCEPTANCE.md) · [P02](../P02/ACCEPTANCE.md) và đối chiếu implementation trước khi nối.

Tra theo từng dòng trong TASKS. Các hướng dẫn liên quan gồm [CONTENT_CATALOG](../../economy/CONTENT_CATALOG.md) · [FARMING](../../gameplay/FARMING.md) · [SIMULATION](../../architecture/SIMULATION.md) · [INVENTORY](../../gameplay/INVENTORY.md) · [CUSTOMERS](../../gameplay/CUSTOMERS.md) · [RETAIL](../../gameplay/RETAIL.md) · [ONBOARDING](../../gameplay/ONBOARDING.md) · [ANIMATION](../../design/ANIMATION.md) · [SAVE_SYSTEM](../../architecture/SAVE_SYSTEM.md).

## Luồng cần bảo vệ

Kiểm tra quyền gieo, kho và target. Plant → cycle → Harvest → storage → StockShelf → sale → wallet → receipt → NPC.

Chỉ thay các module của task đang làm và phần tích hợp cần thiết cho luồng trên. Đối chiếu [ranh giới](../../architecture/MODULE_BOUNDARIES.md), [hợp đồng lệnh](../../architecture/COMMAND_SYSTEM.md) và [giới hạn](../../rules/HARD_CONSTRAINTS.md). Ghi mapping nếu dùng lại module khác tên.

## Save và rủi ro hồi quy

Giữ cycleId, quyền gieo, kệ và remainder qua reload. Thử crash sau sale. Tách DB preview và release.

## Thao tác và hình ảnh

Nhìn rõ chín, kho, kệ vơi và 40 tiền sau món đầu. Đi và chạm thật từ F00 tới sale.

## Ngân sách và giới hạn

So 30/60/120 FPS, NPC 0/8/16 và không FX. Đo sale đầu bằng thời gian thực. Không hạ duration để bù UI.

## Chuyển phase

**Cửa đóng phase:** user có thể chơi, reload và tiếp tục; không còn thu trực tiếp thành tiền; game mới được đưa lên main URL chỉ khi vòng này đạt.

Chỉ đóng khi toàn bộ 13 task có bằng chứng đạt và walkthrough, checklist, biên bản phase đều đạt. Xem [điều kiện](../../rules/DEFINITION_OF_DONE.md).
