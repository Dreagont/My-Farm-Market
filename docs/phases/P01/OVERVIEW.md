# P01 · Lõi mô phỏng, số lớn và save có thể phục hồi

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

**Phụ thuộc:** P00. **Đầu ra:** state độc lập hình ảnh, lệnh có kiểm tra, save/load/import/backup và một tab ghi. Farm có thể được kiểm tra headless trước khi dựng đầy đủ map.

## Dữ liệu cần mở

Đọc [nguyên mục P01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2785-L2821) và [quy tắc thực thi](../../rules/AUTONOMOUS_EXECUTION.md). Kiểm biên bản [P00](../P00/ACCEPTANCE.md) và đối chiếu implementation trước khi nối.

Tra theo từng dòng trong TASKS. Các hướng dẫn liên quan gồm [DATA_CONTRACTS](../../architecture/DATA_CONTRACTS.md) · [SIMULATION](../../architecture/SIMULATION.md) · [COMMAND_SYSTEM](../../architecture/COMMAND_SYSTEM.md) · [INVENTORY](../../gameplay/INVENTORY.md) · [SAVE_SYSTEM](../../architecture/SAVE_SYSTEM.md) · [FIXTURES](../../testing/FIXTURES.md) · [SCREEN_SPECIFICATIONS](../../design/SCREEN_SPECIFICATIONS.md).

## Luồng cần bảo vệ

Kiểm tra bootstrap P00 và chiều import. JSON/clock/intent → validate → reducer/RNG → ledger → CAS → selector.

Chỉ thay các module của task đang làm và phần tích hợp cần thiết cho luồng trên. Đối chiếu [ranh giới](../../architecture/MODULE_BOUNDARIES.md), [hợp đồng lệnh](../../architecture/COMMAND_SYSTEM.md) và [giới hạn](../../rules/HARD_CONSTRAINTS.md). Ghi mapping nếu dùng lại module khác tên.

## Save và rủi ro hồi quy

Tách schema/content/revision/epoch. Làm hỏng current, backup, quota và tab cũ. Chỉ báo bền sau complete.

## Thao tác và hình ảnh

Title, khôi phục và preview import phải có đường quay lại. Thử tab read-only, cảnh báo lưu và tên farm dạng text.

## Ngân sách và giới hạn

Đo replay chia đoạn, số bản ghi, không lặp qua từng món hoặc ghi DB mỗi frame.

## Chuyển phase

**Cửa đóng phase:** P03 có thể dùng chung contract cho thu và bán; các phase sau không cần tự sáng tạo cơ chế save.

Chỉ đóng khi toàn bộ 14 task có bằng chứng đạt và walkthrough, checklist, biên bản phase đều đạt. Xem [điều kiện](../../rules/DEFINITION_OF_DONE.md).
