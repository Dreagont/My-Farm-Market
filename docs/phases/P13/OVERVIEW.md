# P13 · Hoàn thiện mỹ thuật, âm thanh và mobile

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

**Phụ thuộc:** P12; asset có thể được làm song song từ phase trước. **Đầu ra:** hình ảnh và tương tác nhất quán, dễ đọc từ farm mới đến cuối game.

## Dữ liệu cần mở

Đọc [nguyên mục P13](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3161-L3187) và [quy tắc thực thi](../../rules/AUTONOMOUS_EXECUTION.md). Kiểm biên bản [P12](../P12/ACCEPTANCE.md) và đối chiếu implementation trước khi nối.

Tra theo từng dòng trong TASKS. Các hướng dẫn liên quan gồm [ASSET_PIPELINE](../../design/ASSET_PIPELINE.md) · [ART_DIRECTION](../../design/ART_DIRECTION.md) · [ANIMATION](../../design/ANIMATION.md) · [SCREEN_SPECIFICATIONS](../../design/SCREEN_SPECIFICATIONS.md) · [VFX](../../design/VFX.md) · [AUDIO](../../design/AUDIO.md) · [UI_DESIGN_SYSTEM](../../design/UI_DESIGN_SYSTEM.md) · [VISUAL_QA](../../testing/VISUAL_QA.md) · [PERFORMANCE](../../testing/PERFORMANCE.md).

## Luồng cần bảo vệ

Kiểm tra manifest, layer, pool và accessibility. State/receipt → atlas, pose, feedback, audio → trả actor về pool.

Chỉ thay các module của task đang làm và phần tích hợp cần thiết cho luồng trên. Đối chiếu [ranh giới](../../architecture/MODULE_BOUNDARIES.md), [hợp đồng lệnh](../../architecture/COMMAND_SYSTEM.md) và [giới hạn](../../rules/HARD_CONSTRAINTS.md). Ghi mapping nếu dùng lại module khác tên.

## Save và rủi ro hồi quy

Setting âm, reduced motion và lựa chọn quan trọng tồn tại qua reload. So state trước và sau tắt shader/FX.

## Thao tác và hình ảnh

Chụp mới, giữa, cuối, mưa, đêm và Rush. So safe area, text, keyboard, thói quen một tay, nhận biết khi mute.

## Ngân sách và giới hạn

Đo sau 100 lượt và 30 phút. Tối ưu atlas/culling theo profile, không xóa nội dung hoặc làm sai feedback.

## Chuyển phase

**Cửa đóng phase:** hành động có phản hồi vừa đủ; kệ trống, cây chín và máy thiếu hàng dễ nhận biết ở zoom mặc định; mobile không rối vì mọi bảng cùng mở.

Chỉ đóng khi toàn bộ 14 task có bằng chứng đạt và walkthrough, checklist, biên bản phase đều đạt. Xem [điều kiện](../../rules/DEFINITION_OF_DONE.md).
