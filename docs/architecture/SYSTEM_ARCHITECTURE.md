# Kiến trúc My Farm Market web 2D

Từ bó cà rốt đầu tiên tới farm 36 ô, người chơi cần lần ra được hàng đang ở đâu và vì sao ví thay đổi. Một `SimulationHost` sở hữu `GameState` của một hồ sơ. Bản web có một farm góc nhìn từ trên xuống, tiến triển lâu dài, không rebirth. Mọi thiết bị dùng cùng luật và schema. Đọc [quyết định chuyển thể và phạm vi 1.0](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L99-L166) trước khi dùng ý tưởng trong GDD.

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

- **P00.01–P00.02** kiểm tra lại HEAD, diff, Pages và workflow. Ở mốc `6b329ef`, `index.html` dùng Canvas 512 × 328, ví 1.250, vòng vẽ cập nhật tuổi cây và click cây chín cộng tiền trực tiếp. Giữ bố cục, màu và cảm giác làm tham khảo. Trạng thái farm mới lấy theo [§5.2](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1030-L1046). Trước khi thay entry, giữ cách xem lại demo gốc.
- **P00.03–P00.12** chốt TypeScript với `strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, Vite, npm và lockfile. Pin Node LTS tương thích, phiên bản npm và các dependency thực tế trong repo và CI. PixiJS 8 ưu tiên WebGL, UI bằng HTML/CSS. Sau `new Application()` phải chờ `app.init(...)` thành công mới gắn canvas. Kiểm API của phiên bản đã pin. Xem [stack và base](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L194-L214).
- Dùng hai entry với base `/My-Farm-Market/`. Root giữ demo đến khi vòng bán và lưu ở P03 đạt. Mở bản mới ở `/My-Farm-Market/preview/` với database tách khỏi `my-farm-market`. Phục vụ artifact `dist` tĩnh, một cơ chế publish. P00 chưa thêm service worker. Kiểm `WEB-01` cho cả hai entry và mọi tài nguyên đang dùng. [Chi tiết P00](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2749-L2779).
- **P03.12–P03.13** thử reload lúc hàng ở kho, trên kệ, sau lần bán đầu và sau gieo lại. Khi đủ bằng chứng mới chuyển bản mới ra root, giữ demo ở đường tham khảo và phương án quay lại. **P14.08–P14.14** kiểm cả khả năng đọc save của artifact rollback. Deploy cần run thành công và build ID thật tại URL đích. [P03](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2851-L2877) · [P14](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3194-L3214).

## Mở farm và xử lý gián đoạn

Theo [máy trạng thái §2.3](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L257-L280), dựng shell HTML có tiến độ trước khi đọc hồ sơ. Ở P00 chỉ hiện build và các trạng thái thực sự có thể xảy ra. Nối lưu ở P01, thế giới ở P02 và tính bù đầy đủ ở P10. Khi đã tích hợp, lần theo luồng sau.

1. Phát hiện WebGL, IndexedDB và Worker. `OpeningStorage` đọc hồ sơ và quyền ghi. Tab phụ chỉ được xem và xuất bản hợp lệ. Nếu storage bị chặn, báo tình trạng và chỉ mở phiên tạm khi người chơi chọn.
2. `ValidatingSave` so schema và catalog. `MigratingSave` làm việc trên bản sao có backup. Nếu tham chiếu mất, dừng ở `RecoveryRequired`, cho chọn bản hợp lệ hoặc nhập file. Không tự tạo farm thay thế.
3. `CatchingUp` chốt đích, chạy với pack tương thích save. Có thể tải atlas/font/audio song song. Chờ commit rồi mới chuyển `LoadingWorld` và dựng thế giới từ snapshot. Mất quyền ghi thì bỏ draft, đọc bản của chủ mới.
4. `Ready` cho phép thao tác kinh tế khi có quyền và không còn tác vụ phục hồi. Hiện lỗi lưu trước, sau đó là lựa chọn bắt buộc, báo cáo quay lại, mục tiêu hướng dẫn và thông báo thường theo [§8.6](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2142-L2166). Khi `SaveBlocked`, giữ đường xuất dữ liệu và thử ghi lại, chặn chi hoặc nhận thưởng cho tới khi xử lý xong.
5. Lỗi tải asset cho thử lại. WebGL không khả dụng thì đưa hướng dẫn và nút tải save, mất context thì phục hồi view từ host hiện tại. Thử `VIEW-01` bằng cách mất context giữa phiên, đối chiếu save ID, vụ và ví sau khi dựng lại. Không chạy lại `NewGame` khi chỉ thay canvas.

## Bằng chứng tích hợp

Chọn cùng seed và chuỗi lệnh. Chạy headless ở P01, qua bản đồ ở P03 và qua lifecycle ở P10. Lưu chuỗi ID lệnh, receipt, chênh lệch từng vị trí, dòng tiền và mốc thời gian. Cùng khoảng và mode phải cho cùng kinh tế khi tắt renderer, đổi FPS hay bỏ hoạt cảnh. Đối chiếu [SIM-01, SIM-02 và SHOP-03](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3274-L3299) cùng [WEB-01..04 và VIEW-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3420-L3438). Trường hợp trình duyệt chưa có, ghi chưa kiểm.
