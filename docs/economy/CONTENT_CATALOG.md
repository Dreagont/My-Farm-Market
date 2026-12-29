# Đường tra catalog và kiểm tra khả năng mở

Mỗi hàng bắt đầu từ [chuẩn content](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-5). Dùng ID `snake_case`, `tut.<action>` cho nhiệm vụ. Kiểm tra `introducedPhase`, `contentVersion`, `enabled`, `unlockRule`, `iconKey`, `descriptionKey`. Cùng ID liên kết tên, sprite, tooltip và save. Các đường dẫn trong bảng dưới mở trực tiếp bảng gốc.

| Nhóm | Định nghĩa | Cột mốc cần chứng minh |
|---|---|---|
| Farm và kho | [Khởi tạo, đất](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-5.2) · [Kho và kho phụ](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-5.6) | P01 có một ô sản xuất,0 tiền/RP. P04 Family12, P17 Mixed36, P18 Empire36+36; quyền mua và quyền sở hữu tách biệt. |
| Hạt và mùa vụ | [17 giống](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-5.3) · [Shop](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-5.4) | Carrot từ P03. P04 có apple, khai báo wheat để khóa tới P07. P09 đủ 15 đến moon_melon. P11 thêm sunflower_king và galaxy_fruit. |
| Kinh doanh | [9 tier](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-5.5) · [Công suất và nhu cầu](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-6.6) · [Store Level](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-7.9) | P03 T1, P04 T2–3, P17 Grand Opening/T4, P09 T5–6, P11 T7–9. Thử upgrade/relocation giữ ID/hàng/levels. |
| Chăn nuôi và máy | [Loài, feed](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-5.7) · [6 recipe](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-5.8) | P07 ba loài, ba máy đầu. P11 đủ bảy loài và sáu máy. Golden Hen dùng lại egg. |
| Thiết bị và quà | [7 công cụ, máy kéo](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-5.9) · [Vật tư](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-5.10) | P07 năm công cụ đầu và Tractor chủ động. P11 thêm Drone và Manager. Auto Dispatch thuộc Export. |
| Sưu tập | [Lucky, size, gram, mutation](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-6.2) · [Mega](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-6.9) | P05 Mega, P06 Lucky, P09 sáu size và sáu mutation đầu. P11 đủ chín mutation. |
| Xuất và nghiên cứu | [Tuyến, loại và quota](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-7.2) · [Nghiên cứu và Galaxy](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-7.11) | P08 chuyến đầu, P09 ba tuyến và ba nhánh. P11 mười tuyến và Galaxy tiếp diễn. |
| Tutorial và lịch | [Quyền hướng dẫn](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-7.13) · [Sự kiện, nhiệm vụ, huy hiệu](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-9.14) | P08 đầy đủ hướng dẫn, P12 lịch UTC và thưởng qua kỳ. |

## Kiểm tra dữ liệu thực tế khi có build

P03.01 bắt đầu với các bảng đang dùng. P09.02 và P14.10 kiểm đồ thị mở khóa và toàn bộ [điều kiện chặn build](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.6). Đọc chính catalog sẽ phát hành. Báo file, ID và field khi lỗi. Thử bỏ icon một SKU enabled, nhập recipe thiếu nguồn, đưa jam vào milestone 3 hoặc pizza vào milestone 5. Trình kiểm phải phát hiện đường mở bị chặn. Tách việc sở hữu tính năng trong build khỏi điều kiện mở trong save. Nội dung P07 có gate Export chỉ kiểm component/catalog và locked preview ở P07; trải nghiệm unlock thật diễn ra từ P17/P08. P11 cũng tách component fixture khỏi campaign progression qua T7–9/route4–10; không bật cờ player giả để đóng gate.

Seed Shop có danh mục chuẩn luôn bán cho giống đã mở và ba ưu đãi khác nhau mỗi kỳ 300 giây. Thiếu giống thì bổ sung vật tư. Kiểm tra `shopPeriodId`, bộ sinh theo save và kỳ, số đã mua, giới hạn, nguồn tiền và lượng preview khi mua 1/5/10/Tối đa. Lùi giờ không phục hồi stock. `grant.tut.apple_gift` chỉ có một dấu nhận giữa shop và xe.

## Ưu đãi Legendary · SPEC-01

Áp dụng [§5.4](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-5.4) cho Seed Shop. Mỗi giống Legendary **đã mở và được chọn** có 1 gói giảm 10% cho mỗi farm trong kỳ 5 phút. Giá chuẩn của thanh long là 20.000, giá ưu đãi 18.000. Khế sao tương ứng 45.000 và 40.500. Không bảo đảm một trong hai xuất hiện. Đây là hai cây lâu năm, mua giống khi trồng mới. Danh mục chuẩn vẫn bán theo giá gốc sau khi hết ưu đãi.

- P04.07 kiểm quy tắc tồn theo kỳ, kể cả lệnh cũ gửi sát lúc đổi kỳ. Khi còn 1 gói và đủ tiền, Mua 5 bị từ chối toàn bộ, Tối đa hiển thị đúng 1. Không âm thầm bán thêm bằng giá chuẩn.
- P09.01 dùng seed đã ghi có kỳ chọn cả hai giống sau khi mở khóa. Mua ưu đãi thanh long, kiểm khế sao còn 1. Sau reload, import cùng save và lùi giờ, thanh long vẫn còn 0 trong kỳ đó. Mua thanh long ở danh mục chuẩn không làm thay đổi số ưu đãi. Sang kỳ sau chỉ cấp hạn mức mới cho giống được chọn.
- P11.03 kiểm đủ 17 giống. Mythic và Secret vẫn 1 gói cho từng giống được chọn. Kiểm content phải báo lỗi khi thiếu hạn mức cho bất kỳ nhóm nào. Không dùng bảng này cho Mystery Truck.

## Canonical V3 metadata

[WEB_BALANCE_V3](WEB_BALANCE_V3.md) được sinh từ [JSON](web-balance-v3.json); các bảng giá/cycle/yield mới không lấy từ đoạn line-link V2 đã hết hiệu lực. Geometry và asset manifest có nguồn JSON riêng được validator đối chiếu. Producer catalog giữ goat và thêm pig/truffle; các SKU này không tự thay nguyên liệu trong recipe. Cold fixture có ngay T4 cho milk/cheese trước khi T5 mở department lớn. Store Level được mua theo gate hiện hành, không bị khóa để ép mốc expansion.
