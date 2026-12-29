# P14 · Kiểm thử

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

Chạy ca tương ứng với diff, thử lại từ dữ liệu sạch và kiểm cổng gốc trước khi đóng. Mã §11 chỉ phép kiểm trong bảng gốc. Khi thiếu hệ thống ở phase sau, ghi rõ phần chưa chạy và phase phải chạy lại. P14 đối chiếu toàn ma trận.

## Thiết lập

Kiểm tra lịch sử schema, artifact và phạm vi 1.0. Candidate → ma trận → sửa → chạy lại → HTTPS/buildId → diễn tập phục hồi.

Chạy từng schema đã phát hành, tương lai và hỏng. Rollback chỉ khi tương thích, nếu không thử hotfix.

Dựng theo [NUM_BIGINT_01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L984) · [TIME_OFFLINE_01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L985) · [TIME_OFFLINE_02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L986) · [TIME_BUFF_01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L987) · [RNG_REPLAY_01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L988) · [ALLOC_01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L989) · [ALLOC_02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L990) · [MACHINE_01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L991) · [ORDER_01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L992) · [ORDER_COOLDOWN_01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L993) · [SAVE_EPOCH_01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L994) · [SAVE_IMPORT_01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L995) · [OFF_LONG_01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L996) · [OFF_COMPARE_01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L997) · [CLOCK_01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L998) · [F00_NEW](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3257) · [F01_EARLY_STORE](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3258) · [F02_RUSH_READY](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3259) · [F03_MEGA_PENDING](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3260) · [F04_FIRST_EXPORT](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3261) · [F10_MIDGAME](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3262) · [F20_FULL_FARM](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3263) · [F21_HUGE_NUMBERS](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3264) · [F22_PROTECTED_PILES](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3265) · [F30_OFFLINE_CONTINUOUS](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3266) · [F31_OFFLINE_BLOCKED](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3267) · [F32_CALENDAR_BOUNDARY](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3268) · [F40_SAVE_VERSIONS](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3269) · [F41_SAVE_FAULTS](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3270). Với fixture giai đoạn sau chỉ dùng tiền điều kiện có thể tạo hợp lệ. Tra [fixture kỹ thuật và trạng thái](../../testing/FIXTURES.md).

## Ma trận nguồn

| ID | Thao tác | Kết quả yêu cầu | Cổng gốc |
|---|---|---|---|
| [NUM-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3284) | Mua 10/100/Max cấp so với mua từng cấp | Tổng giá, level và tiền dư bằng nhau | P09 |
| [PROG-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3306) | Chi tiêu lớn, hoàn tiền, nhận quà | Rank doanh thu không giảm; quà/refund không làm rank tăng | P09 |
| [WEB-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3425) | NewGame → gieo → thu → kệ → sale → reload | Tiếp tục cùng save, đúng qty/tiền và objective | web |
| [UI-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3428) | Mobile tap ruộng, drag camera, pinch rồi tap | Không mua/thu nhầm từ gesture đã thành drag/pinch | web |
| [VIEW-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3438) | Spawn/destroy NPC/particles liên tục 30 phút | Không tăng đối tượng sống vô hạn; ngân sách render giữ giới hạn | web |
| [OFF-06](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3347) | Full chain+lặp đơn, 1/7/30 ngày | Không cắt thời gian im lặng; báo blocked times và hàng còn hợp lệ | P10/P14 |
| [SAVE-05](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3356) | Import schema mới hơn app | Từ chối sửa; cho xuất/giữ bản gốc; không reset | P01/P14 |
| [SAVE-06](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3357) | Migration mọi schema đã phát hành | Dữ liệu kinh tế/ID giữ đúng, backup trước migration | P14 |
| [SAVE-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3354) | Inject fail trước/sau transaction quan trọng | Nhận state trước hoặc sau trọn vẹn; không ví mới+đơn cũ | P01/P08 |
| [SAVE-08](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3359) | Quota lưu hết hoặc quyền ghi mất | Lỗi nhìn thấy, không báo đã lưu; có đường xuất save | P01 |
| [VIEW-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3437) | Mất và khôi phục WebGL context trong fixture | State giữ, có panel xử lý; không sinh farm mới | web |
| [EXP-14](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3327) | Hoàn 5 chuyến thường, chưa làm đơn mốc | Tuyến kế vẫn khóa; thẻ chỉ rõ đơn mốc còn thiếu | P09/P11 |
| [WEB-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3426) | Xuất save → chơi thêm → import bản trước có preview | Dữ liệu thay sau xác nhận; backup bản mới còn theo policy | web |
| [WEB-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3424) | Mở `/My-Farm-Market/`, refresh, mở preview và asset | JS/font/atlas/worker/audio không 404; không dùng base path nhầm | web |
| [SAVE-10](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3361) | Rollback app khi schema mới đã ghi | Không cho app cũ ghi đè; dùng hotfix tương thích hoặc app đọc schema mới | P14 |
| [SIM-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3278) | Cùng seed/commands, render 30/60/120 FPS | Ví, hàng, đơn, record và RNG giống nhau | P01, mọi lần sửa scheduler |
| [SIM-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3279) | Advance một lần vs nhiều chunk đến cùng timestamp | State kinh tế giống nhau; không trả thưởng lại ở biên | P01/P10 |
| [SIM-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3280) | Buff hết, vụ chín, đơn đủ cùng timestamp | Thứ tự sự kiện đúng chương 3; kết quả ổn định | P05/P08/P10 |
| [CMD-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3281) | Gửi lặp cùng commandId sau receipt | Không thay state lần hai; trả kết quả đã áp dụng | P01 |
| [CMD-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3282) | Hai command revision cũ cùng tiêu một số dư | Chỉ giao dịch hợp lệ đầu tiên thành công | P01 |
| [NUM-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3283) | Ví 10²⁴, trừ 1 rồi export/import | Còn đúng 10²⁴−1 | P01/P09 |
| [NUM-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3285) | Đi qua mọi mốc yield và sau level 1.000 | Yield tăng đơn điệu, đúng mốc neo, không 0/NaN | P09/P11 |
| [INV-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3286) | Mua/tạo/chuyển/bán/giao trong một log | Theo SKU: nguồn+số đầu=số cuối+tiêu+hàng ra; recipe có ledger input/output riêng | P03/P07/P08 |
| [INV-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3287) | Khóa mẫu rồi bật mọi automation | Mẫu vẫn ở vị trí bảo vệ, không bán/ép/giao | P06/P11 |
| [INV-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3288) | Đầu ra đầy kho rồi giải phóng chỗ | Hàng chờ được nhận đúng một lần; không mất qty | P07 |
| [BUILD-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3289) | Cất máy đang chạy/ruộng có vụ/pending | Từ chối, giữ nguyên vật phẩm, progress và vị trí | P04/P07 |
| [BUILD-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3290) | Cất kho phụ khi cap mới nhỏ hơn hoặc bằng used | Nhỏ hơn thì từ chối; bằng thì hợp lệ, không mất hàng khóa | P09 |
| [BUILD-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3291) | Cất công trình hợp lệ rồi đặt lại | Cùng ID/level, không hoàn hoặc trừ tiền, automation để tắt | P04/P07 |
| [FARM-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3292) | Manual Harvest và Harvester cùng cycleId | Một lô, một lần Lucky, một lượt mastery | P03/P07 |
| [FARM-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3293) | Chia stack/chuyển kho nhiều lần sau thu | Không thêm roll hoặc mẫu mới | P06 |
| [FARM-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3294) | Golden tutorial sau ô 3, reload trước/sau claim | Một mẫu thay một món thường; grant chỉ một lần | P06 |
| [LUCK-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3295) | RNG ép vào đầu/cuối từng khoảng trọng số | Đúng nhánh, bảng tổng 10.000, không khoảng trống/chồng | P06 |
| [LUCK-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3296) | Đổi chế độ full/reduced-quality | Distribution và state kinh tế không đổi | P06/P13 |
| [SHOP-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3297) | Rush có 0 hàng | 0 món bán, 0 doanh thu; combo không tự cấp tiền | P05 |
| [SHOP-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3298) | Kệ có 3 món, reload sau bán 1 | Chỉ 2 món còn; đúng tiền của 1 món đã bán | P03 |
| [SHOP-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3299) | Cùng hàng và elapsed, 8 hoặc 16 NPC hiển thị | Doanh thu và qty bán bằng nhau | P03/P13 |
| [MACH-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3300) | Máy ép bắt đầu 3 táo → 1 nước, dời giữa mẻ | Đầu vào chỉ trừ một lần; đầu ra đúng một | P07 |
| [MACH-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3301) | Đổi recipe khi mẻ đang chạy | Mẻ cũ hoàn tất theo snapshot; chỉ mẻ sau đổi | P07 |
| [MACH-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3302) | Factory Level tăng batch nhưng đầu vào thiếu | Chỉ chạy lượng mẻ đủ nguyên liệu; không tạo phần thiếu | P09 |
| [MEGA-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3303) | Reload sau nhổ trước Resolve | Đúng một lựa chọn chờ, không có tiền/mẫu mới | P05 |
| [MEGA-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3304) | Resolve bán lặp/Resolve trưng bày sau đã bán | Chỉ một kết quả sở hữu cuối | P05/P06 |
| [MEGA-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3305) | Feed khi kho có hàng khóa/kệ/hàng giữ | Chỉ hàng thường khả dụng bị tiêu | P05 |
| [PROG-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3307) | Bán/chia lại hàng đã thu | Không tăng mastery vụ | P09 |
| [EXP-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3313) | Bốn lô 1 món, export 25% | Đúng 1 món ký gửi nhờ phần dư;3 món còn nơi khác | P08 |
| [ALLOC-BLOCK-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3314) | 100 món, xuất25%, kho/kệ đầy; nhận dần75pending qua nhiều tick | Xe luôn25, phần thường75; không chia lại pending hoặc toàn kho free | P08/P10 |
| [EXP-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3315) | 120 táo, giữ 20 cho máy, export 25%, đơn thiếu 10 | 20 giữ máy+10 đơn+90 quầy/kho=120 | P08 |
| [EXP-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3316) | Chuyển tỷ lệ 0/25/50/75/100% | Không tạo/mất hàng, phần đã ký gửi không tự rút ngược | P08 |
| [EXP-04](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3317) | Hủy và giao cùng lúc lúc Ready | Một trạng thái cuối; hoặc hoàn hàng hoặc thưởng, không cả hai | P08 |
| [EXP-05](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3318) | Hủy Active khi kho đầy | Toàn bộ hàng trở lại kho+chờ nhận;0 RP | P08 |
| [EXP-06](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3319) | Nhận đơn, nâng năng suất rồi giao | Quota/thưởng giữ nguyên, ETA có thể giảm | P08/P09 |
| [EXP-07](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3320) | Đơn táo+nước táo dùng chung nguồn | ETA xét táo bị tiêu làm nước; không dùng cùng một táo hai lần | P09 |
| [EXP-08](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3321) | Đơn thường qua 24 h; event hết hạn ở biên | Thường vẫn Active; event hoàn hàng theo luật đúng timestamp | P09/P12 |
| [EXP-09](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3322) | Reload sau Dispatch trước hoạt cảnh | Tiền/RP có đúng một lần; không hồi sinh kho hợp đồng | P08 |
| [EXP-10](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3323) | Một Express Ready và nguồn mới đủ đơn kế trong 30 giây; bật lặp Express | Mỗi chuyến mới ID, không vượt cooldown 60 giây sản xuất/chuyến | P09 |
| [EXP-11](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3324) | Ready khi xe chưa về; bấm giao liên tục | Không giao sớm; UI giữ Ready và countdown; không mất hàng | P09 |
| [EXP-12](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3325) | Nhận/fill đơn kế khi xe quay đầu | Được gom hàng; ETA=max(đủ hàng, xe sẵn sàng) | P09 |
| [EXP-13](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3326) | Tutorial dùng cooldown 0 rồi lặp | Chỉ lượt tutorial 0; mẫu lặp thường chịu cooldown phù hợp | P08/P09 |
| [EXP-15](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3328) | Galaxy nâng bậc rồi chọn tuyến cũ | Quota đơn đang chạy không đổi; tuyến cũ vẫn chơi được | P11 |
| [RES-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3329) | Chuyến đầu xong, mua node 10 RP | Một research có hiệu ứng rõ, RP trừ đúng | P08 |
| [RES-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3330) | Hiệu suất offline đạt 90%, mua tiếp nhánh | Không vượt trần; lựa chọn công suất đúng content | P09 |
| [RES-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3331) | Bật Auto Dispatch sau 3 chuyến | Không bị khóa thêm bởi Research chưa mua | P09 |
| [EVENT-CAP-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3332) | Black Friday trùng Rush | Checkout event multiplier ×10, không ×20; giá không bị BF nhân | P12 |
| [NIGHT-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3333) | Offer snapshot mẫu đã khóa; đổi nguồn rồi bấm nhận | Yêu cầu xác nhận đúng mẫu; nguồn không còn hợp lệ thì fail, không thay mẫu/reroll | P12 |
| [FEST-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3334) | Cargo chưa đủ tại deadline hoặc hoàn thành trước deadline | Chưa đủ hoàn cargo; hoàn thành giữ entitlement grant 110% base +2 phân, không RP/Rank | P12 |
| [VIP-OFF-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3335) | Hai lần thử độc lập với VIP thường. A ẩn 60 phút giữa Rush. B ẩn ngắn rồi quay lại trước khi Rush kết thúc, đi qua mốc phút UTC khi đã active | A Rush cũ kết thúc, không bù 60 lượt. B chờ tối đa một lượt mới, xét một lần khi hết Rush hoặc bỏ nếu ẩn lại. Offer có đủ 90 giây thực từ lúc phát | P12 |
| [QUEST-ROLL-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3336) | Complete chưa claim rồi rollover ngày/tuần | Reward snapshot còn; fallback không đổi giữa kỳ và chưa Export không cấp RP | P12 |
| [OFF-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3342) | F30, 8 giờ offline 70%, không RNG/buff | Bằng 5 giờ 36 phút sản xuất chuẩn 100%; không nhân 70% từng máy | P10 |
| [OFF-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3343) | 8 giờ, buff chỉ sống 2 giờ thực | Buff không kéo dài thành 2/0.7 giờ; không áp hồi tố cả đêm | P10 |
| [OFF-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3344) | Không Harvester, vắng 1 ngày | Ruộng chín rồi dừng; không tự có nhiều vụ | P10 |
| [OFF-04](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3345) | Máy thiếu input rồi được nguồn khác cung cấp | Chạy tiếp đúng thời điểm có input/chỗ; không đợi cả kỳ offline kết thúc | P10 |
| [OFF-05](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3346) | Auto-buy có budget, vắng 7 ngày | Chi không vượt ngân sách đã đặt; dừng đúng khi không đủ | P10 |
| [OFF-07](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3348) | Reload liên tiếp sau báo cáo | Không cộng tiền/RP/sản lượng thêm | P10 |
| [OFF-08](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3349) | Đóng tab giữa worker/chunk/commit | Khôi phục từ checkpoint hợp lệ, không tính trùng khoảng | P10 |
| [OFF-09](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3350) | Clock lùi rồi tiến lại | Không giảm watermark, không nhận lại grant/kỳ | P10/P12 |
| [OFF-10](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3351) | Mutation pile lớn sau nhiều ngày | Tất cả qty được bảo vệ; record exact không bịa cân từng món | P10/P11 |
| [SAVE-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3352) | Hai tab cùng mở farm | Một writer; tab kia chỉ xem, revision cũ không ghi đè | P01 |
| [SAVE-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3353) | Tab writer bị đóng khi tab khác chờ | Quyền ghi chuyển theo lease/lock; đọc state mới trước lệnh | P01 |
| [SAVE-04](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3355) | Import JSON lỗi/số âm/ID lạ/quá lớn | Save cũ giữ nguyên; lỗi nói rõ nhóm vấn đề | P01 |
| [SAVE-07](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3358) | Current hỏng, backup hợp lệ | Cho preview khôi phục và giữ bản lỗi để xuất | P01/P14 |
| [SAVE-09](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3360) | Export/import số 10²⁴+đơn+sample+RNG | Round-trip khớp các trường authoritative | P01/P14 |
| [WEB-04](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3427) | Hai tab mở, bấm mua ở tab chỉ xem | Không ghi; nhận quyền sau đúng quy trình rồi mua được | web |
| [UI-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3429) | Zoom 0.6/1/2/4, pan, resize rồi chọn cùng ô | Hit đúng ID ô; panel hiện đúng đối tượng | web |
| [UI-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3430) | Mở input số rồi giữ W/E/Space | Không đi/tương tác world; không gửi nhiều giao dịch do repeat | web |
| [UI-04](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3431) | Tab tới nút, mở modal, đóng Esc | Focus không mất và quay đúng nút; không click xuyên | web |
| [UI-05](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3432) | Mở export ở 360 px, qty 10²¹ và tên dài | Không tràn ngang, đầy đủ CTA, xem được số nguyên đầy đủ | web |
| [UI-06](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3433) | Cuộn kho dài khi world phía sau | Panel cuộn, camera không zoom/pan theo | web |
| [UI-07](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3434) | Tắt âm/giảm chuyển động rồi Rush/Mega/kỷ lục | Mọi thông tin và phần thưởng vẫn đủ; hình không nháy mạnh | web |
| [UI-08](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3435) | Kệ trống/máy thiếu hàng/kho đầy/xe chưa về | Mỗi trạng thái có lý do và một action sửa được | web |
| [AUDIO-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3436) | Mở trang chưa chạm, sau đó Play, ẩn/hiện tab | Không lỗi khởi động; tôn trọng setting; không dồn âm offline | web |

## Thử phản chứng

| Task | Thay điều kiện và kiểm kết quả |
|---|---|
| [P14.01](TASKS.md#task-p14-01) | Bỏ một ca chặn release khỏi biên bản → không thể kết luận sẵn sàng. |
| [P14.02](TASKS.md#task-p14-02) | Bỏ xe và giữ Mega trong đường không may → đo tới Research bằng UI và ghi chỗ kẹt. |
| [P14.03](TASKS.md#task-p14-03) | Đổi chiến lược đầu tư ở cùng seed → ghi dòng tiền và ETA cho từng mốc, phân biệt người và bot. |
| [P14.04](TASKS.md#task-p14-04) | Mua Max rồi hoàn/hủy luân phiên → không tạo lợi nhuận rỗng hoặc tăng Rank. |
| [P14.05](TASKS.md#task-p14-05) | Cùng save và viewport trên ba engine → ghi sai khác, tách thiết bị thật. |
| [P14.06](TASKS.md#task-p14-06) | So cảnh nhẹ và nặng trên cùng preset → lưu mẫu p95 và diễn biến bộ nhớ 30 phút. |
| [P14.07](TASKS.md#task-p14-07) | Thêm Rush và mưa vào farm kín → đo lại chi phí, không gỡ nội dung. |
| [P14.08](TASKS.md#task-p14-08) | Thử từng schema đã phát hành và schema tương lai → không reset hay ghi đè save lạ. |
| [P14.09](TASKS.md#task-p14-09) | Ngắt giữa commit khi mất writer → không nhân tiền, có lối phục hồi. |
| [P14.10](TASKS.md#task-p14-10) | Xóa nguồn mở SKU trong bản thử → chặn dù vẫn đủ số ID. |
| [P14.11](TASKS.md#task-p14-11) | Từ chối xuất dữ liệu rồi xem request mạng → không có save hoặc telemetry tự gửi. |
| [P14.12](TASKS.md#task-p14-12) | Đổi build sau báo cáo → không dùng chứng cứ cũ cho candidate mới khi chưa đối chiếu. |
| [P14.13](TASKS.md#task-p14-13) | Mở URL HTTPS từ cache cũ rồi refresh → build ID và base đúng, save còn nguyên. |
| [P14.14](TASKS.md#task-p14-14) | Dùng artifact trước không đọc schema mới trong môi trường thử → ngăn ghi, thử hotfix tương thích. |
| [P14.15](TASKS.md#task-p14-15) | Còn một blocker trong danh sách → không đóng P14 hay đẩy hạng mục bắt buộc qua roadmap. |

## Walkthrough và hồi quy

Chạy các nhánh người mới và endgame trên ma trận. Ghi tách emulation, người thật, môi trường chưa có.

Đo p95 desktop 16,7 ms, mobile 33,3 ms, rò 30 phút, cold load và catch-up. Không suy FPS từ build.

Theo [Visual QA](../../testing/VISUAL_QA.md) khi có hình ảnh. Chạy [hồi quy](../../testing/REGRESSION_TESTS.md), ghi build, setup, seed, lệnh, kết quả thực, ảnh đã đọc và giới hạn. Rà [nghiệm thu](ACCEPTANCE.md) trước khi đóng.
