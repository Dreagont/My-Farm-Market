# Hệ thống lệnh, truy vấn và phản hồi

Dùng cho P01.05, mọi nút hoặc automation thay đổi kinh tế và mọi selector. Đọc [API và domain event](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L395-L438), [payload cùng điều kiện từng lệnh](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L440-L470), [bảng lỗi và chế độ chuyển một phần](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L472-L491), [quy trình commit](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L497-L511) và [thông báo tiếng Việt](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2352-L2371).

## Gửi ý định qua một đường duy nhất

- `query` trả DTO chỉ đọc, `revision` đã commit và `viewSequence` của dữ liệu đang hiển thị. `subscribe` trả hàm hủy đăng ký. Đóng panel phải bỏ listener. Tooltip, mở lại panel và dự báo không được tiêu RNG, claim quà hay đổi tỷ lệ. ETA có thể là `known`, `blocked` hoặc `insufficient_history`.
- `dispatch` nhận `commandId`, `expectedRevision` dạng chuỗi thập phân, `type`, target và quote khi cần, payload theo union. Parse ngay tại biên. UI gửi số lượng và ID cần thiết. Clock do adapter cấp, engine tra giá, reward và unlock. Retry cùng ý định dùng lại ID. Khi đã đổi lựa chọn và xác nhận lại thì đó là ý định mới.
- Host xử lý nối tiếp. Tự động hóa dùng cùng kiểm tra và luật của lệnh tương ứng. Giữ ưu tiên của thao tác tự động trong [scheduler](SIMULATION.md), tránh đẩy toàn bộ tác vụ tự động sang ưu tiên lệnh tay hoặc buộc ghi IndexedDB cho từng món.
- Nếu loại thao tác chưa có payload chi tiết như `BuySeed`, `BuyTruckOffer`, `FeedAnimal`, `SetReservePolicy`, `ChooseVIPOffer` hay `DepositOrder`, khai báo union, quyền, lỗi và fixture trước khi nối nút. Xem [chuyển chủ động từ hàng free](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L644-L646). Không mở API sửa state tổng quát.

## Một lần dispatch hợp lệ

1. Parse payload và kiểm quyền ghi. Tra receipt đã commit theo `commandId` trước khi thực hiện lại. Trả receipt cũ với `replayed=true` nếu có.
2. Gọi `advanceTo` tới thời điểm lệnh bằng clock đã chuẩn hóa. Xử lý biến cố cùng mốc theo [§3.2](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L513-L533) trước lệnh tay. Đọc lại đúng target, cycle, quyền, tiền, hàng khả dụng, chỗ trống và quote.
3. Dùng `expectedRevision` để nhận diện view cũ. Nếu chỉ xảy ra một lượt bán khác và cycle vẫn đúng thì Harvest có thể tiếp tục. Nếu giá hoặc lựa chọn đã đổi, trả `STALE_STATE`, cập nhật preview và yêu cầu xác nhận lại. CAS ghi dựa vào `baseCommittedRevision` của host và owner/epoch.
4. Dựng draft chứa delta, flags, state mới, RNG và sự kiện. Kiểm bất biến phần thay đổi và toàn state trong dev/fixture. Mua, claim, giao và nâng cấp phải trọn vẹn. Chỉ khi có chế độ `up_to` rõ ràng mới chuyển tối đa `min(requested, free, capacity)`.
5. Với giao dịch quan trọng, ghi snapshot, receipt, mốc mô phỏng và revision cùng nhau theo [hợp đồng ghi](SAVE_SYSTEM.md). Chờ `transaction.complete` rồi phát `CommandReceipt` có `receiptId`, `appliedAtUtc`, `revision`, `durability=committed` và events. Nếu thất bại, hủy draft lệnh và giữ đường phục hồi.
6. Mỗi event mang `eventId`, `sourceOperationId`, `occurredAtUtc` và payload đúng kiểu. Tutorial đọc domain event hoặc counter bền vững. View có thể ánh xạ `RetailSaleRecorded` sang phản hồi `RetailSale` từ cùng giao dịch [§6.6](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1419-L1434). Không ghi hai lần hay phát pháo, âm thanh và thưởng khi replay.

## Kiểm nhanh một handler

| Tình huống dựng | Kết quả cần kiểm ngoài UI | Lỗi hoặc bước tiếp |
|---|---|---|
| `Plant` tới ruộng đã có vụ, `Harvest` lặp sau khi Harvester thu | Chỉ một cycle, một yield, một bộ draw và một lượt mastery | Trả lại receipt hoặc `ALREADY_APPLIED` cho vụ đã thu. Chưa chín thì `NOT_READY` |
| Hai panel `StockShelf` cùng lấy hết một SKU | Một lượt chuyển đúng lượng, không tăng tiền. Panel sau không trừ phần thiếu | `NOT_ENOUGH_ITEMS` khi hết free, `CAPACITY_FULL` khi kệ hết chỗ |
| `UpgradeBuilding` và lệnh mua khác cùng dựa trên số dư chỉ đủ một lần | Tính lại quyền chi, chỉ giao dịch còn hợp lệ được commit | `NOT_ENOUGH_MONEY` với phần thiếu hoặc `STALE_STATE` nếu quote đổi |
| `DispatchOrder` khi xe bận, sau đó hủy sát lúc auto dispatch | Lúc bận giữ Ready. Sau tranh chấp chỉ có một trạng thái cuối, tiền và RP hoặc hàng hoàn | `TRANSPORT_BUSY` kèm thời gian chờ rồi hiển thị kết quả thực |
| Tab B lấy quyền khi A đang gửi lệnh | Draft A không ghi đè hoặc phát thành công | `READ_ONLY_TAB`, đọc snapshot mới. Lỗi lưu khác đưa về `SAVE_FAILED` và đường cứu dữ liệu |

Ghi lỗi theo `CommandFailure` gồm ID, code, current revision và chi tiết an toàn. Bằng chứng tối thiểu là đầu vào hợp lệ, đầu vào bị từ chối, trạng thái trước/sau, kết quả retry sau reload và thay đổi trên giao diện khi có. So với [CMD-01, CMD-02](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3281-L3282), [FARM-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3292-L3292), [EXP-04..11](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3317-L3324) và [SAVE-01..03](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3352-L3354). Khi so lệnh thất bại phải loại riêng phần thay đổi hợp lệ do thời gian tiến tới mốc lệnh.
