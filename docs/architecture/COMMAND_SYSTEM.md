# Hệ thống lệnh, truy vấn và phản hồi

Dùng cho P01.05, mọi nút hoặc automation thay đổi kinh tế và mọi selector. Đọc [API và domain event](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-2.6), [payload cùng điều kiện từng lệnh](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-2.7), [bảng lỗi và chế độ chuyển một phần](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-2.8), [quy trình commit](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-3.1) và [thông báo tiếng Anh](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-8.19).

## Gửi ý định qua một đường duy nhất

- `query` trả DTO chỉ đọc, `revision` đã commit và `viewSequence` của dữ liệu đang hiển thị. `subscribe` trả hàm hủy đăng ký. Đóng panel phải bỏ listener. Tooltip, mở lại panel và dự báo không được tiêu RNG, claim quà hay đổi tỷ lệ. ETA có thể là `known`, `blocked` hoặc `insufficient_history`.
- `dispatch` nhận `commandId`, `expectedRevision` dạng chuỗi thập phân, `type`, target và quote khi cần, payload theo union. Parse ngay tại biên. UI gửi số lượng và ID cần thiết. Clock do adapter cấp, engine tra giá, reward và unlock. Retry cùng ý định dùng lại ID. Khi đã đổi lựa chọn và xác nhận lại thì đó là ý định mới.
- Host xử lý nối tiếp. Tự động hóa dùng cùng kiểm tra và luật của lệnh tương ứng. Giữ ưu tiên của thao tác tự động trong [scheduler](SIMULATION.md), tránh đẩy toàn bộ tác vụ tự động sang ưu tiên lệnh tay hoặc buộc ghi IndexedDB cho từng món.
- Nếu loại thao tác chưa có payload chi tiết như `BuyTruckOffer`, `FeedAnimal`, `SetReservePolicy`, `ChooseVIPOffer` hay `DepositOrder`, khai báo union, quyền, lỗi và fixture trước khi nối nút. Xem [chuyển chủ động từ hàng free](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-3.7). Không mở API sửa state tổng quát.

## Một lần dispatch hợp lệ

1. Parse payload và kiểm quyền ghi. Tra receipt đã commit theo `commandId` trước khi thực hiện lại. Trả receipt cũ với `replayed=true` nếu có.
2. Gọi `advanceTo` tới thời điểm lệnh bằng clock đã chuẩn hóa. Xử lý biến cố cùng mốc theo [§3.2](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-3.2) trước lệnh tay. Đọc lại đúng target, cycle, quyền, tiền, hàng khả dụng, chỗ trống và quote.
3. Dùng `expectedRevision` để nhận diện view cũ. Nếu chỉ xảy ra một lượt bán khác và cycle vẫn đúng thì Harvest có thể tiếp tục. Nếu giá hoặc lựa chọn đã đổi, trả `STALE_STATE`, cập nhật preview và yêu cầu xác nhận lại. CAS ghi dựa vào `baseCommittedRevision` của host và owner/epoch.
4. Dựng draft chứa delta, flags, state mới, RNG và sự kiện. Kiểm bất biến phần thay đổi và toàn state trong dev/fixture. Mua, claim, giao và nâng cấp phải trọn vẹn. Chỉ khi có chế độ `up_to` rõ ràng mới chuyển tối đa `min(requested, free, capacity)`.
5. Với giao dịch quan trọng, ghi snapshot, receipt, mốc mô phỏng và revision cùng nhau theo [hợp đồng ghi](SAVE_SYSTEM.md). Chờ `transaction.complete` rồi phát `CommandReceipt` có `receiptId`, `appliedAtUtc`, `revision`, `durability=committed` và events. Nếu thất bại, hủy draft lệnh và giữ đường phục hồi.
6. Mỗi event mang `eventId`, `sourceOperationId`, `occurredAtUtc` và payload đúng kiểu. Tutorial đọc domain event hoặc counter bền vững. View có thể ánh xạ `RetailSaleRecorded` sang phản hồi `RetailSale` từ cùng giao dịch [§6.6](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-6.6). Không ghi hai lần hay phát pháo, âm thanh và thưởng khi replay.

## Kiểm nhanh một handler

| Tình huống dựng | Kết quả cần kiểm ngoài UI | Lỗi hoặc bước tiếp |
|---|---|---|
| `Plant` tới ruộng đã có vụ, `Harvest` lặp sau khi Harvester thu | Chỉ một cycle, một yield, một bộ draw và một lượt mastery | Trả lại receipt hoặc `ALREADY_APPLIED` cho vụ đã thu. Chưa chín thì `NOT_READY` |
| Hai panel `StockShelf` cùng lấy hết một SKU | Một lượt chuyển đúng lượng, không tăng tiền. Panel sau không trừ phần thiếu | `NOT_ENOUGH_ITEMS` khi hết free, `CAPACITY_FULL` khi kệ hết chỗ |
| `UpgradeBuilding` và lệnh mua khác cùng dựa trên số dư chỉ đủ một lần | Tính lại quyền chi, chỉ giao dịch còn hợp lệ được commit | `NOT_ENOUGH_MONEY` với phần thiếu hoặc `STALE_STATE` nếu quote đổi |
| `DispatchOrder` khi xe bận, sau đó hủy sát lúc auto dispatch | Lúc bận giữ Ready. Sau tranh chấp chỉ có một trạng thái cuối, tiền và RP hoặc hàng hoàn | `TRANSPORT_BUSY` kèm thời gian chờ rồi hiển thị kết quả thực |
| Tab B lấy quyền khi A đang gửi lệnh | Draft A không ghi đè hoặc phát thành công | `READ_ONLY_TAB`, đọc snapshot mới. Lỗi lưu khác đưa về `SAVE_FAILED` và đường cứu dữ liệu |

Ghi lỗi theo `CommandFailure` gồm ID, code, current revision và chi tiết an toàn. Bằng chứng tối thiểu là đầu vào hợp lệ, đầu vào bị từ chối, trạng thái trước/sau, kết quả retry sau reload và thay đổi trên giao diện khi có. So với [CMD-01, CMD-02](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.3), [FARM-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.3), [EXP-04..11](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.4) và [SAVE-01..03](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.5). Khi so lệnh thất bại phải loại riêng phần thay đổi hợp lệ do thời gian tiến tới mốc lệnh.

## V3 · Lệnh nhiều map và expansion

Các handler nhận entity/plot/bay IDs đầy đủ; không dùng activeMapId ngầm để tìm target. `Plant`, `Harvest`, `FeedAnimal`, `StockShelf`, `SetMachineRecipe`, reserve, allocation và research dùng cùng đường khi gọi từ global overview. Mở quyền remote không cấp một công cụ chưa sở hữu. Walk-to là input behavior trước dispatch; renderer/camera không được tham gia điều kiện quyết định kinh tế của cùng command log.

| API | Dữ liệu người gọi | Engine kiểm và kết quả |
|---|---|---|
| Query `PreviewExpansion` | expansionId | quoteId, revision tại lúc đọc, layoutRevision, balanceVersion, gate, fee, placement và benefit diff; không giữ tiền/đổi state |
| `ExpandBusiness` | commandId, expansionId, quoteId, expectedRevision, expectedLayoutRevision, expectedBalanceVersion | Advance/revalidate, deterministic draft, CAS commit kèm backup/marker/report; chi tiết ở MAP_MIGRATION |
| `PurchasePlot` | plotId có map namespace | Đúng stage, eligible, chưaowned, adjacency theo graph parcels v2, giá theo region/owned count |
| `PlaceBuilding` / `PlaceStoredBuilding` | entity/type và destination plot hoặc service bay | Crop/pen theo map kind; machine/warehouse/store đúng service bay; ID và capacity hợp lệ |
| `MoveBuilding` | entityId, destination | Cùng map/kind cho move thường; cross-map relocation chỉ qua explicit expansion plan, không đường bỏ gate |
| View intent `switchTo` | mapId, optional focusTarget | Query map đã mở; thay scene/settings; không dispatch economic transaction |

Bổ sung `MAP_NOT_UNLOCKED`, `INVALID_MAP_KIND`, `MIGRATION_CAPACITY` bên cạnh stale/ownership/save errors. Error có requirement/capacity thiếu từ query, không tự bán công trình để retry. Hai confirm cùng expansionId phải hội tụ một kết quả dù dùng commandIDs khác nhau. UI disable double-click vẫn cần idempotency durable trong engine.

Trước khi gửi confirm, UI đọc revision tổng mới nhất và đặt vào `expectedRevision`; không giữ revision cũ của lần mở preview làm điều kiện phải khớp tuyệt đối. Quote ràng buộc expansion, stage, layout/ownership, balance version, fee và placement đã xem qua `quoteId`, `expectedLayoutRevision`, `expectedBalanceVersion`. Một retail sale bình thường có thể tăng revision/ví/revenue nhưng không làm quote hết hiệu lực. Host vẫn revalidate gate và số dư sau `advanceTo`; nếu chỉ revision tổng đổi vì thu nhập thì dùng state mới, không bắt người chơi xác nhận cùng preview mãi. Layout hoặc giá/version đổi cần quote mới và xác nhận lại. CAS của persistence so với `baseCommittedRevision` mới nhất của host và writer epoch, không dùng revision preview thay cho CAS.

Một receipt expansion chỉ phát `BusinessExpanded` sau complete. Grand Opening chỉ ghi entitlement bền vững `grant.grand_opening_rush` cùng operationId; không tạo `Announced`/`Running`, start/end time hay lịch tự chạy trong expansion transaction. Khi có hàng bán hợp lệ trong kệ/kho và không có Rush đang Announced/Running, UI đề nghị dùng entitlement; một command Rush riêng revalidate rồi tiêu entitlement và tạo lịch 30 giây warning/60 giây Running atomic. Thiếu hàng hoặc có Rush xung đột giữ entitlement để dùng sau; đổi map, reload, skip hay replay celebration không tự dùng/cấp lại. Tutorial Rush giữ entitlement riêng. Notification của pending command resolve location của entity tại lúc hiển thị; đổi scene không hủy kết quả đã commit. Ca MIG-01..18 và LOG-01..04 là đối chứng bổ sung.

## OpenSeedChest · P04.07

Follow [operation, recovery and reveal ordering](../gameplay/SEED_CHESTS.md). A ten-open command has one debit and ten linked roll records. Reject retired direct purchases and attempts to spend through Plant or Planter. Deduplicate beyond the general receipt ring.
