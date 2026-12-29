# My Farm Market · Điều phối triển khai

Bản web 2D single-player là game hoàn chỉnh. Người chơi biến hai ô đất thành farm 36 ô, tự quyết định bán, chế biến, giao đơn và quay lại sau thời gian vắng. Tiến trình tiếp tục sau tuyến 10, không rebirth.

## Quyền quyết định

Theo yêu cầu mới rõ ràng của chủ dự án, sau đó [Master Plan v2.0.1](MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L48-L67) theo thứ tự §1 và hợp đồng web → WEB_BALANCE_V2 §5–7, §9.14 → [GDD](MY_FARM_MARKET_GDD.md) cho ý đồ còn phù hợp → code hiện hữu để xác định hiện trạng. Tài liệu con chỉ hướng dẫn thực hiện. Ghi xung đột vào [decisions](docs/decisions.md). Bảo vệ diff của người dùng.

Giữ TypeScript strict, Vite, PixiJS v8, HTML/CSS, IndexedDB, GitHub Pages. Xem [giới hạn](docs/rules/HARD_CONSTRAINTS.md). Mọi thay đổi kinh tế qua command và simulation, số nguyên chính xác. Không cộng tiền từ view, reroll khi reload, tự dùng đồ khóa, tăng quota đã nhận, cắt ngày offline hoặc đổi giá/xác suất để đạt test. Không đưa logic Roblox vào web.

## Vào việc

1. Kiểm tra branch, HEAD, status, diff cả staged, file chưa track và hướng dẫn theo thư mục. Đọc [progress](docs/progress.md), [phase](docs/PHASE_STATUS.md), decisions và [lỗi](docs/KNOWN_ISSUES.md). Chạy `node tools/validation/run.mjs check` và `node tools/validation/run.mjs status`.
2. Theo [chỉ mục](docs/DOCUMENT_INDEX.md) và [context](docs/rules/CONTEXT_MANAGEMENT.md), chạy `node tools/validation/run.mjs context P00.01` với ID cần làm. Đọc tổng quan, thẻ task, mục nguồn, nghiệm thu, test plan và checklist phase. Mở guide liên quan thay vì nạp cả repo.
3. State, command, số và save cần §2–4. Gameplay và cân bằng cần hợp đồng §3, §5–7. UI cần selector, §8–9 và [Visual QA](docs/testing/VISUAL_QA.md). Offline cần §3–4, §7, §9.14. Release cần §11–12. So với code thực.
4. Trả lời [năm câu hỏi](docs/rules/DESIGN_INTENT.md), loại [giải pháp sai cơ chế](docs/rules/NO_SHORTCUTS.md), đi đủ [15 bước](docs/rules/AUTONOMOUS_EXECUTION.md). Nếu có subagent, chia file và cử người [review](docs/rules/REVIEW_WORKFLOW.md) độc lập khi hữu ích. Làm một mình ghi self-review.
5. Chạy kiểm tra đúng rủi ro, ca CF, hồi quy và walkthrough khi liên quan. Khi thay đổi nhìn thấy, chạy game, chụp, mở ảnh, ghi nhận xét, sửa và kiểm lại. Phân biệt fixture, giả lập, người thật và thiết bị thật.
6. Cập nhật [sổ](docs/progress.json) sau mỗi task hoặc nhóm nhỏ. Chạy `node tools/validation/run.mjs sync` rồi `node tools/validation/run.mjs check`. Chỉ xác minh theo [DoD](docs/rules/DEFINITION_OF_DONE.md). Ghi kết quả chưa thử, lỗi và bước kế. Push và deploy theo quyền thực tế, chỉ DEPLOYED khi đã kiểm live.
7. Khi bị chặn, ghi nguyên nhân và cách thử lại, chọn việc độc lập đủ điều kiện. Khi bị ngắt, đối chiếu repo với checkpoint, kiểm lại bằng chứng nghi ngờ, tiếp tục từ phần thiếu. Trong phạm vi đã giao, tự qua phase khi đủ cổng, không hỏi lại sau từng phase.
