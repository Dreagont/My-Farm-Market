# Vấn đề đang mở

Chưa có kết quả chạy game mới. Các mục sau phát hiện khi đọc đặc tả, không phải lỗi runtime đã tái hiện. Không chặn kiểm kê P00.01. Khi xử lý, ghi ID quyết định, tác động content và bằng chứng.

| ID | Phạm vi | Thiết lập để tái hiện | Việc cần làm trước khi xác minh |
|---|---|---|---|
| SPEC-01 | P04.07, P09.01, P11.03 | [Danh mục giống](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1085-L1086) có Legendary. [Stock ưu đãi](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1102-L1121) thiếu mức cho nhóm này. | Giữ nguồn mua thường. Xác định rõ nhóm có tham gia ưu đãi và hạn mức trước khi đưa vào lượt xoay. Kiểm số gói còn lại sau reload. Không suy giá trị từ Epic hay Mythic. |
| SPEC-02 | P08.12 | [VIP](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1563-L1572) có thể xuất hiện khi có hàng thường, nhưng lượng chào phải 2–5 và không vượt tồn. Thử đúng một món, hoặc hai SKU mỗi loại một món. | Tách báo hiệu VIP khỏi chốt offer, làm rõ lúc bắt đầu 90 giây khi chưa có SKU nào đủ 2. Giữ đường tiến chính, không tự bơm hàng. |
| SPEC-03 | P12.04 | [VIP-OFF-01](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3335) yêu cầu vắng 60 phút và Rush đang chạy khi trở lại. [Rush](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1446-L1466) chỉ kéo dài 60 giây thực. | Giữ nguyên ca gốc. Dựng riêng trạng thái scheduler khi đang bận, thử thêm 60 phút vắng và trở về giữa Rush ngắn. Ghi rõ nhánh nào là fixture, nhánh nào đã tái hiện qua UI. |

Khi có lỗi triển khai, ghi mức độ, task, build, setup, bước, mong đợi, thực tế, log/ảnh, tác động save hoặc kinh tế, cách thử lại và tình trạng. Nếu chặn, đặt BLOCKED ở bản ghi liên quan trong [sổ](progress.json) với reason và retry.
