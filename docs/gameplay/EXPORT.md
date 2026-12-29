# Xuất khẩu từ đề nghị tới chuyến kế

P08.01–P08.10, P09.10–P09.12, P10.14, P11.08–P11.09 và P12.08. Đọc [điều kiện, tuyến và milestone](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-7.1), [quota và chu kỳ offer](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-7.3), [ngoại lệ tutorial](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-7.4), [quy tắc giao và hủy](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-7.5) cùng [bốn tab Export](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-8.16).

## Từ mở bến tới ký gửi

Mở ở Stage Growing sau Grand Opening, khi quầy từ tier4 và đã bán lẻ ba SKU khác nhau. Kiểm tra lịch sử biên lai, không đếm biến thể cùng SKU hay nhập kho. Quest nhà hàng không dùng slot. Ba thẻ thường Express, Standard, Bulk có một Express nguyên liệu cơ bản khả dụng. Mở bảng nhiều lần giữ cùng seed, tuyến, loại, slot và kỳ 5 phút. Chọn thẻ cũ đúng biên kỳ phải báo `EXPIRED_OFFER`.

`AcceptOrder` kiểm tra slot, nguồn và offer. Chốt ID, quota, đơn giá gốc, thưởng, route, type, content version và deadline nếu có. Đơn thường không có hạn. Chỉ tutorial dùng nguồn hiện tại để đặt mục tiêu 3 phút tại 25%, chặn trong 4–60 món khi có nguồn. Nếu rate 0 thì nêu cách sửa. Ở 4 carrot/phút sau chia, 12 carrot trả 384 và 10 RP. Người chơi có thể góp sớm qua `DepositOrder` từ free sau preview.

Với đơn thường, dùng `Qroute` cố định cùng trọng số loại và SKU ở §7.3. Express tuyến 1 có thể là 40 carrot hoặc 10 apple. Cùng ngân sách 1.600 nhưng chọn juice cần làm tròn lên 3 món trị giá 1.800. Tiền thưởng khi giao là 1.440 từ tổng thực. Không định giá lại sau nâng cấp.

## Khi đang chạy

- Sau bảo vệ và reserve, áp mỗi tỷ lệ 0/25/50/75/100% đúng một lần cho lô mới. Giữ dư từng SKU và đơn qua đổi tỷ lệ, bỏ dư khi kết thúc. Dừng tại quota. Thử `EXP-01` đến `EXP-03` và `ALLOC-BLOCK-01` theo [kho](INVENTORY.md).
- Theo [đồ thị dự báo](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-7.6), dùng bản sao state, không tác động RNG thật. Phân biệt chủ động và rời game, dùng nguyên liệu một lần, xét ngân sách và pending. ETA giao lấy thời gian lớn hơn giữa đủ hàng và xe sẵn sàng. Không có nguồn thì nêu nguyên nhân. Giới hạn dự báo 30 ngày không giới hạn offline. Đo cache HUD 2 giây, debounce 300 ms và tiến độ job 500 ms của worker.
- Khi đủ, `Ready` giữ cargo riêng. `DispatchOrder` chỉ thành công khi xe sẵn sàng. Tiêu cargo, trả tiền và RP, tăng số chuyến, đánh dấu Delivered và đặt cooldown trong một giao dịch. Tutorial 0, Express 60, Standard và milestone 180, Bulk 600 giây work. Có thể nạp đơn kế khi xe chưa về.
- Hủy Active hoặc Ready trước khi giao phải hoàn đủ hàng vào kho và chờ nhận. Tới deadline sự kiện thì hết hạn trước giao, không RP. Replay chỉ có một kết quả cuối. Kiểm tra `EXP-04` đến `EXP-09` và `SAVE-03`.

## Sau chuyến đầu

[Auto Dispatch](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-7.7) mở miễn phí sau 3 Delivered hợp lệ, tính tutorial, mặc định tắt. Chọn queue tối đa 3 template thường đã chốt hoặc lặp một mẫu thường đã hoàn thành tại tuyến hiện tại. Mỗi lần có ID, cargo và dư mới. Không tự đổi tuyến, lặp tutorial, milestone, event hoặc VIP. Thử `EXP-10` đến `EXP-13` với đơn đủ sau 30 giây nhưng xe Express bận 60 giây work.

Sau 5 chuyến một tuyến cần thêm một milestone riêng, không đòi SKU chỉ mở ở tuyến đích. Tutorial tính một chuyến tuyến 1. Kiểm tra `EXP-14`, `EXP-15` và [Galaxy sau tuyến 10](PROGRESSION.md).
