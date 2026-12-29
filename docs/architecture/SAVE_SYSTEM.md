# Lưu, khôi phục và giữ tương thích

P01.07–P01.14 dựng nền. P03.12, P08, P10 và P14 kiểm lại khi nối các giao dịch mới, báo cáo và rollback. Đọc [database, ghi và chống lặp](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-4.1), [lease, backup và phục hồi](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-4.4), [import và migration](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-4.6) cùng [UI lưu](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-8.18). Mục tiêu là khi tải lại, người chơi nhận toàn bộ trạng thái trước giao dịch hoặc toàn bộ trạng thái sau giao dịch.

## Tách phiên bản và nơi lưu

Database release `my-farm-market` dùng IndexedDB tại cùng origin. Preview dùng DB riêng, demo cũ không ghi vào hồ sơ. Lưu `profiles/main`, `backups`, `settings/device`, `ownership/main`, `reports` và `diagnostics` có giới hạn theo [§4.1](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-4.1). Hai đường dẫn cùng origin không tự cách ly save. Chuyển máy hoặc origin cần export/import.

| Thay đổi | Version sở hữu | Cách kiểm tra |
|---|---|---|
| Thêm store hoặc index | `databaseVersion` | Mở DB cũ và kiểm tất cả store, khóa, backup |
| Đổi shape hoặc ý nghĩa state | `schemaVersion` | Hàm thuần từng bước, chạy lại cùng nguồn cho cùng DTO |
| Đổi SKU, recipe, tham chiếu | `contentVersion` | Map alias nhất quán ở kho, kệ, mẻ, mẫu, escrow, offer và unlock |
| Đổi giá, yield, công thức | `balanceVersion` | Bảo toàn cam kết đã chốt, kiểm cả khoảng vắng xuyên phiên bản |
| Đổi RNG | `rngVersion` và stream đã lưu | Vụ cũ tiếp tục đúng phiên bản, chuyển tại ranh giới có fixture |

## Ghi nguyên tử trong một tab

1. Nhận lease qua transaction. Mỗi phiên sở hữu mới tăng epoch. Lease mặc định 15 giây, heartbeat mỗi 5 giây. Tab khác còn thấy lease sống chỉ được xem và xuất snapshot. Khi chuyển quyền, chủ cũ flush, nhả và chỉ xem. Khi chủ chết, chờ lease hết và so sánh lại trong transaction. Tab mới phải đọc snapshot mới nhất và xử lý thời gian trước lệnh.
2. Sau focus hoặc resume, đọc lại ownership. BroadcastChannel và Web Locks chỉ hỗ trợ phối hợp. Thử tắt broadcast, vẫn chặn ghi cũ bằng kiểm tra IDB. Không dùng hai thao tác localStorage tách rời làm khóa.
3. Mô phỏng ra draft trước. Mở transaction `readwrite` ngắn trên `ownership`, `profiles` và store liên quan. Kiểm ownerId, epoch và revision hồ sơ bằng `baseCommittedRevision`. Nếu lệch, abort, hủy draft, nạp current. Không merge ví.
4. Ghi snapshot, mốc simulation, receipt, flags, revision mới và dữ liệu liên quan như report hoặc backup trong cùng transaction. Chỉ báo thành công sau `complete`. Thử abort sau `put` thành công nhưng trước `complete`. UI phải chặn thành công giả và export mặc định chỉ dùng bản đã commit hợp lệ.
5. Giữ tối đa 512 receipt lệnh gần nhất để trả lại kết quả khi retry. Sau khi đẩy receipt ra khỏi cache, replay ID đơn đã giao hoặc grant đã nhận. Trạng thái cuối, cờ, sequence và watermark kỳ vẫn ngăn thưởng lần hai.

## Khi nào phải lưu

Lưu trước khi báo thành công cho mua, nâng cấp, nhận quà, thu tay, giao hoặc hủy đơn, nhổ và chọn Mega, đổi bố cục, Business Expansion hay cấu hình automation. Lần bán đầu của hướng dẫn cũng flush ngay. Gộp các lần bán liên tục, snapshot khi dirty với khoảng cách tối đa 10 giây. Phân biệt thay đổi RAM với revision đã ghi.

Trước export bình thường, chốt đến mốc hiện tại và giải quyết lệnh đang chờ. Khi trang ẩn, chốt đoạn online, đánh dấu chuyển mode và lưu ngay nếu được. Menu thoát phải hiển thị kết quả lưu. Nếu tiến trình bị tắt đột ngột, dựng lại khoảng chưa ghi từ mốc hợp lệ như thời gian vắng theo [§4.2](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-4.2). Sau migration, import và tính bù phải commit xong mới nhận lệnh.

## Phục hồi có thể kiểm chứng

| Triệu chứng | Hành động | Điều phải chứng minh |
|---|---|---|
| Current hỏng | Giữ bytes lỗi cho chẩn đoán, validate và xếp backup theo mốc. Preview chỉ đọc. Khi người chơi xác nhận, thay main, tăng epoch, tính bù từ bản vừa phục hồi | `SAVE-07` không làm thay đổi current chỉ vì mở preview |
| Mọi bản hỏng | `RecoveryRequired` cho nhập, tải dữ liệu lỗi hoặc tạo farm mới có xác nhận | Không tự reset khi reload |
| Hết quota hoặc mất quyền | Dừng tăng log, chỉ dọn cache ngoài save, giữ snapshot, hiện đường xuất JSON và thử lại. Phiên tạm phải do người chơi chọn | `SAVE-08` có thông báo rõ, không hiển thị đã lưu, hồ sơ còn nguyên |
| App cũ gặp schema tương lai | Chặn ghi, cho giữ bản gốc và đường mở bằng bản tương thích | `SAVE-05` và `SAVE-10` không âm thầm hạ schema |

Luân phiên `last_good` từ bản đã validate. Giữ `before_migration` và `before_import` cho đến khi người chơi xác nhận mở được farm. Đừng ghi đè mọi backup bằng cùng một bản lỗi.

## Nhập, chuyển phiên bản và phát hành

1. Đọc file như dữ liệu. Định dạng `my-farm-market-save` phiên bản 1 giới hạn 16 MiB và 4.096 chữ số mỗi scalar nguyên lớn. Chỉ nhận chuỗi thập phân chuẩn không âm, gồm `0`. Kiểm format, version, kích thước cấu trúc, miền, tính duy nhất, ownership, tham chiếu, state union và bất biến. Tên farm là văn bản. Không chạy code hoặc lấy tài nguyên theo URL trong file.
2. Từ chối dữ liệu sai hoặc schema mới hơn, giữ nguyên main và backup. Với schema cũ, migrate bản sao từng bước, validate lại rồi preview farm, tiền, rank, mốc và thay đổi. Chỉ sau xác nhận mới backup rồi thay main nguyên tử. Giữ lựa chọn settings theo preview. Kiểm cả trường hợp export thật vượt hạn mức trước release, nâng định dạng tương thích trước khi phát hành nếu cần.
3. Dùng `F40_SAVE_VERSIONS` gồm mỗi schema công khai thực tế. Giữ mẻ dở, đơn Ready, mẫu khóa và lựa chọn Mega chưa xử lý khi các hệ thống đã có. Dùng `F41_SAVE_FAULTS` để tiêm lỗi đúng ranh giới. Giữ save mẫu tổng hợp, tránh đưa dữ liệu người chơi thật vào Git.
4. Khi thay phiên bản trong lúc người chơi vắng, migrate **hình dạng** trước, [tính bù](OFFLINE_SYSTEM.md) bằng pack và runner tương thích cũ tới mốc mở app rồi commit. Chỉ sau đó dùng config mới cho tương lai. Giữ snapshot của vụ, mẻ, đơn và quyền đã mở. Thiếu pack thì chặn chuyển phiên bản, dùng hotfix hoặc bản tương thích. [§12.5](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-12.5) quy định cách xử lý từng loại thay đổi.
5. Đính kèm log trước/sau cho [SAVE-01..10](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.5), [WEB-03..04](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.9), `SAVE_EPOCH_01` và `SAVE_IMPORT_01`. Ghi rõ schema/version, mốc UTC, build, lỗi mô phỏng ở đâu, revision/epoch nào thực sự thắng, delta ví và vật phẩm, hành vi phục hồi đã nhìn thấy.

## V3 · Business migration khác schema migration

Schema migration đổi format/meaning và được version theo release. Business expansion là command của người chơi ở cùng schema, có gate/fee/placement và terminal expansionId. Không chạy expansion chỉ vì mở save cũ, đổi camera hoặc có đủ tiền. [MAP_MIGRATION](MAP_MIGRATION.md) định nghĩa toàn bộ protocol.

Trong một transaction ngắn, kiểm `ownership`+`baseCommittedRevision`, ghi post-state cả ba map, backup pre-state tại tConfirm, completedExpansions marker, receipt và migration report. Keys `before_business_expansion:grand_opening` và `before_business_expansion:great_ranch` tách khỏi before_import/before_migration. Thêm key không đồng nghĩa phải đổi databaseVersion; chỉ khi object store/index thay thì mới dùng upgrade transaction.

Không đợi texture, HTTP hoặc animation trong transaction; request success chưa phải complete. Catalog preflight phải bảo đảm destination capacity trước khi thu phí. Quota/I/O failure giữ main và backup trước đó; export mặc định snapshot committed. Tính năng backup không cho phép cộng save cũ vào save mới.

Camera/zoom/selection lưu ở settings theo map. Main profile vẫn chỉ có một Wallet, inventory và clock. Nếu lastActiveMapId không còn hợp lệ, chọnhome theo view preference mà không sửa world. Context lost hay map asset thiếu sau commit không được rollback stage. MIG-06..09/17 yêu cầu readback IDB sau reload/close, không chỉ mock callback.

## Content 3.1.1

Keep schema 1 and the isolated preview DB. Parse the strict 3.0.0 envelope first, including sequence vs original grant. Normalize both spent and unused grants to the permanent starter once. Map remaining carrot items to cumulative duplicates, Galaxy items to copies (first collected, gated until eligible). Drop the retired auto-buy flag. Preserve paid-cycle provenance, snapshots, RNG, Unicode, wallet, inventory, receipts and IDs. Never refund past sowing or rewrite lifetime revenue. Validate before publishing, then save through normal atomic rotation. Reject mixed shapes and unknown versions. P04 must preserve [unread batch receipts](../gameplay/SEED_CHESTS.md) beyond cache eviction.
