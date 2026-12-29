# P05 · Shopping Rush và Mega Crop

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

**Phụ thuộc:** P04. **Đầu ra:** hai điểm nhấn có vòng lặp và kết quả thật; cả hai lưu được qua reload.

## Dữ liệu cần mở

Đọc [nguyên mục P05](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2917-L2945) và [quy tắc thực thi](../../rules/AUTONOMOUS_EXECUTION.md). Kiểm biên bản [P04](../P04/ACCEPTANCE.md) và đối chiếu implementation trước khi nối.

Tra theo từng dòng trong TASKS. Các hướng dẫn liên quan gồm [RETAIL](../../gameplay/RETAIL.md) · [SCREEN_SPECIFICATIONS](../../design/SCREEN_SPECIFICATIONS.md) · [MEGA_CROP](../../gameplay/MEGA_CROP.md) · [ANIMATION](../../design/ANIMATION.md) · [GAME_FEEL](../../design/GAME_FEEL.md).

## Luồng cần bảo vệ

Kiểm tra rate, vé và item free. Stock → Warning → Active → receipt → Summary. Bệ → chăm → latch → Resolve.

Chỉ thay các module của task đang làm và phần tích hợp cần thiết cho luồng trên. Đối chiếu [ranh giới](../../architecture/MODULE_BOUNDARIES.md), [hợp đồng lệnh](../../architecture/COMMAND_SYSTEM.md) và [giới hạn](../../rules/HARD_CONSTRAINTS.md). Ghi mapping nếu dùng lại module khác tên.

## Save và rủi ro hồi quy

Giữ vé và lựa chọn qua reload. So cẩu bị skip với hoạt cảnh đủ, thử bán và trưng bày cạnh tranh.

## Thao tác và hình ảnh

Đối chiếu báo kệ trống và restock với receipt. Đặt camera khi xe và cẩu trùng nhau.

## Ngân sách và giới hạn

Đo pool khách và FX khi Rush. Giới hạn scale, không cắt số giao dịch hay dùng combo làm tiền.

## Chuyển phase

**Cửa đóng phase:** Rush hấp dẫn bằng kệ vơi và sale thật; Mega có lý do chăm tiếp hoặc nhổ ngay; hai hệ thống không phụ thuộc animation để hoàn thành.

Chỉ đóng khi toàn bộ 12 task có bằng chứng đạt và walkthrough, checklist, biên bản phase đều đạt. Xem [điều kiện](../../rules/DEFINITION_OF_DONE.md).
