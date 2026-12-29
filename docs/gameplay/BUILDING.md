# Đất, đặt, dời và cất công trình

P02.03–P02.05, P04.01–P04.05, P09.02, P11.01–P11.02 và P11.13. Đọc [lưới, collider và điểm đứng](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2040-L2106), [giá từng nhóm đất](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1048-L1065), [depot](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1589-L1600) và [panel xây dựng](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2238-L2252).

## Tách bốn ý định

| Lệnh | Cần kiểm tra trước commit | Sau commit |
|---|---|---|
| `PurchasePlot` | Một trong bốn cạnh trong lưới 6×6 giáp đất đã mở, báo giá theo số ô sắp sở hữu, đủ tiền | Chỉ mở đất, cho chọn đào ruộng miễn phí hoặc đặt kit |
| `PlaceBuilding` | Đã sở hữu, còn trống, đủ phí hoặc kit, đúng footprint và có đường tới cửa | Tiêu đúng nguồn đã xác nhận, tạo công trình tại ô |
| `MoveBuilding` | Ô đích hợp lệ, quầy chính chỉ ở hàng 5 | Giữ ID, level, chính sách, thức ăn, tiến độ, phần dư, pending và stream |
| `PackBuilding` rồi `PlaceStoredBuilding` | Nguồn trống, ngừng và không có vụ, mẻ hay pending. Kiểm tra lại ô lúc đặt | Cất giải phóng reserve chưa tiêu. Đặt lại miễn phí bằng ID cũ, giữ cấu hình và tắt tự chạy |

Quầy chính, bệ Mega và dịch vụ ngoài lưới không được cất. Kiểm tra đường từ cổng đến mọi điểm đứng sau thay đổi. Không xây lên lối liên ô. Nếu người chơi đang đứng trong collider mới, từ chối và chỉ vị trí. Trong preview, công trình thật ở nguyên chỗ. Hủy không gửi lệnh kinh tế.

## Kiểm tra phản chứng

- Từ `plot:5:2` và `plot:5:3`, chọn `plot:4:1`. Ô chỉ giáp chéo nên chưa được mua. Mở `plot:4:2` rồi chọn lại. Kiểm tra giá theo thứ tự mua và double-click. Dùng `UI-01`, `UI-02` khi zoom hoặc kéo.
- `BUILD-01` và `BUILD-03`. Dời máy đang chạy rồi thử cất. Dời giữ nguyên mẻ, cất phải thất bại. Chờ chuyển hết output, dừng rồi cất và đặt lại. Không trừ phí lần hai.
- `BUILD-02`. Với kho phụ, thử lượng dùng bằng cap sau cất rồi tăng lên một món, gồm cả hàng khóa thường. Trường hợp sau phải từ chối, nêu lượng cần chuyển. Ở `F20_FULL_FARM`, đổi một ruộng đã trống lấy máy và đi tới mọi cửa.
