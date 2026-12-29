# Chọn hồi quy theo vùng ảnh hưởng

Dùng [quy tắc bảo toàn khi đổi phiên bản](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3657-L3674). Trước khi sửa lỗi dữ liệu hoặc đường chính, giảm về log ngắn nhất còn tái hiện được. Lưu fixture, build lỗi, thao tác và kết quả sai. Sau sửa phát lại cùng log, thử một biến thể kế cận, kiểm bản đã lưu rồi ghi chứng cứ mới. Giữ nguyên các kiểm tra bắt buộc của phase.

| Thay đổi | Nhánh dễ hỏng cần chạy lại |
|---|---|
| Input, camera, layer, layout | UI-01..06, VIEW-01, bấm qua modal và chặn đường trước lúc đến. [Xem ảnh](VISUAL_QA.md) ở breakpoint bị ảnh hưởng và khi tắt chuyển động |
| Giá, rate, tier, yield | NUM-02, NUM-03, SHOP-01..03, PROG-01..02. Biên lai cũ giữ nguyên, vụ đang chạy giữ snapshot, quote cũ đổi phải xác nhận lại. Chạy lại [đường bán thường](GAMEPLAY_QA.md) |
| Kho, khóa, chuồng, máy | INV-01..03, BUILD-01..03, MACH-01..03, MEGA-03. Thử cap đúng bằng used, thấp hơn 1 và tình huống hủy khi đầy. Hạ sức chứa không xóa hàng cũ |
| RNG, mẫu, tutorial | FARM-01..03, LUCK-01..02, MEGA-01..02, OFF-10. Đổi thứ tự nhiệm vụ, nhận táo ở cả hai nguồn, load khi pending đã chốt. Thử bỏ qua VIP và giữ lại các mẫu |
| Tỷ lệ, quota, ETA, nâng cấp | EXP-01..15, ALLOC-BLOCK-01, RES-01..03 theo phạm vi. Thử đủ hàng đúng lúc xe về, đổi cấu hình giữa đơn, quay lại tuyến cũ, nhận dần phần pending |
| Calendar hoặc scheduler | SIM-01..03, CLOCK_01, OFF-02, OFF-09, EVENT-CAP-01, NIGHT-01, FEST-01, VIP-OFF-01, QUEST-ROLL-01. Trước, đúng và sau biên UTC 1 ms, đổi timezone và reload |
| Schema, lưu, lifecycle, worker | SAVE-01..10, WEB-02..04, OFF-01..10 theo phạm vi. Thử cả đóng ngay sau commit, tab cũ ghi lại, schema tương lai và pack cũ khi offline qua phiên bản |
| Pool, atlas, audio, build path | WEB-01, VIEW-01..02, AUDIO-01, UI-07, SHOP-03, LUCK-02. Xem [bài đo nặng](PERFORMANCE.md) khi đổi chi phí render |

Mở từng hàng gốc ở [§11.3–11.5](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3274-L3361) và [§11.9](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3420-L3440) để chọn đúng phạm vi. Thay đổi chỉ ảnh hưởng trình bày không đòi chạy toàn bộ ma trận kinh tế. Không sửa kỳ vọng để hợp thức hóa lỗi. Khi có thay đổi luật đã chốt, giữ cả ca save cũ và ca phiên bản mới.
