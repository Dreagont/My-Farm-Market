# Từ đơn nhà hàng đến một chuồng tự chạy

P07.01–P07.03, P07.11, P07.13, P09.05, P11.06. Xem [đơn 8 carrot](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-6.11), [bảng loài, biến thể và feed](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-5.7), [cấu hình công suất](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-7.8) và [các trạng thái chuồng](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-8.13).

## Mở đường tới quả trứng đầu

Sau Rush đầu hoặc khi đã bán và nhận apple, mở đề nghị nhà hàng. `tut.restaurant` có kho riêng, không dùng slot Export. Nhận 8 carrot thường, có thể giữ cho nhiệm vụ từ vụ tới hoặc góp hàng có sẵn. Hủy trả đúng phần đã góp về kho hoặc chờ nhận. Hoàn tất tiêu cargo, cấp một kit chuồng gà và 20 `feed_basic`, mở wheat, không tăng tiền, RP hay số chuyến.

Hết chỗ thì kit nằm trong vật tư. Dẫn tới mua hoặc dời ô hợp lệ. Đặt trên ô trống đã sở hữu. Một chuồng gà level 1 tiêu 1 feed đầu mẻ, đủ 45 giây work cho 2 egg. Đưa hàng qua [router](INVENTORY.md). Hết feed chỉ chặn chu kỳ kế tiếp. Panel phải dẫn đúng nguồn mua, kể cả khi chưa có Auto Feeder.

## So các trường hợp dễ nhầm

- `F10_MIDGAME` có gà, bò, ong. Thiếu feed hoa thì ong ngừng, feed cơ bản không thay thế. Tăng batch đòi cả feed và output theo đúng số mẻ nguyên đủ đầu vào. Kiểm tra `MACH-03` mở rộng cho chuồng, `INV-03` khi output bị chặn và `OFF-05` khi giới hạn ngân sách.
- P11 giữ cừu, vịt, dê và thêm heo/truffle; heo cần Empire, T7, route4. `duck_egg` khác `egg`, `goat_milk` khác `milk`. Golden Hen vẫn là gà và cho `egg`. Chuyển biến thể khi đủ điều kiện chỉ áp từ biên chu kỳ, giữ ID, level và vị trí. So mẻ cũ 1 feed cho 2 egg, mẻ mới 2 feed cho 4 egg ở level 1.
- Đổi zoom từ gần sang xa. Số sprite giảm từ tối đa 3 xuống 1 mỗi chuồng. Chụp trạng thái hết feed và đối chiếu số mẻ, không cho vị trí camera can thiệp ledger.

## Chiều sâu V3 và relocation

[ANIMAL_FARM_DESIGN](ANIMAL_FARM_DESIGN.md) chốt feed quality, habitat0–3, mastery từng loài và exact preview. Không có offline comfort decay, breeding/genetics chưa thuộc1.0. Pen có feeder/collector component, không chiếm thêm plot. Family/Mixed dùng chung đất crop/pen; Empire ranch chỉ pen, home chỉ crop. Great Ranch giữ ID, variant, level, mẻ/feed đã tiêu, work remainder, policy và pending của mọi deployed pen, kể cả36pen. Packed pen không tăng land grant. Các actor hữu hạn không quyết định số lượng output.
