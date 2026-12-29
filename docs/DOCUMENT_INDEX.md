# Tra cứu theo công việc

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

Đầu phiên đọc [AGENTS](../AGENTS.md), [checkpoint](progress.md), [phase](PHASE_STATUS.md), [quyết định](decisions.md) và [lỗi](KNOWN_ISSUES.md). Lấy task tiếp theo bằng node tools/validation/run.mjs status, sau đó dùng context P07.06 với ID thực tế. [Bảng theo task](REQUIREMENTS_TRACEABILITY.md) dẫn tới từng thẻ, hợp đồng và test. [Mục nguồn](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md) là bản chuẩn web. [GDD](../MY_FARM_MARKET_GDD.md) giải thích ý đồ theo §0.2.

## Đường đọc

Mỗi [phase](phases/PHASE_INDEX.md) có OVERVIEW cho phạm vi và rủi ro, TASKS cho module và phép thử, ACCEPTANCE cho walkthrough gốc, TEST_PLAN cho fixture và ID, REVIEW_CHECKLIST cho lần rà riêng. Sau khi chọn thẻ, đọc guide trực tiếp và theo liên kết tới mục nguồn. Nếu đổi state, đọc thêm data, command, save và bất biến §3.11. Đổi UI đọc selector, màn hình, input, art và Visual QA. Đổi lịch đọc simulation, offline và §9.14. Đổi giá đọc balance, công thức, first30 và §12.5. Dải phase là nơi thường dùng, không buộc mở mọi trang có cùng số.

| Guide | Tra khi cần | Mục nguồn chính | Phase thường dùng |
|---|---|---|---|
| [DESIGN_INTENT](rules/DESIGN_INTENT.md) | My Farm Market · Master plan triển khai web 2D single-player · Mục lục · Cách đọc, mức độ chốt và hiện trạng | intro · toc · 0 · 0.2 · 1 · 1.1 · 1.2 | 00-14 |
| [HARD_CONSTRAINTS](rules/HARD_CONSTRAINTS.md) | Các nhãn phải dùng trong quá trình thực hiện · Sản phẩm cuối cùng phải có · Đâu là “hoàn chỉnh” trong từng giai đoạn | 0.3 · 0.5 · 1.3 · 1.4 · 1.5 · 1.6 | 00-14 |
| [NO_SHORTCUTS](rules/NO_SHORTCUTS.md) | Checklist chống “làm xong giả” | 12.8 | 00-14 |
| [QUALITY_STANDARDS](rules/QUALITY_STANDARDS.md) | Ma trận nghiệm thu và chất lượng · Cách đọc chương kiểm thử | 11 · 11.1 | 00-14 |
| [CONTEXT_MANAGEMENT](rules/CONTEXT_MANAGEMENT.md) | Đọc theo công việc, không bắt mỗi phiên đọc lại toàn bộ · Hiện trạng repository đã đối chiếu khi viết tài liệu · Quy trình tiếp tục code, bàn giao và quản lý thay đổi | 0.1 · 0.4 · 12 · 12.1 · 12.2 · 12.9 · 12.10 | 00-14 |
| [AUTONOMOUS_EXECUTION](rules/AUTONOMOUS_EXECUTION.md) | Lộ trình triển khai chi tiết P00–P14 · Cách thực hiện một phase · Ma trận tính năng và phase sở hữu | 10 · 10.0 · 10.1 · 12.3 · 12.7 | 00-14 |
| [REVIEW_WORKFLOW](rules/REVIEW_WORKFLOW.md) | Mẫu bàn giao một phase | 12.4 | 00-14 |
| [DEFINITION_OF_DONE](rules/DEFINITION_OF_DONE.md) | Bằng chứng bàn giao mỗi phase | 11.12 | 00-14 |
| [SYSTEM_ARCHITECTURE](architecture/SYSTEM_ARCHITECTURE.md) | Kiến trúc thực thi và ranh giới module · Những quyết định đã chốt cho bản web · Trình tự khởi động và trạng thái lỗi | 2 · 2.1 · 2.3 | 00-14 |
| [MODULE_BOUNDARIES](architecture/MODULE_BOUNDARIES.md) | Cấu trúc file bắt buộc và trách nhiệm cụ thể | 2.2 | 00-14 |
| [DATA_CONTRACTS](architecture/DATA_CONTRACTS.md) | Kiểu dữ liệu và đơn vị đo · State tree phải lưu và dữ liệu được dựng lại · Quy tắc số nguyên và làm tròn | 2.4 · 2.5 · 3.4 · 3.11 | 01-14 |
| [COMMAND_SYSTEM](architecture/COMMAND_SYSTEM.md) | API duy nhất cho gameplay · Hợp đồng các nhóm lệnh · Mã lỗi và cách UI phục hồi | 2.6 · 2.7 · 2.8 · 3 · 3.1 | 01-14 |
| [SIMULATION](architecture/SIMULATION.md) | Thứ tự tại cùng một thời điểm · Hai loại thời gian và công thức hiệu suất · RNG và một lần xét mẫu mỗi vụ | 3.2 · 3.3 · 3.9 | 01-14 |
| [SAVE_SYSTEM](architecture/SAVE_SYSTEM.md) | Lưu dữ liệu, phục hồi và mô phỏng offline · Database và version · Chính sách ghi và điều kiện thành công | 4 · 4.1 · 4.2 · 4.3 · 4.4 · 4.5 · 4.6 · 4.7 | 01-14 |
| [OFFLINE_SYSTEM](architecture/OFFLINE_SYSTEM.md) | Xử lý đồng hồ và khoảng vắng · Offline không có trần thời gian · Thuật toán catch-up chuẩn | 4.8 · 4.9 · 4.10 · 4.11 · 4.12 · 4.13 · 4.15 | 01 07-12 14 |
| [BALANCE](economy/BALANCE.md) | Danh mục nội dung và bộ thông số WEB_BALANCE_V2 · Cách hiểu các con số và nguồn quyết định · Cách dùng số liệu để sửa balance | 5 · 5.1 · 9.12 · 12.5 · 12.6 | 03-12 14 |
| [CONTENT_CATALOG](economy/CONTENT_CATALOG.md) | Danh mục 17 giống có đủ đầu vào để code · Seed Shop, hàng cơ bản và hàng xoay vòng · Bộ vật tư và phần thưởng có thể cấp | 5.3 · 5.4 · 5.10 | 00 03-14 |
| [ECONOMY_FORMULAS](economy/ECONOMY_FORMULAS.md) | Field Level, Factory Level và công thức số nguyên · Store Level và bảng điểm nghẽn | 7.8 · 7.9 | 03-12 14 |
| [FIRST_30_MINUTES](economy/FIRST_30_MINUTES.md) | Kiểm tra ngân sách đầu game đã tính bằng controller tham chiếu · Buổi chơi 30 phút từ save mới | 7.14 · 11.7 | 03-08 14 |
| [CORE_LOOP](gameplay/CORE_LOOP.md) | Luồng hàng dùng chung cho mọi hệ thống · Đặc tả gameplay từ lệnh người chơi đến kết quả kinh tế · Ví dụ xuyên suốt để kiểm tra bảo toàn hàng | 1.7 · 6 · 6.12 | 03-14 |
| [FARMING](gameplay/FARMING.md) | Một chu kỳ ruộng và thời điểm chốt thông số | 6.1 | 03 04 06-12 |
| [INVENTORY](gameplay/INVENTORY.md) | Các nơi một món hàng có thể nằm · Dự trữ nguyên liệu và ưu tiên nhận hàng · Phân bổ không mất phần lẻ | 3.5 · 3.6 · 3.7 · 5.6 | 01 03-12 14 |
| [RETAIL](gameplay/RETAIL.md) | Chín tier cửa hàng và điều kiện chuyển tier · Bán lẻ, kệ và khách hàng · Shopping Rush và vé xe khách | 5.5 · 6.6 · 6.7 | 03-05 07-09 11 12 |
| [CUSTOMERS](gameplay/CUSTOMERS.md) | Quầy bán hàng và NPC · VIP, đơn nhà hàng nhỏ và đường không bị kẹt | 3.8 · 6.11 | 03 05 07 08 12 13 |
| [BUILDING](gameplay/BUILDING.md) | Fixture farm mới và chi phí đất · Cất, đặt lại và thay công trình khi kín đất | 5.2 · 6.13 | 02 04 07 09 11 |
| [LUCKY_HARVEST](gameplay/LUCKY_HARVEST.md) | Lucky Harvest: một nhánh và tối đa một mẫu mỗi vụ | 6.2 | 06 08 10 11 14 |
| [MUTATIONS](gameplay/MUTATIONS.md) | Size, khối lượng và giá trị mẫu · Chín mutation và bảng theo thời tiết | 6.3 · 6.4 | 06 09-13 |
| [MEGA_CROP](gameplay/MEGA_CROP.md) | Mega Crop: tăng cân, chăm, nhổ và quyết định bán | 6.9 | 05 06 08 12 13 |
| [COLLECTION](gameplay/COLLECTION.md) | Lưu sưu tập mà không tạo hàng triệu object · Collection, khóa mẫu và nén dữ liệu dài hạn | 3.10 · 6.5 | 06-13 |
| [ANIMALS](gameplay/ANIMALS.md) | Vật nuôi: sáu loài và một biến thể hiếm | 5.7 | 07 09-11 |
| [PROCESSING](gameplay/PROCESSING.md) | Sáu máy và công thức 1.0 · Chuồng, máy và bộ phân phối hàng | 5.8 · 6.10 | 07 09-11 |
| [AUTOMATION](gameplay/AUTOMATION.md) | Bảy bậc tự động hóa và máy kéo chủ động | 5.9 | 07-11 |
| [EXPORT](gameplay/EXPORT.md) | Xuất khẩu, nghiên cứu và progression không rebirth · Mở Export và mô hình ba thẻ đơn · Mười tuyến và quy mô tham chiếu | 7 · 7.1 · 7.2 · 7.3 · 7.4 · 7.5 · 7.6 · 7.7 | 08-12 14 |
| [RESEARCH](gameplay/RESEARCH.md) | Research: ba nhánh, cấp lặp và các tiện ích | 7.11 | 08-11 |
| [PROGRESSION](gameplay/PROGRESSION.md) | Crop Mastery, chuyên môn và Farm Rank · Galaxy sau tuyến 10 và bảo toàn mục tiêu dài hạn | 7.10 · 7.12 | 09 11 14 |
| [EVENTS](gameplay/EVENTS.md) | Mystery Truck: ba món công khai và quà apple · Thời tiết và lịch sự kiện · Nhiệm vụ ngày, tuần và thành tích cá nhân | 6.8 · 9.9 · 9.10 · 9.14 | 05 06 08 10 12 13 |
| [ONBOARDING](gameplay/ONBOARDING.md) | Chuỗi nhiệm vụ 30 phút: điều kiện mở, hoàn thành và phần thưởng · Hướng dẫn theo hành động và đường phục hồi · Quy tắc chống kẹt hướng dẫn | 7.13 · 8.20 · 8.21 | 03-08 12 14 |
| [ART_DIRECTION](design/ART_DIRECTION.md) | Mỹ thuật, âm thanh, sự kiện và quan sát · Ngôn ngữ hình ảnh thống nhất · Mỹ thuật theo mốc progression | 9 · 9.1 · 9.5 | 02-14 |
| [ASSET_PIPELINE](design/ASSET_PIPELINE.md) | Manifest asset bắt buộc | 9.2 | 00 02 06 09 11 13 14 |
| [WORLD_DESIGN](design/WORLD_DESIGN.md) | Bản đồ, điều khiển, màn hình và hướng dẫn · Hệ tọa độ và dữ liệu bản đồ · Footprint, va chạm và dời công trình | 8 · 8.1 · 8.2 · 8.3 · 8.5 · 9.3 | 02 04 11 13 |
| [UI_DESIGN_SYSTEM](design/UI_DESIGN_SYSTEM.md) | Quy tắc input chung · Khung giao diện và trạng thái chung · Hiển thị số lớn và giá trị dự đoán | 8.4 · 8.6 · 8.7 · 9.13 | 00-14 |
| [SCREEN_SPECIFICATIONS](design/SCREEN_SPECIFICATIONS.md) | HUD và bảng mục tiêu · Panel ruộng và cây lâu năm · Kho, đồ khóa và hàng chờ nhận | 8.8 · 8.9 · 8.10 · 8.11 · 8.12 · 8.13 · 8.14 · 8.15 · 8.16 · 8.17 · 8.18 · 8.19 | 01-14 |
| [ANIMATION](design/ANIMATION.md) | Animation có hợp đồng trạng thái | 9.4 | 02 03 05-08 13 |
| [GAME_FEEL](design/GAME_FEEL.md) | Phân biệt ba loại phương tiện | 9.8 | 02-08 12-14 |
| [VFX](design/VFX.md) | Ngân sách hình ảnh và cách giảm chất lượng | 9.6 | 02 05 06 11 12 13 |
| [AUDIO](design/AUDIO.md) | Âm thanh gốc và phân lớp âm lượng | 9.7 | 00 13 14 |
| [TEST_STRATEGY](testing/TEST_STRATEGY.md) | Kiểm tra content trước build | 11.6 | 00-14 |
| [FIXTURES](testing/FIXTURES.md) | Fixture kỹ thuật tối thiểu trước khi nối nội dung lớn · Bộ fixture chuẩn | 4.14 · 11.2 | 01-14 |
| [UNIT_TESTS](testing/UNIT_TESTS.md) | Bất biến kinh tế và simulation | 11.3 | 01-14 |
| [INTEGRATION_TESTS](testing/INTEGRATION_TESTS.md) | Hợp đồng, chia hàng và nghiên cứu · Offline, lưu và khôi phục | 11.4 · 11.5 | 01-14 |
| [E2E_TESTS](testing/E2E_TESTS.md) | E2E web và input tối thiểu | 11.9 | 00-14 |
| [VISUAL_QA](testing/VISUAL_QA.md) | Ma trận thiết bị và viewport | 11.10 | 00-14 |
| [GAMEPLAY_QA](testing/GAMEPLAY_QA.md) | Các nhánh người chơi phải thử | 11.8 | 03-14 |
| [REGRESSION_TESTS](testing/REGRESSION_TESTS.md) | Chọn hồi quy theo rủi ro | — | 00-14 |
| [PERFORMANCE](testing/PERFORMANCE.md) | Quan sát và số liệu dùng để chỉnh game · Ngân sách và đo hiệu năng | 9.11 · 11.11 | 02-14 |
| [RELEASE_CHECKLIST](testing/RELEASE_CHECKLIST.md) | Điều kiện chặn release 1.0 | 11.13 | 00 03 14 |

## Tài liệu vận hành

[Bắt đầu](../START_HERE.md) · [Prompt triển khai](../MASTER_EXECUTION_PROMPT.md) · [Khôi phục](../RESUME_PROMPT.md) · [CLI và định dạng bằng chứng](../tools/validation/README.md).

Mốc hình ảnh có [môi trường](../references/environment/README.md), [UI](../references/ui/README.md), [nhân vật](../references/characters/README.md) và [asset](../references/assets/README.md).
