# My Farm Market — Game Design Document v2.1

**Roblox · 6 người/server · Mobile trước, PC và console sau · Không rebirth**

Bản thiết kế cập nhật cho dự án Harvest. Các mốc thời gian, giá, tỷ lệ và giới hạn hiệu năng dưới đây là giả thuyết để playtest. Trước khi viết code, kiểm kê hệ thống đang có trong place Harvest và giữ lại phần tương thích.

## 1. Trải nghiệm cốt lõi

Bắt đầu với một luống cà rốt và bàn gỗ ven đường. Tự tay bày bó cà rốt đầu tiên, nhìn khách lấy hàng và nhận tiền. Về sau, ngay trên mảnh đất ấy, người chơi vận hành siêu thị và giao thực phẩm cho cả thành phố. Farm đạt diện tích tối đa vẫn tăng năng suất, nhận đơn lớn hơn và mở công nghệ mới. Không có lần chơi lại bắt buộc nào lấy đi thành quả.

| Người chơi đang làm gì? | Quyết định chính | Kết quả nhìn thấy |
|---|---|---|
| Trong vài giây | Thu hoạch, bày hàng, phục vụ khách | Kệ vơi dần, tiền nhảy theo combo |
| Trong vài phút | Trồng gì, nâng ruộng hay quầy? | Mở đất, đổi công trình, thêm máy |
| Trước khi rời game | Chọn hợp đồng, chia sản lượng | Thấy thời gian dự kiến đầy xe |
| Khi quay lại | Đầu tư doanh thu và điểm nghiên cứu | Xe rời bến, công nghệ mới hoạt động |
| Sau nhiều tuần | Chuyên canh, săn biến thể, phá kỷ lục | Danh hiệu, cổng farm, khu trưng bày |

**Luồng đầu game** — Trồng → thu hoạch → bày lên kệ → khách mua → nâng cấp.

**Luồng cuối game** — Tự sản xuất → chia hàng cho bán lẻ và xuất khẩu → nhận tiền và điểm nghiên cứu → gỡ điểm nghẽn → nhận đơn lớn hơn.

## 2. Bản đồ và hướng mỹ thuật

- Hai dãy đối diện nhau, mỗi bên 3 farm. Mỗi người có cùng quỹ đất tối đa 120 × 120 studs, lưới 6 × 6 ô, mỗi ô 20 × 20. Mở đầu với một ô ruộng và một ô quầy.
- Mặt tiền hướng ra đường chính rộng 40 studs. Giữa hai farm cùng bên chừa khoảng 16 studs cho lối đi và cây xanh. Công trình cao nằm phía sau để tránh che lối vào.
- Đầu đường có cửa hàng hạt giống, thiết bị và động vật. Cuối đường có quảng trường sự kiện, bảng xếp hạng và **bến xuất khẩu chung**. Người chơi quản lý đơn từ farm hoặc trực tiếp tại bến.
- Hướng hình ảnh đề xuất gồm 70% blocky studded và 30% low-poly cartoon. Dùng texture stud phẳng, mái và biểu tượng sản phẩm lớn, màu nhận diện riêng cho mỗi cửa hàng. Giữ lối đi thoáng khi cả 6 farm đều max.
- Hàng xóm có thể tham quan, tưới giúp, thích farm và xem kỷ lục. Chỉ chủ farm được sửa bố cục, chuyển hàng và tiêu tiền.

### Mở rộng đất

Chỉ mua ô liền cạnh. Giá mẫu theo **thứ tự ô sắp mua** từ ô 3 đến 36 lần lượt là 3–4 giá 250, 5–8 giá 2.500, 9–12 giá 25.000, 13–18 giá 250.000, 19–24 giá 2,5 triệu, 25–30 giá 25 triệu, 31–36 giá 250 triệu.

Đặt ruộng, vườn cây, chuồng, nhà kính, nhà máy, kho và đồ trang trí. Di chuyển công trình miễn phí, giữ level và hàng đang xử lý. Khi nâng cửa hàng, giữ nguyên diện tích chức năng của ô mặt tiền, dùng ngoại hình nhiều tầng để tránh ép người chơi phá farm.

## 3. Ba mươi phút đầu — Từ bó cà rốt đến chuyến hàng đầu tiên

**Mục tiêu playtest** — Người chơi tự chọn việc tiếp theo vì nhìn thấy kết quả mình muốn đạt. Trong lúc chờ cây lớn, họ có thể chuẩn bị hàng cho xe khách hoặc nuôi Mega Crop. Sau lần bán đầu tiên, chỉ ghim một mục tiêu chính và một lựa chọn phụ trên màn hình mobile.

Mốc dưới đây tính từ lúc người chơi điều khiển được nhân vật. Dùng hành động để mở tính năng, không khóa bằng đồng hồ. Người chơi nhanh được đi trước, người chơi chậm có thể tiếp tục từ bước đã lưu. Không mất quà hướng dẫn khi thoát.

| Mốc | Việc người chơi làm | Phản hồi và mục tiêu kế tiếp |
|---|---|---|
| 0:00 | Nhận farm, gieo hạt bằng một chạm | Luống đầu miễn phí, thấy quầy trống bên cạnh |
| 0:15 | Thu lứa đầu, đưa hàng lên quầy | Cà rốt xuất hiện trên bàn |
| 0:30 | Thấy khách trả tiền | Hiện tiến độ mua đất |
| 1:00 | Mua ô thứ ba | Hàng rào dịch ra, có chỗ trồng thêm |
| 1:30 | Thu lứa hướng dẫn Lucky Harvest | Nhận Golden Carrot, thử khóa hoặc bán |
| 2:00 | Nâng lên bàn gỗ | Thấy thêm khay bán hàng |
| 3:00 | Gieo Mega Crop đầu tiên | Thấy bóng kích thước mục tiêu và cần cẩu ở xa |
| 4:00 | Lắp sprinkler | Có thời gian chăm Mega Crop trong lúc ruộng tự tưới |
| 5:00 | Ghé Mystery Truck | Nhận gói táo giống thử và xem dự báo xe khách |
| 6:00 | Bổ sung kệ trong Shopping Rush | Thấy kệ vơi, combo và doanh thu thực |
| 8:00 | Hoàn thành đơn nhà hàng nhỏ, nhận chuồng gà | Thu trứng, mở thêm mặt hàng |
| 10:00 | Gọi cần cẩu nhổ Mega Crop | Ghi kỷ lục, chọn bán hoặc trưng bày |
| 12:00 | Dùng táo làm nước ép | So sánh giá trái tươi và thành phẩm |
| 15:00 | Trải nghiệm thời tiết đầu tiên | Thấy hiệu ứng trên ruộng và cây lớn |
| 17:00 | Mở Harvester | Xem ruộng tự thu và kho tăng |
| 20:00 | Nâng lên Fruit Shop, tier 4 | Biển hiệu đổi, bến xuất khẩu sáng lên |
| 22:00 | Chọn phục vụ khách VIP | So sánh giá chào mua với giá quầy |
| 25:00 | Nhận đơn xuất khẩu đầu tiên | Chọn tỷ lệ chia hàng, thấy ETA đầy xe |
| 28:00 | Giao xe tải đầu tiên | Nhận tiền và đủ RP cho một nghiên cứu |
| 30:00 | Chọn công nghệ đầu tiên | Xem thay đổi sản lượng và chọn đơn tiếp theo |

**Điều kiện để nhịp này khả thi** — Cân giá ô thứ ba và gói nâng cấp đầu bằng doanh thu thường, không tính trúng thưởng hay Robux. Trước phút 6, cho nâng quầy mái che khi đủ tiền. Trước phút 12, cấp đủ 3 táo mẫu nếu chưa có vụ táo đầu. Cà rốt, trứng và nước ép đủ điều kiện bán 3 loại cho Export. Dùng chuyến hướng dẫn khoảng 3 phút theo công suất thực sau chia hàng. Mở Research ngay khi giao xong. Nếu thời tiết chung chưa xuất hiện, cho xem mưa hướng dẫn cục bộ một lần.

### 3.1. Lucky Harvest — Bất ngờ lúc thu hoạch

Mỗi chu kỳ ruộng đã thu hợp lệ có một lượt thưởng. Bấm nhiều lần, chia nhỏ lô hoặc chuyển hàng không tạo thêm lượt. Lần hướng dẫn bảo đảm một Golden Carrot thay cho lần quay thường và chỉ cấp một lần mỗi hồ sơ.

| Kết quả loại trừ nhau | Tỷ lệ thử | Hiệu ứng |
|---|---:|---|
| Thu hoạch thường | 69,9% | Nhận sản lượng gốc |
| Extra Harvest | 15% | Thêm 25% sản phẩm thường, tối thiểu 1 |
| Double Money Crop | 8% | Một mẫu bán lẻ được giá gấp đôi một lần |
| Lucky Seed | 4% | Một hạt trong nhóm giống đã mở |
| Golden Crop | 2% | Một mẫu Golden |
| Giant Crop | 1% | Một mẫu Giant |
| Secret Seed | 0,1% | Một hạt sưu tập hiếm |

Đây là lượt xét mẫu vật duy nhất ở mục 4. Khi ra Golden hoặc Giant, cố định thuộc tính tương ứng cho mẫu đó. Các kết quả khác vẫn dùng bảng size và thời tiết thông thường. Không sinh thêm mẫu thứ hai. Tỷ lệ 1% chỉ là nhánh Giant bảo đảm, không phải tổng xác suất thấy Giant. Hiện biểu tượng ngay trên luống, chỉ phát hiệu ứng lớn khi phá kỷ lục. Thu tự động và offline dùng cùng quy tắc, gộp kết quả vào báo cáo.

### 3.2. Shopping Rush — Chuẩn bị, bán nhanh, tái đầu tư

Tourist Bus là phương tiện kích hoạt Shopping Rush. Lần đầu miễn phí, kích hoạt khi người chơi đã bán lứa đầu và có hàng để bổ sung. Báo trước 30 giây, cho thấy số hàng trên kệ và nút lấy thêm từ kho. Nếu kệ và kho đều trống, giữ lượt hướng dẫn đến vụ kế tiếp.

Trong 60 giây thử nghiệm, 15 lượt khách xuống xe theo nhóm. Nhu cầu và công suất thanh toán tạm tăng tối đa ×10. Chạm quầy để bổ sung cả lô khi chưa có Auto Stocker. Combo hiển thị từ 1 đến 50 dựa trên lượng bán, không nhân thêm tiền. Kết thúc hiện số món bán, doanh thu, thời gian trống kệ và một nâng cấp gợi ý. Không cộng dồn hai Rush trên cùng farm. NPC chỉ minh họa, dùng lại model trong ngân sách 12–16 khách toàn client.

### 3.3. Mystery Truck — Lý do ghé đường chung

Khoảng mỗi 5 phút xe ghé quảng trường trong 90 giây. Xe này mang hàng đến bán, khác xe khách mua hàng và xe xuất khẩu chở hàng đi. Mỗi chuyến có 3 món được công bố cùng giá tiền game trước khi mua. Ví dụ hạt hiếm, phân bón, công cụ, trứng hoặc giống vật nuôi. Màu xe báo nhóm hàng. Danh mục chung, hạn mức riêng từng người theo mã chuyến. Không bán lượt quay.

Lần đầu tặng hạt táo miễn phí. Nếu vào server lệch nhịp hoặc bỏ lỡ xe, nhận gói này ở quầy hạt giống. Không phải chờ xe để mở máy ép. Mỗi lần quay lại không tự cấp lại quà. Xe không che lối đi và không ngắt camera khi người chơi đang thu hoạch.

### 3.4. Mega Crop — Một cây kỷ lục cho mỗi farm

Mỗi farm có một bệ riêng sát rìa đất, không chiếm ô trong 36 ô xây dựng. Chỉ một cây hoạt động mỗi farm. Đây là cây được chăm riêng, khác mẫu Giant ngẫu nhiên của ruộng thường. Vụ hướng dẫn gieo ở phút 3, đạt ngưỡng gọi cẩu sau khoảng 7 phút tăng trưởng cơ bản kể cả khi không được bạn bè giúp.

- Tưới để tăng tốc ngắn hạn, bón phân để cải thiện biến thể, cho cây hấp thụ hàng dư để tăng trọng lượng. Xem trước số hàng mất và mức tăng trước khi xác nhận. Không lấy đồ khóa, hàng trên kệ hoặc hàng đã giữ cho đơn.
- Mỗi bạn có thể tưới giúp một lần mỗi vụ. Thử giới hạn tổng thưởng bạn bè ở 15%. Cây vẫn lớn offline, không héo và không tự bán.
- Mốc cân nặng thử nghiệm gồm 1 kg, 10 kg, 100 kg, 1.000 kg và 10.000 kg. Cây tăng từ cỡ thường đến cỡ ngôi nhà. Khi đạt kích thước an toàn, chỉ nâng số cân, huy hiệu và hiệu ứng. Không che camera hàng xóm.
- Khi đủ ngưỡng, chọn nhổ ngay để có tiền hoặc nuôi tiếp để phá kỷ lục. Cần cẩu đưa cây lên xe. Cho bỏ qua hoạt cảnh và chọn bán một lần hoặc lưu mẫu trưng bày. Hiện cân nặng, kỷ lục cũ và mức chênh. Bệ sẵn sàng cho vụ mới.
- Lưu mã vụ, thời điểm gieo, cân nặng, hiệu ứng, lượt hỗ trợ và trạng thái thu. Server chốt thu trước khi chạy hoạt cảnh. Nếu thoát giữa chừng, mở lại lựa chọn nhận hàng, không tạo bản sao.

## 4. Nông nghiệp và sưu tập

Một ruộng trồng một giống trong mỗi chu kỳ. Người chơi chạm để gieo và thu cả ruộng. Tưới thủ công rút ngắn thời gian. Cây không chết khi offline. Giống thu một lần cần hạt cho lần kế tiếp, cây lâu năm tự ra quả. Auto Planter báo thiếu hạt và hỗ trợ tự mua với ngân sách do người chơi đặt.

| Nhóm | Giống mẫu | Chu kỳ cơ bản |
|---|---|---|
| Common | Carrot, Potato, Tomato | 10–20 giây |
| Uncommon | Corn, Strawberry, Wheat | 30–60 giây |
| Rare | Watermelon, Pumpkin, Apple | 90–180 giây |
| Epic | Pineapple, Grape, Mango | 4–6 phút |
| Legendary | Dragon Fruit, Star Fruit | 10–15 phút |
| Mythic | Moon Melon, Sunflower King | 20–30 phút |
| Secret | Galaxy Fruit | 60 phút |

Seed Shop đổi hàng mỗi 5 phút, danh sách chung, lượt mua riêng. Giống cơ bản luôn sẵn. Cây ngắn ngày phù hợp chơi chủ động, cây dài ngày phù hợp lúc rời game. Giữ nhu cầu cây cũ qua công thức và đơn hàng.

### Size, mutation và trưng bày

| Kích thước | Xác suất mẫu | Hệ số giá |
|---|---:|---:|
| Normal | 75% | ×1 |
| Large | 18% | ×2 |
| Huge | 5% | ×5 |
| Giant | 1,8% | ×15 |
| Titanic | 0,19% | ×50 |
| Colossal | 0,01% | ×250 |

Mutation gồm Golden, Frozen, Crystal, Rainbow, Magma, Toxic, Angelic, Celestial và Galaxy. Biến thể cao thay đổi hình dáng bằng tinh thể, cánh hoặc vòng sao. Không để model vượt ranh giới ô hoặc che đường.

Mỗi chu kỳ ruộng có một lần xét mẫu vật đặc biệt, độc lập với số lượng hàng sản xuất. Nếu trúng, tách 1 đơn vị khỏi lô để tạo mẫu vật. Lưu kỷ lục trọng lượng, nguồn gốc và biến thể vào Collection Index. Mẫu Giant trở lên hoặc mutation hiếm tự vào khu bảo vệ cho đến khi chủ quyết định bán, giao hay trưng bày. Không tự tiêu thụ đồ đã khóa. Khi tính offline dài, gộp kết quả thường và lưu kỷ lục cùng số lượng theo nhóm thay vì tạo hàng triệu vật phẩm.

## 5. Quầy hàng và siêu thị

| Tier | Ngoại hình | Sức chứa cơ bản | Bán cơ bản |
|---|---|---:|---:|
| 1 | Thùng gỗ | 10 | 1 món/5 giây |
| 2 | Bàn gỗ | 30 | 1 món/4 giây |
| 3 | Quầy mái che | 100 | 1 món/3 giây |
| 4 | Tiệm trái cây | 300 | 1 món/2 giây |
| 5 | Grocery Store | 1.000 | 1 món/giây |
| 6 | Mini Market | 3.000 | 3 món/giây |
| 7 | Supermarket | 10.000 | 10 món/giây |
| 8 | Hypermarket | 50.000 | 50 món/giây |
| 9 | Mega Market | 250.000 | 250 món/giây |

Tier quyết định ngoại hình và mở tính năng. Cấp kinh doanh tiếp tục tăng sau tier 9. Kệ hiển thị trạng thái trống, ít, vừa, đầy. Khách mua theo lô, số NPC trên màn hình không quyết định doanh thu.

- **Khách thường** mua theo nhịp bán. Gia đình mua giỏ lớn, đầu bếp tìm nguyên liệu, khách giàu trả thêm, người nổi tiếng kéo khách.
- **Khách đặc biệt** như đại gia, người khổng lồ và người ngoài hành tinh đưa ra đề nghị riêng. Xem giá và chọn chấp nhận, không lấy đồ trưng bày.
- **Nhu cầu thị trường** đổi mỗi 5 phút. Một số mặt hàng hưởng ×1,5 đến ×5 trong thời gian ngắn. Chỉ áp dụng cho bán lẻ khi giao dịch thành công.
- **Khoảnh khắc chủ đạo** là Tourist Bus. Xe đỗ, khách xuống, kệ vơi, tiền cộng thành một combo. Nếu thiếu hàng, người chơi có thể bổ sung ngay. Chỉ ghi nhận doanh thu từ số hàng thực bán.

## 6. Chăn nuôi, chế biến và tự động hóa

Mở chuồng gà sau đơn nhà hàng hướng dẫn, dự kiến phút 8. Gà cho trứng, bò cho sữa, ong cho mật. Bản sau bổ sung cừu, vịt, dê và giống hiếm. Nâng chuồng tăng sản lượng theo lô. Vật nuôi không chết khi offline.

| Công trình | Đầu vào cho một mẻ mẫu | Đầu ra |
|---|---|---|
| Máy ép | 3 táo | 1 nước táo |
| Lò bánh | 2 lúa mì | 1 bánh mì |
| Máy phô mai | 2 sữa | 1 phô mai |
| Nồi mứt | 3 dâu | 1 mứt |
| Máy kem | 1 sữa + 1 trái cây | 1 kem |
| Lò pizza | 1 bánh mì + 1 phô mai + 1 cà chua | 1 pizza |

Chọn công thức một lần. Máy lấy hàng từ kho nguyên liệu, trừ đầu vào khi bắt đầu mẻ, ghi đầu ra khi hoàn thành. Thiếu nguyên liệu hoặc hết chỗ thì hiển thị lý do. Không cần người chơi nối băng chuyền.

**Thứ tự mở khóa** — Sprinkler → Auto Planter → Harvester → Auto Stocker → Auto Feeder → Drone → Farm Manager. Tất cả chức năng sản xuất cốt lõi có thể mở bằng gameplay. Máy kéo cho phép thu nhiều ô khi đang chơi.

## 7. Progression dài hạn không rebirth

**36 ô là giới hạn không gian. Sản lượng, giá trị mỗi lô và quy mô hợp đồng tiếp tục tăng.** Không xóa đất, máy, mastery, công nghệ hay danh hiệu để đổi lấy hệ số.

| Hệ thống | Cách tăng | Lợi ích lâu dài |
|---|---|---|
| Field Level | Tiêu tiền trên từng ruộng | Tăng sản lượng mỗi chu kỳ |
| Store Level | Đầu tư tiền vào từng chỉ số | Tăng số hàng bán và giá trị giỏ |
| Factory Level | Nâng máy và chuồng | Tăng số mẻ xử lý song song |
| Crop Mastery | Thu hoạch từng giống | Mở biến thể, giá bán và chuyên môn |
| Farm Rank | Tổng doanh thu hợp lệ tích lũy | Danh hiệu, công trình và ngoại hình |
| Export Level | Hoàn thành chuyến hàng | Khách lớn hơn, phương tiện và điểm nghiên cứu |
| Research | Đầu tư điểm nghiên cứu | Nâng hiệu suất lâu dài theo lựa chọn |

### 7.1. Field Level và Factory Level

Mốc minh họa cho ruộng cà rốt. Đây là sản lượng mỗi lần thu, đã bao gồm nâng cấp ruộng.

| Level | Sản lượng | Dấu mốc nhìn thấy |
|---|---:|---|
| 1 | 4 | Luống đất |
| 10 | 25 | Hàng rào |
| 25 | 100 | Hệ thống tưới |
| 50 | 500 | Máy thu hoạch |
| 100 | 5.000 | Golden Field |
| 250 | 50.000 | Crystal Field |
| 500 | 500.000 | Rainbow Field |
| 1.000 | 10 triệu | Galaxy Field |

Nội suy theo tỷ lệ giữa hai mốc. Sau 1.000, thử tăng gấp đôi sản lượng mỗi 100 cấp, dùng huy hiệu số thay cho model mới. Tối đa 49 cây minh họa mỗi ruộng gần camera, giảm mạnh khi ở xa. Máy tăng số mẻ theo lô và vẫn cần đủ đầu vào cho từng mẻ. Không giảm thời gian chu kỳ về 0.

### 7.2. Store Level và chẩn đoán điểm nghẽn

Nâng riêng lưu lượng khách, kích thước giỏ, tốc độ thanh toán, sức chứa, giá trị sản phẩm và tiếp thị. Tốc độ bán bằng giá trị nhỏ nhất giữa nhu cầu khách, công suất thanh toán và hàng có sẵn trong khoảng tính. Xác suất VIP có trần, cấp tiếp theo nâng giá trị giỏ VIP.

Bảng quản lý chỉ đưa ra một gợi ý chính kèm số liệu. Ví dụ khi làm ra 120 táo/phút, giao xuất khẩu 30 và bán được 60, kho tăng 30/phút. Hiện “Kho đầy sau 10 phút” nếu còn 300 chỗ, kèm nút nâng quầy hoặc đổi phân bổ.

### 7.3. Crop Mastery

Mỗi giống có XP riêng. Tính XP từ chu kỳ đã thu và thưởng sản lượng theo logarit để một lô khổng lồ không mở hết cây kỹ năng. Chỉ tính lúc thu hoạch, không cộng lần nữa khi chế biến hay bán.

Ví dụ Carrot mở thưởng sản lượng ở 10, giá bán ở 25, skin vàng ở 50, giống Super ở 100, hình thái Giant ở 250, Crystal ở 500, Galaxy ở 1.000, Cosmic ở 2.500 và Secret ở 5.000. Sau đó mỗi 100 cấp tăng điểm chuyên môn và huy hiệu. Mastery mở quyền tiếp cận biến thể, không bảo đảm mọi lần thu đều ra đồ hiếm.

### 7.4. Farm Rank

Doanh thu trọn đời tính tiền thực nhận từ bán lẻ và đơn hàng, không giảm khi chi tiêu. Không tính quà, chuyển kho hoặc hoàn tiền. Nhiệm vụ hướng dẫn mở chức năng đầu game độc lập với rank.

| Level | Doanh thu tích lũy | Rank |
|---|---:|---|
| 1 | 0 | Beginner Farmer |
| 2 | 10.000 | Farmer |
| 3 | 100.000 | Skilled Farmer |
| 4 | 1 triệu | Farm Owner |
| 5 | 10 triệu | Entrepreneur |
| 6 | 100 triệu | Millionaire |
| 7 | 1 tỷ | Billionaire |
| 8 | 10¹² | Farming Tycoon |
| 9 | 10¹⁵ | Agriculture King |
| 10 | 10¹⁸ | Farm Emperor |
| 11 | 10²¹ | Farming Legend |
| 12 | 10²⁴ | Divine Farmer I |

Sau đó mỗi lần doanh thu tích lũy tăng 1.000 lần, tăng bậc Divine.

## 8. Export System — Xuất khẩu

### 8.1. Mở khóa và trải nghiệm

Sau khi đạt Fruit Shop (tier 4) và đã bán 3 loại sản phẩm, người chơi nhận chuyến xe tải hướng dẫn. Hợp đồng đầu chỉ yêu cầu một giống đang trồng, đủ để hoàn thành trong khoảng 3–5 phút. Đơn nhà hàng ở phần hướng dẫn đầu game là bản xem trước, không yêu cầu đã mở bến.

Bảng Export có 3 thẻ lựa chọn với hàng cần giao, số lượng đang có, thời gian ước tính, tiền và Research Points (RP). Ban đầu chỉ chạy một đơn. Chọn đơn → phân bổ hàng → đầy xe → giao → nhận thưởng → chọn nghiên cứu. Không thu phí nhận đơn.

| Loại đơn | Mục tiêu thời gian | Đặc điểm |
|---|---|---|
| Express | 5–15 phút | Một sản phẩm, phù hợp đang chơi |
| Standard | 30–90 phút | 1–2 sản phẩm, cân bằng tiền và RP |
| Bulk | 4–8 giờ | Khối lượng lớn, phù hợp trước khi offline |

Đây là thời lượng ước tính, không phải hạn chót. Đơn thường không hết hạn. Chỉ đơn sự kiện có thời hạn và luôn hiển thị bộ đếm trước khi nhận.

### 8.2. Tuyến đường và phương tiện

| Tuyến | Khách hàng | Quy mô lô mẫu | Phương tiện |
|---|---|---:|---|
| 1 | Nhà hàng | 1.000 | Xe bán tải |
| 2 | Trường học | 10.000 | Xe tải |
| 3 | Công ty | 100.000 | Xe container |
| 4 | Thị trấn | 1 triệu | Tàu hỏa |
| 5 | Thành phố | 10 triệu | Tàu hàng |
| 6 | Quốc gia | 1 tỷ | Tàu container |
| 7 | Châu lục | 10¹² | Máy bay |
| 8 | Trạm vũ trụ | 10¹⁵ | Tên lửa |
| 9 | Hành tinh | 10¹⁸ | Tàu vũ trụ |
| 10 | Thiên hà | 10²¹ | Hạm đội |

Dùng quy mô mẫu để kiểm tra đường cong dài hạn. Không buộc người chơi giao 1.000 món trong chuyến hướng dẫn. Mỗi tuyến cần 5 chuyến thành công và một đơn mốc cố định để mở tuyến kế tiếp. Tuyến cũ vẫn chọn được. Sau tuyến 10, tiếp tục Galaxy I, II, III… với mục tiêu tăng dần và huy hiệu mới. Tái sử dụng một bến, thay phương tiện và cảnh nền khi giao hàng.

### 8.3. Sinh đơn và bảo toàn lợi ích nâng cấp

- Chỉ chọn sản phẩm đã mở khóa và có dây chuyền khả dụng. Luôn có ít nhất một đơn hàng cơ bản. Không bắt giao mẫu vật quý.
- Dùng năng suất chuẩn theo tuyến và thời lượng mục tiêu để sinh số lượng. Đơn nhiều món chia thời lượng theo tỷ trọng và kiểm tra nguồn nguyên liệu chung. Tính ETA bằng năng suất thực còn lại sau khi chia hàng. Nếu chưa đủ nguồn cung, ghi rõ máy hoặc nguyên liệu còn thiếu.
- Chốt số lượng, công thức tính thưởng và tuyến khi nhận. Nâng cấp giữa chừng làm xe đầy sớm hơn. Không tự tăng chỉ tiêu đang chạy theo sức mạnh người chơi.
- Mỗi bậc Galaxy mới thử tăng 25% khối lượng so với bậc trước. Điều chỉnh dựa trên thời gian giao thực tế, cho phép tiếp tục chạy bậc cũ.
- Tiền xuất khẩu mẫu bằng tổng giá bán lẻ cơ bản của lô × 0,8. Bù lại người chơi nhận RP và bỏ qua giới hạn tốc độ quầy. Thử RP cơ bản theo tuyến bằng 10 × số tuyến, nhân 1/4/16 tương ứng Express/Standard/Bulk. Với Galaxy sau tuyến 10, tăng RP mỗi bậc theo bảng cân bằng riêng. Không nhân thêm Market Demand hoặc Tourist Bus cho hàng xuất khẩu.

### 8.4. Chia hàng và xử lý hủy đơn

Mặc định dành 25% hàng đúng loại cho hợp đồng đang chạy. Có nút chọn 0%, 25%, 50%, 75%, 100%. Hiện trước số món/phút cho mỗi kênh và cảnh báo khi bán lẻ hết hàng.

1. Tách mẫu vật khóa và lượng nguyên liệu dự trữ cho mẻ sản xuất đã cấu hình.
2. Chia phần còn lại theo tỷ lệ xuất khẩu, giữ phần lẻ cho lần sau. Không vượt số lượng đơn còn thiếu.
3. Chuyển hàng giao vào kho riêng của đơn. Hàng còn lại lên quầy nếu có Auto Stocker, phần dư về kho. Hết chỗ thì dừng nguồn tương ứng và báo cho người chơi.
4. Khi đơn đủ, ngừng phân bổ ngay. Nếu bật tự giao, hoàn tất giao dịch rồi chuyển sang đơn kế tiếp đã chọn. Nếu không còn đơn, hàng trở lại kênh bán lẻ.
5. Hủy trước khi giao sẽ hoàn toàn bộ hàng đã giữ. Nếu kho đầy, đưa phần dư vào mục chờ nhận. Không thưởng RP khi hủy. Đơn sự kiện hết hạn xử lý tương tự.

**Ví dụ kiểm tra** — Thu 120 táo, dự trữ 20 cho máy ép, còn 100. Chọn xuất 25% nhưng đơn chỉ thiếu 10. Xe nhận 10, quầy và kho nhận 90. Tổng vẫn là 120. Nếu mỗi táo có giá cơ bản 5, xe 100 táo hoàn thành trả 400 tiền cùng RP của cả đơn, không trả thêm cho từng lần chuyển hàng.

### 8.5. Tự động giao và an toàn dữ liệu

Trạng thái đơn gồm Offered → Active → Ready → Delivered. Active và Ready có thể chuyển sang Cancelled. Lưu mã đơn duy nhất, tiến độ theo từng món, phần thưởng chốt và trạng thái thanh toán. Hoàn tất đơn và cộng thưởng trong cùng lần cập nhật hồ sơ có kiểm tra mã đơn. Kết nối lại hay bấm giao hai lần không được nhận thêm.

Mở Auto Dispatch miễn phí sau 3 chuyến. Cho xếp trước tối đa 3 đơn hoặc lặp một mẫu đơn thường đã hoàn thành ở tuyến hiện tại. Mỗi lượt lặp có mã mới. Không tự đổi tuyến, nhận đơn sự kiện hay tiêu Robux. Khi quay lại sau nhiều lượt, chỉ phát một hoạt cảnh đại diện và bảng tổng kết.

## 9. Research Center

Chuyến đầu cấp đủ RP để mua một nâng cấp. Cho xem thay đổi dự kiến trước khi xác nhận.

| Nhánh | Nâng cấp lặp lại | Mốc mở tính năng |
|---|---|---|
| Agriculture | Sản lượng, trọng lượng, giá trị biến thể | Lưu cấu hình gieo trồng |
| Commerce | Giá trị giỏ, sức chứa, hiệu quả bán | Dự báo nhu cầu và tự bổ sung kệ |
| Technology | Công suất máy, hiệu suất offline | Hàng đợi chế biến, cấu hình tự giao |

Thử giá cấp tiếp theo bằng 10 × (1 + cấp hiện tại)² RP. Mỗi cấp sản lượng thêm 5% trên nền cùng nhánh, cộng dồn trong nhánh. Giới hạn hiệu suất offline ở 90%. Khi chạm trần, chuyển lựa chọn sang công suất lô. Không để xác suất lớn hơn 100% hay thời gian chu kỳ âm. Có cấu hình miễn phí đổi hướng nghiên cứu trong giai đoạn thử nghiệm.

## 10. AFK và offline

| Chế độ | Hiệu suất mục tiêu |
|---|---|
| Offline | 70% cơ bản, tối đa 90% qua nghiên cứu |
| Online tự động | 100% |
| Chủ động | Mục tiêu 200–300% nhờ hành động và chọn đơn |
| Trong sự kiện | Có thể đạt 300–500% ngắn hạn |

Tỷ lệ chủ động là mục tiêu đo, không cộng hệ số chỉ vì người chơi di chuyển. Offline chỉ chạy những máy và công cụ đã mở. Ruộng thiếu Auto Harvester dừng ở trạng thái chín. Không yêu cầu giữ thiết bị mở.

**Quy tắc mô phỏng** — Dùng thời gian server. Tính thời gian hiệu dụng một lần cho toàn chuỗi. Ví dụ rời 8 giờ ở mức 70% tương đương 5 giờ 36 phút sản xuất và bán. Không nhân lại 70% ở mỗi công đoạn. Hạn sự kiện và buff vẫn chạy theo giờ thực. Không áp giá thị trường hiện tại hồi tố cho cả đêm.

- Tính gộp theo lô và chia khoảng tại thời điểm đổi trạng thái như kho đầy, hết đầu vào, đủ hợp đồng, buff hết hạn. Giữ phần chu kỳ dở. Không lặp từng giây hoặc từng sản phẩm.
- Khi kho đầy, cho kênh bán và xuất tiếp tục giải phóng chỗ. Không tính sản lượng giả trong khoảng bị nghẽn. Không tạo hàng từ nguyên liệu chưa có.
- Tính mastery, mutation, tiền, RP và số đơn đã giao bằng cùng quy tắc online. Lưu mốc đã xử lý cùng kết quả để tránh cộng trùng. Không đặt giới hạn thời gian offline trong prototype, cần đo chi phí mô phỏng khi vắng nhiều ngày.
- Bảng quay lại ghi thời gian, tiền ròng sau chi phí hạt, sản lượng, mẫu vật nổi bật, RP, số chuyến, thời gian ngừng và một gợi ý nâng cấp. Ví dụ “Máy ép dừng 48 phút vì thiếu táo. Chuyển một ruộng sang táo”.

## 11. Hoạt động chủ động, xã hội và sự kiện

- Đơn đặc biệt có thời hạn thưởng tiền, hạt hoặc trang trí. Người chơi chủ động tưới, thu hoạch bằng máy kéo, chọn mặt hàng đang thịnh hành và phục vụ VIP.
- Mưa tăng tốc cây. Tuyết, sấm, cầu vồng, thiên thạch và cực quang mở biến thể tương ứng. Sự kiện lớn thử mỗi 10–15 phút. Mystery Truck chạy lịch riêng. Nếu Rush trùng xe hàng, giữ ưu đãi hướng dẫn tại quầy để người chơi không phải bỏ dở việc bán.
- Tourist Bus tăng lượt mua, Black Friday tăng tốc thanh toán, Night Market thu gom đồ hiếm, Harvest Festival đưa ra mục tiêu đóng góp chung. Mọi đóng góp đều phải được chủ farm xác nhận.
- Mục tiêu ngày gồm thu hoạch, bán và giao hàng. Tuần có thi cây lớn nhất và hợp đồng cộng đồng. Bảng xếp hạng tách doanh thu trọn đời, xuất khẩu tuần, kỷ lục cây và bộ sưu tập. Không xóa thành quả khi đổi tuần.

## 12. Cân bằng kinh tế

Tiền dùng cho đất, giống, công trình, máy, ruộng và cửa hàng. RP dùng cho nghiên cứu. Mastery, Rank và Export Level là tiến độ tích lũy, không tiêu được. Phiên bản đầu chưa cần thêm tiền tệ thứ ba.

| Giai đoạn | Khoảng chờ nâng cấp nhỏ mục tiêu | Mục tiêu lớn |
|---|---|---|
| 0–20 phút | 10–60 giây | Quầy mái che, tưới, chuồng gà |
| 20 phút–4 giờ | 2–5 phút | Máy ép, Fruit Shop, chuyến đầu |
| 4–30 giờ | 10–30 phút | Supermarket, tự giao, chuyên môn hóa |
| Sau 30 giờ | 30–120 phút | Tuyến mới 6–12 giờ, thành tựu hiếm 1–3 ngày |

Dùng thu nhập ròng chuẩn ở từng mốc nhân thời gian tích lũy mục tiêu để lập bảng giá cố định, không định giá theo số dư cá nhân. Đo riêng thời gian hoàn vốn bằng chi phí chia cho phần thu nhập tăng thêm. Nếu nâng ruộng không tăng thu nhập do nghẽn quầy, cảnh báo trước khi mua. Có nút mua 1, 10, 100 hoặc tối đa kèm tổng giá.

Tiền, sản lượng, tổng doanh thu và mục tiêu xuất khẩu dùng lớp Big Number có quy tắc làm tròn và lưu dạng chuỗi. Kiểm thử cộng trừ số nhỏ ở số dư lớn, so sánh, mua hàng loạt và lưu tải vượt 10²⁴. Giữ lượng hàng nguyên chính xác. Chỉ rút gọn K, M, B, T hoặc ký pháp khoa học ở UI.

## 13. Monetization đề xuất

| Sản phẩm | Giá thử Robux | Công dụng |
|---|---:|---|
| Starter Pack | 49 | Skin quầy, hạt cố định và tiện ích đầu game |
| VIP | 299 | Bảng tên, màu cửa hàng, trang trí |
| Extra Showcase | 79 | Thêm chỗ trưng bày |
| Farm Theme | 149–299 | Bộ trang trí nông trại |
| Tractor Skin | 99 | Đổi ngoại hình máy kéo |
| Tourist Bus | 39 | Một đợt khách tới mua hàng có sẵn |

Tourist Bus cũng xuất hiện miễn phí. Hiện lượng hàng bán được dự kiến và chặn gọi khi không có hàng. Lưu vé nếu ngắt kết nối trước khi sử dụng. Chỉ cộng tiền trên giao dịch thật. Để x2 Money, Auto Sell trả phí và Season Pass ở giai đoạn đánh giá sau khi đã đo cân bằng F2P. Không khóa tự động hóa, tuyến xuất khẩu hay nghiên cứu sau thanh toán.

## 14. Kiến trúc và hiệu năng mobile

- Server quyết định tồn kho, tăng trưởng, giá bán, giao hàng và phần thưởng. Client gửi ý định, dựng cây, khách, xe và hiệu ứng. Mô phỏng không phụ thuộc số NPC nhìn thấy.
- Tách Farm, Inventory, Market, Factory, Export, Research và Offline Simulation theo trách nhiệm. Dùng chung logic giao dịch cho online và offline. Ưu tiên tái sử dụng module Harvest sau khi kiểm tra. Lưu phiên bản dữ liệu và migration cho hồ sơ cũ.
- Tối đa 216 ô trên 6 farm. Mỗi ô là một bản ghi sản xuất, không chạy script từng cây. Scheduler chung, đồng bộ thay đổi theo lô, tái sử dụng model, giới hạn 12–16 khách hiển thị trên mỗi thiết bị. NPC trang trí chạy theo tuyến định sẵn.
- Thử mức chi tiết đầy đủ trong 60 studs, giảm animation đến 120, mesh cụm đến 220 và mô hình đại diện ở xa. Ưu tiên farm đang tương tác. Dùng StreamingEnabled cho môi trường, tự quản lý model do client dựng.
- Mục tiêu 30 FPS trên máy yếu, 45–60 trên máy trung bình. Đo trên thiết bị thật 15 phút với 6 farm kín đất, máy hoạt động, Tourist Bus và giao hàng đồng thời. Ghi frame time, bộ nhớ, mạng, thời gian vào game và thời gian tính offline. Đây chưa phải kết quả benchmark.

## 15. Phạm vi triển khai

| Phase | Công việc | Điều kiện hoàn thành |
|---|---|---|
| 1 | Audit Harvest, lưu dữ liệu, map 6 người | Tải farm cũ an toàn, không sửa được farm khác |
| 2 | Ruộng, kho, quầy, NPC và Shopping Rush | Người mới bán lứa đầu trong khoảng 1 phút |
| 3 | Mở đất, tier cửa hàng, Lucky Harvest, Mega Crop, Mystery Truck và trưng bày | Đồ khóa không bị bán hay chế biến |
| 4 | Chuồng, máy, tự động hóa, chỉ báo điểm nghẽn | Một dây chuyền tự chạy và dừng đúng khi thiếu hàng |
| 5 | Field, Store, Factory Level, Mastery, Rank | Mua nhiều cấp và tiếp tục nâng sau khi kín đất |
| 6 | Export, RP, Research, tự giao | Chạy được đơn đầu, hủy, giao và lặp đơn |
| 7 | Offline, UI quay lại, benchmark mobile | Đối chiếu kết quả online và offline, không nhận trùng |
| 8 | Sự kiện, tutorial, analytics, cửa hàng | Playtest progression F2P trước khi mở bán |

**Prototype ưu tiên** — Thử Mega Crop và Shopping Rush trước, sau đó ghép Lucky Harvest, Mystery Truck, chuồng gà, 3 giống cây, máy ép, quầy có nâng cấp, xe xuất khẩu và 1 nhánh nghiên cứu thành phiên chơi 30 phút. Delivery tự lái để sau MVP. Kiểm tra xem người chơi có tự hiểu lúc nào bán lẻ, lúc nào để dành hàng xuất khẩu và có muốn quay lại sau một đêm hay không.

**MVP đề xuất** — Cả 4 cơ chế ở mục 3, 24 ô mở được trên lưới 36 ô, 15 giống, 6 mutation, 6 size, 6 tier cửa hàng, 3 động vật, 3 máy, 5 công cụ, 3 tuyến xuất khẩu, 3 nhánh nghiên cứu và nâng cấp lặp lại. Cho phép lặp tuyến cao nhất hiện có. Các tuyến tiếp theo, 36 ô, Mega Market và nội dung vũ trụ mở qua update, giữ nguyên dữ liệu.

### Playtest 30 phút đầu

Đo theo nhóm người mới ở phút 1, 5, 10, 20 và 30. Ghi cả thời gian thực lẫn mốc hành động, tỷ lệ hoàn thành trên tổng người vào lần đầu và số người thoát ngay sau mỗi bước. Không tính người đã thoát là hoàn thành chỉ vì farm tiếp tục chạy offline.

- Phút 5–6, kiểm tra người chơi có chủ động tích hàng trước Rush hay chỉ đứng chờ. Nếu kệ trống phần lớn thời gian, thử giảm lượng khách hoặc tăng tốc lứa đầu.
- Phút 10, theo dõi tỷ lệ tự gieo vụ Mega Crop thứ hai sau khi nhổ. Đây là dấu hiệu người chơi muốn lặp lại cơ chế sau khi hết hướng dẫn.
- Phút 20–30, kiểm tra người chơi tự mở bảng Export, giao đơn và chọn nghiên cứu. Nếu kẹt, phân biệt thiếu tiền, thiếu mặt hàng và không hiểu UI.
- Chạy thử cả người bỏ qua xe, bán hết táo, không có bạn cùng server và thoát giữa phiên. Không để nhiệm vụ chính bị khóa. Kiểm tra chuyển phiên không lặp quà, lượt Rush hay phần thưởng cần cẩu.

### Kiểm thử trước phát hành

- [ ] Đăng nhập lại khi xe vừa giao, spam nút nhận, hủy lúc đủ hàng. Không mất hàng, nhân tiền hay RP.
- [ ] Kiểm tra chia 0%, 25%, 100%, lô chỉ có 1 món, đơn gần đầy và kho hết chỗ.
- [ ] Cùng dữ liệu ban đầu, 8 giờ offline ở 70% khớp 5 giờ 36 phút mô phỏng chuẩn khi không có buff hay RNG. Kiểm tra riêng phân phối RNG và thời hạn sự kiện.
- [ ] Thử vắng 1, 7 và 30 ngày với đơn lặp, hết hạt, hết nguyên liệu và hàng chờ nhận.
- [ ] Chạy 6 farm endgame. Không tăng số model khi sản lượng tăng một triệu lần.
- [ ] Theo dõi thời gian bán lần đầu, tỷ lệ mở tự động hóa, nhận và hoàn tất chuyến đầu, số lần quay lại sau Bulk, tỷ lệ kho đầy, thời gian chờ nâng cấp và giữ chân ngày 1/7.

**Tiêu chí quan trọng nhất** — Sau khi đã mở hết đất, người chơi vẫn biết nên nâng gì tiếp theo, thấy lợi ích của lựa chọn đó và có thể giao cho farm một mục tiêu rõ ràng trước khi rời game.
