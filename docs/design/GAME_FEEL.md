# Người chơi hiểu ngay điều vừa xảy ra

Bắt đầu từ [trải nghiệm mục tiêu](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L101-L105), [§8.5–8.8](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2128-L2191), [§9.8](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2549-L2557) và [số liệu cục bộ](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2587-L2617). Dùng các câu hỏi sau khi quan sát một người chơi tự thao tác. Chỉ hỗ trợ sau khi đã ghi nhận nơi họ dừng.

| Câu hỏi | Phản hồi cần nhìn thấy | Cách phân biệt lỗi |
|---|---|---|
| Vì sao vừa thu mà ví vẫn 0? | Bó cà rốt, kho tăng, mục tiêu tiếp kệ. Tiền xuất hiện khi có sale | Dò first_control_ready → first_harvest → first_sale, tách thời gian đi, tìm nút, đợi khách. Thử không bày lên kệ |
| Kệ trống trong Rush thì làm gì? | Hàng vơi, nút tiếp ngay, báo lượng thật và thời gian kệ trống | So emptyShelfMs, restockCount, lượng có thể bày và công suất. Combo không sinh tiền |
| Có nên nhổ Mega lúc này? | Thấy cân, mốc cẩu, kỷ lục, lợi ích chăm thêm, giá đã chốt sau nhổ | So hai nhánh giữ/bán, đo thời gian đến vụ sau. Chọn Skip vẫn có quyết định |
| Xe nào đang đến? | Mystery Truck có thùng và biển giá, Tourist Bus có nhóm người, xe Export có kiện niêm phong và tuyến | Mở panel khi cả ba hoạt động. Không mất focus, tự giật camera hoặc nhận ba cutscene liên tiếp |
| Nâng cấp này giúp đơn đi sớm hơn không? | Thấy ETA đủ hàng, xe sẵn sàng, tốc độ sau chia và nghẽn | So quota và thưởng trước/sau. Kiểm đúng nguyên nhân nếu máy nhanh hơn nhưng xe vẫn chưa về |

Gộp số nổi thường trong 250 ms theo nguồn, tối đa ba cụm. HUD cập nhật ngay từ state. Tách kỷ lục khỏi lời nhắc thường. Chuyển thông báo phụ vào nhật ký khi có lựa chọn bắt buộc. Không tăng spam hoặc cấp tiền để sửa nhịp. Ghi bằng chứng bằng [phiên chơi thật](../testing/GAMEPLAY_QA.md).
