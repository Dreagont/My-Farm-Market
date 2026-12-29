# Visual QA cho mọi task thay đổi thứ nhìn thấy

Áp dụng cả sửa text, loading, lỗi lưu, sprite hoặc thông báo nhanh. P13.13 tổng hợp ảnh vào `docs/visual-review/`. Chỉ đánh giá các màn thực sự chạy trên đúng build. Khi không khởi động, không chụp được hoặc không xem được ảnh thì ghi phần kiểm hình còn thiếu, giữ task chưa VERIFIED.

## Mỗi lần thay đổi

1. Mở game, tái hiện từ save trắng hoặc [fixture](FIXTURES.md) thích hợp. Ghi task, build, thời điểm, seed, camera, zoom, preset, DPR, OS, browser/version, viewport CSS, input và điều kiện tạo trạng thái.
2. Chụp ảnh toàn màn tại trạng thái bị ảnh hưởng, cả desktop và mobile khi phần chung thay đổi. Lưu thêm crop khi cần đọc lỗi nhỏ. Với chuyển động, xem chuỗi frame trước, trong và sau hành động hoặc video. Có ảnh tĩnh chưa chứng minh animation mượt.
3. **Mở và đọc ảnh** ở kích thước chơi. Đối chiếu [Art direction](../design/ART_DIRECTION.md), [UI](../design/UI_DESIGN_SYSTEM.md), [môi trường](../../references/environment/README.md), [nhân vật](../../references/characters/README.md) và [cảnh UI](../../references/ui/README.md). Ghi rõ tiêu chí, vùng ảnh, chi tiết quan sát được và khác biệt. Nếu chưa có ảnh tham chiếu duyệt, ghi điều đó và dùng §8–9. Không tự dùng ảnh vừa chụp làm chuẩn.
4. Soát bố cục, khoảng trống, mật độ môi trường, điểm nhấn và thứ tự nhìn. Kiểm hòa sắc, tương phản, bóng, pixel, chi tiết và mép atlas. Đọc text tiếng Việt, dấu, số, căn hàng, khoảng cách. Tìm tràn, cắt chữ, che nhau, focus khuất, hitbox sai, nhấp nháy, nhịp thao tác và phản hồi đủ nhanh.
5. Ghi lỗi kèm mức độ, bước tái hiện và vị trí. Sửa nguyên nhân rồi chụp lại đúng cảnh, mở ảnh sau sửa và kiểm cả trạng thái kế cận. Dùng cùng seed và camera để so bố cục. Đối chiếu receipt riêng để phân biệt lệch FX với lệch kinh tế. Ghi người đã xem, tự review hay độc lập và việc còn thiếu.

## Ma trận cần tích lũy qua các phase

| Cảnh | Điểm cần nhìn và thao tác |
|---|---|
| Boot, lỗi và loading | P00/P01, storage lỗi, Retry, read-only, F41, mất WebGL và thanh tiến độ catch-up. Lỗi còn thấy sau khi toast mất và xuất save vẫn được |
| New và early | F00, F01, ruộng chín, quầy rỗng/gần đầy, mua đất và panel mở bên phải hoặc sheet phía dưới. Kiểm cả trường hợp bàn phím ảo |
| Giữa và cuối | F10, F20 đủ 36 ô chạy, F21 số dài và F22 mẫu. Pan từ farm đến bến, tìm hoạt động nghẽn, kiểm chân người, tỷ lệ và CTA |
| Kho đầy và các cửa sổ | Giải phóng, hàng pending, bộ lọc rỗng, từng hàng trong [danh mục màn](../design/SCREEN_SPECIFICATIONS.md), xác nhận giao dịch và quay lại |
| Sự kiện | F02, F03, F32. Mưa, đêm, Rush, mùa vụ đổi kỳ, Mega, VIP, xe trên màn cùng thông báo. Chụp cả dọc và ngang, thử giảm motion và tắt nháy |
| Rời và quay lại | F30/F31, đang tính, checkpoint, report, chọn kết quả còn treo. So ảnh với số thật, kiểm ưu tiên focus sau reload |

[§11.10](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3442-L3455) yêu cầu 1366×768, 1920×1080, 360×800, 390×844, 844×390 và tablet 768×1024. [P02](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2841-L2845) kiểm thêm ngang 800×360 cùng 1366×768 và 360×800. Xác minh breakpoint ảnh hưởng ngay trong task, hoàn thành đủ ma trận khi duyệt tổng thể. Ghi thiết bị thật hay giả lập. Chưa thử không được điền đạt.

**Cách ghi một phát hiện** gồm ID task, đường dẫn ảnh và build trước/sau, viewport, vị trí, thao tác gây lỗi, kết quả nhìn thấy, tiêu chí nguồn, tác động, sửa ở đâu, điều quan sát được sau sửa và cảnh hồi quy. Tách bản ghi kiểm hình khỏi log automation.
