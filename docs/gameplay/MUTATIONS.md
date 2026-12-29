# Mẫu vật, cân nặng và mutation

P06.03–P06.08, P09.01, P11.04, P12.02–P12.03. Bảng gốc gồm [6 size và gram từng giống](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1329-L1360), [9 mutation và từng profile](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1362-L1396) và [lịch thời tiết](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2635-L2660).

## Kiểm tra ba thời điểm

| Thời điểm | Dữ liệu dùng |
|---|---|
| Vụ thường chín | Chốt profile và điều kiện lúc chín. Ưu tiên Galaxy Storm → Festival → thời tiết hiệu lực → Clear. |
| Thu hợp lệ | Xét một candidate. Size và mutation độc lập với nhau, tối đa một mutation. Lucky Golden ghi đè mutation, Lucky Giant ghi đè size. |
| Thanh toán | Dùng quality đã giữ và modifier hợp lệ của giao dịch. Không lấy profile hiện tại để tạo lại mẫu. |

[Mega](MEGA_CROP.md) có profile riêng tại lúc nhổ. Mutation chưa bật trả trọng số về None. Nếu chính thời tiết chưa đủ gate khi roll lịch thì kết quả thời tiết là Clear. Hai xử lý ở hai bảng khác nhau. Với Aurora khi Celestial chưa bật, kiểm Golden 100, Frozen 100, None 9.800, tổng 10.000 bps.

Cận gram dùng ceil dưới và floor trên, không giao nhau. Roll trong khoảng cơ sở rồi mới áp Weight và floor. Với carrot 100 g, Normal 80–120 g, Large bắt đầu 121 g. Giá Golden Giant carrot cơ bản 1.800, có Double Money 3.600. Đổi cân trong cùng size không tăng giá. Tự bảo vệ Giant trở lên và các mutation, xem [Collection](COLLECTION.md).

## Phản chứng

Chạy `LUCK-01`, `LUCK-02` và `OFF-10` với cùng seed. Chín trước chuyển thời tiết rồi mới thu, so với thu ngay khi chín trong cùng điều kiện khác. Đối chiếu profile, nguồn, trọng lượng, qty bảo vệ và record. Thử preset thấp, tắt mưa hình ảnh, giới hạn sprite trong footprint. Đòi biểu tượng và nhãn phân biệt Giant, Titanic, Colossal kể cả khi cả ba đã chạm trần kích thước vẽ.
