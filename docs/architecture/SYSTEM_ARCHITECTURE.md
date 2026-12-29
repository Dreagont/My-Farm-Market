# Kiến trúc My Farm Market web 2 D

Từ sạp rau và một ô sản xuất tới doanh nghiệp ba map, người chơi cần lần ra được hàng đang ở đâu và vì sao ví thay đổi. Một `SimulationHost` sở hữu `GameState` của một hồ sơ. V3 phát triển Family Farm 12 ô dùng chung → Mixed Farm 36 ô dùng chung + Supermarket → Crop Farm 36 ô + Animal Farm 36 ô + Supermarket. Tiến triển lâu dài, không rebirth. Mọi thiết bị dùng cùng luật và schema. Đọc [quyết định chuyển thể và phạm vi 1.0](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-1) trước khi dùng ý tưởng trong GDD.

## Điểm vào theo công việc

| Khi thay đổi | Nơi ra quyết định | Đọc tiếp |
|---|---|---|
| Bản build, luồng khởi động, adapter | `src/app/bootstrap.ts` lắp các tầng, cấp clock và storage | [Ranh giới module](MODULE_BOUNDARIES.md) |
| Sản lượng, tiền, vị trí hàng, cấp | Nội dung có phiên bản và trạng thái mô phỏng | [Hợp đồng dữ liệu](DATA_CONTRACTS.md) |
| Nút mua, thu hoạch, tự động hóa, trả lỗi | Lệnh đã định kiểu và bộ xử lý chung | [Hệ thống lệnh](COMMAND_SYSTEM.md) |
| Thời điểm, ưu tiên, xử lý ngẫu nhiên, bán hàng | `advanceTo` và quy tắc theo sự kiện | [Mô phỏng](SIMULATION.md) |
| Ghi, chuyển tab, chuyển phiên bản, khôi phục | Adapter IndexedDB cùng origin, một tab ghi | [Lưu và phục hồi](SAVE_SYSTEM.md) |
| Rời và quay lại, mô phỏng dài, báo cáo | Cùng engine, một worker tính bù ở P10, luồng chính ghi | [Offline](OFFLINE_SYSTEM.md) |

Các trang này hướng dẫn thi công và kiểm tra. Chữ ký, bảng đầy đủ và giới hạn nằm ở các đoạn nguồn được liên kết. Khi tên file thực tế khác tên đích, ghi ánh xạ vào quyết định dự án, mở rộng module đang có.

## Từ demo tới bản chơi

- **P00.01–P00.02** kiểm tra lại HEAD, diff, Pages và workflow. Ở mốc `6b329ef`, `index.html` dùng Canvas 512 × 328, ví 1.250, vòng vẽ cập nhật tuổi cây và click cây chín cộng tiền trực tiếp. Giữ demo như mốc lịch sử; art chính thức theo hai reference được duyệt và ART_DIRECTION V3. Trạng thái farm mới lấy theo [§5.2](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-5.2). Trước khi thay entry, giữ cách xem lại demo gốc.
- **P00.03–P00.12** chốt TypeScript với `strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, Vite, npm và lockfile. Pin Node LTS tương thích, phiên bản npm và các dependency thực tế trong repo và CI. PixiJS 8 ưu tiên WebGL, UI bằng HTML/CSS. Sau `new Application()` phải chờ `app.init(...)` thành công mới gắn canvas. Kiểm API của phiên bản đã pin. Xem [stack và base](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-2.1).
- Dùng hai entry với base `/My-Farm-Market/`. Root giữ demo đến khi vòng bán và lưu ở P03 đạt. Mở bản mới ở `/My-Farm-Market/preview/` với database tách khỏi `my-farm-market`. Phục vụ artifact `dist` tĩnh, một cơ chế publish. P00 chưa thêm service worker. Kiểm `WEB-01` cho cả hai entry và mọi tài nguyên đang dùng. [Chi tiết P00](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-10).
- **P03.12–P03.13** thử reload lúc hàng ở kho, trên kệ, sau lần bán đầu và sau gieo lại. Khi đủ bằng chứng mới chuyển bản mới ra root, giữ demo ở đường tham khảo và phương án quay lại. **P14.08–P14.14** kiểm cả khả năng đọc save của artifact rollback. Deploy cần run thành công và build ID thật tại URL đích. [P03](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-10) · [P14](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-10).

## Mở farm và xử lý gián đoạn

Theo [máy trạng thái §2.3](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-2.3), dựng shell HTML có tiến độ trước khi đọc hồ sơ. Ở P00 chỉ hiện build và các trạng thái thực sự có thể xảy ra. Nối lưu ở P01, thế giới ở P02 và tính bù đầy đủ ở P10. Khi đã tích hợp, lần theo luồng sau.

1. Phát hiện WebGL, IndexedDB và Worker. `OpeningStorage` đọc hồ sơ và quyền ghi. Tab phụ chỉ được xem và xuất bản hợp lệ. Nếu storage bị chặn, báo tình trạng và chỉ mở phiên tạm khi người chơi chọn.
2. `ValidatingSave` so schema và catalog. `MigratingSave` làm việc trên bản sao có backup. Nếu tham chiếu mất, dừng ở `RecoveryRequired`, cho chọn bản hợp lệ hoặc nhập file. Không tự tạo farm thay thế.
3. `CatchingUp` chốt đích, chạy với pack tương thích save. Có thể tải atlas/font/audio song song. Chờ commit rồi mới chuyển `LoadingWorld`, resolve lastActiveMapId trong các map đã mở và dựng một scene từ snapshot; preference thiếu dùng farm_home. Mất quyền ghi thì bỏ draft, đọc bản của chủ mới.
4. `Ready` cho phép thao tác kinh tế khi có quyền và không còn tác vụ phục hồi. Hiện lỗi lưu trước, sau đó là lựa chọn bắt buộc, báo cáo quay lại, mục tiêu hướng dẫn và thông báo thường theo [§8.6](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-8.6). Khi `SaveBlocked`, giữ đường xuất dữ liệu và thử ghi lại, chặn chi hoặc nhận thưởng cho tới khi xử lý xong.
5. Lỗi tải asset cho thử lại. WebGL không khả dụng thì đưa hướng dẫn và nút tải save, mất context thì phục hồi view từ host hiện tại. Thử `VIEW-01` bằng cách mất context giữa phiên, đối chiếu save ID, vụ và ví sau khi dựng lại. Không chạy lại `NewGame` khi chỉ thay canvas.

## Bằng chứng tích hợp

Chọn cùng seed và chuỗi lệnh. Chạy headless ở P01, qua bản đồ ở P03 và qua lifecycle ở P10. Lưu chuỗi ID lệnh, receipt, chênh lệch từng vị trí, dòng tiền và mốc thời gian. Cùng khoảng và mode phải cho cùng kinh tế khi tắt renderer, đổi FPS hay bỏ hoạt cảnh. Đối chiếu [SIM-01, SIM-02 và SHOP-03](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.3) cùng [WEB-01..04 và VIEW-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.9). Trường hợp trình duyệt chưa có, ghi chưa kiểm.

## V3 · Thế giới mở theo doanh nghiệp

[Multi-map Architecture](MULTI_MAP_ARCHITECTURE.md) là hợp đồng state/lifecycle nhiều map; [Map Migration](MAP_MIGRATION.md) là hợp đồng expansion; [Shared Economy](SHARED_ECONOMY.md) giữ một ledger. Các nhánh này mở rộng nền §§2–4, không tạo engine thứ hai.

- State tương thích nhiều map được xây từ P01, trước Family Farm. P15 dựng asset/render foundation, P16 xác minh Visual Vertical Slice trước nội dung hàng loạt. P17 nối Grand Opening; P18 nối Great Ranch; P10 tính bù toàn doanh nghiệp.
- `farm_home` giữ ID và tọa độ production qua family→mixed→crop. Stage 2 tạo `market`; Stage 3 tạo `ranch`. Chỉ scene active chạy animation/lighting/audio, mọi source unlocked vẫn chạy kinh tế.
- `activeMapId` và per-map camera thuộc settings/view. Không lấy nó làm điều kiện `advanceTo`, bán hàng, clock mode hoặc xuất khẩu. `switchTo` không phải một gameplay mutation.
- Store, processors và kho nằm ở service bays; production plots chỉ crop/pens. Tới Stage 3 có 36 ô crop và 36 ô animal; footprint supermarket riêng. Không cộng service bays vào 72.
- Mất context, bundle lỗi hoặc scene dispose chỉ ảnh hưởng view. Host/ownership/save còn nguyên; restore scene từ latest state, không gọi NewGame.

Bằng chứng tích hợp V3 phải có MAP-01..10, SIM-MAP-01..09 và hai migration thành công cùng fault cases, theo [test catalog](../testing/V3_TEST_CASES.md). Trong đợt revision này chỉ đặc tả được cập nhật; demo Canvas không chứng minh production simulation đã tồn tại.
