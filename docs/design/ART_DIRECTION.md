# Đọc được farm trong một lần nhìn

Dùng [§1.2–1.4 về bản web](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L107-L145), [§9.1 về palette](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2420-L2437) và [§9.5 về tiến trình](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2498-L2507). P02 đặt ngôn ngữ hình, P03–P12 bổ sung trạng thái cùng nội dung, P13.02–P13.07 hoàn thiện. Đồ họa pixel top-down cho thấy mái, mặt tiền và bóng chân. Giữ lối đi thoáng, biển dễ đọc và cảm giác lớn dần của farm. Bản web dùng một farm thay cho bố cục sáu farm studded 3D của GDD.

## Bài thử nhận diện ở zoom mặc định

| Cảnh | Người xem cần tìm được | Lỗi phải sửa trước khi thêm chi tiết |
|---|---|---|
| Farm mới | Luống và quầy ở hai ô mặt tiền, lối sang cầu | Biển quảng trường hút mắt hơn mục tiêu gieo, đất mở và chưa mở giống nhau |
| Sau Rush và tier 4 | Khay, mái, biển đã đổi, máy ép có sản phẩm, bến mở theo điều kiện | Quầy trống trông như đầy, bến sáng khi chưa đủ SKU |
| 24 ô, tier 6 | Nhìn được lối đi giữa các nhóm ruộng, máy ngừng và kho gần đầy | Chi tiết đèn, xe và bóng bị nhầm với icon cần xử lý |
| 36 ô, tier 9 | Mặt tiền nhiều tầng vẫn trong một ô, tìm được chân nhân vật | Mái che mất đường, huy hiệu level và cân che icon trạng thái |
| Mega và Galaxy | Mốc cân, kỷ lục, hình dạng mutation và badge tuyến | Nâng cân làm camera tự lùi, glow che cả ruộng hoặc thay thế chữ |

## Duyệt một bộ sprite

- Đặt sprite cạnh cỏ, đất, đường, nước và mặt tiền ở cùng kích thước gốc. Dùng một bảng màu nguồn cho tất cả nhóm, viền ngoài 1 world pixel, bóng cùng hướng và có điểm neo rõ. Palette §9.1 là điểm bắt đầu.
- Thu nhỏ về zoom chơi và chuyển sang cảnh đêm, mưa, reduced motion. Mục tương tác có viền và nhãn, trạng thái sẵn sàng có dấu kiểm hoặc sản phẩm, cảnh báo có hình và lý do. Thử bỏ sắc màu để phát hiện hai trạng thái chỉ khác tint.
- So ảnh cùng seed, góc nhìn và preset với [bảng cảnh tham chiếu](../../references/environment/README.md) và [Visual QA](../testing/VISUAL_QA.md). Ghi vấn đề nhận diện, vị trí và ảnh sau sửa. Ảnh tham chiếu chưa duyệt phải ghi rõ nguồn và tình trạng.
