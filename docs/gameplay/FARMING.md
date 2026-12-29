# Ruộng, hạt và vụ thu

P03.01–P03.06, P03.10, P04.06–P04.07, P07.07–P07.09, P09.01 và P11.03. Dùng [17 giống](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-5.3), [Seed Chests](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-5.4), [đồng hồ work](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-3.3) và [máy trạng thái ruộng](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-6.1).

## Ranh giới của một vụ

1. Plant requires an empty field and an eligible permanent right. Snapshot field level, seed level, yield, modifiers and required work for this cycle. Upgrades apply next cycle.
2. `Growing` nhận work theo từng đoạn. `WaterField` cộng 10% work yêu cầu một lần mỗi vụ. Sprinkler dùng chung lượt. Mưa tăng tốc đúng đoạn có hiệu lực. Phần tưới vượt ngưỡng không chuyển vụ. Khi chín, lưu `weatherAtMaturity`. Để lâu ở `Ready` không thêm sản lượng.
3. `Harvest` hợp lệ gọi [Lucky](LUCKY_HARVEST.md) khi hệ thống đã mở, ghi sản lượng và dẫn lô qua [router](INVENTORY.md). Dư tại nguồn thì `OutputBlocked`. Chỉ khi hết pending mới trở về `Empty` hoặc tạo đợt quả tiếp cho cây lâu năm. Cây lâu năm không mua lại hạt mỗi vụ, vẫn cần thu quả cũ.
4. Planter reports WaitingUnlock for missing rights. Confirm work loss on cancellation. No XP, RNG, refund or loss of rights. Moves preserve the cycle.

## Thử các cách làm lệch kết quả

- `FARM-01`, `FARM-02` và `OFF-03`. Cùng vụ, gửi thao tác tay và tự thu đồng thời, rồi thử thêm Tractor khi đã chuyển lô. Chỉ một vụ được ghi. Tắt Harvester trước lúc rời một ngày, so với trạng thái chín chờ thu.
- Đổi vị trí ở sát lúc chín rồi đợi qua mưa mới thu. Kiểm tra ID, stream và profile đã lưu. Quan sát cả nhãn chín khi thu gọn cửa sổ PC khi giảm chất lượng.
- Replant at zero even with shelf stock. Reject pending output, locked types and repeated command effects. No rescue payouts.

Với rương và vật tư, xem [catalog](../economy/CONTENT_CATALOG.md).
