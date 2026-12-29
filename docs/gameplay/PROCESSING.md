# Máy và quyền sử dụng nguyên liệu

P07.04–P07.06, P07.13–P07.16, P09.05, P09.11, P11.05. Đọc [công thức và giá](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-5.8), [owner của reserve](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-3.6), [policy và thứ tự router](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-6.10) và [UI từng trạng thái](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-8.13).

## Truy vết một mẻ nước ép

| Mốc | Số phải đối chiếu |
|---|---|
| Nhận gói táo | 3 apple trong kho, owner `quest:tut.juice_1`, free 0 nếu không có táo khác |
| Bắt đầu lần đầu | Chuyển owner sang máy được chọn và tiêu 3 trong một giao dịch. Snapshot recipe, input đã tiêu, số mẻ, output và mốc hoàn thành |
| Sau 30 giây work | Tạo đúng 1 `apple_juice` qua pending rồi chuyển theo [router](INVENTORY.md). Nếu kẹt thì dừng mẻ mới |
| Tiếp kệ rồi bán | Ghi biên lai theo giá thanh toán, 600 ở giá cơ bản. Không cộng thêm XP crop |

Nếu chủ bỏ giữ và bán táo, dùng hàng free trồng tiếp. Không tự khôi phục quà. Hai máy cần cùng SKU dùng ưu tiên rồi ID. Chỉ giữ bộ đủ cho mẻ nguyên. Mặc định giữ 1 mẻ kế, các lựa chọn 0/1/2/5 tính theo batch đã cấu hình. Đổi cấu hình trả phần giữ thừa về free. Repeat sau khi chọn và xác nhận recipe. Dừng sau mẻ vẫn nhận output.

## Phản chứng

- `MACH-01`, `MACH-02`, `INV-03`. Dời máy, đặt recipe tiếp theo, lấp kho, đóng tab khi xong rồi giải phóng chỗ từng phần. Xem log đúng một lần trừ và một lần tạo, recipe mới chờ mẻ cũ và pending xong.
- `MACH-03`. Với 5 táo và công suất 2, partial bật chạy 1 mẻ, còn 2 táo. Tắt partial, thử cùng đầu vào, không được chạy đủ 2 mẻ bằng nguyên liệu thiếu.
- `EXP-07`. Đơn cần 10 apple + 5 juice từ kho rỗng cần ít nhất 25 apple. Kiểm tra P11 tương tự cho bread và cheese đi vào pizza. Kem chỉ nhận milk + apple. Không kế thừa chất lượng nguyên liệu hay roll Lucky trên thành phẩm. UI so cơ hội bán nguyên liệu theo demand hiện hành.

## Service bays và nhiều map

Processor đặt trong service bay riêng: tối đa12bay Family và36bay ở market, không dùng production plot. Grand Opening dời mọi deployed processor cùng ID/mẻ/input đã tiêu/reserve/pending và next-policy; không yêu cầu đợi idle hoặc dùng PackBuilding. Business Overview quản lý recipe/queue từ xa. Map active không quyết định máy chạy; reload/đổi map không trừ input hoặc tạo output lần hai.
