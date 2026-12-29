# P07 · Chăn nuôi, chế biến, kho và năm công cụ tự động đầu

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

**Phụ thuộc:** P06. **Đầu ra:** chuỗi sản xuất nhiều công đoạn có thể tự chạy, có lý do dừng rõ.

## Dữ liệu cần mở

Đọc [nguyên mục P07](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2975-L3005) và [quy tắc thực thi](../../rules/AUTONOMOUS_EXECUTION.md). Kiểm biên bản [P06](../P06/ACCEPTANCE.md) và đối chiếu implementation trước khi nối.

Tra theo từng dòng trong TASKS. Các hướng dẫn liên quan gồm [CUSTOMERS](../../gameplay/CUSTOMERS.md) · [ANIMALS](../../gameplay/ANIMALS.md) · [PROCESSING](../../gameplay/PROCESSING.md) · [INVENTORY](../../gameplay/INVENTORY.md) · [AUTOMATION](../../gameplay/AUTOMATION.md) · [FARMING](../../gameplay/FARMING.md) · [COMMAND_SYSTEM](../../architecture/COMMAND_SYSTEM.md) · [SCREEN_SPECIFICATIONS](../../design/SCREEN_SPECIFICATIONS.md) · [ONBOARDING](../../gameplay/ONBOARDING.md) · [ECONOMY_FORMULAS](../../economy/ECONOMY_FORMULAS.md).

## Luồng cần bảo vệ

Dựng chuỗi 5 ô §10/P07, chạy lại F10 ở P09. Kiểm tra reserve, pending, order tutorial. Apple → giữ 3 → start trừ 3 → 1 juice → kệ → sale. Tranh nguồn với máy thứ hai.

Chỉ thay các module của task đang làm và phần tích hợp cần thiết cho luồng trên. Đối chiếu [ranh giới](../../architecture/MODULE_BOUNDARIES.md), [hợp đồng lệnh](../../architecture/COMMAND_SYSTEM.md) và [giới hạn](../../rules/HARD_CONSTRAINTS.md). Ghi mapping nếu dùng lại module khác tên.

## Save và rủi ro hồi quy

Lưu recipe snapshot, feed, ngân sách và output chờ. Ngắt lúc kho đầy, dời máy và reload hai lần.

## Thao tác và hình ảnh

Phân biệt máy thiếu input, bị chặn và tắt. Từ cảnh báo phải tới được nơi sửa. Chơi chuỗi 5 ô.

## Ngân sách và giới hạn

Đo throughput thực và tiềm năng tách biệt. Không polling từng món, không cấp đầu vào dự phòng giả.

## Chuyển phase

**Cửa đóng phase:** một farm có carrot, apple, chicken, juicer và store hoạt động trong 5 ô; tools mở theo gameplay; nguyên nhân dừng và cách sửa nhìn thấy trong game.

Chỉ đóng khi toàn bộ 16 task có bằng chứng đạt và walkthrough, checklist, biên bản phase đều đạt. Xem [điều kiện](../../rules/DEFINITION_OF_DONE.md).
