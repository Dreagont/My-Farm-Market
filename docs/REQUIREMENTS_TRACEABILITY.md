# Truy vết yêu cầu web 2D

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

ID M = mục Master Plan, G = dòng đầu mục GDD. Mỗi dòng trong khoảng có ID ổn định M:L123 hoặc G:L68 trên baseline này, kể cả từng hàng bảng, công thức, checklist, ví dụ và trường hợp biên. Dùng node tools/validation/run.mjs trace M:1580 hoặc trace G:68 để đọc lại. Các khoảng liên tiếp bao gồm cả dòng trắng và marker. Không tính heading trong khối mã mẫu. Chạy `node tools/validation/run.mjs audit` để xuất bảng TSV từng dòng, trong đó mã bất biến có tiền tố riêng và mã kiểm thử trỏ đến dòng chuẩn.

Các mục tham chiếu trạng thái của phase liên quan, không chứng nhận từng dòng đã chạy. GDD là ý đồ, chỉ áp dụng sau chuyển thể §1.2, loại yếu tố Roblox và monetization. Xác minh bằng cách đối chiếu từng dòng với guide, thực thi ca nguồn và đọc bằng chứng theo [DoD](rules/DEFINITION_OF_DONE.md). INV ở §3.11 là bất biến riêng, Test ID nằm trong §11.3. Mỗi thẻ task có phép thử CF bổ sung.

## Mục và khoảng nguồn

| ID gốc | Phạm vi | Đích | Phase | Phép kiểm | Trạng thái phase |
|---|---|---|---|---|---|
| [M·intro · L1–10](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1-L10) | My Farm Market · Master plan triển khai web 2D single-player | [DESIGN_INTENT](rules/DESIGN_INTENT.md) | 00-14 | 11.7 | PLANNED |
| [M·toc · L11–32](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L11-L32) | Mục lục | [DESIGN_INTENT](rules/DESIGN_INTENT.md) | 00-14 | 11.7 | PLANNED |
| [M·0 · L33–34](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L33-L34) | 0. Cách đọc, mức độ chốt và hiện trạng | [DESIGN_INTENT](rules/DESIGN_INTENT.md) | 00-14 | 11.7 | PLANNED |
| [M·0.1 · L35–47](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L35-L47) | 0.1. Đọc theo công việc, không bắt mỗi phiên đọc lại toàn bộ | [CONTEXT_MANAGEMENT](rules/CONTEXT_MANAGEMENT.md) | 00-14 | 11.12 | PLANNED |
| [M·0.2 · L48–57](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L48-L57) | 0.2. Quy tắc ưu tiên | [DESIGN_INTENT](rules/DESIGN_INTENT.md) | 00-14 | 11.7 | PLANNED |
| [M·0.3 · L58–68](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L58-L68) | 0.3. Các nhãn phải dùng trong quá trình thực hiện | [HARD_CONSTRAINTS](rules/HARD_CONSTRAINTS.md) | 00-14 | 11.13 | PLANNED |
| [M·0.4 · L69–78](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L69-L78) | 0.4. Hiện trạng repository đã đối chiếu khi viết tài liệu | [CONTEXT_MANAGEMENT](rules/CONTEXT_MANAGEMENT.md) | 00-14 | 11.12 | PLANNED |
| [M·0.5 · L79–98](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L79-L98) | 0.5. Sản phẩm cuối cùng phải có | [HARD_CONSTRAINTS](rules/HARD_CONSTRAINTS.md) | 00-14 | 11.13 | PLANNED |
| [M·1 · L99–100](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L99-L100) | 1. Quyết định sản phẩm và ranh giới bản web | [DESIGN_INTENT](rules/DESIGN_INTENT.md) | 00-14 | 11.7 | PLANNED |
| [M·1.1 · L101–106](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L101-L106) | 1.1. Trải nghiệm cần đạt | [DESIGN_INTENT](rules/DESIGN_INTENT.md) | 00-14 | 11.7 | PLANNED |
| [M·1.2 · L107–121](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L107-L121) | 1.2. Chuyển thể từ GDD Roblox | [DESIGN_INTENT](rules/DESIGN_INTENT.md) | 00-14 | 11.7 | PLANNED |
| [M·1.3 · L122–131](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L122-L131) | 1.3. Đâu là “hoàn chỉnh” trong từng giai đoạn | [HARD_CONSTRAINTS](rules/HARD_CONSTRAINTS.md) | 00-14 | 11.13 | PLANNED |
| [M·1.4 · L132–146](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L132-L146) | 1.4. Những quyết định triển khai đã chốt | [HARD_CONSTRAINTS](rules/HARD_CONSTRAINTS.md) | 00-14 | 11.13 | PLANNED |
| [M·1.5 · L147–150](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L147-L150) | 1.5. Sau bản 1.0 | [HARD_CONSTRAINTS](rules/HARD_CONSTRAINTS.md) | 00-14 | 11.13 | PLANNED |
| [M·1.6 · L151–167](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L151-L167) | 1.6. Sổ quyết định của bản 2.0.1 | [HARD_CONSTRAINTS](rules/HARD_CONSTRAINTS.md) | 00-14 | 11.13 | PLANNED |
| [M·1.7 · L168–191](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L168-L191) | 1.7. Luồng hàng dùng chung cho mọi hệ thống | [CORE_LOOP](gameplay/CORE_LOOP.md) | 03-14 | WEB-02 · INV-01 | PLANNED |
| [M·2 · L192–193](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L192-L193) | 2. Kiến trúc thực thi và ranh giới module | [SYSTEM_ARCHITECTURE](architecture/SYSTEM_ARCHITECTURE.md) | 00-14 | WEB-01 | PLANNED |
| [M·2.1 · L194–215](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L194-L215) | 2.1. Những quyết định đã chốt cho bản web | [SYSTEM_ARCHITECTURE](architecture/SYSTEM_ARCHITECTURE.md) | 00-14 | WEB-01 | PLANNED |
| [M·2.2 · L216–256](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L216-L256) | 2.2. Cấu trúc file bắt buộc và trách nhiệm cụ thể | [MODULE_BOUNDARIES](architecture/MODULE_BOUNDARIES.md) | 00-14 | SIM-01 | PLANNED |
| [M·2.3 · L257–281](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L257-L281) | 2.3. Trình tự khởi động và trạng thái lỗi | [SYSTEM_ARCHITECTURE](architecture/SYSTEM_ARCHITECTURE.md) | 00-14 | WEB-01 | PLANNED |
| [M·2.4 · L282–372](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L282-L372) | 2.4. Kiểu dữ liệu và đơn vị đo | [DATA_CONTRACTS](architecture/DATA_CONTRACTS.md) | 01-14 | NUM-01 · INV-01 | PLANNED |
| [M·2.5 · L373–394](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L373-L394) | 2.5. State tree phải lưu và dữ liệu được dựng lại | [DATA_CONTRACTS](architecture/DATA_CONTRACTS.md) | 01-14 | NUM-01 · INV-01 | PLANNED |
| [M·2.6 · L395–439](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L395-L439) | 2.6. API duy nhất cho gameplay | [COMMAND_SYSTEM](architecture/COMMAND_SYSTEM.md) | 01-14 | CMD-01 · CMD-02 | PLANNED |
| [M·2.7 · L440–471](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L440-L471) | 2.7. Hợp đồng các nhóm lệnh | [COMMAND_SYSTEM](architecture/COMMAND_SYSTEM.md) | 01-14 | CMD-01 · CMD-02 | PLANNED |
| [M·2.8 · L472–494](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L472-L494) | 2.8. Mã lỗi và cách UI phục hồi | [COMMAND_SYSTEM](architecture/COMMAND_SYSTEM.md) | 01-14 | CMD-01 · CMD-02 | PLANNED |
| [M·3 · L495–496](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L495-L496) | 3. Hợp đồng mô phỏng, vật phẩm và giao dịch | [COMMAND_SYSTEM](architecture/COMMAND_SYSTEM.md) | 01-14 | CMD-01 · CMD-02 | PLANNED |
| [M·3.1 · L497–512](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L497-L512) | 3.1. Một lệnh phải đi qua những bước nào | [COMMAND_SYSTEM](architecture/COMMAND_SYSTEM.md) | 01-14 | CMD-01 · CMD-02 | PLANNED |
| [M·3.2 · L513–534](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L513-L534) | 3.2. Thứ tự tại cùng một thời điểm | [SIMULATION](architecture/SIMULATION.md) | 01-14 | SIM-01 · SIM-02 · SIM-03 | PLANNED |
| [M·3.3 · L535–563](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L535-L563) | 3.3. Hai loại thời gian và công thức hiệu suất | [SIMULATION](architecture/SIMULATION.md) | 01-14 | SIM-01 · SIM-02 · SIM-03 | PLANNED |
| [M·3.4 · L564–582](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L564-L582) | 3.4. Quy tắc số nguyên và làm tròn | [DATA_CONTRACTS](architecture/DATA_CONTRACTS.md) | 01-14 | NUM-01 · INV-01 | PLANNED |
| [M·3.5 · L583–610](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L583-L610) | 3.5. Các nơi một món hàng có thể nằm | [INVENTORY](gameplay/INVENTORY.md) | 01 03-12 14 | INV-01 · INV-02 · INV-03 | PLANNED |
| [M·3.6 · L611–627](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L611-L627) | 3.6. Dự trữ nguyên liệu và ưu tiên nhận hàng | [INVENTORY](gameplay/INVENTORY.md) | 01 03-12 14 | INV-01 · INV-02 · INV-03 | PLANNED |
| [M·3.7 · L628–647](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L628-L647) | 3.7. Phân bổ không mất phần lẻ | [INVENTORY](gameplay/INVENTORY.md) | 01 03-12 14 | INV-01 · INV-02 · INV-03 | PLANNED |
| [M·3.8 · L648–661](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L648-L661) | 3.8. Quầy bán hàng và NPC | [CUSTOMERS](gameplay/CUSTOMERS.md) | 03 05 07 08 12 13 | SHOP-03 · VIP-OFF-01 | PLANNED |
| [M·3.9 · L662–713](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L662-L713) | 3.9. RNG và một lần xét mẫu mỗi vụ | [SIMULATION](architecture/SIMULATION.md) | 01-14 | SIM-01 · SIM-02 · SIM-03 | PLANNED |
| [M·3.10 · L714–727](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L714-L727) | 3.10. Lưu sưu tập mà không tạo hàng triệu object | [COLLECTION](gameplay/COLLECTION.md) | 06-13 | INV-02 · OFF-10 | PLANNED |
| [M·3.11 · L728–750](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L728-L750) | 3.11. Bất biến cần kiểm ở mọi hệ thống | [DATA_CONTRACTS](architecture/DATA_CONTRACTS.md) | 01-14 | NUM-01 · INV-01 | PLANNED |
| [M·4 · L751–752](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L751-L752) | 4. Lưu dữ liệu, phục hồi và mô phỏng offline | [SAVE_SYSTEM](architecture/SAVE_SYSTEM.md) | 01-14 | SAVE-03 · SAVE-07 · SAVE-09 | PLANNED |
| [M·4.1 · L753–767](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L753-L767) | 4.1. Database và version | [SAVE_SYSTEM](architecture/SAVE_SYSTEM.md) | 01-14 | SAVE-03 · SAVE-07 · SAVE-09 | PLANNED |
| [M·4.2 · L768–782](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L768-L782) | 4.2. Chính sách ghi và điều kiện thành công | [SAVE_SYSTEM](architecture/SAVE_SYSTEM.md) | 01-14 | SAVE-03 · SAVE-07 · SAVE-09 | PLANNED |
| [M·4.3 · L783–796](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L783-L796) | 4.3. Ghi có điều kiện và chống thực hiện lại | [SAVE_SYSTEM](architecture/SAVE_SYSTEM.md) | 01-14 | SAVE-03 · SAVE-07 · SAVE-09 | PLANNED |
| [M·4.4 · L797–811](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L797-L811) | 4.4. Một tab ghi, các tab khác xem | [SAVE_SYSTEM](architecture/SAVE_SYSTEM.md) | 01-14 | SAVE-03 · SAVE-07 · SAVE-09 | PLANNED |
| [M·4.5 · L812–829](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L812-L829) | 4.5. Backup và phục hồi | [SAVE_SYSTEM](architecture/SAVE_SYSTEM.md) | 01-14 | SAVE-03 · SAVE-07 · SAVE-09 | PLANNED |
| [M·4.6 · L830–861](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L830-L861) | 4.6. Format export/import | [SAVE_SYSTEM](architecture/SAVE_SYSTEM.md) | 01-14 | SAVE-03 · SAVE-07 · SAVE-09 | PLANNED |
| [M·4.7 · L862–882](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L862-L882) | 4.7. Migration bắt buộc có đường đi rõ | [SAVE_SYSTEM](architecture/SAVE_SYSTEM.md) | 01-14 | SAVE-03 · SAVE-07 · SAVE-09 | PLANNED |
| [M·4.8 · L883–894](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L883-L894) | 4.8. Xử lý đồng hồ và khoảng vắng | [OFFLINE_SYSTEM](architecture/OFFLINE_SYSTEM.md) | 01 07-12 14 | OFF-01 · OFF-08 | PLANNED |
| [M·4.9 · L895–902](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L895-L902) | 4.9. Offline không có trần thời gian | [OFFLINE_SYSTEM](architecture/OFFLINE_SYSTEM.md) | 01 07-12 14 | OFF-01 · OFF-08 | PLANNED |
| [M·4.10 · L903–917](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L903-L917) | 4.10. Thuật toán catch-up chuẩn | [OFFLINE_SYSTEM](architecture/OFFLINE_SYSTEM.md) | 01 07-12 14 | OFF-01 · OFF-08 | PLANNED |
| [M·4.11 · L918–936](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L918-L936) | 4.11. Batch engine: điều kiện được gộp và điều kiện phải tách | [OFFLINE_SYSTEM](architecture/OFFLINE_SYSTEM.md) | 01 07-12 14 | OFF-01 · OFF-08 | PLANNED |
| [M·4.12 · L937–958](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L937-L958) | 4.12. Worker protocol và checkpoint tính bù | [OFFLINE_SYSTEM](architecture/OFFLINE_SYSTEM.md) | 01 07-12 14 | OFF-01 · OFF-08 | PLANNED |
| [M·4.13 · L959–979](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L959-L979) | 4.13. Báo cáo quay lại và ý nghĩa từng con số | [OFFLINE_SYSTEM](architecture/OFFLINE_SYSTEM.md) | 01 07-12 14 | OFF-01 · OFF-08 | PLANNED |
| [M·4.14 · L980–1001](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L980-L1001) | 4.14. Fixture kỹ thuật tối thiểu trước khi nối nội dung lớn | [FIXTURES](testing/FIXTURES.md) | 01-14 | SAVE-09 · SIM-02 | PLANNED |
| [M·4.15 · L1002–1012](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1002-L1012) | 4.15. Điều kiện bàn giao phần kỹ thuật | [OFFLINE_SYSTEM](architecture/OFFLINE_SYSTEM.md) | 01 07-12 14 | OFF-01 · OFF-08 | PLANNED |
| [M·5 · L1013–1014](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1013-L1014) | 5. Danh mục nội dung và bộ thông số WEB_BALANCE_V2 | [BALANCE](economy/BALANCE.md) | 03-12 14 | 11.6 · 11.7 | PLANNED |
| [M·5.1 · L1015–1029](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1015-L1029) | 5.1. Cách hiểu các con số và nguồn quyết định | [BALANCE](economy/BALANCE.md) | 03-12 14 | 11.6 · 11.7 | PLANNED |
| [M·5.2 · L1030–1066](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1030-L1066) | 5.2. Fixture farm mới và chi phí đất | [BUILDING](gameplay/BUILDING.md) | 02 04 07 09 11 | BUILD-01 · BUILD-03 | PLANNED |
| [M·5.3 · L1067–1101](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1067-L1101) | 5.3. Danh mục 17 giống có đủ đầu vào để code | [CONTENT_CATALOG](economy/CONTENT_CATALOG.md) | 00 03-14 | 11.6 | PLANNED |
| [M·5.4 · L1102–1122](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1102-L1122) | 5.4. Seed Shop, hàng cơ bản và hàng xoay vòng | [CONTENT_CATALOG](economy/CONTENT_CATALOG.md) | 00 03-14 | 11.6 | PLANNED |
| [M·5.5 · L1123–1145](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1123-L1145) | 5.5. Chín tier cửa hàng và điều kiện chuyển tier | [RETAIL](gameplay/RETAIL.md) | 03-05 07-09 11 12 | SHOP-02 · SHOP-03 | PLANNED |
| [M·5.6 · L1146–1174](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1146-L1174) | 5.6. Kho chung, kho vật tư và kho bổ sung | [INVENTORY](gameplay/INVENTORY.md) | 01 03-12 14 | INV-01 · INV-02 · INV-03 | PLANNED |
| [M·5.7 · L1175–1198](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1175-L1198) | 5.7. Vật nuôi: sáu loài và một biến thể hiếm | [ANIMALS](gameplay/ANIMALS.md) | 07 09-11 | INV-01 · OFF-04 | PLANNED |
| [M·5.8 · L1199–1220](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1199-L1220) | 5.8. Sáu máy và công thức 1.0 | [PROCESSING](gameplay/PROCESSING.md) | 07 09-11 | MACH-01 · MACH-02 · MACH-03 | PLANNED |
| [M·5.9 · L1221–1246](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1221-L1246) | 5.9. Bảy bậc tự động hóa và máy kéo chủ động | [AUTOMATION](gameplay/AUTOMATION.md) | 07-11 | OFF-03 · RES-03 | PLANNED |
| [M·5.10 · L1247–1266](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1247-L1266) | 5.10. Bộ vật tư và phần thưởng có thể cấp | [CONTENT_CATALOG](economy/CONTENT_CATALOG.md) | 00 03-14 | 11.6 | PLANNED |
| [M·6 · L1267–1268](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1267-L1268) | 6. Đặc tả gameplay từ lệnh người chơi đến kết quả kinh tế | [CORE_LOOP](gameplay/CORE_LOOP.md) | 03-14 | WEB-02 · INV-01 | PLANNED |
| [M·6.1 · L1269–1295](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1269-L1295) | 6.1. Một chu kỳ ruộng và thời điểm chốt thông số | [FARMING](gameplay/FARMING.md) | 03 04 06-12 | FARM-01 | PLANNED |
| [M·6.2 · L1296–1328](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1296-L1328) | 6.2. Lucky Harvest: một nhánh và tối đa một mẫu mỗi vụ | [LUCKY_HARVEST](gameplay/LUCKY_HARVEST.md) | 06 08 10 11 14 | LUCK-01 · LUCK-02 | PLANNED |
| [M·6.3 · L1329–1361](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1329-L1361) | 6.3. Size, khối lượng và giá trị mẫu | [MUTATIONS](gameplay/MUTATIONS.md) | 06 09-13 | LUCK-01 · OFF-10 | PLANNED |
| [M·6.4 · L1362–1397](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1362-L1397) | 6.4. Chín mutation và bảng theo thời tiết | [MUTATIONS](gameplay/MUTATIONS.md) | 06 09-13 | LUCK-01 · OFF-10 | PLANNED |
| [M·6.5 · L1398–1418](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1398-L1418) | 6.5. Collection, khóa mẫu và nén dữ liệu dài hạn | [COLLECTION](gameplay/COLLECTION.md) | 06-13 | INV-02 · OFF-10 | PLANNED |
| [M·6.6 · L1419–1445](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1419-L1445) | 6.6. Bán lẻ, kệ và khách hàng | [RETAIL](gameplay/RETAIL.md) | 03-05 07-09 11 12 | SHOP-02 · SHOP-03 | PLANNED |
| [M·6.7 · L1446–1467](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1446-L1467) | 6.7. Shopping Rush và vé xe khách | [RETAIL](gameplay/RETAIL.md) | 03-05 07-09 11 12 | SHOP-02 · SHOP-03 | PLANNED |
| [M·6.8 · L1468–1483](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1468-L1483) | 6.8. Mystery Truck: ba món công khai và quà apple | [EVENTS](gameplay/EVENTS.md) | 05 06 08 10 12 13 | SHOP-01 · EVENT-CAP-01 · QUEST-ROLL-01 | PLANNED |
| [M·6.9 · L1484–1522](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1484-L1522) | 6.9. Mega Crop: tăng cân, chăm, nhổ và quyết định bán | [MEGA_CROP](gameplay/MEGA_CROP.md) | 05 06 08 12 13 | MEGA-01 · MEGA-02 · MEGA-03 | PLANNED |
| [M·6.10 · L1523–1552](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1523-L1552) | 6.10. Chuồng, máy và bộ phân phối hàng | [PROCESSING](gameplay/PROCESSING.md) | 07 09-11 | MACH-01 · MACH-02 · MACH-03 | PLANNED |
| [M·6.11 · L1553–1573](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1553-L1573) | 6.11. VIP, đơn nhà hàng nhỏ và đường không bị kẹt | [CUSTOMERS](gameplay/CUSTOMERS.md) | 03 05 07 08 12 13 | SHOP-03 · VIP-OFF-01 | PLANNED |
| [M·6.12 · L1574–1588](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1574-L1588) | 6.12. Ví dụ xuyên suốt để kiểm tra bảo toàn hàng | [CORE_LOOP](gameplay/CORE_LOOP.md) | 03-14 | WEB-02 · INV-01 | PLANNED |
| [M·6.13 · L1589–1603](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1589-L1603) | 6.13. Cất, đặt lại và thay công trình khi kín đất | [BUILDING](gameplay/BUILDING.md) | 02 04 07 09 11 | BUILD-01 · BUILD-03 | PLANNED |
| [M·7 · L1604–1605](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1604-L1605) | 7. Xuất khẩu, nghiên cứu và progression không rebirth | [EXPORT](gameplay/EXPORT.md) | 08-12 14 | EXP-02 · EXP-06 · EXP-09 | PLANNED |
| [M·7.1 · L1606–1618](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1606-L1618) | 7.1. Mở Export và mô hình ba thẻ đơn | [EXPORT](gameplay/EXPORT.md) | 08-12 14 | EXP-02 · EXP-06 · EXP-09 | PLANNED |
| [M·7.2 · L1619–1645](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1619-L1645) | 7.2. Mười tuyến và quy mô tham chiếu | [EXPORT](gameplay/EXPORT.md) | 08-12 14 | EXP-02 · EXP-06 · EXP-09 | PLANNED |
| [M·7.3 · L1646–1692](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1646-L1692) | 7.3. Thuật toán sinh quota thường, không tự đuổi theo sức mạnh | [EXPORT](gameplay/EXPORT.md) | 08-12 14 | EXP-02 · EXP-06 · EXP-09 | PLANNED |
| [M·7.4 · L1693–1706](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1693-L1706) | 7.4. Chuyến hướng dẫn riêng | [EXPORT](gameplay/EXPORT.md) | 08-12 14 | EXP-02 · EXP-06 · EXP-09 | PLANNED |
| [M·7.5 · L1707–1734](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1707-L1734) | 7.5. Phân bổ, tiền thưởng, hủy và cooldown phương tiện | [EXPORT](gameplay/EXPORT.md) | 08-12 14 | EXP-02 · EXP-06 · EXP-09 | PLANNED |
| [M·7.6 · L1735–1752](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1735-L1752) | 7.6. ETA và tránh đếm trùng đầu vào | [EXPORT](gameplay/EXPORT.md) | 08-12 14 | EXP-02 · EXP-06 · EXP-09 | PLANNED |
| [M·7.7 · L1753–1769](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1753-L1769) | 7.7. Auto Dispatch, hàng đợi và Repeat | [EXPORT](gameplay/EXPORT.md) | 08-12 14 | EXP-02 · EXP-06 · EXP-09 | PLANNED |
| [M·7.8 · L1770–1816](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1770-L1816) | 7.8. Field Level, Factory Level và công thức số nguyên | [ECONOMY_FORMULAS](economy/ECONOMY_FORMULAS.md) | 03-12 14 | NUM-02 · NUM-03 | PLANNED |
| [M·7.9 · L1817–1841](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1817-L1841) | 7.9. Store Level và bảng điểm nghẽn | [ECONOMY_FORMULAS](economy/ECONOMY_FORMULAS.md) | 03-12 14 | NUM-02 · NUM-03 | PLANNED |
| [M·7.10 · L1842–1892](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1842-L1892) | 7.10. Crop Mastery, chuyên môn và Farm Rank | [PROGRESSION](gameplay/PROGRESSION.md) | 09 11 14 | PROG-01 · PROG-02 · EXP-15 | PLANNED |
| [M·7.11 · L1893–1935](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1893-L1935) | 7.11. Research: ba nhánh, cấp lặp và các tiện ích | [RESEARCH](gameplay/RESEARCH.md) | 08-11 | RES-01 · RES-02 · RES-03 | PLANNED |
| [M·7.12 · L1936–1948](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1936-L1948) | 7.12. Galaxy sau tuyến 10 và bảo toàn mục tiêu dài hạn | [PROGRESSION](gameplay/PROGRESSION.md) | 09 11 14 | PROG-01 · PROG-02 · EXP-15 | PLANNED |
| [M·7.13 · L1949–1983](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1949-L1983) | 7.13. Chuỗi nhiệm vụ 30 phút: điều kiện mở, hoàn thành và phần thưởng | [ONBOARDING](gameplay/ONBOARDING.md) | 03-08 12 14 | 11.7 · 11.8 | PLANNED |
| [M·7.14 · L1984–2035](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1984-L2035) | 7.14. Kiểm tra ngân sách đầu game đã tính bằng controller tham chiếu | [FIRST_30_MINUTES](economy/FIRST_30_MINUTES.md) | 03-08 14 | WEB-02 · 11.8 | PLANNED |
| [M·8 · L2036–2039](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2036-L2039) | 8. Bản đồ, điều khiển, màn hình và hướng dẫn | [WORLD_DESIGN](design/WORLD_DESIGN.md) | 02 04 11 13 | UI-02 · VIEW-01 | PLANNED |
| [M·8.1 · L2040–2074](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2040-L2074) | 8.1. Hệ tọa độ và dữ liệu bản đồ | [WORLD_DESIGN](design/WORLD_DESIGN.md) | 02 04 11 13 | UI-02 · VIEW-01 | PLANNED |
| [M·8.2 · L2075–2093](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2075-L2093) | 8.2. Footprint, va chạm và dời công trình | [WORLD_DESIGN](design/WORLD_DESIGN.md) | 02 04 11 13 | UI-02 · VIEW-01 | PLANNED |
| [M·8.3 · L2094–2107](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2094-L2107) | 8.3. Đi lại và tương tác từ xa | [WORLD_DESIGN](design/WORLD_DESIGN.md) | 02 04 11 13 | UI-02 · VIEW-01 | PLANNED |
| [M·8.4 · L2108–2127](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2108-L2127) | 8.4. Quy tắc input chung | [UI_DESIGN_SYSTEM](design/UI_DESIGN_SYSTEM.md) | 00-14 | UI-01 · UI-03 · UI-04 | PLANNED |
| [M·8.5 · L2128–2141](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2128-L2141) | 8.5. Camera và khả năng đọc | [WORLD_DESIGN](design/WORLD_DESIGN.md) | 02 04 11 13 | UI-02 · VIEW-01 | PLANNED |
| [M·8.6 · L2142–2167](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2142-L2167) | 8.6. Khung giao diện và trạng thái chung | [UI_DESIGN_SYSTEM](design/UI_DESIGN_SYSTEM.md) | 00-14 | UI-01 · UI-03 · UI-04 | PLANNED |
| [M·8.7 · L2168–2177](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2168-L2177) | 8.7. Hiển thị số lớn và giá trị dự đoán | [UI_DESIGN_SYSTEM](design/UI_DESIGN_SYSTEM.md) | 00-14 | UI-01 · UI-03 · UI-04 | PLANNED |
| [M·8.8 · L2178–2192](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2178-L2192) | 8.8. HUD và bảng mục tiêu | [SCREEN_SPECIFICATIONS](design/SCREEN_SPECIFICATIONS.md) | 01-14 | UI-05 · UI-06 · UI-08 | PLANNED |
| [M·8.9 · L2193–2205](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2193-L2205) | 8.9. Panel ruộng và cây lâu năm | [SCREEN_SPECIFICATIONS](design/SCREEN_SPECIFICATIONS.md) | 01-14 | UI-05 · UI-06 · UI-08 | PLANNED |
| [M·8.10 · L2206–2223](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2206-L2223) | 8.10. Kho, đồ khóa và hàng chờ nhận | [SCREEN_SPECIFICATIONS](design/SCREEN_SPECIFICATIONS.md) | 01-14 | UI-05 · UI-06 · UI-08 | PLANNED |
| [M·8.11 · L2224–2237](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2224-L2237) | 8.11. Quầy hàng, kệ và bảng quản lý cửa hàng | [SCREEN_SPECIFICATIONS](design/SCREEN_SPECIFICATIONS.md) | 01-14 | UI-05 · UI-06 · UI-08 | PLANNED |
| [M·8.12 · L2238–2253](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2238-L2253) | 8.12. Xây dựng, nâng cấp và cửa hàng mua vật tư | [SCREEN_SPECIFICATIONS](design/SCREEN_SPECIFICATIONS.md) | 01-14 | UI-05 · UI-06 · UI-08 | PLANNED |
| [M·8.13 · L2254–2267](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2254-L2267) | 8.13. Máy chế biến và chuồng vật nuôi | [SCREEN_SPECIFICATIONS](design/SCREEN_SPECIFICATIONS.md) | 01-14 | UI-05 · UI-06 · UI-08 | PLANNED |
| [M·8.14 · L2268–2285](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2268-L2285) | 8.14. Mega Crop và bộ sưu tập | [SCREEN_SPECIFICATIONS](design/SCREEN_SPECIFICATIONS.md) | 01-14 | UI-05 · UI-06 · UI-08 | PLANNED |
| [M·8.15 · L2286–2294](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2286-L2294) | 8.15. VIP và các đề nghị mua đặc biệt | [SCREEN_SPECIFICATIONS](design/SCREEN_SPECIFICATIONS.md) | 01-14 | UI-05 · UI-06 · UI-08 | PLANNED |
| [M·8.16 · L2295–2322](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2295-L2322) | 8.16. Export: từ chọn đơn đến lặp tự động | [SCREEN_SPECIFICATIONS](design/SCREEN_SPECIFICATIONS.md) | 01-14 | UI-05 · UI-06 · UI-08 | PLANNED |
| [M·8.17 · L2323–2335](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2323-L2335) | 8.17. Research, mastery, rank và kế hoạch trước khi rời game | [SCREEN_SPECIFICATIONS](design/SCREEN_SPECIFICATIONS.md) | 01-14 | UI-05 · UI-06 · UI-08 | PLANNED |
| [M·8.18 · L2336–2351](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2336-L2351) | 8.18. Báo cáo quay lại, lưu dữ liệu và cài đặt | [SCREEN_SPECIFICATIONS](design/SCREEN_SPECIFICATIONS.md) | 01-14 | UI-05 · UI-06 · UI-08 | PLANNED |
| [M·8.19 · L2352–2372](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2352-L2372) | 8.19. Bảng lỗi và lời nhắc cho người chơi | [SCREEN_SPECIFICATIONS](design/SCREEN_SPECIFICATIONS.md) | 01-14 | UI-05 · UI-06 · UI-08 | PLANNED |
| [M·8.20 · L2373–2402](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2373-L2402) | 8.20. Hướng dẫn theo hành động và đường phục hồi | [ONBOARDING](gameplay/ONBOARDING.md) | 03-08 12 14 | 11.7 · 11.8 | PLANNED |
| [M·8.21 · L2403–2417](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2403-L2417) | 8.21. Quy tắc chống kẹt hướng dẫn | [ONBOARDING](gameplay/ONBOARDING.md) | 03-08 12 14 | 11.7 · 11.8 | PLANNED |
| [M·9 · L2418–2419](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2418-L2419) | 9. Mỹ thuật, âm thanh, sự kiện và quan sát | [ART_DIRECTION](design/ART_DIRECTION.md) | 02-14 | 11.10 | PLANNED |
| [M·9.1 · L2420–2438](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2420-L2438) | 9.1. Ngôn ngữ hình ảnh thống nhất | [ART_DIRECTION](design/ART_DIRECTION.md) | 02-14 | 11.10 | PLANNED |
| [M·9.2 · L2439–2467](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2439-L2467) | 9.2. Manifest asset bắt buộc | [ASSET_PIPELINE](design/ASSET_PIPELINE.md) | 00 02 06 09 11 13 14 | 11.6 · WEB-01 | PLANNED |
| [M·9.3 · L2468–2480](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2468-L2480) | 9.3. Layers, sorting và bounds | [WORLD_DESIGN](design/WORLD_DESIGN.md) | 02 04 11 13 | UI-02 · VIEW-01 | PLANNED |
| [M·9.4 · L2481–2497](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2481-L2497) | 9.4. Animation có hợp đồng trạng thái | [ANIMATION](design/ANIMATION.md) | 02 03 05-08 13 | UI-07 | PLANNED |
| [M·9.5 · L2498–2508](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2498-L2508) | 9.5. Mỹ thuật theo mốc progression | [ART_DIRECTION](design/ART_DIRECTION.md) | 02-14 | 11.10 | PLANNED |
| [M·9.6 · L2509–2524](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2509-L2524) | 9.6. Ngân sách hình ảnh và cách giảm chất lượng | [VFX](design/VFX.md) | 02 05 06 11 12 13 | LUCK-02 · VIEW-02 | PLANNED |
| [M·9.7 · L2525–2548](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2525-L2548) | 9.7. Âm thanh gốc và phân lớp âm lượng | [AUDIO](design/AUDIO.md) | 00 13 14 | AUDIO-01 | PLANNED |
| [M·9.8 · L2549–2558](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2549-L2558) | 9.8. Phân biệt ba loại phương tiện | [GAME_FEEL](design/GAME_FEEL.md) | 02-08 12-14 | SHOP-03 · UI-07 | PLANNED |
| [M·9.9 · L2559–2575](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2559-L2575) | 9.9. Thời tiết và lịch sự kiện | [EVENTS](gameplay/EVENTS.md) | 05 06 08 10 12 13 | SHOP-01 · EVENT-CAP-01 · QUEST-ROLL-01 | PLANNED |
| [M·9.10 · L2576–2586](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2576-L2586) | 9.10. Nhiệm vụ ngày, tuần và thành tích cá nhân | [EVENTS](gameplay/EVENTS.md) | 05 06 08 10 12 13 | SHOP-01 · EVENT-CAP-01 · QUEST-ROLL-01 | PLANNED |
| [M·9.11 · L2587–2607](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2587-L2607) | 9.11. Quan sát và số liệu dùng để chỉnh game | [PERFORMANCE](testing/PERFORMANCE.md) | 02-14 | VIEW-02 · OFF-06 | PLANNED |
| [M·9.12 · L2608–2618](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2608-L2618) | 9.12. Cách dùng số liệu để sửa balance | [BALANCE](economy/BALANCE.md) | 03-12 14 | 11.6 · 11.7 | PLANNED |
| [M·9.13 · L2619–2630](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2619-L2630) | 9.13. Tài liệu kỹ thuật để triển khai UX | [UI_DESIGN_SYSTEM](design/UI_DESIGN_SYSTEM.md) | 00-14 | UI-01 · UI-03 · UI-04 | PLANNED |
| [M·9.14 · L2631–2736](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2631-L2736) | 9.14. Lịch và mục tiêu định kỳ — các mặc định chốt của WEB_BALANCE_V2 | [EVENTS](gameplay/EVENTS.md) | 05 06 08 10 12 13 | SHOP-01 · EVENT-CAP-01 · QUEST-ROLL-01 | PLANNED |
| [M·10 · L2737–2738](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2737-L2738) | 10. Lộ trình triển khai chi tiết P00–P14 | [AUTONOMOUS_EXECUTION](rules/AUTONOMOUS_EXECUTION.md) | 00-14 | 11.12 | PLANNED |
| [M·10.0 · L2739–2748](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2739-L2748) | 10.0. Cách thực hiện một phase | [AUTONOMOUS_EXECUTION](rules/AUTONOMOUS_EXECUTION.md) | 00-14 | 11.12 | PLANNED |
| [M·P00 · L2749–2784](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2749-L2784) | P00 · Kiểm kê bản đang chạy, dựng project và đường phát hành | [OVERVIEW](phases/P00/OVERVIEW.md) | P00 | [Test plan](phases/P00/TEST_PLAN.md) | PLANNED |
| [M·P01 · L2785–2821](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2785-L2821) | P01 · Lõi mô phỏng, số lớn và save có thể phục hồi | [OVERVIEW](phases/P01/OVERVIEW.md) | P01 | [Test plan](phases/P01/TEST_PLAN.md) | PLANNED |
| [M·P02 · L2822–2850](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2822-L2850) | P02 · Thế giới 2D, nhân vật và điều khiển | [OVERVIEW](phases/P02/OVERVIEW.md) | P02 | [Test plan](phases/P02/TEST_PLAN.md) | PLANNED |
| [M·P03 · L2851–2889](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2851-L2889) | P03 · Vòng trồng → thu → bày hàng → khách trả tiền | [OVERVIEW](phases/P03/OVERVIEW.md) | P03 | [Test plan](phases/P03/TEST_PLAN.md) | PLANNED |
| [M·P04 · L2890–2916](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2890-L2916) | P04 · Mở đất, xây dựng, quầy và nguồn giống | [OVERVIEW](phases/P04/OVERVIEW.md) | P04 | [Test plan](phases/P04/TEST_PLAN.md) | PLANNED |
| [M·P05 · L2917–2945](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2917-L2945) | P05 · Shopping Rush và Mega Crop | [OVERVIEW](phases/P05/OVERVIEW.md) | P05 | [Test plan](phases/P05/TEST_PLAN.md) | PLANNED |
| [M·P06 · L2946–2974](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2946-L2974) | P06 · Lucky Harvest, mẫu vật, bộ sưu tập và Mystery Truck | [OVERVIEW](phases/P06/OVERVIEW.md) | P06 | [Test plan](phases/P06/TEST_PLAN.md) | PLANNED |
| [M·P07 · L2975–3005](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2975-L3005) | P07 · Chăn nuôi, chế biến, kho và năm công cụ tự động đầu | [OVERVIEW](phases/P07/OVERVIEW.md) | P07 | [Test plan](phases/P07/TEST_PLAN.md) | PLANNED |
| [M·P08 · L3006–3038](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3006-L3038) | P08 · Xuất khẩu đầu tiên, RP, VIP và trọn hành trình 30 phút | [OVERVIEW](phases/P08/OVERVIEW.md) | P08 | [Test plan](phases/P08/TEST_PLAN.md) | PLANNED |
| [M·P09 · L3039–3069](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3039-L3069) | P09 · Progression dài hạn và đầy đủ nội dung giữa kỳ | [OVERVIEW](phases/P09/OVERVIEW.md) | P09 | [Test plan](phases/P09/TEST_PLAN.md) | PLANNED |
| [M·P10 · L3070–3102](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3070-L3102) | P10 · AFK, offline không giới hạn ngày và báo cáo quay lại | [OVERVIEW](phases/P10/OVERVIEW.md) | P10 | [Test plan](phases/P10/TEST_PLAN.md) | PLANNED |
| [M·P11 · L3103–3132](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3103-L3132) | P11 · Toàn bộ nội dung 1.0, 36 ô và progression sau tuyến 10 | [OVERVIEW](phases/P11/OVERVIEW.md) | P11 | [Test plan](phases/P11/TEST_PLAN.md) | PLANNED |
| [M·P12 · L3133–3160](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3133-L3160) | P12 · Thời tiết, sự kiện, ngày/tuần và mục tiêu cá nhân | [OVERVIEW](phases/P12/OVERVIEW.md) | P12 | [Test plan](phases/P12/TEST_PLAN.md) | PLANNED |
| [M·P13 · L3161–3187](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3161-L3187) | P13 · Hoàn thiện mỹ thuật, âm thanh và mobile | [OVERVIEW](phases/P13/OVERVIEW.md) | P13 | [Test plan](phases/P13/TEST_PLAN.md) | PLANNED |
| [M·P14 · L3188–3215](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3188-L3215) | P14 · Kiểm tra cuối, cân bằng, phát hành 1.0 và khả năng khôi phục | [OVERVIEW](phases/P14/OVERVIEW.md) | P14 | [Test plan](phases/P14/TEST_PLAN.md) | PLANNED |
| [M·10.1 · L3216–3237](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3216-L3237) | 10.1. Ma trận tính năng và phase sở hữu | [AUTONOMOUS_EXECUTION](rules/AUTONOMOUS_EXECUTION.md) | 00-14 | 11.12 | PLANNED |
| [M·11 · L3238–3239](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3238-L3239) | 11. Ma trận nghiệm thu và chất lượng | [QUALITY_STANDARDS](rules/QUALITY_STANDARDS.md) | 00-14 | 11.13 | PLANNED |
| [M·11.1 · L3240–3252](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3240-L3252) | 11.1. Cách đọc chương kiểm thử | [QUALITY_STANDARDS](rules/QUALITY_STANDARDS.md) | 00-14 | 11.13 | PLANNED |
| [M·11.2 · L3253–3273](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3253-L3273) | 11.2. Bộ fixture chuẩn | [FIXTURES](testing/FIXTURES.md) | 01-14 | SAVE-09 · SIM-02 | PLANNED |
| [M·11.3 · L3274–3308](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3274-L3308) | 11.3. Bất biến kinh tế và simulation | [UNIT_TESTS](testing/UNIT_TESTS.md) | 01-14 | SIM-01 · NUM-01 | PLANNED |
| [M·11.4 · L3309–3337](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3309-L3337) | 11.4. Hợp đồng, chia hàng và nghiên cứu | [INTEGRATION_TESTS](testing/INTEGRATION_TESTS.md) | 01-14 | EXP-09 · OFF-08 | PLANNED |
| [M·11.5 · L3338–3362](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3338-L3362) | 11.5. Offline, lưu và khôi phục | [INTEGRATION_TESTS](testing/INTEGRATION_TESTS.md) | 01-14 | EXP-09 · OFF-08 | PLANNED |
| [M·11.6 · L3363–3379](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3363-L3379) | 11.6. Kiểm tra content trước build | [TEST_STRATEGY](testing/TEST_STRATEGY.md) | 00-14 | 11.6 | PLANNED |
| [M·11.7 · L3380–3404](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3380-L3404) | 11.7. Buổi chơi 30 phút từ save mới | [FIRST_30_MINUTES](economy/FIRST_30_MINUTES.md) | 03-08 14 | WEB-02 · 11.8 | PLANNED |
| [M·11.8 · L3405–3419](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3405-L3419) | 11.8. Các nhánh người chơi phải thử | [GAMEPLAY_QA](testing/GAMEPLAY_QA.md) | 03-14 | 11.7 | PLANNED |
| [M·11.9 · L3420–3441](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3420-L3441) | 11.9. E2E web và input tối thiểu | [E2E_TESTS](testing/E2E_TESTS.md) | 00-14 | WEB-01 · WEB-02 | PLANNED |
| [M·11.10 · L3442–3456](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3442-L3456) | 11.10. Ma trận thiết bị và viewport | [VISUAL_QA](testing/VISUAL_QA.md) | 00-14 | UI-01 · UI-05 | PLANNED |
| [M·11.11 · L3457–3469](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3457-L3469) | 11.11. Ngân sách và đo hiệu năng | [PERFORMANCE](testing/PERFORMANCE.md) | 02-14 | VIEW-02 · OFF-06 | PLANNED |
| [M·11.12 · L3470–3488](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3470-L3488) | 11.12. Bằng chứng bàn giao mỗi phase | [DEFINITION_OF_DONE](rules/DEFINITION_OF_DONE.md) | 00-14 | 11.13 | PLANNED |
| [M·11.13 · L3489–3502](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3489-L3502) | 11.13. Điều kiện chặn release 1.0 | [RELEASE_CHECKLIST](testing/RELEASE_CHECKLIST.md) | 00 03 14 | 11.13 | PLANNED |
| [M·12 · L3503–3504](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3503-L3504) | 12. Quy trình tiếp tục code, bàn giao và quản lý thay đổi | [CONTEXT_MANAGEMENT](rules/CONTEXT_MANAGEMENT.md) | 00-14 | 11.12 | PLANNED |
| [M·12.1 · L3505–3554](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3505-L3554) | 12.1. File tiến độ phải được tạo ở P00 | [CONTEXT_MANAGEMENT](rules/CONTEXT_MANAGEMENT.md) | 00-14 | 11.12 | PLANNED |
| [M·12.2 · L3555–3568](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3555-L3568) | 12.2. Quy trình mở một phiên làm việc | [CONTEXT_MANAGEMENT](rules/CONTEXT_MANAGEMENT.md) | 00-14 | 11.12 | PLANNED |
| [M·12.3 · L3569–3621](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3569-L3621) | 12.3. Prompt master dùng cho phiên code sau | [AUTONOMOUS_EXECUTION](rules/AUTONOMOUS_EXECUTION.md) | 00-14 | 11.12 | PLANNED |
| [M·12.4 · L3622–3656](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3622-L3656) | 12.4. Mẫu bàn giao một phase | [REVIEW_WORKFLOW](rules/REVIEW_WORKFLOW.md) | 00-14 | 11.12 | PLANNED |
| [M·12.5 · L3657–3675](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3657-L3675) | 12.5. Quản lý thay đổi kinh tế và nội dung | [BALANCE](economy/BALANCE.md) | 03-12 14 | 11.6 · 11.7 | PLANNED |
| [M·12.6 · L3676–3685](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3676-L3685) | 12.6. Cách đọc số liệu cân bằng | [BALANCE](economy/BALANCE.md) | 03-12 14 | 11.6 · 11.7 | PLANNED |
| [M·12.7 · L3686–3698](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3686-L3698) | 12.7. Các đầu việc có thể song song và điểm cần đồng bộ | [AUTONOMOUS_EXECUTION](rules/AUTONOMOUS_EXECUTION.md) | 00-14 | 11.12 | PLANNED |
| [M·12.8 · L3699–3711](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3699-L3711) | 12.8. Checklist chống “làm xong giả” | [NO_SHORTCUTS](rules/NO_SHORTCUTS.md) | 00-14 | 11.8 | PLANNED |
| [M·12.9 · L3712–3732](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3712-L3732) | 12.9. Nguồn và căn cứ sử dụng | [CONTEXT_MANAGEMENT](rules/CONTEXT_MANAGEMENT.md) | 00-14 | 11.12 | PLANNED |
| [M·12.10 · L3733–3739](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3733-L3739) | 12.10. Điểm bắt đầu cụ thể | [CONTEXT_MANAGEMENT](rules/CONTEXT_MANAGEMENT.md) | 00-14 | 11.12 | PLANNED |
| [G1 · L1–6](../MY_FARM_MARKET_GDD.md#L1-L6) | My Farm Market — Game Design Document v2.1 | [DESIGN_INTENT](rules/DESIGN_INTENT.md) | 00-14 | 11.7 | PLANNED |
| [G7 · L7–22](../MY_FARM_MARKET_GDD.md#L7-L22) | 1. Trải nghiệm cốt lõi | [DESIGN_INTENT](rules/DESIGN_INTENT.md) | 00-14 | 11.7 | PLANNED |
| [G23 · L23–30](../MY_FARM_MARKET_GDD.md#L23-L30) | 2. Bản đồ và hướng mỹ thuật | [WORLD_DESIGN](design/WORLD_DESIGN.md) | 02 04 11 13 | UI-02 · VIEW-01 | PLANNED |
| [G31 · L31–36](../MY_FARM_MARKET_GDD.md#L31-L36) | Mở rộng đất | [BUILDING](gameplay/BUILDING.md) | 02 04 07 09 11 | BUILD-01 · BUILD-03 | PLANNED |
| [G37 · L37–67](../MY_FARM_MARKET_GDD.md#L37-L67) | 3. Ba mươi phút đầu — Từ bó cà rốt đến chuyến hàng đầu tiên | [FIRST_30_MINUTES](economy/FIRST_30_MINUTES.md) | 03-08 14 | WEB-02 · 11.8 | PLANNED |
| [G68 · L68–83](../MY_FARM_MARKET_GDD.md#L68-L83) | 3.1. Lucky Harvest — Bất ngờ lúc thu hoạch | [LUCKY_HARVEST](gameplay/LUCKY_HARVEST.md) | 06 08 10 11 14 | LUCK-01 · LUCK-02 | PLANNED |
| [G84 · L84–89](../MY_FARM_MARKET_GDD.md#L84-L89) | 3.2. Shopping Rush — Chuẩn bị, bán nhanh, tái đầu tư | [RETAIL](gameplay/RETAIL.md) | 03-05 07-09 11 12 | SHOP-02 · SHOP-03 | PLANNED |
| [G90 · L90–95](../MY_FARM_MARKET_GDD.md#L90-L95) | 3.3. Mystery Truck — Lý do ghé đường chung | [EVENTS](gameplay/EVENTS.md) | 05 06 08 10 12 13 | SHOP-01 · EVENT-CAP-01 · QUEST-ROLL-01 | PLANNED |
| [G96 · L96–105](../MY_FARM_MARKET_GDD.md#L96-L105) | 3.4. Mega Crop — Một cây kỷ lục cho mỗi farm | [MEGA_CROP](gameplay/MEGA_CROP.md) | 05 06 08 12 13 | MEGA-01 · MEGA-02 · MEGA-03 | PLANNED |
| [G106 · L106–121](../MY_FARM_MARKET_GDD.md#L106-L121) | 4. Nông nghiệp và sưu tập | [FARMING](gameplay/FARMING.md) | 03 04 06-12 | FARM-01 | PLANNED |
| [G122 · L122–136](../MY_FARM_MARKET_GDD.md#L122-L136) | Size, mutation và trưng bày | [COLLECTION](gameplay/COLLECTION.md) | 06-13 | INV-02 · OFF-10 | PLANNED |
| [G137 · L137–157](../MY_FARM_MARKET_GDD.md#L137-L157) | 5. Quầy hàng và siêu thị | [RETAIL](gameplay/RETAIL.md) | 03-05 07-09 11 12 | SHOP-02 · SHOP-03 | PLANNED |
| [G158 · L158–174](../MY_FARM_MARKET_GDD.md#L158-L174) | 6. Chăn nuôi, chế biến và tự động hóa | [ANIMALS](gameplay/ANIMALS.md) | 07 09-11 | INV-01 · OFF-04 | PLANNED |
| [G175 · L175–188](../MY_FARM_MARKET_GDD.md#L175-L188) | 7. Progression dài hạn không rebirth | [PROGRESSION](gameplay/PROGRESSION.md) | 09 11 14 | PROG-01 · PROG-02 · EXP-15 | PLANNED |
| [G189 · L189–205](../MY_FARM_MARKET_GDD.md#L189-L205) | 7.1. Field Level và Factory Level | [ECONOMY_FORMULAS](economy/ECONOMY_FORMULAS.md) | 03-12 14 | NUM-02 · NUM-03 | PLANNED |
| [G206 · L206–211](../MY_FARM_MARKET_GDD.md#L206-L211) | 7.2. Store Level và chẩn đoán điểm nghẽn | [ECONOMY_FORMULAS](economy/ECONOMY_FORMULAS.md) | 03-12 14 | NUM-02 · NUM-03 | PLANNED |
| [G212 · L212–217](../MY_FARM_MARKET_GDD.md#L212-L217) | 7.3. Crop Mastery | [PROGRESSION](gameplay/PROGRESSION.md) | 09 11 14 | PROG-01 · PROG-02 · EXP-15 | PLANNED |
| [G218 · L218–238](../MY_FARM_MARKET_GDD.md#L218-L238) | 7.4. Farm Rank | [PROGRESSION](gameplay/PROGRESSION.md) | 09 11 14 | PROG-01 · PROG-02 · EXP-15 | PLANNED |
| [G239 · L239–240](../MY_FARM_MARKET_GDD.md#L239-L240) | 8. Export System — Xuất khẩu | [EXPORT](gameplay/EXPORT.md) | 08-12 14 | EXP-02 · EXP-06 · EXP-09 | PLANNED |
| [G241 · L241–254](../MY_FARM_MARKET_GDD.md#L241-L254) | 8.1. Mở khóa và trải nghiệm | [EXPORT](gameplay/EXPORT.md) | 08-12 14 | EXP-02 · EXP-06 · EXP-09 | PLANNED |
| [G255 · L255–271](../MY_FARM_MARKET_GDD.md#L255-L271) | 8.2. Tuyến đường và phương tiện | [EXPORT](gameplay/EXPORT.md) | 08-12 14 | EXP-02 · EXP-06 · EXP-09 | PLANNED |
| [G272 · L272–279](../MY_FARM_MARKET_GDD.md#L272-L279) | 8.3. Sinh đơn và bảo toàn lợi ích nâng cấp | [EXPORT](gameplay/EXPORT.md) | 08-12 14 | EXP-02 · EXP-06 · EXP-09 | PLANNED |
| [G280 · L280–291](../MY_FARM_MARKET_GDD.md#L280-L291) | 8.4. Chia hàng và xử lý hủy đơn | [EXPORT](gameplay/EXPORT.md) | 08-12 14 | EXP-02 · EXP-06 · EXP-09 | PLANNED |
| [G292 · L292–297](../MY_FARM_MARKET_GDD.md#L292-L297) | 8.5. Tự động giao và an toàn dữ liệu | [EXPORT](gameplay/EXPORT.md) | 08-12 14 | EXP-02 · EXP-06 · EXP-09 | PLANNED |
| [G298 · L298–309](../MY_FARM_MARKET_GDD.md#L298-L309) | 9. Research Center | [RESEARCH](gameplay/RESEARCH.md) | 08-11 | RES-01 · RES-02 · RES-03 | PLANNED |
| [G310 · L310–327](../MY_FARM_MARKET_GDD.md#L310-L327) | 10. AFK và offline | [OFFLINE_SYSTEM](architecture/OFFLINE_SYSTEM.md) | 01 07-12 14 | OFF-01 · OFF-08 | PLANNED |
| [G328 · L328–334](../MY_FARM_MARKET_GDD.md#L328-L334) | 11. Hoạt động chủ động, xã hội và sự kiện | [EVENTS](gameplay/EVENTS.md) | 05 06 08 10 12 13 | SHOP-01 · EVENT-CAP-01 · QUEST-ROLL-01 | PLANNED |
| [G335 · L335–349](../MY_FARM_MARKET_GDD.md#L335-L349) | 12. Cân bằng kinh tế | [BALANCE](economy/BALANCE.md) | 03-12 14 | 11.6 · 11.7 | PLANNED |
| [G350 · L350–362](../MY_FARM_MARKET_GDD.md#L350-L362) | 13. Monetization đề xuất | [HARD_CONSTRAINTS](rules/HARD_CONSTRAINTS.md) | 00-14 | 11.13 | Sau 1.0 |
| [G363 · L363–370](../MY_FARM_MARKET_GDD.md#L363-L370) | 14. Kiến trúc và hiệu năng mobile | [PERFORMANCE](testing/PERFORMANCE.md) | 02-14 | VIEW-02 · OFF-06 | PLANNED |
| [G371 · L371–387](../MY_FARM_MARKET_GDD.md#L371-L387) | 15. Phạm vi triển khai | [HARD_CONSTRAINTS](rules/HARD_CONSTRAINTS.md) | 00-14 | 11.13 | PLANNED |
| [G388 · L388–396](../MY_FARM_MARKET_GDD.md#L388-L396) | Playtest 30 phút đầu | [FIRST_30_MINUTES](economy/FIRST_30_MINUTES.md) | 03-08 14 | WEB-02 · 11.8 | PLANNED |
| [G397 · L397–406](../MY_FARM_MARKET_GDD.md#L397-L406) | Kiểm thử trước phát hành | [RELEASE_CHECKLIST](testing/RELEASE_CHECKLIST.md) | 00 03 14 | 11.13 | PLANNED |

## Task và phép kiểm

| §10 | Task | Đọc thêm | Kiểm tra gốc và đối chứng | Trạng thái |
|---|---|---|---|---|
| [L2755](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2755) | [P00.01](phases/P00/TASKS.md#task-p00-01) | [CONTEXT_MANAGEMENT](rules/CONTEXT_MANAGEMENT.md) | 12.2 · CF-P00.01 | PLANNED |
| [L2756](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2756) | [P00.02](phases/P00/TASKS.md#task-p00-02) | [CONTEXT_MANAGEMENT](rules/CONTEXT_MANAGEMENT.md) | 12.4 · CF-P00.02 | PLANNED |
| [L2757](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2757) | [P00.03](phases/P00/TASKS.md#task-p00-03) | [SYSTEM_ARCHITECTURE](architecture/SYSTEM_ARCHITECTURE.md) | 11.6 · CF-P00.03 | PLANNED |
| [L2758](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2758) | [P00.04](phases/P00/TASKS.md#task-p00-04) | [MODULE_BOUNDARIES](architecture/MODULE_BOUNDARIES.md) | SIM-01 · CF-P00.04 | PLANNED |
| [L2759](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2759) | [P00.05](phases/P00/TASKS.md#task-p00-05) | [SYSTEM_ARCHITECTURE](architecture/SYSTEM_ARCHITECTURE.md) | 11.6 · CF-P00.05 | PLANNED |
| [L2760](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2760) | [P00.06](phases/P00/TASKS.md#task-p00-06) | [SYSTEM_ARCHITECTURE](architecture/SYSTEM_ARCHITECTURE.md) | WEB-01 · CF-P00.06 | PLANNED |
| [L2761](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2761) | [P00.07](phases/P00/TASKS.md#task-p00-07) | [SYSTEM_ARCHITECTURE](architecture/SYSTEM_ARCHITECTURE.md) | WEB-01 · CF-P00.07 | PLANNED |
| [L2762](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2762) | [P00.08](phases/P00/TASKS.md#task-p00-08) | [TEST_STRATEGY](testing/TEST_STRATEGY.md) | 11.6 · CF-P00.08 | PLANNED |
| [L2763](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2763) | [P00.09](phases/P00/TASKS.md#task-p00-09) | [SYSTEM_ARCHITECTURE](architecture/SYSTEM_ARCHITECTURE.md) | WEB-01 · CF-P00.09 | PLANNED |
| [L2764](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2764) | [P00.10](phases/P00/TASKS.md#task-p00-10) | [SYSTEM_ARCHITECTURE](architecture/SYSTEM_ARCHITECTURE.md) | WEB-01 · CF-P00.10 | PLANNED |
| [L2765](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2765) | [P00.11](phases/P00/TASKS.md#task-p00-11) | [ASSET_PIPELINE](design/ASSET_PIPELINE.md) | 11.2 · CF-P00.11 | PLANNED |
| [L2766](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2766) | [P00.12](phases/P00/TASKS.md#task-p00-12) | [REVIEW_WORKFLOW](rules/REVIEW_WORKFLOW.md) | WEB-01 · CF-P00.12 | PLANNED |
| [L2791](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2791) | [P01.01](phases/P01/TASKS.md#task-p01-01) | [DATA_CONTRACTS](architecture/DATA_CONTRACTS.md) | NUM-01 · CF-P01.01 | PLANNED |
| [L2792](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2792) | [P01.02](phases/P01/TASKS.md#task-p01-02) | [DATA_CONTRACTS](architecture/DATA_CONTRACTS.md) | WEB-02 · CF-P01.02 | PLANNED |
| [L2793](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2793) | [P01.03](phases/P01/TASKS.md#task-p01-03) | [SIMULATION](architecture/SIMULATION.md) | SIM-02 · CF-P01.03 | PLANNED |
| [L2794](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2794) | [P01.04](phases/P01/TASKS.md#task-p01-04) | [SIMULATION](architecture/SIMULATION.md) | SIM-01 · CF-P01.04 | PLANNED |
| [L2795](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2795) | [P01.05](phases/P01/TASKS.md#task-p01-05) | [COMMAND_SYSTEM](architecture/COMMAND_SYSTEM.md) | CMD-01 · CMD-02 · CF-P01.05 | PLANNED |
| [L2796](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2796) | [P01.06](phases/P01/TASKS.md#task-p01-06) | [INVENTORY](gameplay/INVENTORY.md) | INV-01 · CF-P01.06 | PLANNED |
| [L2797](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2797) | [P01.07](phases/P01/TASKS.md#task-p01-07) | [SAVE_SYSTEM](architecture/SAVE_SYSTEM.md) | SAVE-03 · CF-P01.07 | PLANNED |
| [L2798](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2798) | [P01.08](phases/P01/TASKS.md#task-p01-08) | [SAVE_SYSTEM](architecture/SAVE_SYSTEM.md) | SAVE-03 · CF-P01.08 | PLANNED |
| [L2799](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2799) | [P01.09](phases/P01/TASKS.md#task-p01-09) | [SAVE_SYSTEM](architecture/SAVE_SYSTEM.md) | SAVE-01 · SAVE-02 · CF-P01.09 | PLANNED |
| [L2800](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2800) | [P01.10](phases/P01/TASKS.md#task-p01-10) | [SAVE_SYSTEM](architecture/SAVE_SYSTEM.md) | SAVE-04 · SAVE-05 · WEB-03 · CF-P01.10 | PLANNED |
| [L2801](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2801) | [P01.11](phases/P01/TASKS.md#task-p01-11) | [SAVE_SYSTEM](architecture/SAVE_SYSTEM.md) | SAVE-07 · CF-P01.11 | PLANNED |
| [L2802](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2802) | [P01.12](phases/P01/TASKS.md#task-p01-12) | [SAVE_SYSTEM](architecture/SAVE_SYSTEM.md) | SAVE-08 · CF-P01.12 | PLANNED |
| [L2803](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2803) | [P01.13](phases/P01/TASKS.md#task-p01-13) | [FIXTURES](testing/FIXTURES.md) | SIM-02 · SAVE-09 · CF-P01.13 | PLANNED |
| [L2804](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2804) | [P01.14](phases/P01/TASKS.md#task-p01-14) | [SCREEN_SPECIFICATIONS](design/SCREEN_SPECIFICATIONS.md) | WEB-03 · WEB-04 · CF-P01.14 | PLANNED |
| [L2828](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2828) | [P02.01](phases/P02/TASKS.md#task-p02-01) | [WORLD_DESIGN](design/WORLD_DESIGN.md) | 11.6 · CF-P02.01 | PLANNED |
| [L2829](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2829) | [P02.02](phases/P02/TASKS.md#task-p02-02) | [WORLD_DESIGN](design/WORLD_DESIGN.md) | VIEW-01 · CF-P02.02 | PLANNED |
| [L2830](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2830) | [P02.03](phases/P02/TASKS.md#task-p02-03) | [WORLD_DESIGN](design/WORLD_DESIGN.md) | UI-02 · CF-P02.03 | PLANNED |
| [L2831](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2831) | [P02.04](phases/P02/TASKS.md#task-p02-04) | [WORLD_DESIGN](design/WORLD_DESIGN.md) | SIM-01 · CF-P02.04 | PLANNED |
| [L2832](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2832) | [P02.05](phases/P02/TASKS.md#task-p02-05) | [WORLD_DESIGN](design/WORLD_DESIGN.md) | UI-02 · CF-P02.05 | PLANNED |
| [L2833](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2833) | [P02.06](phases/P02/TASKS.md#task-p02-06) | [UI_DESIGN_SYSTEM](design/UI_DESIGN_SYSTEM.md) | UI-03 · CF-P02.06 | PLANNED |
| [L2834](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2834) | [P02.07](phases/P02/TASKS.md#task-p02-07) | [UI_DESIGN_SYSTEM](design/UI_DESIGN_SYSTEM.md) | UI-01 · CF-P02.07 | PLANNED |
| [L2835](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2835) | [P02.08](phases/P02/TASKS.md#task-p02-08) | [WORLD_DESIGN](design/WORLD_DESIGN.md) | UI-02 · CF-P02.08 | PLANNED |
| [L2836](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2836) | [P02.09](phases/P02/TASKS.md#task-p02-09) | [WORLD_DESIGN](design/WORLD_DESIGN.md) | CMD-02 · CF-P02.09 | PLANNED |
| [L2837](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2837) | [P02.10](phases/P02/TASKS.md#task-p02-10) | [UI_DESIGN_SYSTEM](design/UI_DESIGN_SYSTEM.md) | UI-04 · UI-06 · CF-P02.10 | PLANNED |
| [L2838](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2838) | [P02.11](phases/P02/TASKS.md#task-p02-11) | [WORLD_DESIGN](design/WORLD_DESIGN.md) | UI-02 · CF-P02.11 | PLANNED |
| [L2839](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2839) | [P02.12](phases/P02/TASKS.md#task-p02-12) | [VFX](design/VFX.md) | VIEW-01 · CF-P02.12 | PLANNED |
| [L2857](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2857) | [P03.01](phases/P03/TASKS.md#task-p03-01) | [CONTENT_CATALOG](economy/CONTENT_CATALOG.md) | 11.6 · CF-P03.01 | PLANNED |
| [L2858](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2858) | [P03.02](phases/P03/TASKS.md#task-p03-02) | [FARMING](gameplay/FARMING.md) | FARM-01 · CF-P03.02 | PLANNED |
| [L2859](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2859) | [P03.03](phases/P03/TASKS.md#task-p03-03) | [FARMING](gameplay/FARMING.md) | CMD-01 · CF-P03.03 | PLANNED |
| [L2860](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2860) | [P03.04](phases/P03/TASKS.md#task-p03-04) | [SIMULATION](architecture/SIMULATION.md) | SIM-01 · CF-P03.04 | PLANNED |
| [L2861](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2861) | [P03.05](phases/P03/TASKS.md#task-p03-05) | [INVENTORY](gameplay/INVENTORY.md) | FARM-01 · INV-01 · CF-P03.05 | PLANNED |
| [L2862](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2862) | [P03.06](phases/P03/TASKS.md#task-p03-06) | [INVENTORY](gameplay/INVENTORY.md) | INV-01 · CF-P03.06 | PLANNED |
| [L2863](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2863) | [P03.07](phases/P03/TASKS.md#task-p03-07) | [CUSTOMERS](gameplay/CUSTOMERS.md) | SHOP-02 · INV-01 · CF-P03.07 | PLANNED |
| [L2864](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2864) | [P03.08](phases/P03/TASKS.md#task-p03-08) | [RETAIL](gameplay/RETAIL.md) | SHOP-03 · CF-P03.08 | PLANNED |
| [L2865](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2865) | [P03.09](phases/P03/TASKS.md#task-p03-09) | [ONBOARDING](gameplay/ONBOARDING.md) | WEB-02 · CF-P03.09 | PLANNED |
| [L2866](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2866) | [P03.10](phases/P03/TASKS.md#task-p03-10) | [ONBOARDING](gameplay/ONBOARDING.md) | WEB-02 · CF-P03.10 | PLANNED |
| [L2867](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2867) | [P03.11](phases/P03/TASKS.md#task-p03-11) | [ANIMATION](design/ANIMATION.md) | UI-07 · CF-P03.11 | PLANNED |
| [L2868](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2868) | [P03.12](phases/P03/TASKS.md#task-p03-12) | [SAVE_SYSTEM](architecture/SAVE_SYSTEM.md) | WEB-02 · SAVE-03 · CF-P03.12 | PLANNED |
| [L2869](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2869) | [P03.13](phases/P03/TASKS.md#task-p03-13) | [SAVE_SYSTEM](architecture/SAVE_SYSTEM.md) | WEB-01 · WEB-02 · CF-P03.13 | PLANNED |
| [L2896](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2896) | [P04.01](phases/P04/TASKS.md#task-p04-01) | [BUILDING](gameplay/BUILDING.md) | 11.6 · CF-P04.01 | PLANNED |
| [L2897](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2897) | [P04.02](phases/P04/TASKS.md#task-p04-02) | [SCREEN_SPECIFICATIONS](design/SCREEN_SPECIFICATIONS.md) | CMD-02 · CF-P04.02 | PLANNED |
| [L2898](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2898) | [P04.03](phases/P04/TASKS.md#task-p04-03) | [BUILDING](gameplay/BUILDING.md) | BUILD-01 · BUILD-03 · CF-P04.03 | PLANNED |
| [L2899](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2899) | [P04.04](phases/P04/TASKS.md#task-p04-04) | [WORLD_DESIGN](design/WORLD_DESIGN.md) | BUILD-01 · CF-P04.04 | PLANNED |
| [L2900](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2900) | [P04.05](phases/P04/TASKS.md#task-p04-05) | [RETAIL](gameplay/RETAIL.md) | INV-01 · CF-P04.05 | PLANNED |
| [L2901](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2901) | [P04.06](phases/P04/TASKS.md#task-p04-06) | [CONTENT_CATALOG](economy/CONTENT_CATALOG.md) | FARM-01 · CF-P04.06 | PLANNED |
| [L2902](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2902) | [P04.07](phases/P04/TASKS.md#task-p04-07) | [CONTENT_CATALOG](economy/CONTENT_CATALOG.md) | CMD-02 · 11.6 · CF-P04.07 | PLANNED |
| [L2903](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2903) | [P04.08](phases/P04/TASKS.md#task-p04-08) | [RETAIL](gameplay/RETAIL.md) | SHOP-02 · CF-P04.08 | PLANNED |
| [L2904](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2904) | [P04.09](phases/P04/TASKS.md#task-p04-09) | [SCREEN_SPECIFICATIONS](design/SCREEN_SPECIFICATIONS.md) | INV-02 · CF-P04.09 | PLANNED |
| [L2905](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2905) | [P04.10](phases/P04/TASKS.md#task-p04-10) | [INVENTORY](gameplay/INVENTORY.md) | INV-03 · CF-P04.10 | PLANNED |
| [L2906](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2906) | [P04.11](phases/P04/TASKS.md#task-p04-11) | [SCREEN_SPECIFICATIONS](design/SCREEN_SPECIFICATIONS.md) | UI-08 · CF-P04.11 | PLANNED |
| [L2907](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2907) | [P04.12](phases/P04/TASKS.md#task-p04-12) | [SAVE_SYSTEM](architecture/SAVE_SYSTEM.md) | SAVE-06 · CF-P04.12 | PLANNED |
| [L2923](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2923) | [P05.01](phases/P05/TASKS.md#task-p05-01) | [RETAIL](gameplay/RETAIL.md) | SHOP-01 · CF-P05.01 | PLANNED |
| [L2924](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2924) | [P05.02](phases/P05/TASKS.md#task-p05-02) | [RETAIL](gameplay/RETAIL.md) | SHOP-01 · CF-P05.02 | PLANNED |
| [L2925](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2925) | [P05.03](phases/P05/TASKS.md#task-p05-03) | [RETAIL](gameplay/RETAIL.md) | SHOP-01 · SHOP-03 · CF-P05.03 | PLANNED |
| [L2926](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2926) | [P05.04](phases/P05/TASKS.md#task-p05-04) | [SCREEN_SPECIFICATIONS](design/SCREEN_SPECIFICATIONS.md) | UI-08 · CF-P05.04 | PLANNED |
| [L2927](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2927) | [P05.05](phases/P05/TASKS.md#task-p05-05) | [RETAIL](gameplay/RETAIL.md) | SHOP-01 · CF-P05.05 | PLANNED |
| [L2928](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2928) | [P05.06](phases/P05/TASKS.md#task-p05-06) | [MEGA_CROP](gameplay/MEGA_CROP.md) | MEGA-01 · CF-P05.06 | PLANNED |
| [L2929](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2929) | [P05.07](phases/P05/TASKS.md#task-p05-07) | [MEGA_CROP](gameplay/MEGA_CROP.md) | SIM-02 · CF-P05.07 | PLANNED |
| [L2930](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2930) | [P05.08](phases/P05/TASKS.md#task-p05-08) | [MEGA_CROP](gameplay/MEGA_CROP.md) | MEGA-03 · CF-P05.08 | PLANNED |
| [L2931](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2931) | [P05.09](phases/P05/TASKS.md#task-p05-09) | [MEGA_CROP](gameplay/MEGA_CROP.md) | 11.11 · CF-P05.09 | PLANNED |
| [L2932](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2932) | [P05.10](phases/P05/TASKS.md#task-p05-10) | [MEGA_CROP](gameplay/MEGA_CROP.md) | MEGA-01 · MEGA-02 · CF-P05.10 | PLANNED |
| [L2933](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2933) | [P05.11](phases/P05/TASKS.md#task-p05-11) | [ANIMATION](design/ANIMATION.md) | MEGA-02 · UI-07 · CF-P05.11 | PLANNED |
| [L2934](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2934) | [P05.12](phases/P05/TASKS.md#task-p05-12) | [GAME_FEEL](design/GAME_FEEL.md) | SIM-03 · CF-P05.12 | PLANNED |
| [L2952](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2952) | [P06.01](phases/P06/TASKS.md#task-p06-01) | [LUCKY_HARVEST](gameplay/LUCKY_HARVEST.md) | LUCK-01 · CF-P06.01 | PLANNED |
| [L2953](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2953) | [P06.02](phases/P06/TASKS.md#task-p06-02) | [SIMULATION](architecture/SIMULATION.md) | FARM-01 · FARM-03 · CF-P06.02 | PLANNED |
| [L2954](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2954) | [P06.03](phases/P06/TASKS.md#task-p06-03) | [MUTATIONS](gameplay/MUTATIONS.md) | FARM-02 · LUCK-01 · CF-P06.03 | PLANNED |
| [L2955](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2955) | [P06.04](phases/P06/TASKS.md#task-p06-04) | [COLLECTION](gameplay/COLLECTION.md) | INV-01 · CF-P06.04 | PLANNED |
| [L2956](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2956) | [P06.05](phases/P06/TASKS.md#task-p06-05) | [LUCKY_HARVEST](gameplay/LUCKY_HARVEST.md) | FARM-02 · CF-P06.05 | PLANNED |
| [L2957](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2957) | [P06.06](phases/P06/TASKS.md#task-p06-06) | [COLLECTION](gameplay/COLLECTION.md) | INV-02 · CF-P06.06 | PLANNED |
| [L2958](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2958) | [P06.07](phases/P06/TASKS.md#task-p06-07) | [COLLECTION](gameplay/COLLECTION.md) | INV-02 · CF-P06.07 | PLANNED |
| [L2959](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2959) | [P06.08](phases/P06/TASKS.md#task-p06-08) | [COLLECTION](gameplay/COLLECTION.md) | OFF-10 · CF-P06.08 | PLANNED |
| [L2960](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2960) | [P06.09](phases/P06/TASKS.md#task-p06-09) | [EVENTS](gameplay/EVENTS.md) | CMD-02 · CF-P06.09 | PLANNED |
| [L2961](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2961) | [P06.10](phases/P06/TASKS.md#task-p06-10) | [EVENTS](gameplay/EVENTS.md) | CMD-01 · 11.8 · CF-P06.10 | PLANNED |
| [L2962](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2962) | [P06.11](phases/P06/TASKS.md#task-p06-11) | [GAME_FEEL](design/GAME_FEEL.md) | UI-02 · CF-P06.11 | PLANNED |
| [L2963](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2963) | [P06.12](phases/P06/TASKS.md#task-p06-12) | [ANIMATION](design/ANIMATION.md) | LUCK-02 · CF-P06.12 | PLANNED |
| [L2981](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2981) | [P07.01](phases/P07/TASKS.md#task-p07-01) | [CUSTOMERS](gameplay/CUSTOMERS.md) | INV-01 · CF-P07.01 | PLANNED |
| [L2982](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2982) | [P07.02](phases/P07/TASKS.md#task-p07-02) | [ANIMALS](gameplay/ANIMALS.md) | SIM-02 · CF-P07.02 | PLANNED |
| [L2983](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2983) | [P07.03](phases/P07/TASKS.md#task-p07-03) | [ANIMALS](gameplay/ANIMALS.md) | UI-08 · CF-P07.03 | PLANNED |
| [L2984](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2984) | [P07.04](phases/P07/TASKS.md#task-p07-04) | [PROCESSING](gameplay/PROCESSING.md) | MACH-01 · MACH-02 · CF-P07.04 | PLANNED |
| [L2985](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2985) | [P07.05](phases/P07/TASKS.md#task-p07-05) | [INVENTORY](gameplay/INVENTORY.md) | INV-01 · CF-P07.05 | PLANNED |
| [L2986](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2986) | [P07.06](phases/P07/TASKS.md#task-p07-06) | [PROCESSING](gameplay/PROCESSING.md) | INV-03 · MACH-01 · CF-P07.06 | PLANNED |
| [L2987](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2987) | [P07.07](phases/P07/TASKS.md#task-p07-07) | [AUTOMATION](gameplay/AUTOMATION.md) | SIM-02 · CF-P07.07 | PLANNED |
| [L2988](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2988) | [P07.08](phases/P07/TASKS.md#task-p07-08) | [AUTOMATION](gameplay/AUTOMATION.md) | OFF-05 · CF-P07.08 | PLANNED |
| [L2989](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2989) | [P07.09](phases/P07/TASKS.md#task-p07-09) | [FARMING](gameplay/FARMING.md) | FARM-01 · CF-P07.09 | PLANNED |
| [L2990](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2990) | [P07.10](phases/P07/TASKS.md#task-p07-10) | [INVENTORY](gameplay/INVENTORY.md) | INV-02 · CF-P07.10 | PLANNED |
| [L2991](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2991) | [P07.11](phases/P07/TASKS.md#task-p07-11) | [AUTOMATION](gameplay/AUTOMATION.md) | INV-01 · CF-P07.11 | PLANNED |
| [L2992](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2992) | [P07.12](phases/P07/TASKS.md#task-p07-12) | [COMMAND_SYSTEM](architecture/COMMAND_SYSTEM.md) | FARM-01 · CF-P07.12 | PLANNED |
| [L2993](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2993) | [P07.13](phases/P07/TASKS.md#task-p07-13) | [SCREEN_SPECIFICATIONS](design/SCREEN_SPECIFICATIONS.md) | UI-08 · CF-P07.13 | PLANNED |
| [L2994](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2994) | [P07.14](phases/P07/TASKS.md#task-p07-14) | [ONBOARDING](gameplay/ONBOARDING.md) | 11.8 · CF-P07.14 | PLANNED |
| [L2995](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2995) | [P07.15](phases/P07/TASKS.md#task-p07-15) | [ECONOMY_FORMULAS](economy/ECONOMY_FORMULAS.md) | INV-01 · CF-P07.15 | PLANNED |
| [L2996](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2996) | [P07.16](phases/P07/TASKS.md#task-p07-16) | [SCREEN_SPECIFICATIONS](design/SCREEN_SPECIFICATIONS.md) | UI-08 · CF-P07.16 | PLANNED |
| [L3012](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3012) | [P08.01](phases/P08/TASKS.md#task-p08-01) | [EXPORT](gameplay/EXPORT.md) | INV-01 · CF-P08.01 | PLANNED |
| [L3013](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3013) | [P08.02](phases/P08/TASKS.md#task-p08-02) | [EXPORT](gameplay/EXPORT.md) | EXP-13 · CF-P08.02 | PLANNED |
| [L3014](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3014) | [P08.03](phases/P08/TASKS.md#task-p08-03) | [EXPORT](gameplay/EXPORT.md) | EXP-06 · CF-P08.03 | PLANNED |
| [L3015](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3015) | [P08.04](phases/P08/TASKS.md#task-p08-04) | [EXPORT](gameplay/EXPORT.md) | EXP-04 · CF-P08.04 | PLANNED |
| [L3016](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3016) | [P08.05](phases/P08/TASKS.md#task-p08-05) | [INVENTORY](gameplay/INVENTORY.md) | EXP-01 · EXP-03 · CF-P08.05 | PLANNED |
| [L3017](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3017) | [P08.06](phases/P08/TASKS.md#task-p08-06) | [INVENTORY](gameplay/INVENTORY.md) | EXP-02 · ALLOC-BLOCK-01 · CF-P08.06 | PLANNED |
| [L3018](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3018) | [P08.07](phases/P08/TASKS.md#task-p08-07) | [EXPORT](gameplay/EXPORT.md) | INV-02 · CF-P08.07 | PLANNED |
| [L3019](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3019) | [P08.08](phases/P08/TASKS.md#task-p08-08) | [EXPORT](gameplay/EXPORT.md) | EXP-09 · SAVE-03 · CF-P08.08 | PLANNED |
| [L3020](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3020) | [P08.09](phases/P08/TASKS.md#task-p08-09) | [EXPORT](gameplay/EXPORT.md) | EXP-05 · CF-P08.09 | PLANNED |
| [L3021](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3021) | [P08.10](phases/P08/TASKS.md#task-p08-10) | [EXPORT](gameplay/EXPORT.md) | EXP-06 · CF-P08.10 | PLANNED |
| [L3022](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3022) | [P08.11](phases/P08/TASKS.md#task-p08-11) | [RESEARCH](gameplay/RESEARCH.md) | RES-01 · CF-P08.11 | PLANNED |
| [L3023](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3023) | [P08.12](phases/P08/TASKS.md#task-p08-12) | [CUSTOMERS](gameplay/CUSTOMERS.md) | INV-02 · CMD-02 · CF-P08.12 | PLANNED |
| [L3024](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3024) | [P08.13](phases/P08/TASKS.md#task-p08-13) | [EVENTS](gameplay/EVENTS.md) | SIM-03 · CF-P08.13 | PLANNED |
| [L3025](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3025) | [P08.14](phases/P08/TASKS.md#task-p08-14) | [ONBOARDING](gameplay/ONBOARDING.md) | 11.8 · CF-P08.14 | PLANNED |
| [L3026](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3026) | [P08.15](phases/P08/TASKS.md#task-p08-15) | [FIRST_30_MINUTES](economy/FIRST_30_MINUTES.md) | 11.7 · CF-P08.15 | PLANNED |
| [L3027](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3027) | [P08.16](phases/P08/TASKS.md#task-p08-16) | [ONBOARDING](gameplay/ONBOARDING.md) | 11.8 · CF-P08.16 | PLANNED |
| [L3045](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3045) | [P09.01](phases/P09/TASKS.md#task-p09-01) | [CONTENT_CATALOG](economy/CONTENT_CATALOG.md) | 11.6 · CF-P09.01 | PLANNED |
| [L3046](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3046) | [P09.02](phases/P09/TASKS.md#task-p09-02) | [RETAIL](gameplay/RETAIL.md) | 11.6 · BUILD-02 · CF-P09.02 | PLANNED |
| [L3047](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3047) | [P09.03](phases/P09/TASKS.md#task-p09-03) | [ECONOMY_FORMULAS](economy/ECONOMY_FORMULAS.md) | NUM-03 · CF-P09.03 | PLANNED |
| [L3048](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3048) | [P09.04](phases/P09/TASKS.md#task-p09-04) | [ECONOMY_FORMULAS](economy/ECONOMY_FORMULAS.md) | NUM-03 · CF-P09.04 | PLANNED |
| [L3049](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3049) | [P09.05](phases/P09/TASKS.md#task-p09-05) | [ECONOMY_FORMULAS](economy/ECONOMY_FORMULAS.md) | MACH-03 · CF-P09.05 | PLANNED |
| [L3050](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3050) | [P09.06](phases/P09/TASKS.md#task-p09-06) | [ECONOMY_FORMULAS](economy/ECONOMY_FORMULAS.md) | SHOP-03 · CF-P09.06 | PLANNED |
| [L3051](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3051) | [P09.07](phases/P09/TASKS.md#task-p09-07) | [ECONOMY_FORMULAS](economy/ECONOMY_FORMULAS.md) | NUM-02 · CF-P09.07 | PLANNED |
| [L3052](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3052) | [P09.08](phases/P09/TASKS.md#task-p09-08) | [PROGRESSION](gameplay/PROGRESSION.md) | PROG-02 · CF-P09.08 | PLANNED |
| [L3053](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3053) | [P09.09](phases/P09/TASKS.md#task-p09-09) | [PROGRESSION](gameplay/PROGRESSION.md) | PROG-01 · CF-P09.09 | PLANNED |
| [L3054](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3054) | [P09.10](phases/P09/TASKS.md#task-p09-10) | [EXPORT](gameplay/EXPORT.md) | EXP-06 · EXP-14 · CF-P09.10 | PLANNED |
| [L3055](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3055) | [P09.11](phases/P09/TASKS.md#task-p09-11) | [EXPORT](gameplay/EXPORT.md) | EXP-07 · EXP-12 · CF-P09.11 | PLANNED |
| [L3056](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3056) | [P09.12](phases/P09/TASKS.md#task-p09-12) | [EXPORT](gameplay/EXPORT.md) | EXP-10 · EXP-11 · EXP-13 · CF-P09.12 | PLANNED |
| [L3057](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3057) | [P09.13](phases/P09/TASKS.md#task-p09-13) | [RESEARCH](gameplay/RESEARCH.md) | RES-02 · CF-P09.13 | PLANNED |
| [L3058](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3058) | [P09.14](phases/P09/TASKS.md#task-p09-14) | [RESEARCH](gameplay/RESEARCH.md) | RES-03 · CF-P09.14 | PLANNED |
| [L3059](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3059) | [P09.15](phases/P09/TASKS.md#task-p09-15) | [SCREEN_SPECIFICATIONS](design/SCREEN_SPECIFICATIONS.md) | UI-08 · CF-P09.15 | PLANNED |
| [L3060](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3060) | [P09.16](phases/P09/TASKS.md#task-p09-16) | [ECONOMY_FORMULAS](economy/ECONOMY_FORMULAS.md) | NUM-01 · INV-01 · CF-P09.16 | PLANNED |
| [L3076](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3076) | [P10.01](phases/P10/TASKS.md#task-p10-01) | [OFFLINE_SYSTEM](architecture/OFFLINE_SYSTEM.md) | OFF-01 · CF-P10.01 | PLANNED |
| [L3077](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3077) | [P10.02](phases/P10/TASKS.md#task-p10-02) | [SIMULATION](architecture/SIMULATION.md) | OFF-01 · CF-P10.02 | PLANNED |
| [L3078](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3078) | [P10.03](phases/P10/TASKS.md#task-p10-03) | [OFFLINE_SYSTEM](architecture/OFFLINE_SYSTEM.md) | OFF-02 · SIM-03 · CF-P10.03 | PLANNED |
| [L3079](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3079) | [P10.04](phases/P10/TASKS.md#task-p10-04) | [SIMULATION](architecture/SIMULATION.md) | SIM-02 · CF-P10.04 | PLANNED |
| [L3080](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3080) | [P10.05](phases/P10/TASKS.md#task-p10-05) | [OFFLINE_SYSTEM](architecture/OFFLINE_SYSTEM.md) | SIM-02 · CF-P10.05 | PLANNED |
| [L3081](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3081) | [P10.06](phases/P10/TASKS.md#task-p10-06) | [SIMULATION](architecture/SIMULATION.md) | OFF-10 · CF-P10.06 | PLANNED |
| [L3082](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3082) | [P10.07](phases/P10/TASKS.md#task-p10-07) | [OFFLINE_SYSTEM](architecture/OFFLINE_SYSTEM.md) | OFF-03 · CF-P10.07 | PLANNED |
| [L3083](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3083) | [P10.08](phases/P10/TASKS.md#task-p10-08) | [OFFLINE_SYSTEM](architecture/OFFLINE_SYSTEM.md) | OFF-04 · ALLOC-BLOCK-01 · CF-P10.08 | PLANNED |
| [L3084](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3084) | [P10.09](phases/P10/TASKS.md#task-p10-09) | [OFFLINE_SYSTEM](architecture/OFFLINE_SYSTEM.md) | OFF-08 · CF-P10.09 | PLANNED |
| [L3085](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3085) | [P10.10](phases/P10/TASKS.md#task-p10-10) | [OFFLINE_SYSTEM](architecture/OFFLINE_SYSTEM.md) | OFF-09 · CF-P10.10 | PLANNED |
| [L3086](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3086) | [P10.11](phases/P10/TASKS.md#task-p10-11) | [OFFLINE_SYSTEM](architecture/OFFLINE_SYSTEM.md) | OFF-07 · CF-P10.11 | PLANNED |
| [L3087](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3087) | [P10.12](phases/P10/TASKS.md#task-p10-12) | [OFFLINE_SYSTEM](architecture/OFFLINE_SYSTEM.md) | UI-07 · CF-P10.12 | PLANNED |
| [L3088](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3088) | [P10.13](phases/P10/TASKS.md#task-p10-13) | [SAVE_SYSTEM](architecture/SAVE_SYSTEM.md) | OFF-07 · OFF-08 · CF-P10.13 | PLANNED |
| [L3089](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3089) | [P10.14](phases/P10/TASKS.md#task-p10-14) | [FIXTURES](testing/FIXTURES.md) | OFF-06 · CF-P10.14 | PLANNED |
| [L3090](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3090) | [P10.15](phases/P10/TASKS.md#task-p10-15) | [AUTOMATION](gameplay/AUTOMATION.md) | OFF-05 · CF-P10.15 | PLANNED |
| [L3091](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3091) | [P10.16](phases/P10/TASKS.md#task-p10-16) | [SCREEN_SPECIFICATIONS](design/SCREEN_SPECIFICATIONS.md) | WEB-03 · CF-P10.16 | PLANNED |
| [L3109](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3109) | [P11.01](phases/P11/TASKS.md#task-p11-01) | [WORLD_DESIGN](design/WORLD_DESIGN.md) | UI-02 · CF-P11.01 | PLANNED |
| [L3110](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3110) | [P11.02](phases/P11/TASKS.md#task-p11-02) | [RETAIL](gameplay/RETAIL.md) | BUILD-03 · CF-P11.02 | PLANNED |
| [L3111](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3111) | [P11.03](phases/P11/TASKS.md#task-p11-03) | [CONTENT_CATALOG](economy/CONTENT_CATALOG.md) | 11.6 · CF-P11.03 | PLANNED |
| [L3112](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3112) | [P11.04](phases/P11/TASKS.md#task-p11-04) | [MUTATIONS](gameplay/MUTATIONS.md) | LUCK-01 · INV-02 · CF-P11.04 | PLANNED |
| [L3113](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3113) | [P11.05](phases/P11/TASKS.md#task-p11-05) | [PROCESSING](gameplay/PROCESSING.md) | MACH-02 · CF-P11.05 | PLANNED |
| [L3114](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3114) | [P11.06](phases/P11/TASKS.md#task-p11-06) | [ANIMALS](gameplay/ANIMALS.md) | INV-01 · CF-P11.06 | PLANNED |
| [L3115](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3115) | [P11.07](phases/P11/TASKS.md#task-p11-07) | [AUTOMATION](gameplay/AUTOMATION.md) | INV-02 · EXP-06 · CF-P11.07 | PLANNED |
| [L3116](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3116) | [P11.08](phases/P11/TASKS.md#task-p11-08) | [EXPORT](gameplay/EXPORT.md) | EXP-14 · CF-P11.08 | PLANNED |
| [L3117](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3117) | [P11.09](phases/P11/TASKS.md#task-p11-09) | [PROGRESSION](gameplay/PROGRESSION.md) | EXP-15 · CF-P11.09 | PLANNED |
| [L3118](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3118) | [P11.10](phases/P11/TASKS.md#task-p11-10) | [PROGRESSION](gameplay/PROGRESSION.md) | PROG-02 · CF-P11.10 | PLANNED |
| [L3119](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3119) | [P11.11](phases/P11/TASKS.md#task-p11-11) | [PROGRESSION](gameplay/PROGRESSION.md) | PROG-01 · NUM-01 · CF-P11.11 | PLANNED |
| [L3120](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3120) | [P11.12](phases/P11/TASKS.md#task-p11-12) | [UI_DESIGN_SYSTEM](design/UI_DESIGN_SYSTEM.md) | NUM-02 · UI-05 · CF-P11.12 | PLANNED |
| [L3121](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3121) | [P11.13](phases/P11/TASKS.md#task-p11-13) | [SCREEN_SPECIFICATIONS](design/SCREEN_SPECIFICATIONS.md) | UI-08 · CF-P11.13 | PLANNED |
| [L3122](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3122) | [P11.14](phases/P11/TASKS.md#task-p11-14) | [SAVE_SYSTEM](architecture/SAVE_SYSTEM.md) | SAVE-06 · CF-P11.14 | PLANNED |
| [L3123](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3123) | [P11.15](phases/P11/TASKS.md#task-p11-15) | [VFX](design/VFX.md) | OFF-10 · VIEW-02 · CF-P11.15 | PLANNED |
| [L3139](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3139) | [P12.01](phases/P12/TASKS.md#task-p12-01) | [EVENTS](gameplay/EVENTS.md) | OFF-09 · CF-P12.01 | PLANNED |
| [L3140](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3140) | [P12.02](phases/P12/TASKS.md#task-p12-02) | [EVENTS](gameplay/EVENTS.md) | LUCK-02 · CF-P12.02 | PLANNED |
| [L3141](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3141) | [P12.03](phases/P12/TASKS.md#task-p12-03) | [MUTATIONS](gameplay/MUTATIONS.md) | SIM-03 · CF-P12.03 | PLANNED |
| [L3142](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3142) | [P12.04](phases/P12/TASKS.md#task-p12-04) | [EVENTS](gameplay/EVENTS.md) | VIP-OFF-01 · CF-P12.04 | PLANNED |
| [L3143](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3143) | [P12.05](phases/P12/TASKS.md#task-p12-05) | [EVENTS](gameplay/EVENTS.md) | EVENT-CAP-01 · CF-P12.05 | PLANNED |
| [L3144](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3144) | [P12.06](phases/P12/TASKS.md#task-p12-06) | [EVENTS](gameplay/EVENTS.md) | NIGHT-01 · CF-P12.06 | PLANNED |
| [L3145](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3145) | [P12.07](phases/P12/TASKS.md#task-p12-07) | [EVENTS](gameplay/EVENTS.md) | FEST-01 · CF-P12.07 | PLANNED |
| [L3146](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3146) | [P12.08](phases/P12/TASKS.md#task-p12-08) | [EXPORT](gameplay/EXPORT.md) | EXP-08 · CF-P12.08 | PLANNED |
| [L3147](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3147) | [P12.09](phases/P12/TASKS.md#task-p12-09) | [EVENTS](gameplay/EVENTS.md) | QUEST-ROLL-01 · CF-P12.09 | PLANNED |
| [L3148](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3148) | [P12.10](phases/P12/TASKS.md#task-p12-10) | [EVENTS](gameplay/EVENTS.md) | QUEST-ROLL-01 · CF-P12.10 | PLANNED |
| [L3149](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3149) | [P12.11](phases/P12/TASKS.md#task-p12-11) | [SAVE_SYSTEM](architecture/SAVE_SYSTEM.md) | OFF-09 · CMD-01 · CF-P12.11 | PLANNED |
| [L3150](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3150) | [P12.12](phases/P12/TASKS.md#task-p12-12) | [EVENTS](gameplay/EVENTS.md) | QUEST-ROLL-01 · CF-P12.12 | PLANNED |
| [L3151](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3151) | [P12.13](phases/P12/TASKS.md#task-p12-13) | [ONBOARDING](gameplay/ONBOARDING.md) | 11.8 · CF-P12.13 | PLANNED |
| [L3167](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3167) | [P13.01](phases/P13/TASKS.md#task-p13-01) | [ASSET_PIPELINE](design/ASSET_PIPELINE.md) | 11.6 · CF-P13.01 | PLANNED |
| [L3168](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3168) | [P13.02](phases/P13/TASKS.md#task-p13-02) | [ART_DIRECTION](design/ART_DIRECTION.md) | UI-02 · CF-P13.02 | PLANNED |
| [L3169](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3169) | [P13.03](phases/P13/TASKS.md#task-p13-03) | [ART_DIRECTION](design/ART_DIRECTION.md) | LUCK-02 · CF-P13.03 | PLANNED |
| [L3170](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3170) | [P13.04](phases/P13/TASKS.md#task-p13-04) | [ART_DIRECTION](design/ART_DIRECTION.md) | 11.6 · CF-P13.04 | PLANNED |
| [L3171](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3171) | [P13.05](phases/P13/TASKS.md#task-p13-05) | [ANIMATION](design/ANIMATION.md) | VIEW-02 · CF-P13.05 | PLANNED |
| [L3172](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3172) | [P13.06](phases/P13/TASKS.md#task-p13-06) | [SCREEN_SPECIFICATIONS](design/SCREEN_SPECIFICATIONS.md) | UI-08 · CF-P13.06 | PLANNED |
| [L3173](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3173) | [P13.07](phases/P13/TASKS.md#task-p13-07) | [VFX](design/VFX.md) | SIM-01 · CF-P13.07 | PLANNED |
| [L3174](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3174) | [P13.08](phases/P13/TASKS.md#task-p13-08) | [AUDIO](design/AUDIO.md) | AUDIO-01 · CF-P13.08 | PLANNED |
| [L3175](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3175) | [P13.09](phases/P13/TASKS.md#task-p13-09) | [AUDIO](design/AUDIO.md) | 11.13 · CF-P13.09 | PLANNED |
| [L3176](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3176) | [P13.10](phases/P13/TASKS.md#task-p13-10) | [UI_DESIGN_SYSTEM](design/UI_DESIGN_SYSTEM.md) | UI-05 · UI-06 · CF-P13.10 | PLANNED |
| [L3177](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3177) | [P13.11](phases/P13/TASKS.md#task-p13-11) | [UI_DESIGN_SYSTEM](design/UI_DESIGN_SYSTEM.md) | UI-03 · UI-04 · UI-07 · CF-P13.11 | PLANNED |
| [L3178](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3178) | [P13.12](phases/P13/TASKS.md#task-p13-12) | [ANIMATION](design/ANIMATION.md) | UI-07 · CF-P13.12 | PLANNED |
| [L3179](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3179) | [P13.13](phases/P13/TASKS.md#task-p13-13) | [VISUAL_QA](testing/VISUAL_QA.md) | UI-05 · VIEW-01 · CF-P13.13 | PLANNED |
| [L3180](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3180) | [P13.14](phases/P13/TASKS.md#task-p13-14) | [PERFORMANCE](testing/PERFORMANCE.md) | 11.13 · CF-P13.14 | PLANNED |
| [L3194](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3194) | [P14.01](phases/P14/TASKS.md#task-p14-01) | [QUALITY_STANDARDS](rules/QUALITY_STANDARDS.md) | 11.13 · CF-P14.01 | PLANNED |
| [L3195](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3195) | [P14.02](phases/P14/TASKS.md#task-p14-02) | [FIRST_30_MINUTES](economy/FIRST_30_MINUTES.md) | 11.8 · CF-P14.02 | PLANNED |
| [L3196](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3196) | [P14.03](phases/P14/TASKS.md#task-p14-03) | [BALANCE](economy/BALANCE.md) | 11.7 · CF-P14.03 | PLANNED |
| [L3197](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3197) | [P14.04](phases/P14/TASKS.md#task-p14-04) | [ECONOMY_FORMULAS](economy/ECONOMY_FORMULAS.md) | NUM-02 · PROG-01 · CF-P14.04 | PLANNED |
| [L3198](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3198) | [P14.05](phases/P14/TASKS.md#task-p14-05) | [VISUAL_QA](testing/VISUAL_QA.md) | WEB-02 · UI-01 · CF-P14.05 | PLANNED |
| [L3199](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3199) | [P14.06](phases/P14/TASKS.md#task-p14-06) | [PERFORMANCE](testing/PERFORMANCE.md) | VIEW-02 · CF-P14.06 | PLANNED |
| [L3200](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3200) | [P14.07](phases/P14/TASKS.md#task-p14-07) | [PERFORMANCE](testing/PERFORMANCE.md) | OFF-06 · VIEW-02 · CF-P14.07 | PLANNED |
| [L3201](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3201) | [P14.08](phases/P14/TASKS.md#task-p14-08) | [SAVE_SYSTEM](architecture/SAVE_SYSTEM.md) | SAVE-05 · SAVE-06 · CF-P14.08 | PLANNED |
| [L3202](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3202) | [P14.09](phases/P14/TASKS.md#task-p14-09) | [SAVE_SYSTEM](architecture/SAVE_SYSTEM.md) | SAVE-03 · SAVE-08 · VIEW-01 · CF-P14.09 | PLANNED |
| [L3203](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3203) | [P14.10](phases/P14/TASKS.md#task-p14-10) | [TEST_STRATEGY](testing/TEST_STRATEGY.md) | EXP-14 · CF-P14.10 | PLANNED |
| [L3204](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3204) | [P14.11](phases/P14/TASKS.md#task-p14-11) | [PERFORMANCE](testing/PERFORMANCE.md) | WEB-03 · CF-P14.11 | PLANNED |
| [L3205](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3205) | [P14.12](phases/P14/TASKS.md#task-p14-12) | [RELEASE_CHECKLIST](testing/RELEASE_CHECKLIST.md) | 12.4 · CF-P14.12 | PLANNED |
| [L3206](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3206) | [P14.13](phases/P14/TASKS.md#task-p14-13) | [SYSTEM_ARCHITECTURE](architecture/SYSTEM_ARCHITECTURE.md) | WEB-01 · WEB-02 · CF-P14.13 | PLANNED |
| [L3207](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3207) | [P14.14](phases/P14/TASKS.md#task-p14-14) | [SAVE_SYSTEM](architecture/SAVE_SYSTEM.md) | SAVE-10 · CF-P14.14 | PLANNED |
| [L3208](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3208) | [P14.15](phases/P14/TASKS.md#task-p14-15) | [DEFINITION_OF_DONE](rules/DEFINITION_OF_DONE.md) | 11.13 · CF-P14.15 | PLANNED |

## Test và fixture

Đọc thiết lập và kết quả chuẩn bằng liên kết từng ID. Cột dưới cho biết nơi đối chiếu, kể cả test liên quan ở phase khác. P14 rà toàn bộ. Đọc [cách tạo fixture](testing/FIXTURES.md) trước khi chạy.

| ID | Mục | Phase đối chiếu | Phương pháp |
|---|---|---|---|
| [SIM-01](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3278) | 11.3 | P00 · P01 · P02 · P03 · P13 · P14 | So kết quả bắt buộc với thực đo |
| [SIM-02](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3279) | 11.3 | P01 · P05 · P07 · P10 · P14 | So kết quả bắt buộc với thực đo |
| [SIM-03](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3280) | 11.3 | P05 · P08 · P10 · P12 · P14 | So kết quả bắt buộc với thực đo |
| [CMD-01](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3281) | 11.3 | P01 · P03 · P06 · P12 · P14 | So kết quả bắt buộc với thực đo |
| [CMD-02](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3282) | 11.3 | P01 · P02 · P04 · P06 · P08 · P14 | So kết quả bắt buộc với thực đo |
| [NUM-01](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3283) | 11.3 | P01 · P09 · P11 · P14 | So kết quả bắt buộc với thực đo |
| [NUM-02](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3284) | 11.3 | P09 · P11 · P14 | So kết quả bắt buộc với thực đo |
| [NUM-03](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3285) | 11.3 | P09 · P11 · P14 | So kết quả bắt buộc với thực đo |
| [INV-01](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3286) | 11.3 | P01 · P03 · P04 · P06 · P07 · P08 · P09 · P11 · P14 | So kết quả bắt buộc với thực đo |
| [INV-02](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3287) | 11.3 | P04 · P06 · P07 · P08 · P11 · P14 | So kết quả bắt buộc với thực đo |
| [INV-03](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3288) | 11.3 | P04 · P07 · P14 | So kết quả bắt buộc với thực đo |
| [BUILD-01](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3289) | 11.3 | P04 · P07 · P14 | So kết quả bắt buộc với thực đo |
| [BUILD-02](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3290) | 11.3 | P09 · P14 | So kết quả bắt buộc với thực đo |
| [BUILD-03](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3291) | 11.3 | P04 · P07 · P11 · P14 | So kết quả bắt buộc với thực đo |
| [FARM-01](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3292) | 11.3 | P03 · P04 · P06 · P07 · P14 | So kết quả bắt buộc với thực đo |
| [FARM-02](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3293) | 11.3 | P06 · P14 | So kết quả bắt buộc với thực đo |
| [FARM-03](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3294) | 11.3 | P06 · P14 | So kết quả bắt buộc với thực đo |
| [LUCK-01](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3295) | 11.3 | P06 · P11 · P14 | So kết quả bắt buộc với thực đo |
| [LUCK-02](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3296) | 11.3 | P06 · P12 · P13 · P14 | So kết quả bắt buộc với thực đo |
| [SHOP-01](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3297) | 11.3 | P05 · P14 | So kết quả bắt buộc với thực đo |
| [SHOP-02](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3298) | 11.3 | P03 · P04 · P14 | So kết quả bắt buộc với thực đo |
| [SHOP-03](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3299) | 11.3 | P03 · P05 · P09 · P13 · P14 | So kết quả bắt buộc với thực đo |
| [MACH-01](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3300) | 11.3 | P07 · P14 | So kết quả bắt buộc với thực đo |
| [MACH-02](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3301) | 11.3 | P07 · P11 · P14 | So kết quả bắt buộc với thực đo |
| [MACH-03](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3302) | 11.3 | P09 · P14 | So kết quả bắt buộc với thực đo |
| [MEGA-01](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3303) | 11.3 | P05 · P14 | So kết quả bắt buộc với thực đo |
| [MEGA-02](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3304) | 11.3 | P05 · P06 · P14 | So kết quả bắt buộc với thực đo |
| [MEGA-03](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3305) | 11.3 | P05 · P14 | So kết quả bắt buộc với thực đo |
| [PROG-01](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3306) | 11.3 | P09 · P11 · P14 | So kết quả bắt buộc với thực đo |
| [PROG-02](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3307) | 11.3 | P09 · P11 · P14 | So kết quả bắt buộc với thực đo |
| [EXP-01](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3313) | 11.4 | P08 · P14 | So kết quả bắt buộc với thực đo |
| [ALLOC-BLOCK-01](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3314) | 11.4 | P08 · P10 · P14 | So kết quả bắt buộc với thực đo |
| [EXP-02](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3315) | 11.4 | P08 · P14 | So kết quả bắt buộc với thực đo |
| [EXP-03](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3316) | 11.4 | P08 · P14 | So kết quả bắt buộc với thực đo |
| [EXP-04](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3317) | 11.4 | P08 · P14 | So kết quả bắt buộc với thực đo |
| [EXP-05](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3318) | 11.4 | P08 · P14 | So kết quả bắt buộc với thực đo |
| [EXP-06](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3319) | 11.4 | P08 · P09 · P11 · P14 | So kết quả bắt buộc với thực đo |
| [EXP-07](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3320) | 11.4 | P09 · P14 | So kết quả bắt buộc với thực đo |
| [EXP-08](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3321) | 11.4 | P09 · P12 · P14 | So kết quả bắt buộc với thực đo |
| [EXP-09](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3322) | 11.4 | P08 · P14 | So kết quả bắt buộc với thực đo |
| [EXP-10](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3323) | 11.4 | P09 · P14 | So kết quả bắt buộc với thực đo |
| [EXP-11](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3324) | 11.4 | P09 · P14 | So kết quả bắt buộc với thực đo |
| [EXP-12](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3325) | 11.4 | P09 · P14 | So kết quả bắt buộc với thực đo |
| [EXP-13](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3326) | 11.4 | P08 · P09 · P14 | So kết quả bắt buộc với thực đo |
| [EXP-14](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3327) | 11.4 | P09 · P11 · P14 | So kết quả bắt buộc với thực đo |
| [EXP-15](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3328) | 11.4 | P11 · P14 | So kết quả bắt buộc với thực đo |
| [RES-01](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3329) | 11.4 | P08 · P14 | So kết quả bắt buộc với thực đo |
| [RES-02](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3330) | 11.4 | P09 · P14 | So kết quả bắt buộc với thực đo |
| [RES-03](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3331) | 11.4 | P09 · P14 | So kết quả bắt buộc với thực đo |
| [EVENT-CAP-01](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3332) | 11.4 | P12 · P14 | So kết quả bắt buộc với thực đo |
| [NIGHT-01](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3333) | 11.4 | P12 · P14 | So kết quả bắt buộc với thực đo |
| [FEST-01](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3334) | 11.4 | P12 · P14 | So kết quả bắt buộc với thực đo |
| [VIP-OFF-01](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3335) | 11.4 | P12 · P14 | So kết quả bắt buộc với thực đo |
| [QUEST-ROLL-01](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3336) | 11.4 | P12 · P14 | So kết quả bắt buộc với thực đo |
| [OFF-01](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3342) | 11.5 | P10 · P14 | So kết quả bắt buộc với thực đo |
| [OFF-02](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3343) | 11.5 | P10 · P14 | So kết quả bắt buộc với thực đo |
| [OFF-03](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3344) | 11.5 | P10 · P14 | So kết quả bắt buộc với thực đo |
| [OFF-04](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3345) | 11.5 | P10 · P14 | So kết quả bắt buộc với thực đo |
| [OFF-05](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3346) | 11.5 | P07 · P10 · P14 | So kết quả bắt buộc với thực đo |
| [OFF-06](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3347) | 11.5 | P10 · P14 | So kết quả bắt buộc với thực đo |
| [OFF-07](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3348) | 11.5 | P10 · P14 | So kết quả bắt buộc với thực đo |
| [OFF-08](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3349) | 11.5 | P10 · P14 | So kết quả bắt buộc với thực đo |
| [OFF-09](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3350) | 11.5 | P10 · P12 · P14 | So kết quả bắt buộc với thực đo |
| [OFF-10](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3351) | 11.5 | P06 · P10 · P11 · P14 | So kết quả bắt buộc với thực đo |
| [SAVE-01](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3352) | 11.5 | P01 · P14 | So kết quả bắt buộc với thực đo |
| [SAVE-02](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3353) | 11.5 | P01 · P14 | So kết quả bắt buộc với thực đo |
| [SAVE-03](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3354) | 11.5 | P01 · P03 · P08 · P14 | So kết quả bắt buộc với thực đo |
| [SAVE-04](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3355) | 11.5 | P01 · P14 | So kết quả bắt buộc với thực đo |
| [SAVE-05](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3356) | 11.5 | P01 · P14 | So kết quả bắt buộc với thực đo |
| [SAVE-06](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3357) | 11.5 | P04 · P11 · P14 | So kết quả bắt buộc với thực đo |
| [SAVE-07](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3358) | 11.5 | P01 · P14 | So kết quả bắt buộc với thực đo |
| [SAVE-08](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3359) | 11.5 | P01 · P14 | So kết quả bắt buộc với thực đo |
| [SAVE-09](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3360) | 11.5 | P01 · P14 | So kết quả bắt buộc với thực đo |
| [SAVE-10](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3361) | 11.5 | P14 | So kết quả bắt buộc với thực đo |
| [WEB-01](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3424) | 11.9 | P00 · P03 · P14 | So kết quả bắt buộc với thực đo |
| [WEB-02](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3425) | 11.9 | P01 · P03 · P14 | So kết quả bắt buộc với thực đo |
| [WEB-03](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3426) | 11.9 | P01 · P10 · P14 | So kết quả bắt buộc với thực đo |
| [WEB-04](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3427) | 11.9 | P01 · P14 | So kết quả bắt buộc với thực đo |
| [UI-01](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3428) | 11.9 | P02 · P14 | So kết quả bắt buộc với thực đo |
| [UI-02](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3429) | 11.9 | P02 · P06 · P11 · P13 · P14 | So kết quả bắt buộc với thực đo |
| [UI-03](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3430) | 11.9 | P02 · P13 · P14 | So kết quả bắt buộc với thực đo |
| [UI-04](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3431) | 11.9 | P02 · P13 · P14 | So kết quả bắt buộc với thực đo |
| [UI-05](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3432) | 11.9 | P11 · P13 · P14 | So kết quả bắt buộc với thực đo |
| [UI-06](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3433) | 11.9 | P02 · P13 · P14 | So kết quả bắt buộc với thực đo |
| [UI-07](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3434) | 11.9 | P03 · P05 · P10 · P13 · P14 | So kết quả bắt buộc với thực đo |
| [UI-08](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3435) | 11.9 | P04 · P05 · P07 · P09 · P11 · P13 · P14 | So kết quả bắt buộc với thực đo |
| [AUDIO-01](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3436) | 11.9 | P13 · P14 | So kết quả bắt buộc với thực đo |
| [VIEW-01](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3437) | 11.9 | P02 · P13 · P14 | So kết quả bắt buộc với thực đo |
| [VIEW-02](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3438) | 11.9 | P11 · P13 · P14 | So kết quả bắt buộc với thực đo |
| [NUM_BIGINT_01](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L984) | 4.14 | P01 · P09 · P14 | Dựng lại, so bất biến và dấu vết |
| [TIME_OFFLINE_01](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L985) | 4.14 | P10 · P14 | Dựng lại, so bất biến và dấu vết |
| [TIME_OFFLINE_02](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L986) | 4.14 | P10 · P14 | Dựng lại, so bất biến và dấu vết |
| [TIME_BUFF_01](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L987) | 4.14 | P10 · P14 | Dựng lại, so bất biến và dấu vết |
| [RNG_REPLAY_01](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L988) | 4.14 | P01 · P06 · P10 · P14 | Dựng lại, so bất biến và dấu vết |
| [ALLOC_01](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L989) | 4.14 | P08 · P14 | Dựng lại, so bất biến và dấu vết |
| [ALLOC_02](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L990) | 4.14 | P08 · P14 | Dựng lại, so bất biến và dấu vết |
| [MACHINE_01](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L991) | 4.14 | P07 · P14 | Dựng lại, so bất biến và dấu vết |
| [ORDER_01](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L992) | 4.14 | P08 · P14 | Dựng lại, so bất biến và dấu vết |
| [ORDER_COOLDOWN_01](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L993) | 4.14 | P09 · P10 · P14 | Dựng lại, so bất biến và dấu vết |
| [SAVE_EPOCH_01](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L994) | 4.14 | P01 · P14 | Dựng lại, so bất biến và dấu vết |
| [SAVE_IMPORT_01](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L995) | 4.14 | P01 · P14 | Dựng lại, so bất biến và dấu vết |
| [OFF_LONG_01](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L996) | 4.14 | P10 · P14 | Dựng lại, so bất biến và dấu vết |
| [OFF_COMPARE_01](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L997) | 4.14 | P10 · P14 | Dựng lại, so bất biến và dấu vết |
| [CLOCK_01](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L998) | 4.14 | P10 · P12 · P14 | Dựng lại, so bất biến và dấu vết |
| [F00_NEW](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3257) | 11.2 | P01 · P02 · P03 · P08 · P13 · P14 | Dựng lại, so bất biến và dấu vết |
| [F01_EARLY_STORE](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3258) | 11.2 | P03 · P04 · P06 · P07 · P13 · P14 | Dựng lại, so bất biến và dấu vết |
| [F02_RUSH_READY](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3259) | 11.2 | P05 · P13 · P14 | Dựng lại, so bất biến và dấu vết |
| [F03_MEGA_PENDING](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3260) | 11.2 | P05 · P13 · P14 | Dựng lại, so bất biến và dấu vết |
| [F04_FIRST_EXPORT](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3261) | 11.2 | P08 · P14 | Dựng lại, so bất biến và dấu vết |
| [F10_MIDGAME](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3262) | 11.2 | P09 · P13 · P14 | Dựng lại, so bất biến và dấu vết |
| [F20_FULL_FARM](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3263) | 11.2 | P11 · P12 · P13 · P14 | Dựng lại, so bất biến và dấu vết |
| [F21_HUGE_NUMBERS](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3264) | 11.2 | P01 · P09 · P11 · P14 | Dựng lại, so bất biến và dấu vết |
| [F22_PROTECTED_PILES](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3265) | 11.2 | P06 · P07 · P11 · P14 | Dựng lại, so bất biến và dấu vết |
| [F30_OFFLINE_CONTINUOUS](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3266) | 11.2 | P10 · P14 | Dựng lại, so bất biến và dấu vết |
| [F31_OFFLINE_BLOCKED](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3267) | 11.2 | P10 · P14 | Dựng lại, so bất biến và dấu vết |
| [F32_CALENDAR_BOUNDARY](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3268) | 11.2 | P10 · P12 · P14 | Dựng lại, so bất biến và dấu vết |
| [F40_SAVE_VERSIONS](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3269) | 11.2 | P01 · P04 · P11 · P14 | Dựng lại, so bất biến và dấu vết |
| [F41_SAVE_FAULTS](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3270) | 11.2 | P01 · P03 · P08 · P10 · P14 | Dựng lại, so bất biến và dấu vết |
