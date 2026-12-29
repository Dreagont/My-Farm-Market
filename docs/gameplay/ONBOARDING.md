# Hướng dẫn theo sự kiện và đường phục hồi

P03.09–P03.10, P06.10, P07.01, P07.14, P08.13–P08.16 và P12.13. Ghép từng `tut.*` trong [19 quest, điều kiện và quyền V3](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-7.13) với [sự kiện hoàn thành và đường phục hồi](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-8.20). Dùng cùng ID cho selector và theo dõi tiến độ. Xem [phương pháp đo](../economy/FIRST_30_MINUTES.md).

## Đừng đồng nhất lời nhắc với điều kiện

Lưu riêng trạng thái được đề nghị, quyền đã cấp, dấu hoàn thành và trạng thái kinh tế. Khi người chơi mở bảng, chỉ đọc dữ liệu. Khi có sự kiện thật, cập nhật cả bước đã hoàn tất trước khi được ghim. Ví dụ mua Harvester mở cấu hình, còn kiểm tra hoàn thành hướng dẫn cần quan sát một lượt tự thu hợp lệ. Với nước ép, tạo thành phẩm xong thì hướng dẫn tiếp cách bày nếu chưa bán. Với chuyến đầu, phải có receipt Dispatch.

Ghim tối đa một mục tiêu chính từ gieo → bán → đất → quầy → dây chuyền → bến → nghiên cứu. Chỉ ghim một nhánh phụ có thể làm ngay. Giữ mục tiêu tier 3 và Auto Planter trong checklist dù không có popup tặng quà. Bỏ hướng dẫn ẩn chỉ dẫn, không hủy entitlement. Trong Rush, bảo vệ nút tiếp hàng khỏi thông báo Mega và Truck.

## Đường đi khác phải thử

- `F00_NEW`, `WEB-02` và `FARM-03`. Bỏ hướng dẫn, mua ô sản xuất thứ hai ở vị trí khác, thu giống khác trước carrot, reload. Chỉ lần thu carrot hợp lệ đầu sau mở ô mới thay một món bằng Golden.
- Mở tier 2 và ô sản xuất thứ hai, bỏ qua Truck. Nhận `grant.tut.apple_gift` tại Seed Chests rồi quay lại xe. Chỉ có một rương Apple và ba apple dự trữ. Bỏ giữ rồi bán thì trồng lại, không nhận thêm.
- Không mua tier 3 trước Rush, từ chối VIP, trưng bày Mega và không bán Golden. Dùng nguồn bán thường. Kẹt chỗ đặt chuồng thì giữ kit. Đổi hết nguồn carrot thì chỉ cách trồng lại để giao nhà hàng.
- `EXP-09` và `RES-01`. Giao trước khi panel Research được giới thiệu, reload rồi mở lại. RP vẫn đúng một lần, có thể mua ngay khi đủ. Ghi bước và nơi khôi phục từng nhánh theo [ma trận ngoại lệ](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.8).

## Thay đổi stage và onboarding V3

First 30 ưu tiên Family và Expansion Preview. `tut.store_4` hoàn khi Grand Opening commit, không phải một lần UpgradeStore riêng. `tut.buy_plot_3` giữ ID legacy nhưng nghĩa là production plot thứ hai giá150. VIP/Export/Research theo sau expansion, không ép ở phút30. Store Level sớm vẫn là lựa chọn hợp lệ, không khóa bằng timer để giữ nhịp chuẩn. Great Ranch và map switcher dùng tutorial theo sự kiện stage/entity thật; Skip cinematic không bỏ grant hoặc quest. Các entitlement cũ và mới có ID riêng, relocation không reset offered/granted/completed. Xem [Business Expansion](BUSINESS_EXPANSION.md) và [World Progression](WORLD_PROGRESSION.md).
