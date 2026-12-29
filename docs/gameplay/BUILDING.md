# Đất, đặt, dời và cất công trình V3

[WORLD_PROGRESSION](WORLD_PROGRESSION.md) sở hữu giới hạn và quyền đất; [WORLD_DESIGN](../design/WORLD_DESIGN.md) sở hữu footprint/đường đi; [balance](../economy/WEB_BALANCE_V3.md) sở hữu giá; [Master §6.13](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-6.13) giữ quy tắc depot. P02/P04 đặt nền, P17/P18 bổ sung business expansion.

## Loại vị trí và lệnh

Production plot dành crop/pen: Family 12 shared, Growing 36 shared; Empire home36 crop và ranch36 animal. Service bay dành processor/warehouse; store có lot/envelope riêng. Entity ID không chứa tọa độ; location có mapId và plot/bay ID.

| Lệnh | Điều kiện trước commit | Kết quả |
|---|---|---|
| PurchasePlot | Map/stage hợp lệ, có link trong parcels v2 tới đất đã sở hữu, nằm trong eligible set, đủ tiền theo ordinal | Mở đất trống, không tự tạo crop/pen |
| PlaceBuilding | Đúng loại đất/bay, footprint trống, đã sở hữu, đủ phí hoặc kit, có đường tới điểm tương tác | Tiêu đúng nguồn đã preview, tạo entity và một placement |
| MoveBuilding | Destination cùng map và đúng loại hợp lệ, không đè đường/collider, store chỉ trong service envelope cho phép | Giữ ID, cycle, level, feed, reserve, pending và RNG stream |
| PackBuilding / PlaceStoredBuilding | Nguồn trống, ngừng, không cycle/mẻ/pending; warehouse mới còn đủ capacity | Giữ ID/level/config trong depot, đặt lại miễn phí, auto-run tắt cho tới xác nhận |
| ExpandBusiness | Preview hợp lệ, gate/cost/capacity và writer revision đúng | Chuyển topology/tài sản nguyên tử qua protocol riêng |

Mua đất tiếp theo ở home sau initial r0c0 chỉ có thể là r0c1 hoặc r1c0 khi chưa có ô khác. Chéo r1c1 không hợp lệ. Giá ô thứ hai150, thứ ba300; nguồn số là balance. Không tính store vào owned production count.

Store chính, bệ Mega, đường và dịch vụ cố định không được cất. Khi di chuyển thường, kiểm đường từ spawn đến mọi điểm tương tác; source đứng nguyên trong preview, cancel không gửi mutation. Protected lane là điều kiện logical không được xây đè. Preview tại chỗ nhắc người chơi tránh avatar đang đứng; sau một placement hợp lệ, view đưa actor sang điểm đứng gần nhất. Vị trí avatar/NPC cosmetic không là predicate của command, nên đổi active map không đổi kết quả placement. Store layout edit dùng transaction toàn batch riêng trong [Supermarket Design](SUPERMARKET_DESIGN.md).

## Expansion không dùng quy tắc packing thường

Grand Opening chuyển store/processor/warehouse sang market, giữ mọi crop/pen home. Great Ranch chuyển mọi deployed pen sang ranch theo entity ID/row-major, giữ cycle và output đang kẹt. Không ép làm trống nguồn để dùng PackBuilding. Land grant ranch `max(6, số deployed pen)`, tối đa36; home ownership không giảm. Packed pen không tăng grant. [BUSINESS_EXPANSION](BUSINESS_EXPANSION.md) và [MAP_MIGRATION](../architecture/MAP_MIGRATION.md) chốt thao tác, retry, backup và receipt.

## Phản chứng

- PurchasePlot r1c1 từ initial r0c0 bị chặn; sau khi mở r0c1, r1c1 hợp lệ. Double-click không mua hai lần; UI-01/02 kiểm zoom và click sau resize.
- BUILD-01/03: dời processor đang chạy giữa hai service bay giữ mẻ; cất lúc chạy bị từ chối. Khi trống và dừng, cất/đặt lại giữ level và không thu phí lại.
- BUILD-02: cất kho phụ khi lượng dùng đúng cap sau cất thì được, vượt một món kể cả locked thì bị chặn. Không dùng production plot làm warehouse.
- F20_FULL_FARM: 36 ô mixed, đổi một crop trống sang pen; service bay máy độc lập. F53 Empire: home không nhận pen mới, ranch không nhận crop; mọi cửa/đường còn truy cập được.
- MIG cases: zero pen,36pen, full inventory, pending, active contract và reload từng biên. Expansion hợp lệ không bị idle-only packing rule chặn.
