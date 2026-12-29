# Kiểm luồng command → simulation → save → query

Dùng [fixture](FIXTURES.md) trên bản sao, adapter thật với clock điều khiển được. Chụp trạng thái tại đầu, trước sự kiện cạnh tranh, sau commit, sau reload. Với lỗi chủ đích, chèn lỗi vào đúng ranh giới I/O. Ghi timestamp, commandId, cycle/order ID, revision, epoch, nguồn và đích, chênh ví/RP, ledger và cursor. So phần authoritative, loại vị trí camera và hiệu ứng.

## Kho, máy, quầy và Mega

| Hàng gốc | Cách tìm đường gây sai |
|---|---|
| [INV-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3286) · [INV-02](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3287) · [INV-03](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3288) | Đối chiếu từng SKU và location. Compaction, lock, reserve, chuyển kho, pending và xuất cargo không nhân hàng. Recipe ghi input và output riêng |
| [BUILD-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3289) · [BUILD-02](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3290) · [BUILD-03](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3291) | Thử pack khi có vụ/mẻ/pending, sức chứa kho còn lại thấp hơn hoặc bằng lượng dùng. Đặt lại hợp lệ giữ ID/level, tự động tắt |
| [FARM-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3292) · [FARM-02](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3293) · [FARM-03](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3294) | Chen manual và auto cùng cycle, reload ngay trước và sau mẫu hướng dẫn. Golden thay một món, không thêm món thứ năm vào lô bốn |
| [SHOP-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3297) · [SHOP-02](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3298) · [SHOP-03](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3299) | Ca Rush rỗng dựng trong test để thử không có sale. Qua UI, lượt tutorial chờ đủ hàng. Tắt renderer hoặc đổi số NPC và so tiền với lượng giảm trên kệ |
| [MACH-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3300) · [MACH-02](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3301) · [MACH-03](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3302) | Dời máy giữa mẻ, đổi recipe, tăng batch khi ít nguyên liệu. Chỉ tiêu đúng input của những mẻ thật sự start. Lần cấp chỗ tiếp theo chỉ nhận output một lần |
| [MEGA-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3303) · [MEGA-02](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3304) · [MEGA-03](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3305) | Đóng trong hoạt cảnh rồi mở lại. Thử bán hai lần, trưng bày sau bán và cho ăn bằng nguồn khóa, trên kệ hoặc giữ sẵn |

## Hợp đồng, công cụ và event

| Hàng gốc | Cách tìm đường gây sai |
|---|---|
| [EXP-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3313) · [ALLOC-BLOCK-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3314) · [EXP-02](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3315) · [EXP-03](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3316) | Giữ nguyên liệu, chia theo tỷ lệ rồi nhận hàng pending nhiều lần. Sau 100 món ở 25%, 75 món còn lại không bị chia lần hai |
| [EXP-04](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3317) · [EXP-05](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3318) · [EXP-06](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3319) · [EXP-07](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3320) | Đảo thứ tự giao/hủy. Thử kho đầy, nâng năng suất sau nhận, ETA dùng chung táo. Kiểm một kết quả cuối và quota bất biến |
| [EXP-08](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3321) · [EXP-09](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3322) · [EXP-10](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3323) · [EXP-11](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3324) · [EXP-12](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3325) | So deadline sự kiện với đơn thường. Reload giữa receipt và FX. Express lặp có ID mới, cho gom khi xe bận nhưng ETA lấy mốc muộn hơn |
| [EXP-13](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3326) · [EXP-14](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3327) · [EXP-15](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3328) | Tách cooldown tutorial, đơn mốc và Galaxy. Thử quay lại tuyến thấp, nâng bậc khi đang gom đơn |
| [RES-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3329) · [RES-02](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3330) · [RES-03](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3331) | Đối chiếu mức trừ RP và thay đổi throughput có thể quan sát. Kiểm cap và quyền đã mở qua reload |
| [EVENT-CAP-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3332) · [NIGHT-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3333) · [FEST-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3334) | Chồng Rush với Black Friday, đổi vị trí mẫu sau chốt offer, đóng góp Festival trước và đúng hạn. Đối chiếu cap, hoàn hàng và grant theo [§9.14 B](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2662-L2687) |
| [VIP-OFF-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3335) · [QUEST-ROLL-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3336) | Tách hai phiên VIP như bên dưới. Chuyển tuần khi đã kiếm quyền nhưng chưa claim. So grant ID, fallback đã chốt và thời hạn offer thực |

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

Kiểm riêng với hai bản sao của cùng offer, cùng ID và nguồn hợp lệ, không phát sinh đề nghị thay thế. Nhận trước hạn 1 ms thì trả tiền một lần, đúng hạn phải trả `EXPIRED_OFFER` và giữ nguyên hàng. Nếu ẩn sau khi đã phát rồi reload giữa hạn, thời điểm hết hạn không thay đổi. Đối chiếu [§6.7](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1446-L1466) và [§9.14C](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2689-L2696).

## Worker, ownership và recovery

| Hàng gốc | Cách tìm đường gây sai |
|---|---|
| [OFF-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3342) · [OFF-02](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3343) · [OFF-03](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3344) · [OFF-04](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3345) · [OFF-05](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3346) | Đối chứng hiệu suất một lần trên work clock. Kiểm buff theo wall clock, thiếu công cụ, input trở lại và budget auto-buy |
| [OFF-06](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3347) · [OFF-07](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3348) · [OFF-08](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3349) · [OFF-09](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3350) · [OFF-10](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3351) | So 24 giờ liền với nhiều chunk cùng UTC đầu/cuối và cùng mode, không chèn thêm lượt active. Tắt worker khi ghi checkpoint, bật lại, đóng report nhiều lần. Kiểm watermark, kỳ cũ và mẫu gộp. Chạy riêng 1/7/30 ngày |
| [SAVE-01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3352) · [SAVE-02](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3353) · [SAVE-03](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3354) | Chuyển writer trong hai tab cùng origin. Thử commit từ epoch cũ và lỗi trước/sau transaction. Phải nhận toàn bộ trạng thái trước hoặc sau |
| [SAVE-04](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3355) · [SAVE-05](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3356) · [SAVE-06](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3357) · [SAVE-07](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3358) | Giữ save tốt, thử import sai và schema tương lai. Kiểm con đường phục hồi, backup trước migrate và bản lỗi còn xuất được |
| [SAVE-08](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3359) · [SAVE-09](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3360) · [SAVE-10](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3361) | Ép hết quota, thử round-trip số lớn kèm đơn/mẫu/RNG và app cũ sau schema mới. Kiểm lại dự phòng theo [release](RELEASE_CHECKLIST.md) |

Từng hàng nguồn có gate riêng. Tại phase đầu kiểm phần đã xuất hiện và ghi rõ phần cần chạy lại khi hệ thống liên quan được nối. Bằng chứng UI ở [E2E](E2E_TESTS.md) và [Visual QA](VISUAL_QA.md) đi cùng kết quả mô phỏng.
