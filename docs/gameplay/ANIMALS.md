# Từ đơn nhà hàng đến một chuồng tự chạy

P07.01–P07.03, P07.11, P07.13, P09.05, P11.06. Xem [đơn 8 carrot](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1553-L1562), [bảng loài, biến thể và feed](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1175-L1197), [cấu hình công suất](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1770-L1793) và [các trạng thái chuồng](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2254-L2266).

## Mở đường tới quả trứng đầu

Sau Rush đầu hoặc khi đã bán và nhận apple, mở đề nghị nhà hàng. `tut.restaurant` có kho riêng, không dùng slot Export. Nhận 8 carrot thường, có thể giữ cho nhiệm vụ từ vụ tới hoặc góp hàng có sẵn. Hủy trả đúng phần đã góp về kho hoặc chờ nhận. Hoàn tất tiêu cargo, cấp một kit chuồng gà và 20 `feed_basic`, mở wheat, không tăng tiền, RP hay số chuyến.

Hết chỗ thì kit nằm trong vật tư. Dẫn tới mua hoặc dời ô hợp lệ. Đặt trên ô trống đã sở hữu. Một chuồng gà level 1 tiêu 1 feed đầu mẻ, đủ 45 giây work cho 2 egg. Đưa hàng qua [router](INVENTORY.md). Hết feed chỉ chặn chu kỳ kế tiếp. Panel phải dẫn đúng nguồn mua, kể cả khi chưa có Auto Feeder.

## So các trường hợp dễ nhầm

- `F10_MIDGAME` có gà, bò, ong. Thiếu feed hoa thì ong ngừng, feed cơ bản không thay thế. Tăng batch đòi cả feed và output theo đúng số mẻ nguyên đủ đầu vào. Kiểm tra `MACH-03` mở rộng cho chuồng, `INV-03` khi output bị chặn và `OFF-05` khi giới hạn ngân sách.
- P11 thêm cừu, vịt và dê. `duck_egg` khác `egg`, `goat_milk` khác `milk`. Golden Hen vẫn là gà và cho `egg`. Chuyển biến thể khi đủ điều kiện chỉ áp từ biên chu kỳ, giữ ID, level và vị trí. So mẻ cũ 1 feed cho 2 egg, mẻ mới 2 feed cho 4 egg ở level 1.
- Đổi zoom từ gần sang xa. Số sprite giảm từ tối đa 3 xuống 1 mỗi chuồng. Chụp trạng thái hết feed và đối chiếu số mẻ, không cho vị trí camera can thiệp ledger.
