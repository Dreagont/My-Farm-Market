# Chuẩn chất lượng trước khi bàn giao

Đánh giá task dựa trên thao tác người chơi, dữ liệu thật, hình ảnh đã xem và khả năng phục hồi. Chọn ca theo [chiến lược kiểm thử](../testing/TEST_STRATEGY.md) và phase tương ứng. Đọc [ranh giới giữa các mốc sản phẩm](HARD_CONSTRAINTS.md) để biết nội dung nào phải hoạt động ở bản đang kiểm.

## Mỗi thay đổi phải chứng minh được điều gì?

| Khi thay đổi | Bằng chứng đủ để review | Khi nào phải sửa trước |
|---|---|---|
| Luật kinh tế hoặc progression | Chuỗi lệnh, seed, kết quả đối chứng, delta ví và hàng theo từng vị trí, số liệu đọc qua UI | Nâng cấp chỉ đổi chữ, thao tác khác thứ tự bị kẹt, quà bị tính vào doanh thu Rank |
| Khả năng lưu và tiếp tục | Phiên bản schema/content, thử reload ở biên transaction, trạng thái trước/sau, đường khôi phục khi lỗi | Có thể mất tài sản, ghi đè từ tab cũ, trả thưởng lặp hoặc nhìn thấy lưu thành công giả |
| Màn hình và thao tác | Bấm được qua UI, focus đúng, trạng thái rỗng, chờ, thành công và lỗi có hành động phù hợp, ảnh có nhận xét | Nút ảo, thao tác xuyên panel, chữ hoặc số bị cắt khiến hiểu sai giao dịch |
| Hình ảnh, hoạt cảnh, âm thanh | Ảnh hoặc chuỗi frame, quan sát trong game, so full và reduced motion, mute và unmute khi liên quan | Thiếu tín hiệu thay thế khi tắt âm hoặc FX, cắt cảnh làm đổi thưởng, màn chờ mất đường thoát |
| Tải nặng hoặc tối ưu | Cùng build so sánh hoặc cặp build trước/sau ghi rõ khác biệt, fixture, thiết bị, preset, số đo và ledger | Làm nhẹ cảnh thử bằng cách bỏ hệ thống, giảm xác suất, số đơn hoặc ngày vắng |
| Preview và phát hành | Cài sạch, build, smoke đúng base, asset, URL và build ID đã kiểm nếu công bố live | Nhầm root với preview, thiếu đường rollback tương thích save hoặc chưa nêu giới hạn đã biết |

## Quy tắc duyệt hình bắt buộc

Áp dụng khi thay đổi bất kỳ thứ gì nhìn thấy, kể cả chữ báo lỗi, loading và trạng thái disabled. Dùng [quy trình Visual QA](../testing/VISUAL_QA.md), [Art Direction](../design/ART_DIRECTION.md), [hệ thống giao diện](../design/UI_DESIGN_SYSTEM.md) và reference tương ứng. Nếu thiếu ảnh tham chiếu đã duyệt, nêu rõ và dùng [§9.1](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-9.1) cùng [§9.4–9.6](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-9.4) để đối chiếu.

1. Chạy bản thật. Ghi build, môi trường, thiết bị hay giả lập, viewport, DPR, camera, zoom, seed và bước tạo cảnh. Chụp rồi **mở ảnh và mô tả điều đã nhìn thấy**. So các breakpoint bị tác động, gồm desktop và mobile khi sửa thành phần dùng chung.
2. Kiểm bố cục, điểm nhìn chính, hòa sắc, độ tương phản, độ nhất quán pixel, chi tiết asset, mật độ môi trường và khoảng trống. Ở farm mới, xem người chơi có tìm thấy ruộng và quầy. Ở farm kín, xem còn phân biệt được máy thiếu đầu vào với máy bị chặn đầu ra.
3. Đọc chữ tiếng Việt, số lớn, nhãn và nút ở kích thước chơi. Kiểm căn hàng, khoảng cách, clipping, chồng lấn, responsive, cuộn và vùng chạm quan trọng ít nhất 44 CSS px. Thử bàn phím ảo, xoay ngang, lớp phủ và nút đóng.
4. Thao tác để đánh giá độ trễ, chuyển động, nhịp bấm và phản hồi. Với animation cần xem các thời điểm trước, trong và sau. Đối chiếu với trạng thái đã ghi. Ví dụ bỏ qua cẩu Mega phải dẫn tới cùng lựa chọn đang chờ.
5. Ghi vị trí, tác động và bước tái hiện lỗi. Sửa, chụp lại cùng cảnh, xem ảnh sau sửa rồi kiểm trạng thái kế cận. Lưu đường dẫn ảnh và nhận xét gắn task. Chưa chạy, chưa chụp hoặc chưa xem thì phần hình ảnh vẫn chưa xác minh.

Tích lũy ma trận theo các hệ thống đã có. Bao gồm farm mới, đầu game, giữa game, cuối game, kho đầy, 36 ô chạy, từng cửa sổ, event, lỗi lưu, mất WebGL, loading và báo cáo quay lại. Dùng [ma trận viewport và thiết bị §11.10](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.10), thêm [800 × 360 ở P02](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-10). P13.13 tổng hợp ảnh dọc/ngang. Đừng ghi kết quả giả lập thành kết quả điện thoại thật.

## Đo, sửa và nghiệm thu

Đo [hiệu năng](../testing/PERFORMANCE.md) trên kịch bản [§11.11](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.11). Mục tiêu p95 là 16,7 ms desktop và 33,3 ms mobile trên cấu hình tham chiếu. Ghi điều kiện đo, số thực tế và phần chưa kiểm. Nếu chưa đạt, giữ cảnh nặng, xác định thành phần gây trễ rồi so lại cả phản hồi, hình ảnh và trạng thái kinh tế.

Geometry phục vụ debug ở P02 không được tính là asset final hoặc bằng chứng Visual Vertical Slice; chỉ dùng bản hiển thị đã duyệt theo [cổng P02](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-10). Ghi phần phải hoàn thiện. Tới 1.0 áp [điều kiện chặn release](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.13) và [cổng P14](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-10). Mất save, nhân tài sản, âm kho, tiêu đồ khóa, kẹt tiến triển hoặc màn trắng trong môi trường hỗ trợ phải được khắc phục. Lỗi nhỏ có thể nêu trong known issues chỉ khi không che lỗi chặn chơi. Chốt bằng [bằng chứng cho từng phase](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.12), ghi rõ phần đã thử, tự review hay review độc lập và phần còn thiếu.


## Early visual gate and reference use

P15 validates pixel grammar and asset/render foundations; P16 proves a playable slice before mass production. The two approved reference images define art style, not literal layouts, prices or product counts. Use [VISUAL_TARGET](../design/VISUAL_TARGET.md) and [PIXEL_ART_RULES](../design/PIXEL_ART_RULES.md).

The V3 matrix includes new/full Family Farm, marketT4/T9, Mixed36, Crop36, Ranch36, night, rain, Rush, maximum activity, desktop/mobile, Low/Ultra, UI and zoom. Runtime screenshots are evidence; concepts and source assets are references. An absent browser/device prevents claiming that test, while independent work continues when its dependencies allow it.
