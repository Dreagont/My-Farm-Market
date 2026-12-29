# Lộ trình V3 · 20 phases / 268 tasks

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

P00–P14 giữ ID lịch sử. P15–P19 được chèn theo dependency để art và visual slice xuất hiện sớm; thứ tự số không phải thứ tự chạy. Gameplay hiện vẫn theo trạng thái thật trong [progress](../progress.md).

| Thứ tự | Phase | Phụ thuộc | Tasks | Expected experience |
|---|---|---|---|---|
| 1 | [P00](P00/OVERVIEW.md) · Kiểm kê bản đang chạy, dựng project và đường phát hành | — | [12](P00/TASKS.md) | Một checkout sạch khởi động và có đường kiểm chứng build; công việc cũ được giữ nguyên. |
| 2 | [P01](P01/OVERVIEW.md) · Lõi mô phỏng, số lớn và save có thể phục hồi | [P00](P00/OVERVIEW.md) | [14](P01/TASKS.md) | Một hồ sơ giữ tài sản và tiến trình chính xác qua reload, lỗi lưu và nhiều tab. |
| 3 | [P15](P15/OVERVIEW.md) · Nền tảng asset và rendering đã kiểm | [P01](P01/OVERVIEW.md) | [12](P15/TASKS.md) | Thiết lập ngôn ngữ hình ảnh và pipeline thật trước khi làm world và sản xuất hàng loạt. |
| 4 | [P02](P02/OVERVIEW.md) · Thế giới 2D, nhân vật và điều khiển | [P01](P01/OVERVIEW.md) · [P15](P15/OVERVIEW.md) | [12](P02/TASKS.md) | Người chơi nhận biết Family Farm, di chuyển và điều khiển map đang xem trên desktop PC. |
| 5 | [P03](P03/OVERVIEW.md) · Vòng trồng → thu → bày hàng → khách trả tiền | [P01](P01/OVERVIEW.md) · [P02](P02/OVERVIEW.md) | [13](P03/TASKS.md) | Tự gieo, thu, bày hàng và nhìn khách thanh toán từ sản phẩm có thật. |
| 6 | [P16](P16/OVERVIEW.md) · Visual Vertical Slice có gameplay thật | [P03](P03/OVERVIEW.md) | [12](P16/TASKS.md) | Một Family Farm nhỏ chứng minh game đọc được, đẹp, chơi được và tiếp tục phát triển trên architecture thật. |
| 7 | [P04](P04/OVERVIEW.md) · Mở đất, xây dựng, quầy và nguồn giống | [P16](P16/OVERVIEW.md) | [12](P04/TASKS.md) | Dùng lợi nhuận mở Family Farm và lựa chọn giống/công trình trong 12 ô dùng chung. |
| 8 | [P05](P05/OVERVIEW.md) · Shopping Rush và Mega Crop | [P04](P04/OVERVIEW.md) | [12](P05/TASKS.md) | Rush và Mega Crop tạo lựa chọn và khoảnh khắc đáng nhớ từ trạng thái kinh tế thật. |
| 9 | [P06](P06/OVERVIEW.md) · Lucky Harvest, mẫu vật, bộ sưu tập và Mystery Truck | [P05](P05/OVERVIEW.md) | [12](P06/TASKS.md) | Thu được bất ngờ, giữ an toàn mẫu hiếm và hiểu nguồn/quyền sở hữu của chúng. |
| 10 | [P07](P07/OVERVIEW.md) · Chăn nuôi, chế biến, kho và năm công cụ tự động đầu | [P06](P06/OVERVIEW.md) | [16](P07/TASKS.md) | Chuỗi nông sản–chăn nuôi–chế biến tự chạy có điểm nghẽn và cách sửa rõ ràng. |
| 11 | [P17](P17/OVERVIEW.md) · Grand Opening và doanh nghiệp hai map | [P07](P07/OVERVIEW.md) | [12](P17/TASKS.md) | Mở siêu thị riêng mà toàn bộ tài sản Family Farm giữ nguyên; người chơi hiểu lợi ích của map mới. |
| 12 | [P08](P08/OVERVIEW.md) · Xuất khẩu, RP, VIP và hướng dẫn sau Grand Opening | [P17](P17/OVERVIEW.md) | [16](P08/TASKS.md) | Sau Grand Opening, người chơi giao xuất khẩu và mua nghiên cứu đầu tiên bằng thành quả sản xuất. |
| 13 | [P09](P09/OVERVIEW.md) · Progression dài hạn và đầy đủ nội dung giữa kỳ | [P08](P08/OVERVIEW.md) | [16](P09/TASKS.md) | Mixed Farm tăng đến 36 ô chung, siêu thị T4–6 và lựa chọn đầu tư dài hạn có đánh đổi. |
| 14 | [P18](P18/OVERVIEW.md) · The Great Ranch và doanh nghiệp ba map | [P09](P09/OVERVIEW.md) | [12](P18/TASKS.md) | Tách chăn nuôi khỏi Mixed Farm, giải phóng crop đất cũ và tăng tới 72 ô mà không bắt bán/tháo tài sản. |
| 15 | [P10](P10/OVERVIEW.md) · AFK, offline không giới hạn ngày và báo cáo quay lại | [P18](P18/OVERVIEW.md) | [16](P10/TASKS.md) | Toàn doanh nghiệp tiếp tục mô phỏng khi vắng, báo cáo khớp tài sản thật và không giới hạn ngày. |
| 16 | [P11](P11/OVERVIEW.md) · Toàn bộ nội dung 1.0, 72 ô và progression sau tuyến 10 | [P10](P10/OVERVIEW.md) | [15](P11/TASKS.md) | Ba map có đủ 72 ô sản xuất, 7 loài, 17 cây, 9 tier và 10 tuyến với progression vô hạn. |
| 17 | [P12](P12/OVERVIEW.md) · Thời tiết, sự kiện, ngày/tuần và mục tiêu cá nhân | [P11](P11/OVERVIEW.md) | [13](P12/TASKS.md) | Thời tiết, sự kiện và nhiệm vụ bổ sung nhịp chơi mà không khóa tiến trình chính. |
| 18 | [P19](P19/OVERVIEW.md) · Ánh sáng, nước và hiệu năng đa map hoàn chỉnh | [P12](P12/OVERVIEW.md) | [12](P19/TASKS.md) | Bốn preset tạo cảnh sống động và giữ mọi tín hiệu gameplay; hoạt động kinh tế giống nhau ở mọi preset. |
| 19 | [P13](P13/OVERVIEW.md) · Hoàn thiện mỹ thuật, âm thanh và UI desktop | [P19](P19/OVERVIEW.md) | [14](P13/TASKS.md) | Từng map có hình ảnh, âm thanh và thao tác bàn phím và chuột hoàn chỉnh, dễ đọc và nhất quán. |
| 20 | [P14](P14/OVERVIEW.md) · Kiểm tra cuối, cân bằng, phát hành 1.0 và khả năng khôi phục | [P13](P13/OVERVIEW.md) | [15](P14/TASKS.md) | Bản phát hành có bằng chứng gameplay, hình ảnh, hiệu năng và phục hồi tương ứng đúng build. |
