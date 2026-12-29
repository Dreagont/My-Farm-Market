# P08 · Xuất khẩu đầu tiên, RP, VIP và trọn hành trình 30 phút

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

**Phụ thuộc:** P07. **Đầu ra:** một phiên đầu hoàn chỉnh từ save trắng đến nghiên cứu đầu, với khả năng chơi sai thứ tự mà vẫn tiến.

## Dữ liệu cần mở

Đọc [nguyên mục P08](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3006-L3038) và [quy tắc thực thi](../../rules/AUTONOMOUS_EXECUTION.md). Kiểm biên bản [P07](../P07/ACCEPTANCE.md) và đối chiếu implementation trước khi nối.

Tra theo từng dòng trong TASKS. Các hướng dẫn liên quan gồm [EXPORT](../../gameplay/EXPORT.md) · [INVENTORY](../../gameplay/INVENTORY.md) · [RESEARCH](../../gameplay/RESEARCH.md) · [CUSTOMERS](../../gameplay/CUSTOMERS.md) · [EVENTS](../../gameplay/EVENTS.md) · [ONBOARDING](../../gameplay/ONBOARDING.md) · [FIRST_30_MINUTES](../../economy/FIRST_30_MINUTES.md).

## Luồng cần bảo vệ

Kiểm tra ba SKU đã bán và tier. Nguồn sau reserve → escrow → dispatch → receipt/RP → Research. Đối chiếu tutorial theo action.

Chỉ thay các module của task đang làm và phần tích hợp cần thiết cho luồng trên. Đối chiếu [ranh giới](../../architecture/MODULE_BOUNDARIES.md), [hợp đồng lệnh](../../architecture/COMMAND_SYSTEM.md) và [giới hạn](../../rules/HARD_CONSTRAINTS.md). Ghi mapping nếu dùng lại module khác tên.

## Save và rủi ro hồi quy

Snapshot khi Accept, giữ remainder và terminal outcome. Thử cancel khi đầy, crash trước hoạt cảnh.

## Thao tác và hình ảnh

Thấy quota, ETA, lý do rate 0, hướng phục hồi và thay đổi sau mua node. Chơi lại bỏ xe/giữ Mega.

## Ngân sách và giới hạn

Đo mốc first30 với thao tác thật. Không đổi giá để đạt giờ, không dùng grant ngoài thiết kế hoặc Lucky thuận lợi.

## Chuyển phase

**Cửa đóng phase:** chơi từ 0 tới research đầu bằng UI thật; giá trị tiền/hàng đúng ledger; không cần dev menu hoặc may mắn; đây là mốc phiên đầu đầy đủ, chưa phải kết thúc 1.0.

Chỉ đóng khi toàn bộ 16 task có bằng chứng đạt và walkthrough, checklist, biên bản phase đều đạt. Xem [điều kiện](../../rules/DEFINITION_OF_DONE.md).
