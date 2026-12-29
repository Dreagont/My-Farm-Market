# Một vòng làm việc cho mỗi nhóm task

Mục tiêu của một vòng là đưa được một hành vi đến bằng chứng có thể kiểm lại. Giữ ID gốc suốt vòng. Dùng [quy trình review](REVIEW_WORKFLOW.md), [quản lý context](CONTEXT_MANAGEMENT.md) và [cổng hoàn thành](DEFINITION_OF_DONE.md).

| Bước | Việc cần làm | Điều phải nhìn thấy trước khi đi tiếp |
|---|---|---|
| 01 · Nạp ngữ cảnh | Đọc AGENTS, checkpoint, status, thẻ tác vụ và đoạn nguồn | ID còn thiếu, phase, phạm vi quyền và tài liệu chính |
| 02 · Kiểm repo | So nhánh, HEAD, diff, module, test, phiên bản và artifact | Biết code nào đã tồn tại, công việc của ai phải bảo vệ |
| 03 · Xác định ý đồ | Trả lời [năm câu hỏi](DESIGN_INTENT.md) với đầu vào và điều không được đổi | Có cách phân biệt đúng cơ chế với kết quả tình cờ đúng |
| 04 · Lập kế hoạch | Ghi thứ tự thay đổi, file sở hữu, save, đường UI, ca lỗi, ngân sách | Một luồng có điểm bắt đầu và điều kiện quan sát được |
| 05 · Rà trước khi làm | Đọc [cấm làm tắt](NO_SHORTCUTS.md). So phương án với hợp đồng, biến nào tác động đến kết quả | Bỏ mọi phương án đổi mục tiêu, phát tiền hoặc dùng state giả để qua gate |
| 06 · Triển khai | Content → state/command → simulation → save/migration → selector → view/UI → lỗi | Hành vi đi qua cùng API khi chơi thật, có thể xem diff |
| 07 · Test tự động | Chạy kiểm kiểu, lint, unit, content, integration, build, E2E tương ứng khi có hệ thống | Ghi lệnh, môi trường, kết quả, phần chưa có. Lỗi trả mã khác 0 |
| 08 · Thử gameplay | Dùng UI thật theo [kịch bản](../testing/GAMEPLAY_QA.md), thử cả từ chối và reload | Thay đổi state/ledger giải thích đúng kết quả người chơi thấy |
| 09 · Xem hình | Với mọi thay đổi nhìn thấy, [chụp và đọc ảnh](../testing/VISUAL_QA.md), xem chuyển động thực | Bằng chứng ghi viewport và nhận xét cụ thể |
| 10 · Tìm cách bác bỏ | Đổi từng điều kiện CF, thử race, thao tác ngược, ngoại lệ và dữ liệu lớn | Reviewer có thể lặp lại từ cùng build/seed, có đối chứng |
| 11 · Sửa | Thu nhỏ lỗi, xác định nguyên nhân, sửa đúng tầng | Giữ case lỗi làm hồi quy khi ảnh hưởng lưu hoặc loop |
| 12 · Hồi quy | Chạy lại ca hỏng và các luồng dùng chung, chụp lại nếu đổi hình | Đã so trước/sau. Còn lỗi thì quay bước 11 với giả thuyết mới |
| 13 · Rà cuối | Đọc lại nguồn gốc, task, acceptance và bằng chứng ở đúng build | Mọi chênh lệch ghi rõ, không còn blocker cho phần muốn xác minh |
| 14 · Checkpoint | Ghi [tiến độ](../progress.json), quyết định, lỗi, test và hành động kế. Chạy sync và check | Trạng thái phản ánh thực tế, phase có biên bản riêng |
| 15 · Tiếp tục | Chạy status. Chọn task đủ điều kiện hoặc đóng phase theo cổng | Trong phạm vi đã giao, tự lặp từ 01 khi còn việc khả thi |

## Khi bị chặn

Phân biệt thiếu quyền, môi trường, thiếu dữ liệu thiết kế và lỗi code. Tái hiện, ghi nguyên nhân, thử giải pháp khác trong phạm vi. Không lặp nguyên lệnh thất bại nếu điều kiện không đổi. Ghi BLOCKED cho đúng task, giữ phase đang làm nếu còn nhánh khả thi. Chỉ chặn cả phase khi đã hết nhánh độc lập hoặc biên bản phase bị chặn. Không tự nhảy qua dependency.

Ví dụ thiếu quyền Settings cho Pages ở P00.10. Vẫn chuẩn bị artifact, thử base và ghi phần publish chưa xác minh. Nếu P00.11 còn mở thì làm tiếp. Có thể chuẩn bị art hoặc test theo [§12.7](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-12.7) sau khi thống nhất contract, giữ task phase sau ở trạng thái chờ. Không ghi DEPLOYED bằng kết quả localhost.

Nếu hết việc khả thi, bàn giao blocker cụ thể, bằng chứng và điều kiện để thử lại. Khi phiên thực thi đã kết thúc cần mở phiên mới.


## V3 execution routing

Select the project-local skills named in [PROJECT_SKILLS](../PROJECT_SKILLS.md) for the actual task. If the environment does not automatically discover repository skills, read the matching `.agents/skills/<name>/SKILL.md` manually. This fallback does not claim the skill was installed in the user's personal environment.

Use the dependency graph for the inserted P15/P16/P17/P18/P19 gates. Keep documentation revision work separate from future gameplay implementation. A design-only assignment updates documents, source models, tools and review records; it does not start gameplay or deploy merely because the future roadmap contains those actions.
