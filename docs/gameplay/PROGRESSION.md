# Khi đã kín 36 ô

P09.03–P09.09, P09.15–P09.16, P11.08–P11.13 và P14.03–P14.04. Đọc [Field và Factory](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1770-L1815), [sáu nhánh Store Level](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1817-L1840), [Mastery và Rank](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1842-L1891) và [Galaxy](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1936-L1947).

## Cho người chơi thấy khâu nào đáng nâng

Thử ba bố cục `F20_FULL_FARM` theo hướng chuyên canh, chế biến và phối hợp tuyến. Ghi cùng cửa sổ 60 giây cho sản lượng, input máy, xuất, bán và thay đổi kho theo SKU. Nếu dữ liệu ngắn, báo ước tính. Chỉ ghim một nguyên nhân chính, mở đúng panel để người chơi tự chọn.

Ví dụ 120 apple/phút, xuất 30 và bán 60 khiến tồn tăng 30/phút. Còn 300 chỗ sẽ đầy sau 10 phút. Cho máy tiêu thêm 45/phút thì tồn giảm 15/phút, phải bỏ cảnh báo đầy. Nâng flow khi đang nghẽn checkout phải báo tác dụng hiện tại còn bị giới hạn. So chi phí và phần thu nhập tăng thực, không gọi tăng yield là tăng doanh thu.

## Kiểm tra từng thước đo

- `NUM-02`, `NUM-03`, `MACH-03`. Đối chiếu [công thức nguyên](../economy/ECONOMY_FORMULAS.md) tại neo và hai phía. Tăng số mẻ phải trả đủ nguyên liệu. Giữ level sau cất và đặt lại. Giới hạn diện tích và sprite không chặn tăng cấp.
- `PROG-02`. Một chu kỳ thu hợp lệ ghi một lần XP theo tổng bulk, sample, Extra. Không gồm hạt và không lặp ở máy, quầy hoặc xe. Đổi giống vẫn giữ mastery cũ. Sau 5.000, mỗi 100 cấp mở một mức chuyên môn. Phân bổ lại chỉ tác động từ vụ mới.
- `PROG-01`, `NUM-01`. Rank theo doanh thu bán thực trọn đời, kể cả VIP, Mega, Night Market và Export. Quà, Festival, refund, chuyển kho và import không tăng doanh thu. Chi tiêu không hạ rank. Thử ngay dưới, bằng và trên 10²⁴. Divine kế tiếp yêu cầu doanh thu gấp 1.000.
- `EXP-14`, `EXP-15`. Hoàn 5 chuyến và milestone tuyến 10 mới mở Galaxy I. Mỗi bậc tiếp tục có 5 chuyến và milestone riêng. So RP Express năm bậc đầu 125, 157, 196, 245, 306 từ công thức gốc. Không nhân lũy kế trên giá trị đã làm tròn. Người chơi chọn bậc, quay lại được tuyến cũ và giữ mọi thành quả.
