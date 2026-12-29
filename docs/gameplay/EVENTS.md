# Thời tiết, lịch quảng trường và phần thưởng theo kỳ

P05.01–P05.05, P06.09–P06.11, P08.13, P10.03 và P12.01–P12.13. Các mốc dưới đây là UTC thực. Áp [thứ tự sự kiện cùng timestamp](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L513-L533), kể cả lúc offline. Đổi timezone chỉ đổi phần hiển thị.

## Tách các lịch

| Lịch | Đọc nguồn và kiểm tra |
|---|---|
| [Mystery Truck](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L1468-L1482) | Mỗi 300 giây ghé 90 giây. Ba offer công khai ngoài quà apple, thiếu SKU thật thì chỉ hiện hai. Lưu `visitId`, ID offer và lượng đã mua. Hết hạn tại lúc xác nhận phải từ chối. |
| [Ngày đêm và thời tiết](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2635-L2660) | Ánh sáng chu kỳ 20 phút. Thời tiết 12 phút gồm 9 phút Clear rồi 3 phút theo roll với gate chốt đầu kỳ. Không đủ gate thì Clear. Mưa tutorial 120 giây một lần, không thay seed. Mưa trùng chỉ ×1,2 một lần lên ruộng và Mega. |
| [Quảng trường](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2662-L2687) | Mỗi kỳ 15 phút mở 5 phút đầu. Theo phần dư chia 4 lần lượt Black Friday, Night Market, Harvest Festival, Bus Visit. Mỗi loại trở lại sau 60 phút. |
| [VIP](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2689-L2696) | Chỉ xét phút mới khi tab hoạt động sau tính bù. Rush Announced/Running hoặc VIP đang mở giữ tối đa một lượt chờ. Hết bận xét một lần, ẩn lại thì bỏ. Không bù phút đã lỡ. Xem [hai lần thử](../testing/INTEGRATION_TESTS.md#vip-off-01) và [khách](CUSTOMERS.md). |
| [Daily, Weekly và cosmetic](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2698-L2733) | Sau lần bán đầu, mỗi bảng đúng ba slot. Chốt biến thể và thưởng lúc tạo. Tuần đổi thứ Hai 00:00 UTC. Ba achievement chỉ mở cosmetic. |

## Ca kiểm tra tại biên

Dùng `F32_CALENDAR_BOUNDARY` ở mốc trừ 1 ms, đúng mốc và cộng 1 ms, rồi thử lùi giờ. So grant ID, số lượng, tiền, RP và doanh thu.

- `EVENT-CAP-01`. Black Friday ×2 checkout chồng Rush vẫn giới hạn hệ số sự kiện ×10, không nhân giá. Chỉ Black Friday trong bốn sự kiện bảng trên tự có hiệu lực kinh tế khi offline.
- `NIGHT-01`. Tối đa ba đề nghị khi mở lần đầu trong kỳ, mỗi đề nghị một mẫu, loại Showcase. Chốt nguồn và giá theo §9.14B. Đổi location trước nhận phải từ chối. Mẫu bảo vệ cần xác nhận cụ thể.
- `FEST-01`. Chốt quota từ tốc độ cơ bản lúc nhận. Chỉ góp raw free đã xác nhận. Đủ trước hạn giữ quyền nhận grant 110% base và 2 phân, không RP hay Rank. Thiếu khi tới hạn hoàn đủ, kể cả khi cần chờ chỗ.
- Bus Visit cấp một vé theo kỳ khi nhận trong giờ mở. Không tự gọi xe, vé đã nhận không mất khi đổi kỳ. Phân biệt với [kích hoạt Rush](RETAIL.md).
- `QUEST-ROLL-01`, `OFF-09`. Mở Export giữa kỳ không đổi mục tiêu đã tạo. Hoàn trước rollover rồi nhận sau vẫn giữ thưởng cũ. Khi vắng chỉ cập nhật nhiệm vụ đã có trong thời hạn. Không tự tạo bảng cho các kỳ bỏ lỡ. Thử nhận lại qua tab khác và đối chiếu thống kê tuần với lịch sử trọn đời.
