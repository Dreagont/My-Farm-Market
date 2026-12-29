# Đo tải farm kín và thời gian tính bù

Dùng [§11.11](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3457-L3468), [ngân sách từng preset](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2509-L2523) và [ma trận thiết bị](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3442-L3455). P02.12 dựng giới hạn ban đầu. P09.16, P10.14 và P11.15 cung cấp dữ liệu nặng. P13.05 kiểm pool. P14.05–P14.07 đo trên build cuối. Mọi ngưỡng dưới đây là mục tiêu cần đo.

## Chuẩn bị và đo

- Ghi build, ngày UTC, browser/engine, OS, CPU/GPU nếu có, thiết bị thật hoặc giả lập, CSS viewport, DPR, chất lượng, seed và fixtureVersion. Cố định đoạn di chuyển và thao tác để so trước/sau.
- Dùng F20 có đủ 36 ô chạy, tier 9 bán hàng, máy đang có mẻ, Rush cùng mưa. Trong 60 giây pan farm ↔ bến, mở kho và Export. Lưu chuỗi frame time, p95 và số mẫu. Mục tiêu desktop ≤16,7 ms, mobile ≤33,3 ms tại cấu hình tham chiếu đã ghi. Tách thời gian simulation, vẽ, UI layout và GC khi đo được.
- Chạy 30 phút và quay về cảnh nhẹ. So NPC, particle, listener, worker, DOM và bộ nhớ lúc đầu, trong tải, khi trở về. Phân loại cache với leak. Thử thêm 100 lượt Rush/giao cho pool. Ghi rõ bất kỳ công cụ đo hay thiết bị nào thiếu.
- Chuyển 1.000 đơn vị thành 10²¹ trong fixture đối chứng. Giữ số sprite trong cùng giới hạn. Mở danh sách hàng nghìn dòng, cuộn, xem chi tiết rồi trở lại. Đo DOM tồn tại, thời gian chọn và Buy Max ở level 1.000/5.000.
- Chạy F30/F31 ở 1/7/30 ngày. Ghi elapsed xử lý, quãng UI bị chặn dài nhất, số chunk, bộ nhớ, tắc nghẽn nguồn và recovery khi ngắt worker. Nếu xử lý trên 1 giây phải có progress. So OFF_COMPARE_01 và OFF_LONG_01. Khoảng dài hơn dùng cùng quy tắc, không cắt ngày.
- Đo riêng cold load, byte tải, thời gian tải và lúc điều khiển được. Thử lại trên thiết bị thật khả dụng theo §11.10, gồm 15 phút chơi kiểm nhiệt, dựng hình và âm thanh. Thiếu Android/iPhone ghi chưa kiểm.

Khi trượt mục tiêu, giữ nguyên kịch bản, tìm tầng tốn thời gian, sửa culling/pooling, virtualization hoặc batching rồi đo lại. So nội dung hiển thị, ảnh và ledger trước/sau. Không bỏ hệ thống hay giảm độ chính xác để đạt p95. Ghi kết quả sau sửa và giới hạn còn lại theo [release](RELEASE_CHECKLIST.md).
