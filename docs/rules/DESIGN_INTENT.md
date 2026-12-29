# Giữ đúng trải nghiệm và cơ chế tạo ra nó

Một kết quả nhìn đúng trong một lượt chơi chưa chứng minh người chơi kiểm soát được kết quả đó. Trước mỗi task, nối hành động của người chơi với nguyên nhân trong hệ thống, thay đổi dữ liệu và phản hồi họ quan sát được. Chọn một điều kiện nếu thiếu thì kết quả phải biến mất, và một yếu tố trình bày có thể thay đổi mà kết quả vẫn giữ nguyên.

## Năm câu hỏi trước khi sửa

Ghi câu trả lời ngắn theo ID vào kế hoạch task hoặc checkpoint hiện có. Với task hạ tầng, mô tả tác động đến người chơi khi hạ tầng hỏng, chẳng hạn một lần reload làm mất hàng.

| Câu hỏi | Ví dụ cho [P03.07, quầy tier 1](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2857-L2865) |
|---|---|
| Người chơi thực sự cần trải nghiệm gì? | Tự bày cà rốt rồi thấy kệ vơi khi có người mua. Để kệ trống thì mất cơ hội bán và có lý do tiếp hàng |
| Cơ chế nào tạo ra trải nghiệm đó? | `StockShelf` chuyển hàng. Scheduler dùng nhu cầu và công suất thanh toán, giới hạn bởi tồn kệ. Giao dịch trừ hàng, tăng ví, doanh thu và cập nhật SKU đã bán. Giỏ khách dùng phản hồi của giao dịch |
| Những gì phải giữ nguyên? | Quầy tier 1 chứa 10 món, bán cơ sở 1 món mỗi 5 giây có hàng. Mỗi cà rốt thường giá cơ sở 40. Thu và bày chưa sinh tiền. FPS, hoạt cảnh và số NPC không thay kinh tế |
| Cách nào nhìn có vẻ đạt nhưng sai? | Cứ sau 5 giây cộng 40, chạy động tác khách lấy hàng, cho số dư tăng đúng lần đầu dù không còn hàng |
| Dùng phép thử nào phát hiện? | Bắt đầu với một món, đi qua hai lượt phục vụ. Đối chiếu với kệ trống, rồi thay số NPC và thử reload. So số bán, tồn, ví và biên lai trong cùng khoảng |

Trước khi viết code, loại phương án không giải thích được cả hai biến thể. Đối chiếu [giới hạn bắt buộc](HARD_CONSTRAINTS.md), [các cách làm sai thường gặp](NO_SHORTCUTS.md) và [hợp đồng quầy](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L648-L660). Nếu ý định và tiêu chí đang đọc dường như xung đột, tra nguồn theo [§0.2](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L48-L56) và ghi rõ phần chưa giải quyết.

## Ví dụ độc lập với game

Muốn người lái thuyền gặp căn nhà sau khoảng 30 giây ở vận tốc hiện có `v`, đặt nhà cố định ở cuối tuyến có quãng đường tới điểm gặp bằng `v × 30 giây` khi vận tốc không đổi. Nếu vận tốc thay đổi tự nhiên, đo quãng đường đi được theo chuyển động thực. Kiểm tra ngôi nhà đã ở đó từ đầu. Dừng giữa đường 10 giây phải khiến thời điểm gặp muộn thêm khoảng 10 giây. Đi ngược phải tăng khoảng cách. Loại các phương án giảm tốc, chờ timer để sinh nhà, dịch chuyển tức thời hoặc giả quãng đường. Đây là ví dụ về suy luận, không bổ sung thuyền vào phạm vi game.

Tương tự, [lần bán đầu khoảng 30 giây](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2871-L2882) phải đến từ di chuyển, gieo, chín, thu, tiếp hàng và phục vụ. Nếu người chơi chưa bày thì không có doanh thu từ quầy, dù đã chờ đủ lâu. Đo cả thao tác và thời gian tìm nút. Khi chậm, tìm bước gây kẹt trước khi đề xuất thay đổi.

## Phép thử bác bỏ P03.07

Đây là đặc tả cho lần triển khai gameplay. Dựng đồng hồ online, service remainder ban đầu bằng 0, ví 0, quầy tier 1, cà rốt thường, không buff, modifier giá, Auto Stocker, nguồn thu hoặc chi khác. Chuẩn bị một cà rốt trong kho ở cả hai lần. Tại mốc 0 chỉ nhánh A gửi lệnh bày một món. So giá trị tích lũy từ cùng mốc.

| Nhánh và thời điểm | Kho | Kệ | Số món đã bán | Ví và doanh thu bán lẻ |
|---|---:|---:|---:|---:|
| A sau bày và tại 4.999 ms | 0 | 1 | 0 | 0 |
| A tại 5.000 ms | 0 | 0 | 1 | 40 |
| A tại 10.000 ms | 0 | 0 | 1 | 40 |
| B bỏ bày, tại 5.000 và 10.000 ms | 1 | 0 | 0 | 0 |

Phương án cứ cộng 40 mỗi 5 giây cho đúng số dư của A tại lần bán đầu, nhưng A đạt 80 ở giây 10 và B đã đạt 40 ở giây 5. Bác phương án ngay cả khi hình ảnh đúng. Nếu phương án chỉ thay số trên HUD, ví, ledger và snapshot sau reload sẽ không khớp. Nếu hệ thống tính bán đúng nhưng UI giỏ khách tự diễn, kiểm đường nối từ receipt theo [P03.08](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2863-L2865).

Tiếp tục B bằng cách bày ở giây 10. Không được bán ngay nhờ hai lượt đã trôi qua. Tới giây 15 mới có 40. Đổi giữa 8, 16 NPC và không render ở cùng mode, cùng log. Số bán phải như nhau. Thử riêng [SHOP-02, SHOP-03](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3297-L3299) và [WEB-02](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3424-L3427) với thiết lập gốc. Ca bổ sung ở đây không thay các ca gốc.

Khi kiểm thật, lưu build, seed, lệnh, mốc UTC/work, delta từng vị trí, receipt và ảnh đã xem nếu có thay đổi nhìn thấy. Một bảng kỳ vọng trong tài liệu không phải kết quả đo.
