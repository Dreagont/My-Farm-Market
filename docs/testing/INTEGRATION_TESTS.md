# Kiểm luồng command → simulation → save → query

Dùng [fixture](FIXTURES.md) trên bản sao, adapter thật với clock điều khiển được. Chụp trạng thái tại đầu, trước sự kiện cạnh tranh, sau commit, sau reload. Với lỗi chủ đích, chèn lỗi vào đúng ranh giới I/O. Ghi timestamp, commandId, cycle/order ID, revision, epoch, nguồn và đích, chênh ví/RP, ledger và cursor. So phần authoritative, loại vị trí camera và hiệu ứng.

## Kho, máy, quầy và Mega

| Hàng gốc | Cách tìm đường gây sai |
|---|---|
| [INV-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.3) · [INV-02](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.3) · [INV-03](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.3) | Đối chiếu từng SKU và location. Compaction, lock, reserve, chuyển kho, pending và xuất cargo không nhân hàng. Recipe ghi input và output riêng |
| [BUILD-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.3) · [BUILD-02](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.3) · [BUILD-03](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.3) | Thử pack khi có vụ/mẻ/pending, sức chứa kho còn lại thấp hơn hoặc bằng lượng dùng. Đặt lại hợp lệ giữ ID/level, tự động tắt |
| [FARM-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.3) · [FARM-02](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.3) · [FARM-03](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.3) | Chen manual và auto cùng cycle, reload ngay trước và sau mẫu hướng dẫn. Golden thay một món, không thêm món thứ năm vào lô bốn |
| [SHOP-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.3) · [SHOP-02](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.3) · [SHOP-03](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.3) | Ca Rush rỗng dựng trong test để thử không có sale. Qua UI, lượt tutorial chờ đủ hàng. Tắt renderer hoặc đổi số NPC và so tiền với lượng giảm trên kệ |
| [MACH-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.3) · [MACH-02](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.3) · [MACH-03](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.3) | Dời máy giữa mẻ, đổi recipe, tăng batch khi ít nguyên liệu. Chỉ tiêu đúng input của những mẻ thật sự start. Lần cấp chỗ tiếp theo chỉ nhận output một lần |
| [MEGA-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.3) · [MEGA-02](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.3) · [MEGA-03](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.3) | Đóng trong hoạt cảnh rồi mở lại. Thử bán hai lần, trưng bày sau bán và cho ăn bằng nguồn khóa, trên kệ hoặc giữ sẵn |

## Hợp đồng, công cụ và event

| Hàng gốc | Cách tìm đường gây sai |
|---|---|
| [EXP-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.4) · [ALLOC-BLOCK-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.4) · [EXP-02](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.4) · [EXP-03](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.4) | Giữ nguyên liệu, chia theo tỷ lệ rồi nhận hàng pending nhiều lần. Sau 100 món ở 25%, 75 món còn lại không bị chia lần hai |
| [EXP-04](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.4) · [EXP-05](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.4) · [EXP-06](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.4) · [EXP-07](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.4) | Đảo thứ tự giao/hủy. Thử kho đầy, nâng năng suất sau nhận, ETA dùng chung táo. Kiểm một kết quả cuối và quota bất biến |
| [EXP-08](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.4) · [EXP-09](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.4) · [EXP-10](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.4) · [EXP-11](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.4) · [EXP-12](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.4) | So deadline sự kiện với đơn thường. Reload giữa receipt và FX. Express lặp có ID mới, cho gom khi xe bận nhưng ETA lấy mốc muộn hơn |
| [EXP-13](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.4) · [EXP-14](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.4) · [EXP-15](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.4) | Tách cooldown tutorial, đơn mốc và Galaxy. Thử quay lại tuyến thấp, nâng bậc khi đang gom đơn |
| [RES-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.4) · [RES-02](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.4) · [RES-03](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.4) | Đối chiếu mức trừ RP và thay đổi throughput có thể quan sát. Kiểm cap và quyền đã mở qua reload |
| [EVENT-CAP-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.4) · [NIGHT-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.4) · [FEST-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.4) | Chồng Rush với Black Friday, đổi vị trí mẫu sau chốt offer, đóng góp Festival trước và đúng hạn. Đối chiếu cap, hoàn hàng và grant theo [§9.14 B](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-9.14) |
| [VIP-OFF-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.4) · [QUEST-ROLL-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.4) | Tách hai phiên VIP như bên dưới. Chuyển tuần khi đã kiếm quyền nhưng chưa claim. So grant ID, fallback đã chốt và thời hạn offer thực |

<a id="vip-off-01"></a>

### VIP-OFF-01 · Hai lần chạy độc lập

Chuẩn bị hai bản sao cùng thiết lập từ F32. Đã xong VIP hướng dẫn, VIP thường đã mở, không có đề nghị hay lượt chờ cũ. Có hàng trên kệ để gọi Rush. Giữ 5 táo thường rảnh trong kho, tắt Auto Stocker và mọi nguồn tiêu táo. Dùng clock UTC cố định và seed hoặc fixture RNG để lần kiểm hợp lệ đầu tiên trúng. Không tăng xác suất thật. Ghi lịch Rush, minute ID, số roll, issuedAt, expiresAt, ví và vị trí từng lô.

| Nhánh | Đồng hồ UTC | Kỳ vọng |
|---|---|---|
| Chung | Gọi xe 12:00:10, bắt đầu Rush 12:00:40, ẩn 12:00:45 | Giữ hạn kết thúc 12:01:40 theo thời gian thực. Tạo hai lần chạy riêng từ đây |
| A · Vắng dài | Trở lại 13:00:45, hoàn tất tính bù trước 13:01:00 | Rush đã hết. Không có 60 lượt VIP bù, không tự roll lúc trở lại. Phút mới đầu tiên được xét là 13:01:00 nếu đang hoạt động |
| B · Vắng ngắn | Trở lại 12:00:55, hoàn tất tính bù trước 12:01:00 | Rush còn chạy. Mốc 12:01:00 chỉ tạo một lượt chờ. Chưa roll và chưa phát đề nghị |
| B · Hết bận | Tab liên tục hoạt động tới 12:01:40 | Xét lượt chờ đúng một lần. Với roll trúng và còn đủ táo, đề nghị phát lúc 12:01:40, hết hạn 12:03:10 |
| B · Biến thể | Từ trạng thái chờ, ẩn lần nữa lúc 12:01:15 và trở lại 12:01:45 | Bỏ lượt chờ khi ẩn. Không khôi phục lượt đó khi mở lại |

Kiểm riêng với hai bản sao của cùng offer, cùng ID và nguồn hợp lệ, không phát sinh đề nghị thay thế. Nhận trước hạn 1 ms thì trả tiền một lần, đúng hạn phải trả `EXPIRED_OFFER` và giữ nguyên hàng. Nếu ẩn sau khi đã phát rồi reload giữa hạn, thời điểm hết hạn không thay đổi. Đối chiếu [§6.7](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-6.7) và [§9.14 C](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-9.14).

## Worker, ownership và recovery

| Hàng gốc | Cách tìm đường gây sai |
|---|---|
| [OFF-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.5) · [OFF-02](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.5) · [OFF-03](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.5) · [OFF-04](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.5) · [OFF-05](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.5) | Đối chứng hiệu suất một lần trên work clock. Kiểm buff theo wall clock, thiếu công cụ, input trở lại và budget auto-buy |
| [OFF-06](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.5) · [OFF-07](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.5) · [OFF-08](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.5) · [OFF-09](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.5) · [OFF-10](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.5) | So 24 giờ liền với nhiều chunk cùng UTC đầu/cuối và cùng mode, không chèn thêm lượt active. Tắt worker khi ghi checkpoint, bật lại, đóng report nhiều lần. Kiểm watermark, kỳ cũ và mẫu gộp. Chạy riêng 1/7/30 ngày |
| [SAVE-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.5) · [SAVE-02](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.5) · [SAVE-03](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.5) | Chuyển writer trong hai tab cùng origin. Thử commit từ epoch cũ và lỗi trước/sau transaction. Phải nhận toàn bộ trạng thái trước hoặc sau |
| [SAVE-04](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.5) · [SAVE-05](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.5) · [SAVE-06](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.5) · [SAVE-07](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.5) | Giữ save tốt, thử import sai và schema tương lai. Kiểm con đường phục hồi, backup trước migrate và bản lỗi còn xuất được |
| [SAVE-08](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.5) · [SAVE-09](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.5) · [SAVE-10](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.5) | Ép hết quota, thử round-trip số lớn kèm đơn/mẫu/RNG và app cũ sau schema mới. Kiểm lại dự phòng theo [release](RELEASE_CHECKLIST.md) |

Từng hàng nguồn có gate riêng. Tại phase đầu kiểm phần đã xuất hiện và ghi rõ phần cần chạy lại khi hệ thống liên quan được nối. Bằng chứng UI ở [E2E](E2E_TESTS.md) và [Visual QA](VISUAL_QA.md) đi cùng kết quả mô phỏng.

## V3 · Expansion trong một transaction

Đọc [MAP_MIGRATION](../architecture/MAP_MIGRATION.md) và MIG-01..18 trong [V3_TEST_CASES](V3_TEST_CASES.md). Trên profile biệt lập, kiểm actual transaction scope chứa ownership/profiles/backups/reports và receipt store nếu schema dùng riêng. Chốt tConfirm, advance tới mốc đó rồi đối chiếu pre-state; phần tiến thời gian hợp lệ trước command không được coi là migration delta sai.

Tiêm abort trước transaction, sau backup.put, sau profile.put, trước complete và sau complete nhưng trước UI. Reload/readback thực để chứng minh có toàn pre hoặc toàn post. Một stub trảSAVE_FAILED không chứng minh rollback. Thử storage quota, tab khác lấy epoch và broadcast không hoạt động. Record fee/expansion marker/land entitlement/backup/report phải cùng revision đã commit.

Đặt crop, pens, machines đang chạy và pending; active/Ready contracts, locked samples, Golden Hen variant, feed/habitat/mastery, employee levels, research, automation budget, buffs, daily/weekly grants. So manifest từng nhóm. Business migration không gọi PackBuilding để buộc dừng hoặc mất tiến độ.

MAP-02..06 lặp đổi map ngay sát Harvest/Retail/StartBatch/Rush/mutation. LOG-01..04 chạy router với nguồn ở home/ranch, máy/shelf ở market; không có inventory thứ hai hoặc transport timer trong animation. Cùng command log và mode timeline phải khớp SIM-MAP-01..09.
