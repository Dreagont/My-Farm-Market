# Lộ trình web 2D

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

Mở tổng quan trước, chọn task theo [tiến độ](../progress.md). Cột phụ thuộc giữ nguyên §10. Asset P13 có thể chuẩn bị sớm theo §12.7, kiểm cổng sau P12.

| Phase | Phụ thuộc | Task | Luồng cần kiểm |
|---|---|---|---|
| [P00 · Kiểm kê bản đang chạy, dựng project và đường phát hành](P00/OVERVIEW.md) | — | [12](P00/TASKS.md) | Đối chiếu git status, log, branch, tree và Pages thực. HTML demo + entry preview → Vite base → dist → CI → URL và buildId. |
| [P01 · Lõi mô phỏng, số lớn và save có thể phục hồi](P01/OVERVIEW.md) | P00 | [14](P01/TASKS.md) | Kiểm tra bootstrap P00 và chiều import. JSON/clock/intent → validate → reducer/RNG → ledger → CAS → selector. |
| [P02 · Thế giới 2D, nhân vật và điều khiển](P02/OVERVIEW.md) | P01 | [12](P02/TASKS.md) | Kiểm tra state headless và lifecycle. Pointer → screen/world → path endpoint → xác minh target → command qua app. |
| [P03 · Vòng trồng → thu → bày hàng → khách trả tiền](P03/OVERVIEW.md) | P01 · P02 | [13](P03/TASKS.md) | Kiểm tra quyền gieo, kho và target. Plant → cycle → Harvest → storage → StockShelf → sale → wallet → receipt → NPC. |
| [P04 · Mở đất, xây dựng, quầy và nguồn giống](P04/OVERVIEW.md) | P03 | [12](P04/TASKS.md) | Kiểm tra đất, alloc và kệ từ P03. Chọn ô → kiểm cạnh, footprint, giá → mua/đặt → thay nguồn cung → kệ theo epoch. |
| [P05 · Shopping Rush và Mega Crop](P05/OVERVIEW.md) | P04 | [12](P05/TASKS.md) | Kiểm tra rate, vé và item free. Stock → Warning → Active → receipt → Summary. Bệ → chăm → latch → Resolve. |
| [P06 · Lucky Harvest, mẫu vật, bộ sưu tập và Mystery Truck](P06/OVERVIEW.md) | P05 | [12](P06/TASKS.md) | Kiểm tra chu kỳ, RNG và lock trước mọi đường tiêu. Roll → tách candidate → protect → pile/record. Hai nơi cấp táo dùng cùng grant. |
| [P07 · Chăn nuôi, chế biến, kho và năm công cụ tự động đầu](P07/OVERVIEW.md) | P06 | [16](P07/TASKS.md) | Dựng chuỗi 5 ô §10/P07, chạy lại F10 ở P09. Kiểm tra reserve, pending, order tutorial. Apple → giữ 3 → start trừ 3 → 1 juice → kệ → sale. Tranh nguồn với máy thứ hai. |
| [P08 · Xuất khẩu đầu tiên, RP, VIP và trọn hành trình 30 phút](P08/OVERVIEW.md) | P07 | [16](P08/TASKS.md) | Kiểm tra ba SKU đã bán và tier. Nguồn sau reserve → escrow → dispatch → receipt/RP → Research. Đối chiếu tutorial theo action. |
| [P09 · Progression dài hạn và đầy đủ nội dung giữa kỳ](P09/OVERVIEW.md) | P08 | [16](P09/TASKS.md) | Khai báo ID tuyến và nguồn cùng graph trước, rà mở khóa tích hợp khi đủ tuyến. Kiểm tra các điểm neo và graph nguồn. Quote → mua → thay rate → ETA mới → template lặp theo cooldown. |
| [P10 · AFK, offline không giới hạn ngày và báo cáo quay lại](P10/OVERVIEW.md) | P09 | [16](P10/TASKS.md) | Kiểm tra schedule, owner và reducer online. Wall interval → phân đoạn → workQ → events → durable chunk → report. |
| [P11 · Toàn bộ nội dung 1.0, 36 ô và progression sau tuyến 10](P11/OVERVIEW.md) | P10 | [15](P11/TASKS.md) | Khai báo ID tuyến và nguồn cùng graph trước, rà mở khóa tích hợp khi đủ tuyến. Kiểm tra registry nguồn, đất kín, unlock và tuyến. Content → source graph → chuỗi máy → route milestone → Galaxy. |
| [P12 · Thời tiết, sự kiện, ngày/tuần và mục tiêu cá nhân](P12/OVERVIEW.md) | P11 | [13](P12/TASKS.md) | Kiểm tra UTC, ưu tiên sự kiện và entitlement. Epoch → snapshot → hành động → deadline/claim → lịch sử. |
| [P13 · Hoàn thiện mỹ thuật, âm thanh và mobile](P13/OVERVIEW.md) | P12 | [14](P13/TASKS.md) | Kiểm tra manifest, layer, pool và accessibility. State/receipt → atlas, pose, feedback, audio → trả actor về pool. |
| [P14 · Kiểm tra cuối, cân bằng, phát hành 1.0 và khả năng khôi phục](P14/OVERVIEW.md) | P13 | [15](P14/TASKS.md) | Kiểm tra lịch sử schema, artifact và phạm vi 1.0. Candidate → ma trận → sửa → chạy lại → HTTPS/buildId → diễn tập phục hồi. |
