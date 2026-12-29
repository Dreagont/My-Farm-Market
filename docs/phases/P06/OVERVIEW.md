# P06 · Lucky Harvest, mẫu vật, bộ sưu tập và Mystery Truck

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

**Phụ thuộc:** P05. **Đầu ra:** chu kỳ thu có bất ngờ đúng xác suất, đồ hiếm được bảo vệ và xe hàng có stock thật.

## Dữ liệu cần mở

Đọc [nguyên mục P06](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2946-L2974) và [quy tắc thực thi](../../rules/AUTONOMOUS_EXECUTION.md). Kiểm biên bản [P05](../P05/ACCEPTANCE.md) và đối chiếu implementation trước khi nối.

Tra theo từng dòng trong TASKS. Các hướng dẫn liên quan gồm [LUCKY_HARVEST](../../gameplay/LUCKY_HARVEST.md) · [SIMULATION](../../architecture/SIMULATION.md) · [MUTATIONS](../../gameplay/MUTATIONS.md) · [COLLECTION](../../gameplay/COLLECTION.md) · [EVENTS](../../gameplay/EVENTS.md) · [GAME_FEEL](../../design/GAME_FEEL.md) · [ANIMATION](../../design/ANIMATION.md).

## Luồng cần bảo vệ

Kiểm tra chu kỳ, RNG và lock trước mọi đường tiêu. Roll → tách candidate → protect → pile/record. Hai nơi cấp táo dùng cùng grant.

Chỉ thay các module của task đang làm và phần tích hợp cần thiết cho luồng trên. Đối chiếu [ranh giới](../../architecture/MODULE_BOUNDARIES.md), [hợp đồng lệnh](../../architecture/COMMAND_SYSTEM.md) và [giới hạn](../../rules/HARD_CONSTRAINTS.md). Ghi mapping nếu dùng lại module khác tên.

## Save và rủi ro hồi quy

Lưu sample và cursor trước FX. So reload trước và sau cấp, chạm biên kỳ và gộp pile có record.

## Thao tác và hình ảnh

Đọc nguồn mẫu, cân nặng, khóa, xác nhận bán. Phân biệt ba loại xe bằng hình dạng.

## Ngân sách và giới hạn

So số object theo loại và lượng. Không gộp mất lock hoặc sửa phân phối production để tạo kết quả thử.

## Chuyển phase

**Cửa đóng phase:** collection có nguồn và hành động thực; người chơi chủ động quyết định với đồ hiếm; mystery không là lootbox trả tiền và không tạo quà vô hạn.

Chỉ đóng khi toàn bộ 12 task có bằng chứng đạt và walkthrough, checklist, biên bản phase đều đạt. Xem [điều kiện](../../rules/DEFINITION_OF_DONE.md).
