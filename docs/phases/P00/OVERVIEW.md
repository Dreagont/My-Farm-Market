# P00 · Kiểm kê bản đang chạy, dựng project và đường phát hành

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

**Phụ thuộc:** không. **Đầu ra:** repo có cấu trúc chạy/build/test, demo cũ vẫn truy cập được, bản mới có preview và pipeline có thể kiểm chứng. **Chưa thực hiện gameplay sâu.**

## Dữ liệu cần mở

Đọc [nguyên mục P00](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2749-L2784) và [quy tắc thực thi](../../rules/AUTONOMOUS_EXECUTION.md). Kiểm tra checkout thật và ghi nhận quyền Pages đang có.

Tra theo từng dòng trong TASKS. Các hướng dẫn liên quan gồm [CONTEXT_MANAGEMENT](../../rules/CONTEXT_MANAGEMENT.md) · [SYSTEM_ARCHITECTURE](../../architecture/SYSTEM_ARCHITECTURE.md) · [MODULE_BOUNDARIES](../../architecture/MODULE_BOUNDARIES.md) · [TEST_STRATEGY](../../testing/TEST_STRATEGY.md) · [ASSET_PIPELINE](../../design/ASSET_PIPELINE.md) · [REVIEW_WORKFLOW](../../rules/REVIEW_WORKFLOW.md).

## Luồng cần bảo vệ

Đối chiếu git status, log, branch, tree và Pages thực. HTML demo + entry preview → Vite base → dist → CI → URL và buildId.

Chỉ thay các module của task đang làm và phần tích hợp cần thiết cho luồng trên. Đối chiếu [ranh giới](../../architecture/MODULE_BOUNDARIES.md), [hợp đồng lệnh](../../architecture/COMMAND_SYSTEM.md) và [giới hạn](../../rules/HARD_CONSTRAINTS.md). Ghi mapping nếu dùng lại module khác tên.

## Save và rủi ro hồi quy

Chưa có save thật. Ghi hiện trạng, khả năng rollback và đường tách DB trước P03. Không nhập 1.250.

## Thao tác và hình ảnh

Mở hai URL dưới base. Cố tình lỗi một asset, đọc Loading, Retry và nhận diện build.

## Ngân sách và giới hạn

Đo cold load riêng với thời gian sẵn điều khiển. Không thêm service worker, không dùng script exit 0 rỗng.

## Chuyển phase

**Cửa đóng phase:** demo gốc còn truy cập được; preview không 404; không nhầm “push thành công” với “deploy thành công”; P01 có project và hệ test dùng được.

Chỉ đóng khi toàn bộ 12 task có bằng chứng đạt và walkthrough, checklist, biên bản phase đều đạt. Xem [điều kiện](../../rules/DEFINITION_OF_DONE.md).
