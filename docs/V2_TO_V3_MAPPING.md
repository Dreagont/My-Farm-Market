# Mapping V2 → V3

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

Baseline audited: commit e9fab5b, Master Plan 2.0.1/GDD 2.1, 15 phases, 208 tasks, 89 Test IDs và 29 Fixture IDs. Toàn bộ 208 task IDs vẫn tồn tại; không có task cũ bị xóa. Những bảng dưới phân biệt giữ cơ chế, cập nhật và tách một phần sớm. Các thông số lịch sử chỉ là provenance, không phải runtime V3.

WEB 3.1.1 · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

## Phase changes

| Phase ID | V3 dependency | Ý nghĩa |
|---|---|---|
| [P00](phases/P00/OVERVIEW.md) | — | Một checkout sạch khởi động và có đường kiểm chứng build; công việc cũ được giữ nguyên. |
| [P01](phases/P01/OVERVIEW.md) | P00 | Một hồ sơ giữ tài sản và tiến trình chính xác qua reload, lỗi lưu và nhiều tab. |
| [P15](phases/P15/OVERVIEW.md) | P01 | Thiết lập ngôn ngữ hình ảnh và pipeline thật trước khi làm world và sản xuất hàng loạt. |
| [P02](phases/P02/OVERVIEW.md) | P01 · P15 | Người chơi nhận biết Family Farm, di chuyển và điều khiển map đang xem trên desktop PC. |
| [P03](phases/P03/OVERVIEW.md) | P01 · P02 | Tự gieo, thu, bày hàng và nhìn khách thanh toán từ sản phẩm có thật. |
| [P16](phases/P16/OVERVIEW.md) | P03 | Một Family Farm nhỏ chứng minh game đọc được, đẹp, chơi được và tiếp tục phát triển trên architecture thật. |
| [P04](phases/P04/OVERVIEW.md) | P16 | Dùng lợi nhuận mở Family Farm và lựa chọn giống/công trình trong 12 ô dùng chung. |
| [P05](phases/P05/OVERVIEW.md) | P04 | Rush và Mega Crop tạo lựa chọn và khoảnh khắc đáng nhớ từ trạng thái kinh tế thật. |
| [P06](phases/P06/OVERVIEW.md) | P05 | Thu được bất ngờ, giữ an toàn mẫu hiếm và hiểu nguồn/quyền sở hữu của chúng. |
| [P07](phases/P07/OVERVIEW.md) | P06 | Chuỗi nông sản–chăn nuôi–chế biến tự chạy có điểm nghẽn và cách sửa rõ ràng. |
| [P17](phases/P17/OVERVIEW.md) | P07 | Mở siêu thị riêng mà toàn bộ tài sản Family Farm giữ nguyên; người chơi hiểu lợi ích của map mới. |
| [P08](phases/P08/OVERVIEW.md) | P17 | Sau Grand Opening, người chơi giao xuất khẩu và mua nghiên cứu đầu tiên bằng thành quả sản xuất. |
| [P09](phases/P09/OVERVIEW.md) | P08 | Mixed Farm tăng đến 36 ô chung, siêu thị T4–6 và lựa chọn đầu tư dài hạn có đánh đổi. |
| [P18](phases/P18/OVERVIEW.md) | P09 | Tách chăn nuôi khỏi Mixed Farm, giải phóng crop đất cũ và tăng tới 72 ô mà không bắt bán/tháo tài sản. |
| [P10](phases/P10/OVERVIEW.md) | P18 | Toàn doanh nghiệp tiếp tục mô phỏng khi vắng, báo cáo khớp tài sản thật và không giới hạn ngày. |
| [P11](phases/P11/OVERVIEW.md) | P10 | Ba map có đủ 72 ô sản xuất, 7 loài, 17 cây, 9 tier và 10 tuyến với progression vô hạn. |
| [P12](phases/P12/OVERVIEW.md) | P11 | Thời tiết, sự kiện và nhiệm vụ bổ sung nhịp chơi mà không khóa tiến trình chính. |
| [P19](phases/P19/OVERVIEW.md) | P12 | Bốn preset tạo cảnh sống động và giữ mọi tín hiệu gameplay; hoạt động kinh tế giống nhau ở mọi preset. |
| [P13](phases/P13/OVERVIEW.md) | P19 | Từng map có hình ảnh, âm thanh và thao tác bàn phím và chuột hoàn chỉnh, dễ đọc và nhất quán. |
| [P14](phases/P14/OVERVIEW.md) | P13 | Bản phát hành có bằng chứng gameplay, hình ảnh, hiệu năng và phục hồi tương ứng đúng build. |

## Every original task

| V2 ID | V3 destination | Disposition | Reason | Current contract |
|---|---|---|---|---|
| P00.01 | [P00.01](phases/P00/TASKS.md#task-p00-01) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [CONTEXT_MANAGEMENT](rules/CONTEXT_MANAGEMENT.md) |
| P00.02 | [P00.02](phases/P00/TASKS.md#task-p00-02) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [CONTEXT_MANAGEMENT](rules/CONTEXT_MANAGEMENT.md) |
| P00.03 | [P00.03](phases/P00/TASKS.md#task-p00-03) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [SYSTEM_ARCHITECTURE](architecture/SYSTEM_ARCHITECTURE.md) |
| P00.04 | [P00.04](phases/P00/TASKS.md#task-p00-04) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [MODULE_BOUNDARIES](architecture/MODULE_BOUNDARIES.md) |
| P00.05 | [P00.05](phases/P00/TASKS.md#task-p00-05) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [SYSTEM_ARCHITECTURE](architecture/SYSTEM_ARCHITECTURE.md) |
| P00.06 | [P00.06](phases/P00/TASKS.md#task-p00-06) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [SYSTEM_ARCHITECTURE](architecture/SYSTEM_ARCHITECTURE.md) |
| P00.07 | [P00.07](phases/P00/TASKS.md#task-p00-07) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [SYSTEM_ARCHITECTURE](architecture/SYSTEM_ARCHITECTURE.md) |
| P00.08 | [P00.08](phases/P00/TASKS.md#task-p00-08) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [TEST_STRATEGY](testing/TEST_STRATEGY.md) |
| P00.09 | [P00.09](phases/P00/TASKS.md#task-p00-09) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [SYSTEM_ARCHITECTURE](architecture/SYSTEM_ARCHITECTURE.md) |
| P00.10 | [P00.10](phases/P00/TASKS.md#task-p00-10) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [SYSTEM_ARCHITECTURE](architecture/SYSTEM_ARCHITECTURE.md) |
| P00.11 | [P00.11](phases/P00/TASKS.md#task-p00-11) | updated | Thay giả định V2 không phù hợp với một plot khởi đầu, ba business stages, shared economy hoặc 72 ô; giữ ID để truy vết. | [ASSET_PIPELINE](design/ASSET_PIPELINE.md) |
| P00.12 | [P00.12](phases/P00/TASKS.md#task-p00-12) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [REVIEW_WORKFLOW](rules/REVIEW_WORKFLOW.md) |
| P01.01 | [P01.01](phases/P01/TASKS.md#task-p01-01) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [DATA_CONTRACTS](architecture/DATA_CONTRACTS.md) |
| P01.02 | [P01.02](phases/P01/TASKS.md#task-p01-02) | updated | Thay giả định V2 không phù hợp với một plot khởi đầu, ba business stages, shared economy hoặc 72 ô; giữ ID để truy vết. | [DATA_CONTRACTS](architecture/DATA_CONTRACTS.md) |
| P01.03 | [P01.03](phases/P01/TASKS.md#task-p01-03) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [SIMULATION](architecture/SIMULATION.md) |
| P01.04 | [P01.04](phases/P01/TASKS.md#task-p01-04) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [SIMULATION](architecture/SIMULATION.md) |
| P01.05 | [P01.05](phases/P01/TASKS.md#task-p01-05) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [COMMAND_SYSTEM](architecture/COMMAND_SYSTEM.md) |
| P01.06 | [P01.06](phases/P01/TASKS.md#task-p01-06) | updated | Thay giả định V2 không phù hợp với một plot khởi đầu, ba business stages, shared economy hoặc 72 ô; giữ ID để truy vết. | [SHARED_ECONOMY](architecture/SHARED_ECONOMY.md) |
| P01.07 | [P01.07](phases/P01/TASKS.md#task-p01-07) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [SAVE_SYSTEM](architecture/SAVE_SYSTEM.md) |
| P01.08 | [P01.08](phases/P01/TASKS.md#task-p01-08) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [SAVE_SYSTEM](architecture/SAVE_SYSTEM.md) |
| P01.09 | [P01.09](phases/P01/TASKS.md#task-p01-09) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [SAVE_SYSTEM](architecture/SAVE_SYSTEM.md) |
| P01.10 | [P01.10](phases/P01/TASKS.md#task-p01-10) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [SAVE_SYSTEM](architecture/SAVE_SYSTEM.md) |
| P01.11 | [P01.11](phases/P01/TASKS.md#task-p01-11) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [SAVE_SYSTEM](architecture/SAVE_SYSTEM.md) |
| P01.12 | [P01.12](phases/P01/TASKS.md#task-p01-12) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [SAVE_SYSTEM](architecture/SAVE_SYSTEM.md) |
| P01.13 | [P01.13](phases/P01/TASKS.md#task-p01-13) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [FIXTURES](testing/FIXTURES.md) |
| P01.14 | [P01.14](phases/P01/TASKS.md#task-p01-14) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [SCREEN_SPECIFICATIONS](design/SCREEN_SPECIFICATIONS.md) |
| P02.01 | [P02.01](phases/P02/TASKS.md#task-p02-01) | updated | Thay giả định V2 không phù hợp với một plot khởi đầu, ba business stages, shared economy hoặc 72 ô; giữ ID để truy vết. | [WORLD_DESIGN](design/WORLD_DESIGN.md) |
| P02.02 | [P02.02](phases/P02/TASKS.md#task-p02-02) | updated | Thay giả định V2 không phù hợp với một plot khởi đầu, ba business stages, shared economy hoặc 72 ô; giữ ID để truy vết. | [RENDERING_ARCHITECTURE](design/RENDERING_ARCHITECTURE.md) |
| P02.03 | [P02.03](phases/P02/TASKS.md#task-p02-03) | updated | D311-A/B replaces obsolete seed or layout semantics. Retain the ID and unrelated checks. | [WORLD_DESIGN](design/WORLD_DESIGN.md) |
| P02.04 | [P02.04](phases/P02/TASKS.md#task-p02-04) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [WORLD_DESIGN](design/WORLD_DESIGN.md) |
| P02.05 | [P02.05](phases/P02/TASKS.md#task-p02-05) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [WORLD_DESIGN](design/WORLD_DESIGN.md) |
| P02.06 | [P02.06](phases/P02/TASKS.md#task-p02-06) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [UI_DESIGN_SYSTEM](design/UI_DESIGN_SYSTEM.md) |
| P02.07 | [P02.07](phases/P02/TASKS.md#task-p02-07) | updated | WEB 3.1.0 · Chuyển hợp đồng input sang phân loại click, kéo và hủy chuột trên PC. | [UI_DESIGN_SYSTEM](design/UI_DESIGN_SYSTEM.md) |
| P02.08 | [P02.08](phases/P02/TASKS.md#task-p02-08) | updated | Thay giả định V2 không phù hợp với một plot khởi đầu, ba business stages, shared economy hoặc 72 ô; giữ ID để truy vết. | [MULTI_MAP_ARCHITECTURE](architecture/MULTI_MAP_ARCHITECTURE.md) |
| P02.09 | [P02.09](phases/P02/TASKS.md#task-p02-09) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [WORLD_DESIGN](design/WORLD_DESIGN.md) |
| P02.10 | [P02.10](phases/P02/TASKS.md#task-p02-10) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [UI_DESIGN_SYSTEM](design/UI_DESIGN_SYSTEM.md) |
| P02.11 | [P02.11](phases/P02/TASKS.md#task-p02-11) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [WORLD_DESIGN](design/WORLD_DESIGN.md) |
| P02.12 | [P02.12](phases/P02/TASKS.md#task-p02-12) | updated | Thay giả định V2 không phù hợp với một plot khởi đầu, ba business stages, shared economy hoặc 72 ô; giữ ID để truy vết. | [MULTI_MAP_ARCHITECTURE](architecture/MULTI_MAP_ARCHITECTURE.md) |
| P03.01 | [P03.01](phases/P03/TASKS.md#task-p03-01) | updated | Thay giả định V2 không phù hợp với một plot khởi đầu, ba business stages, shared economy hoặc 72 ô; giữ ID để truy vết. | [WEB_BALANCE_V3](economy/WEB_BALANCE_V3.md) |
| P03.02 | [P03.02](phases/P03/TASKS.md#task-p03-02) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [FARMING](gameplay/FARMING.md) |
| P03.03 | [P03.03](phases/P03/TASKS.md#task-p03-03) | updated | D311-A/B replaces obsolete seed or layout semantics. Retain the ID and unrelated checks. | [FARMING](gameplay/FARMING.md) |
| P03.04 | [P03.04](phases/P03/TASKS.md#task-p03-04) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [SIMULATION](architecture/SIMULATION.md) |
| P03.05 | [P03.05](phases/P03/TASKS.md#task-p03-05) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [INVENTORY](gameplay/INVENTORY.md) |
| P03.06 | [P03.06](phases/P03/TASKS.md#task-p03-06) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [INVENTORY](gameplay/INVENTORY.md) |
| P03.07 | [P03.07](phases/P03/TASKS.md#task-p03-07) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [CUSTOMERS](gameplay/CUSTOMERS.md) |
| P03.08 | [P03.08](phases/P03/TASKS.md#task-p03-08) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [RETAIL](gameplay/RETAIL.md) |
| P03.09 | [P03.09](phases/P03/TASKS.md#task-p03-09) | updated | Thay giả định V2 không phù hợp với một plot khởi đầu, ba business stages, shared economy hoặc 72 ô; giữ ID để truy vết. | [WORLD_PROGRESSION](gameplay/WORLD_PROGRESSION.md) |
| P03.10 | [P03.10](phases/P03/TASKS.md#task-p03-10) | updated | D311-A/B replaces obsolete seed or layout semantics. Retain the ID and unrelated checks. | [ONBOARDING](gameplay/ONBOARDING.md) |
| P03.11 | [P03.11](phases/P03/TASKS.md#task-p03-11) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [ANIMATION](design/ANIMATION.md) |
| P03.12 | [P03.12](phases/P03/TASKS.md#task-p03-12) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [SAVE_SYSTEM](architecture/SAVE_SYSTEM.md) |
| P03.13 | [P03.13](phases/P03/TASKS.md#task-p03-13) · [P16.12](phases/P16/TASKS.md#task-p16-12) | split | P03.13 now prepares and verifies the promotion artifact; the actual reviewed root cutover moves to P16.12 to avoid publishing before the visual-slice gate. | [SAVE_SYSTEM](architecture/SAVE_SYSTEM.md) |
| P04.01 | [P04.01](phases/P04/TASKS.md#task-p04-01) | updated | Thay giả định V2 không phù hợp với một plot khởi đầu, ba business stages, shared economy hoặc 72 ô; giữ ID để truy vết. | [WEB_BALANCE_V3](economy/WEB_BALANCE_V3.md) |
| P04.02 | [P04.02](phases/P04/TASKS.md#task-p04-02) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [SCREEN_SPECIFICATIONS](design/SCREEN_SPECIFICATIONS.md) |
| P04.03 | [P04.03](phases/P04/TASKS.md#task-p04-03) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [BUILDING](gameplay/BUILDING.md) |
| P04.04 | [P04.04](phases/P04/TASKS.md#task-p04-04) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [WORLD_DESIGN](design/WORLD_DESIGN.md) |
| P04.05 | [P04.05](phases/P04/TASKS.md#task-p04-05) | updated | Thay giả định V2 không phù hợp với một plot khởi đầu, ba business stages, shared economy hoặc 72 ô; giữ ID để truy vết. | [SUPERMARKET_DESIGN](gameplay/SUPERMARKET_DESIGN.md) |
| P04.06 | [P04.06](phases/P04/TASKS.md#task-p04-06) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [CONTENT_CATALOG](economy/CONTENT_CATALOG.md) |
| P04.07 | [P04.07](phases/P04/TASKS.md#task-p04-07) | updated | D311-A/B replaces obsolete seed or layout semantics. Retain the ID and unrelated checks. | [SEED_CHESTS](gameplay/SEED_CHESTS.md) |
| P04.08 | [P04.08](phases/P04/TASKS.md#task-p04-08) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [RETAIL](gameplay/RETAIL.md) |
| P04.09 | [P04.09](phases/P04/TASKS.md#task-p04-09) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [SCREEN_SPECIFICATIONS](design/SCREEN_SPECIFICATIONS.md) |
| P04.10 | [P04.10](phases/P04/TASKS.md#task-p04-10) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [INVENTORY](gameplay/INVENTORY.md) |
| P04.11 | [P04.11](phases/P04/TASKS.md#task-p04-11) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [SCREEN_SPECIFICATIONS](design/SCREEN_SPECIFICATIONS.md) |
| P04.12 | [P04.12](phases/P04/TASKS.md#task-p04-12) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [SAVE_SYSTEM](architecture/SAVE_SYSTEM.md) |
| P05.01 | [P05.01](phases/P05/TASKS.md#task-p05-01) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [RETAIL](gameplay/RETAIL.md) |
| P05.02 | [P05.02](phases/P05/TASKS.md#task-p05-02) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [RETAIL](gameplay/RETAIL.md) |
| P05.03 | [P05.03](phases/P05/TASKS.md#task-p05-03) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [RETAIL](gameplay/RETAIL.md) |
| P05.04 | [P05.04](phases/P05/TASKS.md#task-p05-04) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [SCREEN_SPECIFICATIONS](design/SCREEN_SPECIFICATIONS.md) |
| P05.05 | [P05.05](phases/P05/TASKS.md#task-p05-05) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [RETAIL](gameplay/RETAIL.md) |
| P05.06 | [P05.06](phases/P05/TASKS.md#task-p05-06) | updated | Thay giả định V2 không phù hợp với một plot khởi đầu, ba business stages, shared economy hoặc 72 ô; giữ ID để truy vết. | [MEGA_CROP](gameplay/MEGA_CROP.md) |
| P05.07 | [P05.07](phases/P05/TASKS.md#task-p05-07) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [MEGA_CROP](gameplay/MEGA_CROP.md) |
| P05.08 | [P05.08](phases/P05/TASKS.md#task-p05-08) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [MEGA_CROP](gameplay/MEGA_CROP.md) |
| P05.09 | [P05.09](phases/P05/TASKS.md#task-p05-09) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [MEGA_CROP](gameplay/MEGA_CROP.md) |
| P05.10 | [P05.10](phases/P05/TASKS.md#task-p05-10) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [MEGA_CROP](gameplay/MEGA_CROP.md) |
| P05.11 | [P05.11](phases/P05/TASKS.md#task-p05-11) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [ANIMATION](design/ANIMATION.md) |
| P05.12 | [P05.12](phases/P05/TASKS.md#task-p05-12) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [GAME_FEEL](design/GAME_FEEL.md) |
| P06.01 | [P06.01](phases/P06/TASKS.md#task-p06-01) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [LUCKY_HARVEST](gameplay/LUCKY_HARVEST.md) |
| P06.02 | [P06.02](phases/P06/TASKS.md#task-p06-02) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [SIMULATION](architecture/SIMULATION.md) |
| P06.03 | [P06.03](phases/P06/TASKS.md#task-p06-03) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [MUTATIONS](gameplay/MUTATIONS.md) |
| P06.04 | [P06.04](phases/P06/TASKS.md#task-p06-04) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [COLLECTION](gameplay/COLLECTION.md) |
| P06.05 | [P06.05](phases/P06/TASKS.md#task-p06-05) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [LUCKY_HARVEST](gameplay/LUCKY_HARVEST.md) |
| P06.06 | [P06.06](phases/P06/TASKS.md#task-p06-06) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [COLLECTION](gameplay/COLLECTION.md) |
| P06.07 | [P06.07](phases/P06/TASKS.md#task-p06-07) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [COLLECTION](gameplay/COLLECTION.md) |
| P06.08 | [P06.08](phases/P06/TASKS.md#task-p06-08) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [COLLECTION](gameplay/COLLECTION.md) |
| P06.09 | [P06.09](phases/P06/TASKS.md#task-p06-09) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [EVENTS](gameplay/EVENTS.md) |
| P06.10 | [P06.10](phases/P06/TASKS.md#task-p06-10) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [EVENTS](gameplay/EVENTS.md) |
| P06.11 | [P06.11](phases/P06/TASKS.md#task-p06-11) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [GAME_FEEL](design/GAME_FEEL.md) |
| P06.12 | [P06.12](phases/P06/TASKS.md#task-p06-12) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [ANIMATION](design/ANIMATION.md) |
| P07.01 | [P07.01](phases/P07/TASKS.md#task-p07-01) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [CUSTOMERS](gameplay/CUSTOMERS.md) |
| P07.02 | [P07.02](phases/P07/TASKS.md#task-p07-02) | updated | Thay giả định V2 không phù hợp với một plot khởi đầu, ba business stages, shared economy hoặc 72 ô; giữ ID để truy vết. | [ANIMAL_FARM_DESIGN](gameplay/ANIMAL_FARM_DESIGN.md) |
| P07.03 | [P07.03](phases/P07/TASKS.md#task-p07-03) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [ANIMALS](gameplay/ANIMALS.md) |
| P07.04 | [P16.06](phases/P16/TASKS.md#task-p16-06) · [P07.04](phases/P07/TASKS.md#task-p07-04) | split | Juicer primitive và pending contract chuyển sớm sangP 16.06 để slice có production thật;P07.04 hoàn thiện Bakery/CheeseMaker vàbatch. | [PROCESSING](gameplay/PROCESSING.md) |
| P07.05 | [P07.05](phases/P07/TASKS.md#task-p07-05) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [INVENTORY](gameplay/INVENTORY.md) |
| P07.06 | [P07.06](phases/P07/TASKS.md#task-p07-06) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [PROCESSING](gameplay/PROCESSING.md) |
| P07.07 | [P07.07](phases/P07/TASKS.md#task-p07-07) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [AUTOMATION](gameplay/AUTOMATION.md) |
| P07.08 | [P07.08](phases/P07/TASKS.md#task-p07-08) | updated | D311-A/B replaces obsolete seed or layout semantics. Retain the ID and unrelated checks. | [AUTOMATION](gameplay/AUTOMATION.md) |
| P07.09 | [P07.09](phases/P07/TASKS.md#task-p07-09) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [FARMING](gameplay/FARMING.md) |
| P07.10 | [P07.10](phases/P07/TASKS.md#task-p07-10) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [INVENTORY](gameplay/INVENTORY.md) |
| P07.11 | [P07.11](phases/P07/TASKS.md#task-p07-11) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [AUTOMATION](gameplay/AUTOMATION.md) |
| P07.12 | [P07.12](phases/P07/TASKS.md#task-p07-12) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [COMMAND_SYSTEM](architecture/COMMAND_SYSTEM.md) |
| P07.13 | [P07.13](phases/P07/TASKS.md#task-p07-13) | updated | Thay giả định V2 không phù hợp với một plot khởi đầu, ba business stages, shared economy hoặc 72 ô; giữ ID để truy vết. | [SCREEN_SPECIFICATIONS](design/SCREEN_SPECIFICATIONS.md) |
| P07.14 | [P07.14](phases/P07/TASKS.md#task-p07-14) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [ONBOARDING](gameplay/ONBOARDING.md) |
| P07.15 | [P07.15](phases/P07/TASKS.md#task-p07-15) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [ECONOMY_FORMULAS](economy/ECONOMY_FORMULAS.md) |
| P07.16 | [P07.16](phases/P07/TASKS.md#task-p07-16) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [SCREEN_SPECIFICATIONS](design/SCREEN_SPECIFICATIONS.md) |
| P08.01 | [P08.01](phases/P08/TASKS.md#task-p08-01) | updated | Thay giả định V2 không phù hợp với một plot khởi đầu, ba business stages, shared economy hoặc 72 ô; giữ ID để truy vết. | [WORLD_PROGRESSION](gameplay/WORLD_PROGRESSION.md) |
| P08.02 | [P08.02](phases/P08/TASKS.md#task-p08-02) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [EXPORT](gameplay/EXPORT.md) |
| P08.03 | [P08.03](phases/P08/TASKS.md#task-p08-03) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [EXPORT](gameplay/EXPORT.md) |
| P08.04 | [P08.04](phases/P08/TASKS.md#task-p08-04) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [EXPORT](gameplay/EXPORT.md) |
| P08.05 | [P08.05](phases/P08/TASKS.md#task-p08-05) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [INVENTORY](gameplay/INVENTORY.md) |
| P08.06 | [P08.06](phases/P08/TASKS.md#task-p08-06) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [INVENTORY](gameplay/INVENTORY.md) |
| P08.07 | [P08.07](phases/P08/TASKS.md#task-p08-07) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [EXPORT](gameplay/EXPORT.md) |
| P08.08 | [P08.08](phases/P08/TASKS.md#task-p08-08) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [EXPORT](gameplay/EXPORT.md) |
| P08.09 | [P08.09](phases/P08/TASKS.md#task-p08-09) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [EXPORT](gameplay/EXPORT.md) |
| P08.10 | [P08.10](phases/P08/TASKS.md#task-p08-10) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [EXPORT](gameplay/EXPORT.md) |
| P08.11 | [P08.11](phases/P08/TASKS.md#task-p08-11) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [RESEARCH](gameplay/RESEARCH.md) |
| P08.12 | [P08.12](phases/P08/TASKS.md#task-p08-12) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [CUSTOMERS](gameplay/CUSTOMERS.md) |
| P08.13 | [P08.13](phases/P08/TASKS.md#task-p08-13) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [EVENTS](gameplay/EVENTS.md) |
| P08.14 | [P08.14](phases/P08/TASKS.md#task-p08-14) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [ONBOARDING](gameplay/ONBOARDING.md) |
| P08.15 | [P08.15](phases/P08/TASKS.md#task-p08-15) | updated | Thay giả định V2 không phù hợp với một plot khởi đầu, ba business stages, shared economy hoặc 72 ô; giữ ID để truy vết. | [WEB_BALANCE_V3](economy/WEB_BALANCE_V3.md) |
| P08.16 | [P08.16](phases/P08/TASKS.md#task-p08-16) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [ONBOARDING](gameplay/ONBOARDING.md) |
| P09.01 | [P09.01](phases/P09/TASKS.md#task-p09-01) | updated | D311-A/B replaces obsolete seed or layout semantics. Retain the ID and unrelated checks. | [CONTENT_CATALOG](economy/CONTENT_CATALOG.md) |
| P09.02 | [P09.02](phases/P09/TASKS.md#task-p09-02) | updated | Thay giả định V2 không phù hợp với một plot khởi đầu, ba business stages, shared economy hoặc 72 ô; giữ ID để truy vết. | [WORLD_PROGRESSION](gameplay/WORLD_PROGRESSION.md) |
| P09.03 | [P09.03](phases/P09/TASKS.md#task-p09-03) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [ECONOMY_FORMULAS](economy/ECONOMY_FORMULAS.md) |
| P09.04 | [P09.04](phases/P09/TASKS.md#task-p09-04) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [ECONOMY_FORMULAS](economy/ECONOMY_FORMULAS.md) |
| P09.05 | [P09.05](phases/P09/TASKS.md#task-p09-05) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [ECONOMY_FORMULAS](economy/ECONOMY_FORMULAS.md) |
| P09.06 | [P09.06](phases/P09/TASKS.md#task-p09-06) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [ECONOMY_FORMULAS](economy/ECONOMY_FORMULAS.md) |
| P09.07 | [P09.07](phases/P09/TASKS.md#task-p09-07) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [ECONOMY_FORMULAS](economy/ECONOMY_FORMULAS.md) |
| P09.08 | [P09.08](phases/P09/TASKS.md#task-p09-08) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [PROGRESSION](gameplay/PROGRESSION.md) |
| P09.09 | [P09.09](phases/P09/TASKS.md#task-p09-09) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [PROGRESSION](gameplay/PROGRESSION.md) |
| P09.10 | [P09.10](phases/P09/TASKS.md#task-p09-10) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [EXPORT](gameplay/EXPORT.md) |
| P09.11 | [P09.11](phases/P09/TASKS.md#task-p09-11) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [EXPORT](gameplay/EXPORT.md) |
| P09.12 | [P09.12](phases/P09/TASKS.md#task-p09-12) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [EXPORT](gameplay/EXPORT.md) |
| P09.13 | [P09.13](phases/P09/TASKS.md#task-p09-13) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [RESEARCH](gameplay/RESEARCH.md) |
| P09.14 | [P09.14](phases/P09/TASKS.md#task-p09-14) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [RESEARCH](gameplay/RESEARCH.md) |
| P09.15 | [P09.15](phases/P09/TASKS.md#task-p09-15) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [SCREEN_SPECIFICATIONS](design/SCREEN_SPECIFICATIONS.md) |
| P09.16 | [P09.16](phases/P09/TASKS.md#task-p09-16) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [ECONOMY_FORMULAS](economy/ECONOMY_FORMULAS.md) |
| P10.01 | [P10.01](phases/P10/TASKS.md#task-p10-01) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [OFFLINE_SYSTEM](architecture/OFFLINE_SYSTEM.md) |
| P10.02 | [P10.02](phases/P10/TASKS.md#task-p10-02) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [SIMULATION](architecture/SIMULATION.md) |
| P10.03 | [P10.03](phases/P10/TASKS.md#task-p10-03) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [OFFLINE_SYSTEM](architecture/OFFLINE_SYSTEM.md) |
| P10.04 | [P10.04](phases/P10/TASKS.md#task-p10-04) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [SIMULATION](architecture/SIMULATION.md) |
| P10.05 | [P10.05](phases/P10/TASKS.md#task-p10-05) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [OFFLINE_SYSTEM](architecture/OFFLINE_SYSTEM.md) |
| P10.06 | [P10.06](phases/P10/TASKS.md#task-p10-06) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [SIMULATION](architecture/SIMULATION.md) |
| P10.07 | [P10.07](phases/P10/TASKS.md#task-p10-07) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [OFFLINE_SYSTEM](architecture/OFFLINE_SYSTEM.md) |
| P10.08 | [P10.08](phases/P10/TASKS.md#task-p10-08) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [OFFLINE_SYSTEM](architecture/OFFLINE_SYSTEM.md) |
| P10.09 | [P10.09](phases/P10/TASKS.md#task-p10-09) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [OFFLINE_SYSTEM](architecture/OFFLINE_SYSTEM.md) |
| P10.10 | [P10.10](phases/P10/TASKS.md#task-p10-10) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [OFFLINE_SYSTEM](architecture/OFFLINE_SYSTEM.md) |
| P10.11 | [P10.11](phases/P10/TASKS.md#task-p10-11) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [OFFLINE_SYSTEM](architecture/OFFLINE_SYSTEM.md) |
| P10.12 | [P10.12](phases/P10/TASKS.md#task-p10-12) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [OFFLINE_SYSTEM](architecture/OFFLINE_SYSTEM.md) |
| P10.13 | [P10.13](phases/P10/TASKS.md#task-p10-13) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [SAVE_SYSTEM](architecture/SAVE_SYSTEM.md) |
| P10.14 | [P10.14](phases/P10/TASKS.md#task-p10-14) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [FIXTURES](testing/FIXTURES.md) |
| P10.15 | [P10.15](phases/P10/TASKS.md#task-p10-15) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [AUTOMATION](gameplay/AUTOMATION.md) |
| P10.16 | [P10.16](phases/P10/TASKS.md#task-p10-16) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [SCREEN_SPECIFICATIONS](design/SCREEN_SPECIFICATIONS.md) |
| P11.01 | [P11.01](phases/P11/TASKS.md#task-p11-01) | updated | Thay giả định V2 không phù hợp với một plot khởi đầu, ba business stages, shared economy hoặc 72 ô; giữ ID để truy vết. | [CROP_FARM_DESIGN](gameplay/CROP_FARM_DESIGN.md) |
| P11.02 | [P18.07](phases/P18/TASKS.md#task-p18-07) · [P11.02](phases/P11/TASKS.md#task-p11-02) | split | P18.07 prepares conditional Tier 7 preview. P11.03–10 provide component/catalog proof; P11.02 completes real Tier 7–9 and late-route campaign integration after route-4 content exists, without fabricated unlock progress. | [SUPERMARKET_DESIGN](gameplay/SUPERMARKET_DESIGN.md) |
| P11.03 | [P11.03](phases/P11/TASKS.md#task-p11-03) | updated | D311-A/B replaces obsolete seed or layout semantics. Retain the ID and unrelated checks. | [CONTENT_CATALOG](economy/CONTENT_CATALOG.md) |
| P11.04 | [P11.04](phases/P11/TASKS.md#task-p11-04) | updated | Retain implementation/content scope; make component evidence explicit and assign real late-tier/route campaign integration to P11.02 and the P11 gate to avoid a semantic dependency loop. | [MUTATIONS](gameplay/MUTATIONS.md) |
| P11.05 | [P11.05](phases/P11/TASKS.md#task-p11-05) | updated | Retain implementation/content scope; make component evidence explicit and assign real late-tier/route campaign integration to P11.02 and the P11 gate to avoid a semantic dependency loop. | [PROCESSING](gameplay/PROCESSING.md) |
| P11.06 | [P11.06](phases/P11/TASKS.md#task-p11-06) | updated | Retain implementation/content scope; make component evidence explicit and assign real late-tier/route campaign integration to P11.02 and the P11 gate to avoid a semantic dependency loop. | [ANIMAL_FARM_DESIGN](gameplay/ANIMAL_FARM_DESIGN.md) |
| P11.07 | [P11.07](phases/P11/TASKS.md#task-p11-07) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [AUTOMATION](gameplay/AUTOMATION.md) |
| P11.08 | [P11.08](phases/P11/TASKS.md#task-p11-08) · [P11.02](phases/P11/TASKS.md#task-p11-02) | split | Retain implementation/content scope; make component evidence explicit and assign real late-tier/route campaign integration to P11.02 and the P11 gate to avoid a semantic dependency loop. | [EXPORT](gameplay/EXPORT.md) |
| P11.09 | [P11.09](phases/P11/TASKS.md#task-p11-09) | updated | Retain implementation/content scope; make component evidence explicit and assign real late-tier/route campaign integration to P11.02 and the P11 gate to avoid a semantic dependency loop. | [PROGRESSION](gameplay/PROGRESSION.md) |
| P11.10 | [P11.10](phases/P11/TASKS.md#task-p11-10) | updated | Retain implementation/content scope; make component evidence explicit and assign real late-tier/route campaign integration to P11.02 and the P11 gate to avoid a semantic dependency loop. | [PROGRESSION](gameplay/PROGRESSION.md) |
| P11.11 | [P11.11](phases/P11/TASKS.md#task-p11-11) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [PROGRESSION](gameplay/PROGRESSION.md) |
| P11.12 | [P11.12](phases/P11/TASKS.md#task-p11-12) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [UI_DESIGN_SYSTEM](design/UI_DESIGN_SYSTEM.md) |
| P11.13 | [P11.13](phases/P11/TASKS.md#task-p11-13) | updated | Thay giả định V2 không phù hợp với một plot khởi đầu, ba business stages, shared economy hoặc 72 ô; giữ ID để truy vết. | [SCREEN_SPECIFICATIONS](design/SCREEN_SPECIFICATIONS.md) |
| P11.14 | [P11.14](phases/P11/TASKS.md#task-p11-14) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [SAVE_SYSTEM](architecture/SAVE_SYSTEM.md) |
| P11.15 | [P11.15](phases/P11/TASKS.md#task-p11-15) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [VFX](design/VFX.md) |
| P12.01 | [P12.01](phases/P12/TASKS.md#task-p12-01) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [EVENTS](gameplay/EVENTS.md) |
| P12.02 | [P12.02](phases/P12/TASKS.md#task-p12-02) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [EVENTS](gameplay/EVENTS.md) |
| P12.03 | [P12.03](phases/P12/TASKS.md#task-p12-03) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [MUTATIONS](gameplay/MUTATIONS.md) |
| P12.04 | [P12.04](phases/P12/TASKS.md#task-p12-04) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [EVENTS](gameplay/EVENTS.md) |
| P12.05 | [P12.05](phases/P12/TASKS.md#task-p12-05) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [EVENTS](gameplay/EVENTS.md) |
| P12.06 | [P12.06](phases/P12/TASKS.md#task-p12-06) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [EVENTS](gameplay/EVENTS.md) |
| P12.07 | [P12.07](phases/P12/TASKS.md#task-p12-07) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [EVENTS](gameplay/EVENTS.md) |
| P12.08 | [P12.08](phases/P12/TASKS.md#task-p12-08) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [EXPORT](gameplay/EXPORT.md) |
| P12.09 | [P12.09](phases/P12/TASKS.md#task-p12-09) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [EVENTS](gameplay/EVENTS.md) |
| P12.10 | [P12.10](phases/P12/TASKS.md#task-p12-10) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [EVENTS](gameplay/EVENTS.md) |
| P12.11 | [P12.11](phases/P12/TASKS.md#task-p12-11) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [SAVE_SYSTEM](architecture/SAVE_SYSTEM.md) |
| P12.12 | [P12.12](phases/P12/TASKS.md#task-p12-12) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [EVENTS](gameplay/EVENTS.md) |
| P12.13 | [P12.13](phases/P12/TASKS.md#task-p12-13) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [ONBOARDING](gameplay/ONBOARDING.md) |
| P13.01 | [P13.01](phases/P13/TASKS.md#task-p13-01) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [ASSET_PIPELINE](design/ASSET_PIPELINE.md) |
| P13.02 | [P13.02](phases/P13/TASKS.md#task-p13-02) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [ART_DIRECTION](design/ART_DIRECTION.md) |
| P13.03 | [P13.03](phases/P13/TASKS.md#task-p13-03) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [ART_DIRECTION](design/ART_DIRECTION.md) |
| P13.04 | [P13.04](phases/P13/TASKS.md#task-p13-04) | updated | Thay giả định V2 không phù hợp với một plot khởi đầu, ba business stages, shared economy hoặc 72 ô; giữ ID để truy vết. | [ASSET_MANIFEST](design/ASSET_MANIFEST.md) |
| P13.05 | [P13.05](phases/P13/TASKS.md#task-p13-05) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [ANIMATION](design/ANIMATION.md) |
| P13.06 | [P13.06](phases/P13/TASKS.md#task-p13-06) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [SCREEN_SPECIFICATIONS](design/SCREEN_SPECIFICATIONS.md) |
| P13.07 | [P13.07](phases/P13/TASKS.md#task-p13-07) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [VFX](design/VFX.md) |
| P13.08 | [P13.08](phases/P13/TASKS.md#task-p13-08) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [AUDIO](design/AUDIO.md) |
| P13.09 | [P13.09](phases/P13/TASKS.md#task-p13-09) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [AUDIO](design/AUDIO.md) |
| P13.10 | [P13.10](phases/P13/TASKS.md#task-p13-10) | updated | WEB 3.1.0 · Giữ responsive và thay nghiệm thu bằng resize cửa sổ desktop và bàn phím. | [UI_DESIGN_SYSTEM](design/UI_DESIGN_SYSTEM.md) |
| P13.11 | [P13.11](phases/P13/TASKS.md#task-p13-11) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [UI_DESIGN_SYSTEM](design/UI_DESIGN_SYSTEM.md) |
| P13.12 | [P13.12](phases/P13/TASKS.md#task-p13-12) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [ANIMATION](design/ANIMATION.md) |
| P13.13 | [P13.13](phases/P13/TASKS.md#task-p13-13) | updated | Thay giả định V2 không phù hợp với một plot khởi đầu, ba business stages, shared economy hoặc 72 ô; giữ ID để truy vết. | [VISUAL_QA](testing/VISUAL_QA.md) |
| P13.14 | [P13.14](phases/P13/TASKS.md#task-p13-14) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [PERFORMANCE](testing/PERFORMANCE.md) |
| P14.01 | [P14.01](phases/P14/TASKS.md#task-p14-01) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [QUALITY_STANDARDS](rules/QUALITY_STANDARDS.md) |
| P14.02 | [P14.02](phases/P14/TASKS.md#task-p14-02) | updated | Retain the V2 ID while separating first-30 goals from the later V3 business expansions and post-expansion Export/Research milestones. | [FIRST_30_MINUTES](economy/FIRST_30_MINUTES.md) |
| P14.03 | [P14.03](phases/P14/TASKS.md#task-p14-03) | updated | Retain the V2 ID while separating first-30 goals from the later V3 business expansions and post-expansion Export/Research milestones. | [BALANCE](economy/BALANCE.md) |
| P14.04 | [P14.04](phases/P14/TASKS.md#task-p14-04) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [ECONOMY_FORMULAS](economy/ECONOMY_FORMULAS.md) |
| P14.05 | [P14.05](phases/P14/TASKS.md#task-p14-05) | updated | WEB 3.1.0 · Kiểm engine và cấu hình desktop PC với giao diện tiếng Anh. | [VISUAL_QA](testing/VISUAL_QA.md) |
| P14.06 | [P14.06](phases/P14/TASKS.md#task-p14-06) | updated | WEB 3.1.0 · Giữ nguyên ngân sách desktop và kiểm bộ nhớ dài hạn. | [PERFORMANCE](testing/PERFORMANCE.md) |
| P14.07 | [P14.07](phases/P14/TASKS.md#task-p14-07) | updated | Thay giả định V2 không phù hợp với một plot khởi đầu, ba business stages, shared economy hoặc 72 ô; giữ ID để truy vết. | [PERFORMANCE](testing/PERFORMANCE.md) |
| P14.08 | [P14.08](phases/P14/TASKS.md#task-p14-08) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [SAVE_SYSTEM](architecture/SAVE_SYSTEM.md) |
| P14.09 | [P14.09](phases/P14/TASKS.md#task-p14-09) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [SAVE_SYSTEM](architecture/SAVE_SYSTEM.md) |
| P14.10 | [P14.10](phases/P14/TASKS.md#task-p14-10) | updated | Thay giả định V2 không phù hợp với một plot khởi đầu, ba business stages, shared economy hoặc 72 ô; giữ ID để truy vết. | [RELEASE_CHECKLIST](testing/RELEASE_CHECKLIST.md) |
| P14.11 | [P14.11](phases/P14/TASKS.md#task-p14-11) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [PERFORMANCE](testing/PERFORMANCE.md) |
| P14.12 | [P14.12](phases/P14/TASKS.md#task-p14-12) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [RELEASE_CHECKLIST](testing/RELEASE_CHECKLIST.md) |
| P14.13 | [P14.13](phases/P14/TASKS.md#task-p14-13) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [SYSTEM_ARCHITECTURE](architecture/SYSTEM_ARCHITECTURE.md) |
| P14.14 | [P14.14](phases/P14/TASKS.md#task-p14-14) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [SAVE_SYSTEM](architecture/SAVE_SYSTEM.md) |
| P14.15 | [P14.15](phases/P14/TASKS.md#task-p14-15) | retained | Giữ ID và cơ chế V2 còn phù hợp; hợp đồng chung được nâng lên V3. | [DEFINITION_OF_DONE](rules/DEFINITION_OF_DONE.md) |

## New V3 tasks

| New ID | Outcome | Source |
|---|---|---|
| [P15.01](phases/P15/TASKS.md#task-p15-01) | Keep original image bytes; treat depicted layouts and numbers as concept details rather than gameplay rules. | [VISUAL_TARGET](design/VISUAL_TARGET.md) |
| [P15.02](phases/P15/TASKS.md#task-p15-02) | Every scale and ramp has explicit values; final assets use the same pixel density and rectangular top-down grid. | [PIXEL_ART_RULES](design/PIXEL_ART_RULES.md) |
| [P15.03](phases/P15/TASKS.md#task-p15-03) | Planned records may have no produced file; a release cannot accept missing, unapproved or placeholder assets. | [ASSET_MANIFEST](design/ASSET_MANIFEST.md) |
| [P15.04](phases/P15/TASKS.md#task-p15-04) | Assets remain separate, editable and traceable to their origin; intentional pixel clusters remain readable. | [ASSET_PIPELINE](design/ASSET_PIPELINE.md) |
| [P15.05](phases/P15/TASKS.md#task-p15-05) | Atlas edges do not bleed at supported zooms; repacking preserves runtime asset IDs and map bundle membership. | [ASSET_PIPELINE](design/ASSET_PIPELINE.md) |
| [P15.06](phases/P15/TASKS.md#task-p15-06) | Official documentation supports the chosen APIs and backend; missing features produce the defined fallback or actionable boot error. | [RENDERING_ARCHITECTURE](design/RENDERING_ARCHITECTURE.md) |
| [P15.07](phases/P15/TASKS.md#task-p15-07) | Sorting anchors and material order are explicit; selective bloom preserves the pixel grid and UI text. | [RENDERING_ARCHITECTURE](design/RENDERING_ARCHITECTURE.md) |
| [P15.08](phases/P15/TASKS.md#task-p15-08) | Every light and shadow has masks, update frequency, cost and a Low-preset fallback. | [LIGHTING](design/LIGHTING.md) |
| [P15.09](phases/P15/TASKS.md#task-p15-09) | Bridge shadows, shore alignment and crisp pixels work; advanced channels are assigned to P19. | [WATER_SHADER](design/WATER_SHADER.md) |
| [P15.10](phases/P15/TASKS.md#task-p15-10) | Important targets reach 44 CSS px, English text is readable, and controls have complete interaction states. Verify lang=en, English create/continue/recovery labels, en-US formatting and a Unicode farm name after save/reload. Preserve schema, IndexedDB namespaces and canonical IDs. | [UI_DESIGN_SYSTEM](design/UI_DESIGN_SYSTEM.md) |
| [P15.11](phases/P15/TASKS.md#task-p15-11) | Releasing one map does not destroy a shared texture still in use; unused map resources can leave GPU memory. | [MULTI_MAP_ARCHITECTURE](architecture/MULTI_MAP_ARCHITECTURE.md) |
| [P15.12](phases/P15/TASKS.md#task-p15-12) | The reviewer inspects references, captures and resource counters; a technical scene is not claimed as a gameplay slice. | [VISUAL_TARGET](design/VISUAL_TARGET.md) |
| [P16.01](phases/P16/TASKS.md#task-p16-01) | The slice contains shop, field, river, bridge, nature and production building; fixture assumptions are documented separately from fresh-save playtesting. Load both authored home variants and ranch as permitted. Check stable ID links, glades, full occupancy, paths and endpoints. | [VISUAL_VERTICAL_SLICE](design/VISUAL_VERTICAL_SLICE.md) |
| [P16.02](phases/P16/TASKS.md#task-p16-02) | Character scale, feet, sorting and carried resources remain readable at normal zoom. | [ANIMATION](design/ANIMATION.md) |
| [P16.03](phases/P16/TASKS.md#task-p16-03) | A sale consumes an actual product; presentation pools of 0, 8 or 16 customers produce the same economic result. | [CUSTOMERS](gameplay/CUSTOMERS.md) |
| [P16.04](phases/P16/TASKS.md#task-p16-04) | Ready and empty states are readable in a resized desktop window; cycle ID, yield and save state remain correct. Preserve the free starter and 3.0.0 imports. Replant at zero, snapshot work and keep mastery independent. | [ASSET_MANIFEST](design/ASSET_MANIFEST.md) |
| [P16.05](phases/P16/TASKS.md#task-p16-05) | Bridge navigation, collision and visual bounds agree; camera movement reveals no tile seams. Load both authored home variants and ranch as permitted. Check stable ID links, glades, full occupancy, paths and endpoints. | [WORLD_DESIGN](design/WORLD_DESIGN.md) |
| [P16.06](phases/P16/TASKS.md#task-p16-06) | Inputs are consumed once and output is granted once; animation reflects idle, running, starved and blocked state. | [PROCESSING](gameplay/PROCESSING.md) |
| [P16.07](phases/P16/TASKS.md#task-p16-07) | A player completes the loop through real UI; modal focus and camera input do not interfere. The English UI stays readable through desktop resizing. Verify smooth anchored wheel zoom, Fit Map, pan and the same hit ID at min/max and after resize. Profile culling under desktop budgets. | [SCREEN_SPECIFICATIONS](design/SCREEN_SPECIFICATIONS.md) |
| [P16.08](phases/P16/TASKS.md#task-p16-08) | Disabling motion or sound preserves all rewards and still communicates results through readable text or icons. | [GAME_FEEL](design/GAME_FEEL.md) |
| [P16.09](phases/P16/TASKS.md#task-p16-09) | The slice demonstrates the intended visual quality without losing pixel silhouettes or readable text. | [RENDERING_ARCHITECTURE](design/RENDERING_ARCHITECTURE.md) |
| [P16.10](phases/P16/TASKS.md#task-p16-10) | Growth, retail and pending machine output survive reload; no separate temporary save system is used. | [SAVE_SYSTEM](architecture/SAVE_SYSTEM.md) |
| [P16.11](phases/P16/TASKS.md#task-p16-11) | Record concrete observations about pixels, lighting, readability and interaction, alongside actual device and timing evidence. | [VISUAL_VERTICAL_SLICE](design/VISUAL_VERTICAL_SLICE.md) |
| [P16.12](phases/P16/TASKS.md#task-p16-12) | A missing visual gate blocks dependent content work; independent work may continue only where the dependency graph permits. Actual root cutover belongs here, after visual approval, with live build/save evidence; this future task does not deploy during the design revision. The promoted game reports lang=en and preserves English profile flows. | [REVIEW_WORKFLOW](rules/REVIEW_WORKFLOW.md) |
| [P17.01](phases/P17/TASKS.md#task-p17-01) | Every unmet requirement has a reason; alternative legal farm layouts can qualify without filler purchases. Reconcile retail-only variety after duplicates against the current stage. No grant counts as a paid SKU. | [BUSINESS_EXPANSION](gameplay/BUSINESS_EXPANSION.md) |
| [P17.02](phases/P17/TASKS.md#task-p17-02) | Preview does not mutate state; its quote records revision and content version, benefits and exact cost. | [MAP_MIGRATION](architecture/MAP_MIGRATION.md) |
| [P17.03](phases/P17/TASKS.md#task-p17-03) | The transaction commits once or preserves the complete previous state; repeated command IDs never charge twice. Fence the writer, replay a batch and compare ordered IDs, costs, level crossings, RNG cursor and pending reveals after faults. | [MAP_MIGRATION](architecture/MAP_MIGRATION.md) |
| [P17.04](phases/P17/TASKS.md#task-p17-04) | Stable entity/production IDs, stock and remaining work survive; home ownership stays and the previous retail area is freed. Load both authored home variants and ranch as permitted. Check stable ID links, glades, full occupancy, paths and endpoints. | [MAP_MIGRATION](architecture/MAP_MIGRATION.md) |
| [P17.05](phases/P17/TASKS.md#task-p17-05) | Current and backup remain valid; a stale writer cannot overwrite the committed expansion. | [MAP_MIGRATION](architecture/MAP_MIGRATION.md) |
| [P17.06](phases/P17/TASKS.md#task-p17-06) | Only one scene is active; the page does not reload and inactive farming and retail continue. Warm switching targets 200–400 ms. Verify smooth anchored wheel zoom, Fit Map, pan and the same hit ID at min/max and after resize. Profile culling under desktop budgets. | [MULTI_MAP_ARCHITECTURE](architecture/MULTI_MAP_ARCHITECTURE.md) |
| [P17.07](phases/P17/TASKS.md#task-p17-07) | Every product has one real ledger location; routine logistics do not require carrying goods between maps. | [SUPERMARKET_DESIGN](gameplay/SUPERMARKET_DESIGN.md) |
| [P17.08](phases/P17/TASKS.md#task-p17-08) | Real throughput is constrained by stock, demand, restocking and checkout; visible customer actions correspond to receipt data. | [SUPERMARKET_DESIGN](gameplay/SUPERMARKET_DESIGN.md) |
| [P17.09](phases/P17/TASKS.md#task-p17-09) | Employee upgrades change a measurable capacity or rate and their progression survives save and expansion. | [SUPERMARKET_DESIGN](gameplay/SUPERMARKET_DESIGN.md) |
| [P17.10](phases/P17/TASKS.md#task-p17-10) | Shortage, feed, pending and ready warnings open the correct map/entity; remote management uses the same command validation. | [SCREEN_SPECIFICATIONS](design/SCREEN_SPECIFICATIONS.md) |
| [P17.11](phases/P17/TASKS.md#task-p17-11) | Skip, reload and hiding cannot alter migration results; celebration cannot mint an additional reward or ticket. | [BUSINESS_EXPANSION](gameplay/BUSINESS_EXPANSION.md) |
| [P17.12](phases/P17/TASKS.md#task-p17-12) | The reviewer compares complete ledger and entity coverage before/after; P08 begins only after the gate is satisfied. | [V3_TEST_CASES](testing/V3_TEST_CASES.md) |
| [P18.01](phases/P18/TASKS.md#task-p18-01) | Crop-specialist and animal-heavy layouts have a viable path using the same V3 milestones and costs. Reconcile retail-only variety after duplicates against the current stage. No grant counts as a paid SKU. | [BUSINESS_EXPANSION](gameplay/BUSINESS_EXPANSION.md) |
| [P18.02](phases/P18/TASKS.md#task-p18-02) | An all 36-pen farm receives enough owned ranch cells; zero pens receive 6. Existing home plots remain owned and become available for crops. Load both authored home variants and ranch as permitted. Check stable ID links, glades, full occupancy, paths and endpoints. | [MAP_MIGRATION](architecture/MAP_MIGRATION.md) |
| [P18.03](phases/P18/TASKS.md#task-p18-03) | Every asset, progress remainder, pending output, contract and setting remains present exactly once. Fence the writer, replay a batch and compare ordered IDs, costs, level crossings, RNG cursor and pending reveals after faults. | [MAP_MIGRATION](architecture/MAP_MIGRATION.md) |
| [P18.04](phases/P18/TASKS.md#task-p18-04) | Animal decisions have explicit costs, benefits and recovery; animals do not die because the player was offline. | [ANIMAL_FARM_DESIGN](gameplay/ANIMAL_FARM_DESIGN.md) |
| [P18.05](phases/P18/TASKS.md#task-p18-05) | The farm remains separate from retail; Mega has its own footprint and all 17 crops retain their later unlock paths. | [CROP_FARM_DESIGN](gameplay/CROP_FARM_DESIGN.md) |
| [P18.06](phases/P18/TASKS.md#task-p18-06) | Every pen remains interactable within bounds; the resized desktop scene stays readable at overview zoom. Load both authored home variants and ranch as permitted. Check stable ID links, glades, full occupancy, paths and endpoints. | [WORLD_DESIGN](design/WORLD_DESIGN.md) |
| [P18.07](phases/P18/TASKS.md#task-p18-07) | Great Ranch retains Tier 6. Tier 7 requires Stage 3, the real route 4 gate and its separate 50m cost; P11.02 owns Tier 7–9 completion. | [SUPERMARKET_DESIGN](gameplay/SUPERMARKET_DESIGN.md) |
| [P18.08](phases/P18/TASKS.md#task-p18-08) | Internal logistics have no newly invented travel latency; cosmetic truck movement does not duplicate stock. | [SHARED_ECONOMY](architecture/SHARED_ECONOMY.md) |
| [P18.09](phases/P18/TASKS.md#task-p18-09) | Switching during harvest, sales, processing, Rush or mutation does not lose commands or valid selection. Verify smooth anchored wheel zoom, Fit Map, pan and the same hit ID at min/max and after resize. Profile culling under desktop budgets. | [MULTI_MAP_ARCHITECTURE](architecture/MULTI_MAP_ARCHITECTURE.md) |
| [P18.10](phases/P18/TASKS.md#task-p18-10) | The report lists committed assets, ownership and fees; presentation state does not alter the transaction. | [BUSINESS_EXPANSION](gameplay/BUSINESS_EXPANSION.md) |
| [P18.11](phases/P18/TASKS.md#task-p18-11) | Each injected failure preserves valid current/backup data and exact asset accounting; unknown IDs do not cause a reset. | [V3_TEST_CASES](testing/V3_TEST_CASES.md) |
| [P18.12](phases/P18/TASKS.md#task-p18-12) | Compare the complete authoritative snapshot, RNG and remainders; full long-offline verification remains assigned to P10. | [V3_TEST_CASES](testing/V3_TEST_CASES.md) |
| [P19.01](phases/P19/TASKS.md#task-p19-01) | Every preset preserves pixel readability and gameplay; required presentation features match its contract. | [GRAPHICS_PRESETS](design/GRAPHICS_PRESETS.md) |
| [P19.02](phases/P19/TASKS.md#task-p19-02) | Material masks, uniforms and ordering preserve warm/cool contrast, silhouettes and readable UI. | [LIGHTING](design/LIGHTING.md) |
| [P19.03](phases/P19/TASKS.md#task-p19-03) | Shadow direction, length, sorting and footprint agree; caches and desktop GPU fallbacks are explicit. | [SHADOWS](design/SHADOWS.md) |
| [P19.04](phases/P19/TASKS.md#task-p19-04) | Masks, inputs, uniforms, order and backend support are explicit; the final composition remains crisp. | [WATER_SHADER](design/WATER_SHADER.md) |
| [P19.05](phases/P19/TASKS.md#task-p19-05) | Pools, culling and particle budgets are enforced while weather simulation remains independent. | [VFX](design/VFX.md) |
| [P19.06](phases/P19/TASKS.md#task-p19-06) | World pixels remain defined and DOM UI stays outside effects; important highlights do not obscure actions or rare-item indicators. | [POST_PROCESSING](design/POST_PROCESSING.md) |
| [P19.07](phases/P19/TASKS.md#task-p19-07) | Restoration does not duplicate resources or listeners and never resets save/progression. | [MULTI_MAP_ARCHITECTURE](architecture/MULTI_MAP_ARCHITECTURE.md) |
| [P19.08](phases/P19/TASKS.md#task-p19-08) | Repeated switches during transitions leave no ghost lights or duplicated audio; camera changes remain contextual. | [ANIMATION](design/ANIMATION.md) |
| [P19.09](phases/P19/TASKS.md#task-p19-09) | Report actual budgets and measurements, distinguishing cache plateaus from leaks;200–400 ms is a warm target. | [PERFORMANCE](testing/PERFORMANCE.md) |
| [P19.10](phases/P19/TASKS.md#task-p19-10) | Huge quantities never instantiate one actor per item; shelves and queues still communicate real bottlenecks. | [SUPERMARKET_DESIGN](gameplay/SUPERMARKET_DESIGN.md) |
| [P19.11](phases/P19/TASKS.md#task-p19-11) | Separate simulation, GPU, UI and GC costs; record frame p95, memory and loading measurements and every untested device. | [PERFORMANCE_BUDGET](design/PERFORMANCE_BUDGET.md) |
| [P19.12](phases/P19/TASKS.md#task-p19-12) | Each required case has inspected artifacts or an explicit blocker; build success alone does not certify visuals or performance. | [VISUAL_QA](testing/VISUAL_QA.md) |

## Explicit progression changes

Khởi đầu 1 plot; Family Farm 12 shared → Mixed Farm 36 shared → Crop 36 + Animal 36. First 30 kết thúc automation/expansion preview; Export và research chỉ sau Grand Opening mục tiêu 45–90 phút. Great Ranch giữ Tier 6; Tier 7 mua riêng theo route 4/cost. Goat được giữ, pig/truffle thêm thành 7 loài; Golden Hen là variant. Không thay thế nguồn bắt buộc bằng RNG.
