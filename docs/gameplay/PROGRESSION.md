# Khi đã kín đất ở từng Business Stage

P09.03–P09.09, P09.15–P09.16, P11.08–P11.13 và P14.03–P14.04. Đọc [Field và Factory](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-7.8), [sáu nhánh Store Level](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-7.9), [Mastery và Rank](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-7.10) và [Galaxy](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-7.12).

## Cho người chơi thấy khâu nào đáng nâng

Thử ba bố cục Mixed Farm36ô `F20_FULL_FARM` và Empire36crop+36animal `F53_STAGE3_EMPIRE` theo hướng chuyên canh, chế biến và phối hợp tuyến. Ghi cùng cửa sổ 60 giây cho sản lượng, input máy, xuất, bán và thay đổi kho theo SKU. Nếu dữ liệu ngắn, báo ước tính. Chỉ ghim một nguyên nhân chính, mở đúng panel để người chơi tự chọn.

Ví dụ 120 apple/phút, xuất 30 và bán 60 khiến tồn tăng 30/phút. Còn 300 chỗ sẽ đầy sau 10 phút. Cho máy tiêu thêm 45/phút thì tồn giảm 15/phút, phải bỏ cảnh báo đầy. Nâng flow khi đang nghẽn checkout phải báo tác dụng hiện tại còn bị giới hạn. So chi phí và phần thu nhập tăng thực, không gọi tăng yield là tăng doanh thu.

## Kiểm tra từng thước đo

- `NUM-02`, `NUM-03`, `MACH-03`. Đối chiếu [công thức nguyên](../economy/ECONOMY_FORMULAS.md) tại neo và hai phía. Tăng số mẻ phải trả đủ nguyên liệu. Giữ level sau cất và đặt lại. Giới hạn diện tích và sprite không chặn tăng cấp.
- `PROG-02`. Một chu kỳ thu hợp lệ ghi một lần XP theo tổng bulk, sample, Extra. Không gồm hạt và không lặp ở máy, quầy hoặc xe. Đổi giống vẫn giữ mastery cũ. Sau 5.000, mỗi 100 cấp mở một mức chuyên môn. Phân bổ lại chỉ tác động từ vụ mới.
- `PROG-01`, `NUM-01`. Rank theo doanh thu bán thực trọn đời, kể cả VIP, Mega, Night Market và Export. Quà, Festival, refund, chuyển kho và import không tăng doanh thu. Chi tiêu không hạ rank. Thử ngay dưới, bằng và trên 10²⁴. Divine kế tiếp yêu cầu doanh thu gấp 1.000.
- `EXP-14`, `EXP-15`. Hoàn 5 chuyến và milestone tuyến 10 mới mở Galaxy I. Mỗi bậc tiếp tục có 5 chuyến và milestone riêng. So RP Express năm bậc đầu 125, 157, 196, 245, 306 từ công thức gốc. Không nhân lũy kế trên giá trị đã làm tròn. Người chơi chọn bậc, quay lại được tuyến cũ và giữ mọi thành quả.

## Diện tích và cấp không cùng một giới hạn

Family12shared tạo lựa chọn crop/animal sớm; Growing36shared tăng quy mô cùng retail/processing ở market. Great Ranch giữ mọi đất home và cấp đất ranch đủ nhận pen, sau đó mua tới36crop+36animal. Machine/warehouse service bays không làm mất production plot. Store tier7–9 cần Empire và route thật; expansion2 chỉ giữ T6. Field/Animal/Factory/Store Level và research/mastery/Galaxy tiếp tục dù đất/tier đã tối đa. Grand Opening có đường tối ưu sớm qua Store Level, vì vậy không coi45–90phút là minimum. [Balance report](../economy/ECONOMY_MODEL_REPORT.md) nêu đúng những chiến lược đã chạy và các giả thuyết dài hạn chưa kiểm.
