# Kinh tế chung và logistics · V3.0

Một doanh nghiệp có một Wallet, currency, Research Points, inventory ledger, collection, achievements, rank, contracts và simulation clock. [WEB_BALANCE_V3](../economy/WEB_BALANCE_V3.md) sở hữu số; trang này sở hữu quyền chuyển và bảo toàn. Mỗi map chỉ là nơi đặt entity và xem hoạt động.

## 1. Luồng và quyền sở hữu

Crop/animal source → global storage/reserve → processing → retail hoặc export → recognized revenue → reinvestment. Nguồn có thể xuất thẳng tới escrow/kệ theo router đã mở; mũi tên mô tả quyền sở hữu, không bắt tạo bản sao vật phẩm ở mỗi trạm.

| Location | Giới hạn và chủ sở hữu | Ai được tiêu |
|---|---|---|
| `warehouse.free` | Global warehouse capacity | Lệnh/policy hợp lệ |
| `warehouse.reserved` | Tính cùng capacity với free/locked; một owner | Đúng machine/quest đã giữ |
| `warehouse.locked` | Cùng capacity; giữ economic/protection key | Chỉ lệnh chủ động sau mở khóa hợp lệ |
| `store.shelves[shelfId]` | Capacity từng shelf và tổng retail | Retail service, explicit unstock có chỗ |
| `order.escrow[orderId]` | Không vượt quota snapshot | Dispatch/cancel/expiry của đúng đơn |
| `source.pendingOutput` | Tối đa một cycle/batch đang chặn | Router nhận dần; không tạo cycle tiếp |
| `machine.inProcess` | Input đã tiêu, output mới là dự kiến | Không trả lại input vì đổi map/move |
| `collection.protected` | Chỉ specimen/pile đủ quality | Bán chủ động hoặc chuyển về kho theo capacity |
| `reclaim.pending` | Chỉ refund/recovery có provenance | Nhận phần còn lại, không sinh lần hai |

Map không thêm location `cropInventory`/`animalInventory` chứa cùng món với warehouse. Xe trang trí không giữ authoritative cargo. Nếu xe export có cargo, đó chính là escrow được trỏ tới, không phải copy bên trong vehicle object.

## 2. Logistics 1.0 không có thời gian vận chuyển nội bộ

V3 chốt **internal transfer latency = 0**. Một transfer hợp lệ đổi owner/location tại timestamp router hoặc command; không cần người chơi chở từng quả giữa map. Máy lấy reserve từ kho chung dù không render market. Driver animation, trolley và truck chỉ minh họa batch transfer đã có ID. Animation đến đích không phải mốc tạo hàng.

Zero travel latency không có nghĩa mọi dịch vụ có throughput vô hạn. Từ T4, automatic shelf transfer còn cần credit xử lý của restocker theo [Supermarket Design](../gameplay/SUPERMARKET_DESIGN.md). Hàng chưa đủ credit nằm ở warehouse/source pending thật; không nằm trong một xe có bản sao. Manual StockShelf là command chủ động riêng, vẫn chuyển hàng thật với quyền và capacity đã kiểm.

Export giữ cooldown phương tiện theo work clock đã định nghĩa, tách khỏi vận chuyển home↔market↔ranch. Không thêm hai lần thời gian chờ vào ETA. Nếu sau 1.0 thêm logistics delay, phải version simulation với một location inTransit độc quyền, reservation/capacity rules và test conservation mới; không lén thêm timer trong view.

## 3. Router xác định và không chia lô lại

1. Resolve output economic key: SKU, size, mutation, Double Money, specimenId/protection policy. Tách sample đủ điều kiện bảo vệ trước automation; không biến hàng thường thành archive miễn phí.
2. Giữ input cần thiết: quest priority 0; machine mặc định 100, người chơi được đổi thứ tự; hòa bằng stable ownerId. Reserve cả bộ nguyên liệu cho một số mẻ đã cấu hình 0/1/2/5; không giữ vô hạn.
3. Phần còn lại xét export một lần theo `(SKU,activeOrderId)`. `raw=q*r+d`; lượng dự định `raw div10000`; dư mới `raw mod10000`; lượng thực=min(dự định, quota còn). Phần vượt quota quay kênh thường, không thành nợ của đơn mới.
4. Nếu Auto Stocker và shelf rules cho phép, chuyển phần kênh retail vào kệ phù hợp theo priority/category/available capacity. Family dùng crate-loader tức thì đã mở; từ T4 phải có assigned restocker và đủ transfer-service credit. Direct production→shelf, warehouse→shelf và retry pending cùng tiêu một ledger credit, không có allowance riêng cho mỗi đường hoặc map. Không có tool/worker/credit thì giữ free/pending; tiếp tay vẫn là command riêng.
5. Phần còn lại vào warehouse.free trong capacity. Đích đầy thì giữ tại source.pending với operationId, allocationBatchId, đã chia, orderId và lượng từng kênh còn. Source dừng cycle mới, các consumer khác tiếp tục để giải phóng.
6. Khi có chỗ, chỉ chuyển phần đã quyết định. Không áp export ratio lần nữa lên pending cũ hay toàn bộ warehouse mỗi tick. DepositOrder từ tồn free là lệnh chủ động riêng.

Scheduler ưu tiên toàn doanh nghiệp, không đi qua `maps[active]` trước. Tắt render ranch không thay thứ tự máy lấy milk. Thay reserve/recipe chỉ tác động tương lai, trả phần chưa tiêu về free; không lấy lại input đã vào mẻ. Đổi map hoặc migration không reset allocation remainder.

Restock rate per worker là `max(2, tierBaseRate / (tier.includedCrew - tier.checkoutLanes)) × R(checkoutLevel) × (10000 + 500 × trainingLevel) / 10000` từ T4, tính hữu tỉ theo work clock. Mẫu số dùng crew/lane baseline trong catalog, không dùng số worker hiện được thuê hoặc phân công. Tắt một worker làm giảm tổng service thật; không tăng suất các worker còn lại. Giữ phần credit lẻ dưới một unit, bỏ cơ hội nguyên không dùng được khi không có hàng/đích; không tích credit trong thời gian disabled hoặc đổi map. Rush không tự nhân tốc độ nhân viên. Cùng timestamp phải debit credit atomic với item transfer trước khi đường routing khác có thể dùng nó.

## 4. Ví dụ bắt buộc để triển khai

| Input | Quyết định | Output phải khớp |
|---|---|---|
| 120 apple từ home; machine reserve 20; export 25%, thiếu 10 | Reserve trước, cap theo thiếu thực | reserve 20 + escrow 10 + free/shelf 90 =120 |
| Bốn lô 1 carrot, export 25%, đơn đủ chỗ | Giữ dư 2500 mỗi lô | Export lần lượt 0,0,0,1; kênh thường tổng 3 |
| Lô 100 carrot, kho/kệ đầy; export 25% | Xe nhận 25,75 pending thường | Nhận 75 qua 10 lần vẫn escrow 25, không đạt 43 hoặc 100 |
| 3 apple input cho juice, pending bị chặn khi xong | Tiêu lúc StartBatch, tạo output lúc complete | Apple giảm 3 đúng một lần; apple_juice tăng 1 đúng một lần |
| Ranch tạo milk khi người chơi ở home | Cùng router/global warehouse | Reserved milk sẵn sàng cho cheese ở market tại cùng timestamp |
| Store kệ 0, Rush active, animation 120 NPC | Thiếu hàng | Qty bán 0, revenue 0, NPC biểu diễn out-of-stock |
| T4 một restocker nền 2 unit/s, kho 10 carrot, source tạo 10 ở t=1 s, kệ trống, checkout tắt | Hai đường direct-output/warehouse tranh cùng 2 credit sau 1 work second | Tổng chỉ 2 carrot lên kệ, kho 18; không được 4 hoặc 12 vì cấp credit lại cho mỗi đường |

Đây là kỳ vọng fixture. Bộ tài liệu không khẳng định engine game đã chạy các ca trên.

## 5. Retail độc lập NPC mà vẫn có quyết định bố trí

Store service dựa trên demand, checkout lanes/cashiers, restock capacity, preference mix, shelf category/assignment và layout hợp lệ. Hình học layout là dữ liệu simulation; chỉ được xác nhận layout còn đường từ entrance tới shelf/checkouts. Cosmetic A* mỗi NPC không cấp service token. Chuyển map không bỏ các giới hạn kinh tế của một layout.

Mỗi receipt tiêu lượng thực trên shelf rồi tăng coin/lifetimeRetailRevenue cùng ledger. Aggregate transaction được phép khi cùng SKU/economic key/giá và cùng đoạn tốc độ; cắt khi shelf hết, hàng tới, giá/demand/staff capacity đổi. Không tích toàn cơ hội bán của thời gian trống để bán tức thì sau restock; chỉ giữ phần service nhỏ hơn một đơn vị.

NPC/rush wave/parking density đọc demand, queue/backlog và sale cues có giới hạn. Không tạo NPC giả mua mà không có transaction tương ứng; không yêu cầu một NPC cho mỗi đơn vịqty. Khi phần presentation bị giảm theo preset, tổng sale vẫn giữ nguyên. Cashiers/staff không chỉ là animation: capacity của họ phải góp vào bottleneck query, upgrade có thay đổi đo được và tắt/không sở hữu thì rate phản ánh thiếu thật.

## 6. Tiền, rank và số lớn

`coins`, qty, RP, level lặp, XP/counters dùng BigInt; ratio hữu tỉ/bps có miền rõ. Format M/B/T chỉ dùng UI. Fee expansion là spending, không giảm lifetime revenue và không tạo rank reward tự động chỉ vì chuyển 20.000 từ wallet. Recognized revenue tính bán/giao đã commit/đang được snapshot theo ledger, không gồm gift/refund/internal transfer.

Theo từng economic key, `opening + produced + purchased + granted = closing + sold + exported + recipe/feed/Mega consumed + documented other consumption`. Closing gồm mọi physical location, cả pending/escrow/locked. Theo wallet, `opening + retail + export + gifts + refunds = closing + spending`. Recipe đối chiếu riêng từng SKU, không đòi 3 apple bằng 1 juice về số món.

Không đặt money cap để che Number overflow. Các giới hạn nhập file là resource/parser safeguards có version và phải đọc lại được mọi save mà app xuất ra; không được trở thành trần progression ngầm. Khi catalog đổi, cycle/batch/order snapshot cũ vẫn giữ; giá mới áp đúng tương lai theo SAVE_SYSTEM.

## 7. Theo dõi điểm nghẽn và remote management

`ProductionOverview` nhóm theo source/map nhưng cộng cùng ledger: actual output/min trong cửa sổ đo, configured capacity, feed/input thiếu, output blocked wall time, shelf idle, checkout saturation, order progress, source provenance. Không cộng recipe input một lần ở crop forecast rồi lại coi phần đó còn nguyên cho retail. ETA của 10 apple+5 juice từ kho 0 cần ít nhất 25 apple.

Người chơi điều chỉnh stock/export/reserve bằng một panel global. Nội dung hiện free/reserved/locked/shelf/escrow/pending, không chỉ một tổng dễ hiểu lầm. Nút tới source resolve entity location sau expansion; trạng thái source chưa tải asset vẫn có query và command hợp lệ. Cảnh báo gộp không xóa pending và không tự mua feed ngoài budget UTC đã bật.

## 8. Offline, migration và nghiệm thu

Offline dùng chính router và retail engine cho toàn bộ unlocked maps, cùng mode và work clock. Mỗi policy cần tool/permission đã sở hữu; manager không được tự quyết hợp đồng hoặc tiêu hàng khóa. Giữ exact RNG/remainders; không nhân 70% thêm vào tiền hoặcqty.

Migration chỉ thay map/placement, không luân chuyển inventory để tạo hiệu ứng. [Preservation manifest](MAP_MIGRATION.md#4-preservation-manifest) kiểm từng location và owner. LOG-01..04 trong [V3 test cases](../testing/V3_TEST_CASES.md) cộng với INV/ALLOC/MACH/EXP baseline là cổng; map parity phải so cả ledger/cursor, không chỉ số dư cuối.
