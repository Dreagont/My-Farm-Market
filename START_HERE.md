# Bắt đầu My Farm Market

Mở checkout của repo trong Codex và dán nguyên [MASTER_EXECUTION_PROMPT.md](MASTER_EXECUTION_PROMPT.md) để giao P00–P14. Prompt đó giao cả công việc phát hành theo các cổng trong kế hoạch. Khi phiên hết quota hoặc đã kết thúc, mở lại đúng checkout và dán [RESUME_PROMPT.md](RESUME_PROMPT.md). File trong repo không tự khởi động agent.

## Xem việc kế trong khoảng một phút

Dùng Node.js với ESM và node:test, không cần cài package cho công cụ tài liệu. Bộ này được kiểm tra với Node 24.24.0. P00 sẽ chốt Node cho Vite và CI riêng theo phiên bản khi đó.

~~~sh
node tools/validation/run.mjs check
node tools/validation/run.mjs status
node tools/validation/run.mjs context P00.01
~~~

Thay P00.01 bằng ID hiện tại. Đọc [quy tắc vào việc](AGENTS.md), [bản đồ tài liệu](docs/DOCUMENT_INDEX.md), [phase](docs/phases/PHASE_INDEX.md) và [checkpoint](docs/progress.md). Khi status trả mã phase thay vì task, còn thiếu biên bản đóng cổng. Xem [hướng dẫn CLI và bằng chứng](tools/validation/README.md).

## Thử đọc một task

Mở [P07.06](docs/phases/P07/TASKS.md#task-p07-06). Kiểm P06, P07.04 và P07.05, đọc §6.10, xem đầu ra trước và sau khi kho có chỗ. Một biên bản tốt ghi được mẻ nào đã trừ nguyên liệu, lúc nào reload, lượng chờ và lượng nhận. Nút nhận sáng lên chưa chứng minh được hàng không bị nhân đôi.

## Nguồn và giới hạn

[Master Plan](MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md) và [GDD](MY_FARM_MARKET_GDD.md) ở root là bản gốc. [Truy vết](docs/REQUIREMENTS_TRACEABILITY.md) chỉ nơi đọc từng phần. [Demo](index.html) là mốc tham khảo. Bộ công cụ này kiểm tài liệu, dependency và cấu trúc bằng chứng. Kiểm gameplay, hình ảnh, hiệu năng và bản live đòi build thật theo từng phase.
