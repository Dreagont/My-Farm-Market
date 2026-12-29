# Mua bằng RP, xem trước và hoàn điểm

P08.11, P09.13–P09.14 và P10.15. Đọc [ba lựa chọn sau chuyến đầu](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1699-L1705), [chín node, năm tiện ích và respec](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1893-L1934) và [giao diện desktop/mobile](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2323-L2334).

## Chứng minh 10 RP đầu tiên có ích

Dùng cùng `F04_FIRST_EXPORT` sau Dispatch cho ba lần thử tách biệt. Xác nhận `BuyResearch` thay đổi đúng node và trừ đúng 10 RP. Gửi lại cùng command ID, mở lại panel và reload. `RES-01` và `CMD-01` phải giữ một receipt và không trừ thêm.

| Lựa chọn | Preview cần đối chiếu |
|---|---|
| Commerce Value | Giá carrot cơ bản 40 lên 41 sau floor. Base price cho đơn xuất giữ nguyên. Đây là gợi ý đầu tiên, người chơi có thể chọn khác. |
| Agriculture Yield | Lô cơ bản 4 vẫn ra 4 ở +5%, lô 21 ra 22. Không tích phần lẻ qua vụ và không thay vụ đang chạy. |
| Technology Parallel | Hiện công suất mẻ nguyên và tiến độ tới mẻ tiếp. Không cấp thêm output cho mẻ đã start. |

Giá node lặp từ cấp n là `10 × (n+1)²` RP. Cộng tỷ lệ trong node, nhân giữa node. Mutation Value chỉ nâng phần premium vượt ×1. Tech Storage áp trước hệ số kho phụ. `RES-02` kiểm tra Tech Offline cấp 10 dừng ở 90%. Hướng sang Parallel nhưng không tự mua. `RES-03` kiểm tra tiện ích ưu tiên Stocker và preset không khóa lại công cụ cơ bản.

## Hoàn điểm trong giai đoạn cân bằng

Thử hoàn nhánh khi kho hoặc kệ sẽ vượt cap. Phải từ chối toàn bộ với `CAPACITY_FULL`, giữ RP, hàng, level và tiện ích. Dọn đủ chỗ rồi thử lại. Đối chiếu hoàn đúng tổng từ lịch sử mua của nhánh, kể cả khi giá hiện hành khác. Ghi thay đổi node, refund và cap trong một lần commit. Tiện ích mất điều kiện tắt cho thao tác mới, giống grape và tuyến đã mở vẫn giữ. Không đổi snapshot mẻ cũ. Thử thao tác giữa lúc tính bù để bảo đảm không áp hiệu suất hồi tố.
