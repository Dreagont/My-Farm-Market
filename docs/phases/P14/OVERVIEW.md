# P14 · Kiểm tra cuối, cân bằng, phát hành 1.0 và khả năng khôi phục

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

**Phụ thuộc:** P13. **Đầu ra:** release được kiểm chứng, nêu rõ môi trường hỗ trợ, số liệu và lỗi còn lại.

## Dữ liệu cần mở

Đọc [nguyên mục P14](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3188-L3215) và [quy tắc thực thi](../../rules/AUTONOMOUS_EXECUTION.md). Kiểm biên bản [P13](../P13/ACCEPTANCE.md) và đối chiếu implementation trước khi nối.

Tra theo từng dòng trong TASKS. Các hướng dẫn liên quan gồm [QUALITY_STANDARDS](../../rules/QUALITY_STANDARDS.md) · [FIRST_30_MINUTES](../../economy/FIRST_30_MINUTES.md) · [BALANCE](../../economy/BALANCE.md) · [ECONOMY_FORMULAS](../../economy/ECONOMY_FORMULAS.md) · [VISUAL_QA](../../testing/VISUAL_QA.md) · [PERFORMANCE](../../testing/PERFORMANCE.md) · [SAVE_SYSTEM](../../architecture/SAVE_SYSTEM.md) · [TEST_STRATEGY](../../testing/TEST_STRATEGY.md) · [RELEASE_CHECKLIST](../../testing/RELEASE_CHECKLIST.md) · [SYSTEM_ARCHITECTURE](../../architecture/SYSTEM_ARCHITECTURE.md) · [DEFINITION_OF_DONE](../../rules/DEFINITION_OF_DONE.md).

## Luồng cần bảo vệ

Kiểm tra lịch sử schema, artifact và phạm vi 1.0. Candidate → ma trận → sửa → chạy lại → HTTPS/buildId → diễn tập phục hồi.

Chỉ thay các module của task đang làm và phần tích hợp cần thiết cho luồng trên. Đối chiếu [ranh giới](../../architecture/MODULE_BOUNDARIES.md), [hợp đồng lệnh](../../architecture/COMMAND_SYSTEM.md) và [giới hạn](../../rules/HARD_CONSTRAINTS.md). Ghi mapping nếu dùng lại module khác tên.

## Save và rủi ro hồi quy

Chạy từng schema đã phát hành, tương lai và hỏng. Rollback chỉ khi tương thích, nếu không thử hotfix.

## Thao tác và hình ảnh

Chạy các nhánh người mới và endgame trên ma trận. Ghi tách emulation, người thật, môi trường chưa có.

## Ngân sách và giới hạn

Đo p95 desktop 16,7 ms, mobile 33,3 ms, rò 30 phút, cold load và catch-up. Không suy FPS từ build.

## Chuyển phase

**Cửa đóng phase:** người thực hiện cung cấp commit/build/URL, phạm vi đã kiểm thử, dữ liệu cân bằng, giới hạn còn lại và hướng dẫn backup. Tài liệu tiến độ phân biệt rõ đã code, đã test và đã lên web.

Chỉ đóng khi toàn bộ 15 task có bằng chứng đạt và walkthrough, checklist, biên bản phase đều đạt. Xem [điều kiện](../../rules/DEFINITION_OF_DONE.md).
