# Ruộng, hạt và vụ thu

P03.01–P03.06, P03.10, P04.06–P04.07, P07.07–P07.09, P09.01 và P11.03. Dùng [17 giống](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1067-L1100), [Seed Shop và cứu trợ](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1102-L1121), [đồng hồ work](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L535-L562) và [máy trạng thái ruộng](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1269-L1294).

## Ranh giới của một vụ

1. `Plant` xác thực ruộng trống, giống đã mở và nguồn hạt. Tiêu đúng một quyền, gói hoặc khoản mua hợp lệ. Chốt crop, level, yield, modifier, required work và nguồn hạt cho `cycleId`. Nâng level lúc cây đang lớn chỉ tác động từ vụ sau.
2. `Growing` nhận work theo từng đoạn. `WaterField` cộng 10% work yêu cầu một lần mỗi vụ. Sprinkler dùng chung lượt. Mưa tăng tốc đúng đoạn có hiệu lực. Phần tưới vượt ngưỡng không chuyển vụ. Khi chín, lưu `weatherAtMaturity`. Để lâu ở `Ready` không thêm sản lượng.
3. `Harvest` hợp lệ gọi [Lucky](LUCKY_HARVEST.md) khi hệ thống đã mở, ghi sản lượng và dẫn lô qua [router](INVENTORY.md). Dư tại nguồn thì `OutputBlocked`. Chỉ khi hết pending mới trở về `Empty` hoặc tạo đợt quả tiếp cho cây lâu năm. Cây lâu năm không mua lại hạt mỗi vụ, vẫn cần thu quả cũ.
4. Planter thiếu đầu vào hiển thị `WaitingSeed` và cách mua. Đổi giống khi đang có cây cần xác nhận mất hạt hoặc cây cũ. Hủy không hoàn hạt và không roll, không XP. Di chuyển giữ vụ.

## Thử các cách làm lệch kết quả

- `FARM-01`, `FARM-02` và `OFF-03`. Cùng vụ, gửi thao tác tay và tự thu đồng thời, rồi thử thêm Tractor khi đã chuyển lô. Chỉ một vụ được ghi. Tắt Harvester trước lúc rời một ngày, so với trạng thái chín chờ thu.
- Đổi vị trí ở sát lúc chín rồi đợi qua mưa mới thu. Kiểm tra ID, stream và profile đã lưu. Quan sát cả nhãn chín trên mobile khi giảm chất lượng.
- Giữ một món chờ bán trên kệ hoặc một mẻ máy đang chạy khi ví dưới giá hạt. Không được nhận cứu trợ. Chỉ khi không còn tiền mua hạt, hạt dùng được, hàng bán được hay nguồn sắp cho hàng, cấp một quyền gieo carrot vào ruộng trống có sẵn. Kiểm tra cả pending trước khi cấp.

Với shop xoay kỳ, xem [catalog](../economy/CONTENT_CATALOG.md).
