# P12 · Thời tiết, sự kiện, ngày/tuần và mục tiêu cá nhân

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

**Phụ thuộc:** P11. **Đầu ra:** có nhịp chơi ngắn và dài đa dạng; đổi kỳ không làm mất thưởng, bỏ lỡ sự kiện không khóa tiến trình.

## Dữ liệu cần mở

Đọc [nguyên mục P12](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3133-L3160) và [quy tắc thực thi](../../rules/AUTONOMOUS_EXECUTION.md). Kiểm biên bản [P11](../P11/ACCEPTANCE.md) và đối chiếu implementation trước khi nối.

Tra theo từng dòng trong TASKS. Các hướng dẫn liên quan gồm [EVENTS](../../gameplay/EVENTS.md) · [MUTATIONS](../../gameplay/MUTATIONS.md) · [EXPORT](../../gameplay/EXPORT.md) · [SAVE_SYSTEM](../../architecture/SAVE_SYSTEM.md) · [ONBOARDING](../../gameplay/ONBOARDING.md).

## Luồng cần bảo vệ

Kiểm tra UTC, ưu tiên sự kiện và entitlement. Epoch → snapshot → hành động → deadline/claim → lịch sử.

Chỉ thay các module của task đang làm và phần tích hợp cần thiết cho luồng trên. Đối chiếu [ranh giới](../../architecture/MODULE_BOUNDARIES.md), [hợp đồng lệnh](../../architecture/COMMAND_SYSTEM.md) và [giới hạn](../../rules/HARD_CONSTRAINTS.md). Ghi mapping nếu dùng lại module khác tên.

## Save và rủi ro hồi quy

Lưu grantId, quyền đã earned và watermark. Thử hai phía nửa đêm, qua tuần, lùi đồng hồ và bỏ sự kiện.

## Thao tác và hình ảnh

Khi Rush, VIP và xe trùng, không giật camera. Đọc hạn, giá, đóng góp và kết quả hoàn trước xác nhận.

## Ngân sách và giới hạn

Đo số bản ghi sau nhiều kỳ. Không replay từng thông báo, không xóa quyền chưa claim để giảm bộ nhớ.

## Chuyển phase

**Cửa đóng phase:** ngày và tuần tạo mục tiêu phụ rõ ràng; progression chính vẫn có đường hoàn thành khi người chơi bỏ qua sự kiện.

Chỉ đóng khi toàn bộ 13 task có bằng chứng đạt và walkthrough, checklist, biên bản phase đều đạt. Xem [điều kiện](../../rules/DEFINITION_OF_DONE.md).
