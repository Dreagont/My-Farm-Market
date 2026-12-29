# Mô phỏng theo biến cố và replay

Tra [§3.2–3.3, ưu tiên và công thức](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-3.2), [§3.8, công suất quầy](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-3.8) và [§3.9, PRNG và mẫu](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-3.9). P01.03–P01.04 sở hữu nền clock và RNG. Mọi phase bổ sung nguồn, event hoặc UI phải giữ khả năng replay với cùng seed, lịch và chuỗi lệnh.

## Tiến đến mốc tiếp theo

`advanceTo(targetUtc, mode)` dùng thời gian UTC đã chuẩn hóa. Với từng khoảng `[start,end)`, xác định ranh giới gần nhất có thể đổi tốc độ, điều kiện, sức chứa hoặc kỳ. Tích phân phần đã qua rồi xử lý biến cố đúng tại `end`. Tính thời gian còn thiếu bằng chia làm tròn lên. Đặt lịch lại các nguồn bị ảnh hưởng khi đã có thay đổi. Khi chia một khoảng thành nhiều lần gọi, không áp dụng sự kiện ở biên hai lần.

- `wallUtc` quyết định buff, ngày/tuần, kỳ giá, hạn offer và ngân sách. `workQ` quyết định sản xuất, phục vụ và cooldown xe. Một Q bằng 1/10.000 ms sản xuất chuẩn.
- `deltaWorkQ = BigInt(dtMs) × BigInt(effBps)` với 10.000 bps online và `min(9.000, 7.000 + researchBonusBps)` offline. Mốc yêu cầu là `BigInt(baseDurationMs) × 10.000`. Dùng số nguyên tương thích, dấu chấm trong văn bản biểu diễn phân nhóm hàng nghìn.
- Với nguồn có modifier, `raw = deltaWorkQ × speedBps + sourceSpeedRemainder`. Tăng tiến độ bằng `raw div 10.000`, giữ `raw mod 10.000` tại nguồn. Đừng giảm yield, số lượt bán hoặc tiền thêm một lần nữa. Thử `TIME_BUFF_01` với 600 giây vắng, 120 giây buff còn lại và 70% hiệu suất. Chỉ 84 giây work có buff, 336 giây work không có buff.

## Tại cùng một timestamp

Theo [bảng thứ tự và khóa phá hòa](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-3.2), sắp theo thời điểm, priority rồi khóa đúng nhóm. Tránh phụ thuộc thứ tự chèn vào mảng hay thứ tự sprite được vẽ.

| Ưu tiên | Xử lý | Khóa khi hòa |
|---|---|---|
| 10 | Hết buff, đóng offer, hết hạn đơn event, đổi kỳ | eventId rồi orderId |
| 20 | Chín, hoàn mẻ, chuồng, ngưỡng Mega | buildingId rồi cycleId hoặc batchId |
| 30 | Thu tự động và kết quả vụ | fieldId và chỉ số vụ |
| 40 | Giải phóng pending, giữ nguyên liệu, phân bổ xuất | Ưu tiên policy rồi sourceId |
| 50 | Đánh Ready, tự giao và tạo đơn lặp | orderId |
| 60 | Auto Stocker, thanh toán đến hạn | Ưu tiên SKU đã lưu rồi SKU ID |
| 70 | Khởi động mẻ hoặc chu kỳ, gieo và cấp feed tự động | buildingId |
| 80 | Unlock, hướng dẫn, thành tích, điểm nghẽn | goalId |
| 90 | Lệnh thủ công chờ | Sequence của host |

Việc mới thuộc nhóm đã qua được xử lý ở lượt tiếp theo cùng timestamp. Mỗi lượt phải chuyển hàng, đổi state, tiêu đầu vào hoặc tăng cycle. Nếu không tiến triển mà vẫn lặp, dừng với lỗi bất biến và ghi các ID liên quan. Đơn event vừa đủ ở deadline phải hoàn escrow và không có RP. Đơn thường không hết hạn. Đặt ca `SIM-03` cùng `EXP-08` ở đúng biên và hai phía cách 1 ms.

## Quầy có khách thật trong sổ giao dịch

P03.07–P03.09 tính công suất bằng giới hạn thấp hơn giữa nhu cầu và checkout, sau đó giới hạn theo hàng trên kệ. Giữ phần service dưới một món qua thay đổi rate. Loại bỏ cơ hội bán nguyên đã trôi qua lúc kệ trống. Cắt đoạn khi có hàng tới, kệ hết, SKU ưu tiên đổi, giá hoặc rate đổi. Thanh toán trừ hàng, tăng ví, doanh thu và tập SKU đã bán cùng nhau, dùng giá tại mốc thanh toán.

Thử quầy tier 1 giá cơ sở không modifier, kệ trống 60 giây rồi nạp bốn cà rốt. Chưa có doanh thu khi bày. Sau 5 giây phục vụ bán một món thu 40, sau 20 giây bán hết được 160. Giữ nguyên đầu vào và thay 8 NPC thành 16 hoặc tắt hẳn view. `SHOP-03` phải khớp số bán và tiền. Khi bật view, giỏ hàng và phản hồi phải truy được tới giao dịch thật. Auto sale có thể cập nhật RAM với trạng thái lưu riêng, lần bán đầu gắn tutorial phải flush ngay. Đọc [luật nhiều SKU và kỳ nhu cầu](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-6.6) trước khi mở rộng P05.

## Tách RNG có thể tái lập

1. Dùng đúng `mfm-sfc32-v1` và `drawBelow` lấy mẫu loại trừ theo [thuật toán và vector chuẩn](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-3.9). Trạng thái thô `[1,2,3,4]` không warm-up phải ra `7, 34, 56623200, 188882296, 3431242869, 399395954, 785775158, 3843710725`. Giữ bốn word uint 32 và bộ đếm draw.
2. Seed mới lấy một lần từ platform. Warm-up 12 bước cho stream cấp phát, mỗi field/Mega mới lấy bốn word tiếp rồi tự warm-up 12 bước và lưu cursor. Dùng đúng stream lịch theo seed, kỳ và tag tại §3.9. Dời ruộng, đổi crop, mở panel và thêm particle không cấp lại stream.
3. Chốt bảng mutation khi chín. Khi thu hợp lệ mới draw theo thứ tự Lucky, size, mutation, weight, seed bonus kể cả nhánh override. Tối đa một sample thay một món trong sản lượng gốc. Extra riêng là hàng thường. Nhổ Mega chốt kết quả riêng, bán hoặc trưng bày không quay lại.
4. Đối chiếu `RNG_REPLAY_01`, `SIM-01`, `SIM-02`, `FARM-02` và `LUCK-01..02` theo [§11.3](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.3). Chạy cùng log ở 30/60/120 FPS, headless và nhiều kích thước đoạn. So kinh tế, state đơn, record, mọi cursor và phần dư. Khi lệch, xác định timestamp đầu tiên và khóa phá hòa trước khi đổi thuật toán. Giữ kết quả kinh tế chính xác khi [gộp offline](OFFLINE_SYSTEM.md).

## V3 · Scheduler chung trên các map

Hàng đợi duy nhất bao gồm nguồn ở mọi map đã mở, kể cả map chưa tải asset. Tại cùng timestamp dùng priorities và stable IDs ở bảng trên; không loop active map trước rồi mới inactive. Event theo entity/cycle/order ID, lookup location khi view cần. Sau migration rebuild/invalidate các chỉ mục location, nhưng không tạo lại production event/RNG stream hay phát event hoàn tất đã ghi.

Retail capacity đọc layout đã validate, shelf assignment, category/preferences, staffing/checkout và stock từ state; cosmetic NPC A* tắt được. Gộp service vẫn cắt tại mọi barrier supply/demand/price/capacity. Nếu nhân viên chỉ chạy sprite mà không góp capacity theo rule, task chưa đạt.

`EconomicProjection` theo [multi-map](MULTI_MAP_ARCHITECTURE.md#4-activeinactive-là-hai-chế-độ-view) phải không đổi với map switch,30/60/120 FPS, headless, Low/Ultra, tắtFX hoặc load/unload. Offline parity chỉ so cùng mode timeline; map inactive trong tab hiện vẫn là online. Các test SIM-MAP-01..09 so cả pending, reservations, snapshots, ledger và cursor, không chỉ coin.

Expansion được xử lý ở priority lệnh thủ công sau khi advance tới tConfirm. Sau atomic commit, mọi source giữ progress/remainder tại mốc đó và tiếp tục đến thời gian hiện tại; thời lượng celebration không kéo dài buff hoặc thay lịch. Không chạy simulation riêng để minh họa hàng chuyển trên truck.
