# P04 · Mở đất, xây dựng, quầy và nguồn giống

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

**Phụ thuộc:** P03. **Đầu ra:** kinh tế có lựa chọn đầu tư; người chơi tự mở đất, gieo nhiều loại và nâng quầy.

## Dữ liệu cần mở

Đọc [nguyên mục P04](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2890-L2916) và [quy tắc thực thi](../../rules/AUTONOMOUS_EXECUTION.md). Kiểm biên bản [P03](../P03/ACCEPTANCE.md) và đối chiếu implementation trước khi nối.

Tra theo từng dòng trong TASKS. Các hướng dẫn liên quan gồm [BUILDING](../../gameplay/BUILDING.md) · [SCREEN_SPECIFICATIONS](../../design/SCREEN_SPECIFICATIONS.md) · [WORLD_DESIGN](../../design/WORLD_DESIGN.md) · [RETAIL](../../gameplay/RETAIL.md) · [CONTENT_CATALOG](../../economy/CONTENT_CATALOG.md) · [INVENTORY](../../gameplay/INVENTORY.md) · [SAVE_SYSTEM](../../architecture/SAVE_SYSTEM.md).

## Luồng cần bảo vệ

Kiểm tra đất, alloc và kệ từ P03. Chọn ô → kiểm cạnh, footprint, giá → mua/đặt → thay nguồn cung → kệ theo epoch.

Chỉ thay các module của task đang làm và phần tích hợp cần thiết cho luồng trên. Đối chiếu [ranh giới](../../architecture/MODULE_BOUNDARIES.md), [hợp đồng lệnh](../../architecture/COMMAND_SYSTEM.md) và [giới hạn](../../rules/HARD_CONSTRAINTS.md). Ghi mapping nếu dùng lại module khác tên.

## Save và rủi ro hồi quy

Giữ identity và vụ khi dời. Thử cất đang chạy, hủy placement, reload khi shop đổi kỳ và nâng quầy đầy.

## Thao tác và hình ảnh

Hiện giá, số dư sau mua, ô hợp lệ, nguyên nhân từ chối. Test hẹp với kho đầy và bảng stock.

## Ngân sách và giới hạn

Đo tính lại vùng đặt khi kéo trên 36 ô. Không quét từng món, không reset mẻ để dời.

## Chuyển phase

**Cửa đóng phase:** mở ô 3 bằng doanh thu thường, mua tier 2/tier 3 theo đường kinh tế, biết giống nào mình có thể mua; mọi hành động thất bại giữ nguyên tiền/hàng.

Chỉ đóng khi toàn bộ 12 task có bằng chứng đạt và walkthrough, checklist, biên bản phase đều đạt. Xem [điều kiện](../../rules/DEFINITION_OF_DONE.md).
