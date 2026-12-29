# Art Direction V3 — nông trại pixel sống động

**Trạng thái:** thiết kế được chốt từ yêu cầu V3; hai ảnh phong cách đã được mở và đối chiếu. Chưa có sprite game V3, gameplay screenshot hoặc benchmark để nghiệm thu. Nguồn hình: [Visual target](VISUAL_TARGET.md). Quy cách sản xuất: [Pixel rules](PIXEL_ART_RULES.md), [asset pipeline](ASSET_PIPELINE.md).

## 1. Cam kết hình ảnh

My Farm Market dùng pixel art nguyên bản, góc nhìn orthographic từ trên xuống, trục tile ngang/dọc, nhìn thấy mái và mặt tiền hướng nam. Một tile nền là **16×16 world pixel**. Không có lưới kim cương isometric hoặc phối cảnh làm méo footprint. Sprite phải có pixel vuông và cụm màu chủ ý; độ giàu hình đến từ lớp vật liệu, màu, chuyển động nhỏ, bóng và ánh sáng, không từ tăng độ phân giải không kiểm soát.

Tiny Terraces là cảm hứng về thế giới thu nhỏ dễ đọc. Không trích sprite, nhân vật, atlas, âm nhạc hoặc bố cục sở hữu của game đó. Hai ảnh người dùng duyệt là chuẩn về cảm giác, không phải screenshot game đã chạy. Yêu cầu 1→2→3 map và nền kinh tế lấy từ tài liệu gameplay; không lấy tiền, nhiệm vụ hoặc số ô trong ảnh làm thông số.

### Thứ tự nhìn

1. Đối tượng đang thao tác: viền chọn 1 native pixel, silhouette và nhãn hành động.
2. Chuỗi sản xuất: đất → cây/chuồng → hàng → cửa hàng/máy. Ready/starved/blocked có hình và chữ ngoài màu.
3. Mốc tiến trình: mái cửa hàng, số dãy kệ, thiết bị, đường dịch vụ, xe và landmark.
4. Môi trường: cụm cỏ, cây, hoa, nước, bóng tán. Không đặt chi tiết sáng nhất cạnh nút Thu hoặc lỗi save.

Mật độ trang trí tăng ở rìa map, cạnh nước và sau công trình; lối đi và khoảng thao tác giữ thoáng. Không rải noise đều từng pixel. Đêm vẫn phân biệt cây chín, cửa, đường và máy; UI giữ màu riêng.

## 2. Palette nguồn

Bảng sau là **palette sản xuất do V3 chọn sau khi xem ảnh**, không khẳng định là màu lấy mẫu chính xác từ ảnh sinh. Mỗi ramp đi tối → sáng; thêm màu phải có lý do vật liệu và cập nhật cùng nguồn.

| Material / token | Ramp HEX | Quy tắc |
|---|---|---|
| Forest / teal shade | `#102D35 #174B46 #1C6850 #248A55` | Bóng sâu rìa rừng, không dùng làm nền chữ |
| Emerald grass | `#245A3C #3B8D43 #69B84C #9DD853 #CBED79` | Mảng lớn dùng ba màu giữa; highlight thành cụm nhỏ |
| Crop leaves | `#184F3A #267B3F #53B83C #9ADA4E` | Tách khỏi cỏ bằng outline hoặc nền đất |
| Cultivated soil | `#44312F #694336 #95603D #C18A50` | Rãnh luống tối, mép ẩm sắc lạnh |
| Warm timber | `#503235 #79503B #AA7349 #D59A5F #F1C78D` | Sớ gỗ theo chiều cấu trúc, không sọc mọi bề mặt |
| Path / stone | `#59606E #8F8D93 #BCB5B0 #E2D9C2` | Đường sáng hơn đất, tối hơn phản hồi chính |
| Water | `#063D61 #086B90 #079AB4 #22C7D0 #8FEDE4 #E8FFF2` | Độ sâu phân vùng; trắng chỉ glint nhỏ |
| Carrot / orange | `#9F3E22 #DF6A21 #FF9D2E #FFD066` | Củ thuôn, lá và gốc dễ nhận |
| Apple / red | `#8B2638 #CA3442 #F55B43 #FF9C67` | Highlight 1–2 pixel, khác tomato bằng silhouette |
| Wheat / gold | `#956023 #CA922F #F3C741 #FFE797` | Bông vàng, thân tối hơn, không phủ vàng toàn cảnh |
| Barn / roof red | `#612F40 #9B3E47 #D26150 #F28C65` | Mái và tường khác value |
| Navy / charcoal UI | `#111823 #1A2535 #29374B #536079` | Panel opacity 96%, border và bóng tạo chiều sâu |
| Ivory UI text | `#FFF5DB #D6CEBB #A6AFBE` | Primary / secondary / disabled, disabled có icon khóa |
| Gold UI accent | `#A86624 #E9B843 #FFE58D` | Currency, selected, reward; không mọi nút cùng vàng |
| Research / violet | `#4D477C #7970BA #A99AE0 #DED2FF` | Icon nghiên cứu, khác rare mutation |

### Palette IDs trong asset manifest

`emerald` ánh xạ Emerald grass; `crop_leaves` ánh xạ Crop leaves; `barn_roof` ánh xạ Barn/roof red; `warm_timber`, `water`, `navy` và `gold` ánh xạ các ramp tương ứng ở trên. Mỗi asset có palette chính; màu sản phẩm/phụ kiện có thể tham chiếu thêm ramp vật liệu đã duyệt, không có nghĩa toàn sprite chỉ dùng một màu.

| ID bổ sung | Ramp HEX | Phạm vi |
|---|---|---|
| `animal` | `#433A42 #71615B #AC8E75 #D9B895 #FFF0CE` | Lông, da, mỏ/móng dùng accent từ các ramp sản phẩm; species phải khác silhouette. |
| `character` | `#473143 #81564B #BB8262 #E7B184 #FFD9AC` | Nhiều sắc da, quần áo dùng emerald/navy/gold; không ép mọi nhân vật cùng tông da. |
| `metal` | `#354858 #5C7884 #94AEB1 #D0DECC` | Máy, rail, dụng cụ; highlight nhỏ, không bóng nhựa 3D. |
| `mutation` | `#514780 #9075C9 #C7AFF3 #F5E9FF` | Accent trung tính của nhóm overlay; các mutation cụ thể dùng hình riêng và ramp đã duyệt. |

Màu trạng thái: ready `#91D675`, warning `#F1BE58`, error `#EF747A`, focus `#77DFEB`. Trạng thái luôn đi kèm dấu, nhãn hoặc outline. Không dùng sepia, overlay vàng đồng loạt, palette xám bùn hay ánh đêm mất silhouette.

## 3. Tỷ lệ và silhouette

| Nhóm | Kích thước nguồn tiêu chuẩn | Đặc điểm |
|---|---|---|
| Avatar / khách / nhân viên | 16×24; VIP 16×24 hoặc 24×32 | Đầu/mũ khoảng 8–10 px, thân ngắn, mắt tối 1×2 px hoặc cặp 1 px ở hướng xa |
| Cây thường | 16×24, tán lớn 24×32 | Năm giai đoạn khác hình, không chỉ scale sprite chín |
| Cây lâu năm | 32×48 | Tán, thân, quả tách lớp; quả non/chín phân biệt |
| Chicken / bee / duck | 16×16 đến 24×24 | Gà có mào, vịt mỏ dài, ong là cụm đàn bounded |
| Cow / sheep / pig / goat | 32×24 | Sừng/bầu vú, lông, mõm, râu khác silhouette; pose ăn/nghỉ/ready |
| Plot | 6×6 tile = 96×96 px | Nội thất sản xuất; không phóng người theo plot |
| Kệ / cashier | 32×32 / 32×32 hoặc 48×32 | Lối đi, mặt sản phẩm và hướng phục vụ rõ |
| Cửa hàng | Module 16 px, footprint theo tier | T4 trở lên là mặt bằng riêng; T9 không nằm trong một plot |

Hàng mang có thể hơi quá cỡ (16–24 px), nhưng không che mặt/chân/trạng thái. Nhân viên hoạt động ánh xạ công việc thật hoặc diễn hoạt đại diện batch đã commit; người chạy không chứng minh automation.

## 4. Ngôn ngữ từng map

| Map | Vật liệu / điểm nhấn | Biểu hiện phát triển |
|---|---|---|
| Family Farm | Gỗ ấm, mái sọc kem/xanh, đất nhỏ, hoa có khoảng thở | Một luống, một sạp → 12 ô và grocery T3; cổng/cầu báo trước mở rộng |
| Mixed Farm | Giữ sông/cầu/trục cũ; crop/pen có biển nhóm | 36 ô dùng chung làm rõ lựa chọn đất; cửa hàng cũ thành sân dịch vụ |
| Crop Farm | Emerald, lúa vàng, mương turquoise, sprinkler xanh thép | 36 ô cây, Mega, tractor và nghiên cứu có silhouette riêng |
| Animal Farm | Đồng cỏ mở, chuồng đỏ cam, hàng rào gỗ, ao, silo | 36 pen, bảy loài, máng ăn/bộ gom thật; không là luống đổi hình |
| Supermarket | Navy/ivory/red/gold, sàn sáng, kệ màu hàng, kính có accent | T4 cửa tiệm rộng → T9 nhiều department/checkout, warehouse/processing/export riêng |

Layout/collision xem [World design](WORLD_DESIGN.md); ánh sáng xem [Lighting](LIGHTING.md). Art không tự thêm loài, máy, landmark có gameplay hoặc gate.

## 5. Cổng chất lượng

P15 chốt tile, atlas, palette và renderer; P16 chạy Visual Vertical Slice thật trước sản xuất hàng loạt. P19 bổ sung advanced graphics; P13 rà catalog; P14 kiểm build cuối. Review phải mở ảnh, xem native 1×/2× và khung chơi desktop rộng và thu gọn. Kiểm biển hiệu, tên vật phẩm và nhãn tiếng Anh ở mức zoom chơi theo [UI contract](UI_DESIGN_SYSTEM.md#english). Giữ hai ảnh chuẩn, palette, tỉ lệ và camera. Không gọi spec, concept hoặc screenshot legacy là visual QA đạt. Xem [Visual QA](../testing/VISUAL_QA.md).
