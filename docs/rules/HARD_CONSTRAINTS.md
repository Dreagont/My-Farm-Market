# Những ràng buộc phải giữ

Áp dụng cho mọi task từ P00 đến P14. Khi có khác biệt giữa bản web, GDD và demo, dùng [thứ tự ưu tiên §0.2 và nhãn §0.3](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L48-L67). Yêu cầu rõ ràng mới của chủ dự án được ưu tiên trong phạm vi dự án. Ghi quyết định cùng tác động, nguồn và fixture. Mã hiện tại cho biết thực tế đã làm đến đâu.

## Phạm vi và mốc bàn giao

- Bản web single-player có một hồ sơ, một farm 6 × 6, mở từ 2 đến 36 ô, tiến triển lâu dài và không rebirth. Giữ pixel art top-down 2D, điều khiển PC/mobile, mọi hệ thống mở qua chơi. Sáu người mỗi server, 3D Roblox, Robux, tài khoản, cloud save, máy chủ và giao hàng tự lái nằm ngoài phạm vi bản web 1.0. [Quyết định chuyển thể](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L107-L149).
- **MVP** nếu dùng trong trao đổi chỉ mô tả mốc có thể chơi sớm. P03 phải có trồng, thu, bày, bán, lưu và quay lại. P08 phải có vòng chơi đầu đến xuất khẩu và nghiên cứu. P09–P10 mới có mốc giữa game và tính bù đầy đủ. Không dừng ở các mốc này khi được giao P00–P14.
- **Bản 1.0** giữ đủ [phạm vi §0.5](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L79-L95), [mốc §1.3](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L122-L130) và [ma trận chủ sở hữu](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3216-L3234). P11 đủ nội dung, P12 nối lịch và sự kiện, P13 hoàn thiện hình ảnh, âm thanh và mobile. P14 kiểm khả năng mở thật, tương thích save, phát hành và phục hồi. Không chuyển phần còn thiếu bắt buộc thành roadmap.
- Giữ nguyên ID, dependency, fixture, điều kiện nghiệm thu và bằng chứng gốc. Có thể chia nhỏ việc dưới ID, không thay cổng nghiệm thu. Khi một bước bị chặn, ghi rõ phụ thuộc nào không thể đi tiếp và làm phần độc lập trong phạm vi.

## Công nghệ và nguồn quyết định

| Ràng buộc | Cách nhận ra vi phạm |
|---|---|
| [Stack web](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L194-L214) dùng TypeScript strict, Vite, npm kèm lockfile, PixiJS 8 ưu tiên WebGL, HTML/CSS cho UI, IndexedDB và Web Worker khi tính bù dài | Thay engine, cần backend chạy liên tục, dùng DB preview làm DB release, hoặc CI kéo phiên bản trôi nổi |
| [Một host và import một chiều](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L216-L255) cho PC/mobile | DOM giữ ví riêng, sprite quyết định thu hoạch, sim phụ thuộc renderer hoặc đọc IndexedDB trực tiếp |
| [Lệnh và giao dịch](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L497-L511) xác thực lại trong engine, receipt sau commit cho lệnh kinh tế | Dùng số tiền từ UI, callback âm thanh cấp quà, tab mất quyền vẫn ghi, hoặc báo lưu khi chỉ mới `put` |
| [Dữ liệu và bất biến](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L728-L747) bảo toàn từng SKU, tiền, RP, ID và phần dư | Chuyển lượng lớn qua Number, reserve đếm hai lần, đồ khóa bị tự bán, tự tiêu hoặc pending bị xóa khi đầy |
| [Lưu và migration](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L783-L881) dùng một writer, backup trước thay, codec theo schema, giữ version và quyền đã nhận | Reset farm khi thiếu ID, gộp hai ví, dùng giá mới cho mẻ hoặc đơn đã chốt, lùi schema âm thầm |
| [Offline](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L895-L935) chạy cùng simulation, tính đủ thời gian vắng theo UTC và workQ, chỉ tự động theo quyền đã mở và bật | Cắt sau 8 giờ hoặc 30 ngày, nhân hiệu suất nhiều lần, trả tiền theo mức thu hiện tại hoặc dùng kỳ vọng thay RNG |
| [Lệnh tự động, tiến triển và hợp đồng](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L132-L145) giữ quyền chọn của chủ farm | Planter tự cấp quyền thu hoặc bày, tự chấp nhận đơn event, đổi quota đã nhận theo năng suất mới, di chuyển máy làm mới mẻ |

## Tham số và bằng chứng

Giữ `WEB_BALANCE_V2`. Số ghi `DEFAULT_V2` đi vào config có phiên bản. Chỉ thay trong phạm vi điều chỉnh được giao, ghi tên, trước/sau, lý do, tác động snapshot, fixture và số đo có thể so sánh theo [§12.5–12.6](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3657-L3684). `TARGET` là điều phải đo. Không ép giá, xác suất, tốc độ hay thời điểm mở khóa để báo đúng phút hoặc tăng FPS.

Giữ asset pipeline, manifest và quyền sử dụng theo [§9.2](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2439-L2466) và [P13.01–P13.14](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3167-L3180). Áp [chuẩn chất lượng](QUALITY_STANDARDS.md) cho mọi thay đổi người chơi nhìn thấy. Tình trạng thiếu trình duyệt, thiết bị, quyền hoặc fixture phải được ghi đúng. Chỉ xác nhận deploy sau khi có run thành công và quan sát đúng build ở URL thật theo [§11.12](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3470-L3487).
