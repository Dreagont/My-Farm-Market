# Tính bù thời gian và báo cáo quay lại

P10.01–P10.16 dựa trên [mô phỏng](SIMULATION.md), [quyền ghi](SAVE_SYSTEM.md) và nội dung P09. Kiểm lại sau P11–P12 và ở P14.07. Đọc [clock và thuật toán](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-4.8), [điều kiện gộp](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-4.11), [worker và báo cáo](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-4.12), [fixture và bàn giao kỹ thuật](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-4.14). Tính toàn bộ khoảng vắng. Mốc 8 giờ và 30 ngày là đầu vào kiểm thử.

## Chốt khoảng thời gian đúng một lần

- Tab hiện neo UTC với `performance.now()`. Khi ẩn, chốt đoạn online, chuyển sang offline và lưu nếu được. Tab mở lại phải kiểm owner/epoch, đọc `simulatedThroughUtc` đã commit, chốt `targetUtc` rồi mới chạy. Không xử lý một đoạn ở cả hai mode.
- Khi giờ mới lùi, delta bằng 0, giữ mốc cũ và ghi `clock_backwards`. Chỉ xử lý tiếp phần vượt mốc cũ khi thời gian bắt kịp. Giờ nhảy tới tương lai được xử lý như khoảng vắng có chẩn đoán. Thay múi giờ không thay mã kỳ, grant hoặc ngân sách. Kiểm `CLOCK_01` và `OFF-09`.
- Dùng pack và runner tương thích với save cũ đến khi commit xong khoảng vắng qua lần cập nhật theo [§4.7](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-4.7). Áp 70–90% đúng một lần khi đổi thời gian sang workQ. Lịch, deadline, budget và hiệu lực buff chạy theo UTC thật.

## Vòng lặp chính xác và đường tăng tốc

1. Chọn biên sớm nhất trong hạn buff/offer/event, đổi kỳ giá hoặc thời tiết, đổi giờ ngân sách, chín hoặc hoàn mẻ, kệ hết, kho đầy, discovery payout, thiếu feed/input/budget, đủ quota, xe sẵn sàng và mốc đích. Dùng phép chia làm tròn lên, không tiến lùi hay lặp bước 0.
2. Tích phân đoạn rate cố định bằng số nguyên và phần dư. Xử lý biến cố theo [§3.2](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-3.2). Khi producer nghẽn, consumer hợp lệ vẫn chạy để giải phóng hàng. Nếu không có consumer nào gỡ chặn, nhảy đến biến cố lịch còn có ảnh hưởng hoặc mốc đích.
3. Chỉ gộp khi snapshot, recipe, nguồn, công suất, giá, policy và lịch cho phép xuyên suốt đoạn. Tách ngay khi đổi SKU ưu tiên, thiếu input, hết budget, chạm capacity, đổi đơn, hết hạn, unlock ảnh hưởng multiplier hoặc thay bảng loot. Giữ phần dư chia hàng và đã xét tỷ lệ theo từng lô.
4. Xét RNG từng cycle hợp lệ. Khi tính trước theo block, dùng cursor tạm, đánh dấu ranh giới từng vụ. Nếu Extra Harvest làm đầy xe sớm, commit cursor đúng phần đã dùng. Bỏ phần dự tính chưa tiêu và dựng lại được sau resume. Số món trong một lô dù 10²¹ cũng không nhân số lượt Lucky.
5. Khi chưa chứng minh được đường gộp khớp engine tham chiếu, chạy đường chính xác và hiển thị tiến độ. Kiểm `OFF_COMPARE_01` với nhiều seed, thiếu vật tư giữa đoạn và đơn vừa đủ ở biên. Đối chiếu ledger, kho, pending, cursor, phần dư và timestamp đầu tiên có khác biệt.

## Quyền của mô phỏng khi vắng mặt

| Điều kiện | Kết quả phải thấy khi về |
|---|---|
| Ruộng thiếu Harvester | Chín chờ, không tự thu hoặc tính nhiều vụ |
| Có Harvester, thiếu Planter | Cây một vụ dừng sau thu. Cây lâu năm bắt đầu vụ quả mới sau khi giải phóng hết output |
| Máy hết input, chuồng hết feed, kho đầy | Ghi rõ từng lý do và khoảng dừng. Khi có nguồn/chỗ phù hợp, xét lại ngay tại biên |
| Kệ trống, Stocker tắt | Không phát doanh thu hoặc tự bày. Xác nhận hàng vẫn đúng vị trí |
| Auto-buy tắt hoặc chạm trần | Không tự vượt quyền chi. Dùng fixed UTC hour ID cùng số đã chi kể cả khi đóng tab giữa giờ theo [§5.9](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-5.9) |
| Xe đủ hàng nhưng chưa bật Auto Dispatch | Giữ Ready. Có tự giao vẫn phải tuân cooldown. Queue và repeat chỉ theo lựa chọn hợp lệ |
| Mega đạt ngưỡng hoặc còn lựa chọn | Không tự bán, giữ nguyên quyền chọn và kết quả đã chốt |
| Qua kỳ VIP hoặc hết hạn event | Không chạy bù lượt VIP. Ẩn tab xóa lượt chờ, trở lại không sinh lượt. Rush và offer đã phát giữ hạn UTC. Thử [vắng 60 phút và vắng ngắn](../testing/INTEGRATION_TESTS.md#vip-off-01). Đơn thường không deadline. Xem [lịch VIP](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-9.14) |

## Giao thức worker và thử ngắt giữa chừng

Dùng một worker cho toàn doanh nghiệp, tối đa 72 production plots cộng service entities trên các map đã mở. Main gửi `START_CATCHUP` với session, base revision, DTO, target và version. Worker trả `PROGRESS` và `CHECKPOINT_READY`. Main kiểm quyền và commit state, watermark, RNG, phần dư, resume marker, reportId và báo cáo cộng dồn trong transaction, sau đó mới gửi `CHECKPOINT_COMMITTED` kèm revision/epoch. Worker chờ xác nhận để tiến tiếp. Khi mất quyền, main hủy worker và đọc bản của chủ mới.

`CANCEL_AFTER_CHECKPOINT` dừng ở biên đã ghi. `FAILED` trả mã, chẩn đoán và marker an toàn. `COMPLETE` mang checkpoint cuối và tổng báo cáo, vẫn phải commit trước khi hiện. Đo mặc định gửi tiến độ khoảng 50 ms CPU, checkpoint khi đạt 6 giờ game hoặc khoảng 5 giây CPU, lấy mốc sớm hơn. Khi mất trên một giây cần thấy loading hoặc tiến độ theo [§11.11](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.11).

Thử ngắt ngay trước ghi, sau ghi nhưng trước xác nhận và khi panel đã mở. Resume từ bản đã commit, giữ `fromUtc` gốc và tổng tích lũy, xử lý phần còn lại rồi mở rộng đích đến lúc quay lại mới. Mỗi đoạn chỉ vào ledger một lần. Mở lại hay đóng báo cáo chỉ tác động trạng thái đã xem.

## Bằng chứng cần giữ

- `F30_OFFLINE_CONTINUOUS` và `TIME_OFFLINE_01..02` trong điều kiện tương đương, 8 giờ ở 70% khớp 5 giờ 36 work, ở 90% khớp 7 giờ 12. Đối chiếu kinh tế, không yêu cầu UTC hai phía bằng nhau.
- Với `F31_OFFLINE_BLOCKED` và `F32_CALENDAR_BOUNDARY`, so 24 giờ trong một lượt với nhiều đoạn offline cùng đích, seed, lịch, thao tác và policy. Đừng kích hoạt hành vi online giữa các đoạn thử. So cả ngân sách giờ, mốc xe, grant, lý do nghẽn và tổng báo cáo. Số lần commit kỹ thuật có thể khác.
- Với `OFF_LONG_01`, chạy 1/7/30 ngày có queue và lặp. Đo wall time xử lý, bộ nhớ, số chunk và lần chặn UI dài nhất. Ghi thời lượng thực bị chặn theo từng nguyên nhân. Đối chiếu [OFF-01..10](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.5) và [tiêu chí P10](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-10).
- So tiền cuối trừ tiền đầu với bán lẻ + xuất khẩu + quà tự động hợp lệ − chi tự động. Tách nguồn quà. Đếm RP và chuyến từ dispatch, tách hàng đã tạo và hàng đang giữ. Gợi ý một hành động đo được, giữ lựa chọn chưa quyết định và chỉ phát hoạt cảnh đại diện.

## V3 · Không đánh đồng inactive map với offline

Khi tab đang hiện, home, market và ranch cùng nhận online work clock, dù chỉ một scene active. Khi tab ẩn/đóng, mode offline áp một lần cho toàn doanh nghiệp. Store vẫn bán tồn, restocker vẫn hoạt động theo quyền, máy vẫn lấy nguyên liệu global và ranch vẫn tiêu feed theo budget; không đòi map đã render một lần để được tính.

Catch-up DTO/checkpoint chứa world stage, map ownership/placements, toàn bộ global inventory, expansion markers, contracts và pending. Report có breakdown theo map/source nhưng tổng lấy từ cùng ledger; không cộng một lần ở source report rồi cộng lần nữa ở global. Bấm map tab trong report không nhận quà.

Benchmark nguồn lớn dùng tối đa 36 crop+36 pen và service entities thật. Không nhân máy móc khối lượng 36 cũ lên 2 rồi gọi là số đo. Chạy 1/7/30/365 ngày với barrier feed/discovery/cap/budget/UTC, checkpoint interrupt và exact-versus-batched parity. Nếu đường chính xác lâu, hiển thị tiến độ/resume; không bỏ ngày vắng hoặc thay RNG bằng kỳ vọng.

Expansion không tự xảy ra offline vì cần xác nhận. Worker cũ không được commit trên revision/epoch mới do expansion ở tab khác. Nếu mở lại sau migration đã commit, resume từ post-state/clock đó; không mô phỏng lại giai đoạn trước fee. SIM-MAP-04/05/08/09 cùng MIG-17 là cổng tích hợp.
