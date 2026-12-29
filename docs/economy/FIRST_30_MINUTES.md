# First 30 minutes và mốc mở rộng V3

P03/P04/P07 tạo vòng Family; P16 review hình/gameplay; P17 mở market; P08 giới thiệu Export/Research sau expansion. [Master §7.13](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-7.13) giữ đủ19 quest ID/quyền; [§11.7](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.7) mô tả buổi chơi; [model report](ECONOMY_MODEL_REPORT.md) là kết quả mô hình đang dùng.

## Ba loại bằng chứng khác nhau

**Sổ tính toán:** chạy `node tools/economy/run.mjs check` và test economy. Controller bước một giây, chủ động thao tác ngay, giá/yield/cycle thật từ config; một Golden hướng dẫn được giữ, không cộng lợi nhuận Lucky ngẫu nhiên. Ledger tiền và từng SKU đối soát sau mỗi bước. Chest/feed, đất, tool, juicer, paid expansion và đơn đầu đều có khoản thật. Output không có chỗ ở pending nguồn và chặn mẻ mới.

**Mô hình chiến lược:** baseline có/không Rush, kho nhỏ, không mua tool và nâng Store Level sớm dùng cùng giá/gate. Không được chỉ chọn một controller cho ra đúng khoảng45–90 rồi gọi đó là thời gian cân bằng. Chiến lược throughput chủ động có thể mở Grand Opening sớm hơn đáng kể; báo cả kết quả nhanh và phần model bỏ sót. Không tự tăng giá để làm đẹp báo cáo.

**Buổi chơi thật:** profile trắng trên build production, input/UI thật, RNG/lịch thật, có thời gian đi bộ/đọc/sai thao tác. Ghi cả người bỏ bước/thoát sớm, không coi offline tiếp tục là họ đã hiểu hệ thống. Không gọi controller, scripted browser walkthrough hoặc dev fixture là playtest người mới.

## Mốc quan sát

| Mốc | Mong đợi thiết kế | Cần kiểm tra |
|---|---|---|
| 1 phút | Một sale, hiểu harvest khác bán | Tiền chỉ tăng từ receipt |
| 5 phút | Mở thêm đất/T2–T3, có mục tiêu gần | Người chơi hiểu giá và quyền Golden |
| 10 phút | Đã thấy automation, một chuỗi táo/juice hoặc chicken/egg | Input/reserve và policy dễ hiểu |
| 15 phút | Chủ động chọn tăng supply hay checkout/stock | Bottleneck chỉ đúng khâu; nâng không hứa sai lợi ích |
| 30 phút | Family phát triển, thường6–10ô tùy đường chơi, biết mục tiêu khu thương mại | Không bắt sở hữu mọi máy/loài hoặc đã xong Research |
| Giờ đầu | Có thể mở market hoặc đang chuẩn bị rõ ràng | Map transition/camera/remote management dễ dùng |
| Sau Grand Opening | Export đầu và Research theo điều kiện | Cargo/payout đúng, không reset quyền cũ |

45–90phút là mục tiêu người mới cho expansion1, không floor. Great Ranch8–16giờ là giả thuyết dài hạn chưa xác minh; T9/Galaxy cũng cần portfolio/long-term test thật. Ghi độ lệch và nguyên nhân, không sửa timestamp hoặc cho thêm tiền để đủ checklist.

## Nhánh không may mắn và phục hồi

Bỏ Rush/Mystery Truck/VIP, giữ Golden, trưng bày Mega, không trúng mutation hiếm; vẫn có đường mở rộng bằng sản phẩm thường. Nếu bán ba apple được tặng sau khi bỏ reserve, trồng từ quyền Apple vĩnh viễn để tự bù; không phát thêm grant. Kit chicken có thể cất khi hết chỗ. Nếu trồng hết loại khác, quest nhà hàng chỉ đường trồng carrot lại.

Đo cả thứ tự đất trước quầy, Store Level trước tier, kho nhỏ, automation tắt, no-animal và pen-heavy. Sau expansion, so từng location/SKU/cycle/pending và quyền sở hữu; đổi map không thay ledger. Cuối phiên ghi build/version, thời điểm từng milestone, quyết định của người chơi, khoản chi/thu, tồn, lỗi UI, bước đã bỏ và mong muốn quay lại.

Compare the [orchard-1 controller](ECONOMY_MODEL_REPORT.md) with no purchase, one, ten, ten duplicates and 64 seeded ten-opening runs. At each checkpoint separate chest spending, paid units by SKU, actual revenue and unsold supply. Force zero coins after duplicate batches, replant, earn free discoveries and sell six ordinary types. Repeat with realistic input delays in P14.
