# My Farm Market · Kế hoạch phát triển web 2D single-player

**Bản 1.0 · 29/12/2026 · Trạng thái: kế hoạch, chưa triển khai các phase**

Nguồn thiết kế là MY_FARM_MARKET_GDD.md v2.1. Tài liệu này thay thứ tự triển khai Roblox ở mục 15 bằng lộ trình web. Các bảng ở cuối trích từ GDD để có thể code ngay cả khi chưa mở tài liệu gốc. Các ngưỡng kỹ thuật, cách điều khiển và quy tắc mới cho chơi đơn là đề xuất có thể sửa sau khi đo. Giá và nhịp trong GDD là mục tiêu cân bằng.

**Điểm bắt đầu cho phiên code tiếp theo** — Đọc mục 1–3, kiểm tra HEAD và làm P00. Khi P00 đạt, làm P01. Mỗi lần chỉ đánh dấu xong phần đã có bằng chứng. Không dùng danh sách này như mô tả tính năng hiện có.

- [Repository](https://github.com/Dreagont/My-Farm-Market) · [Bản chơi hiện tại](https://dreagont.github.io/My-Farm-Market/)
- Nền ban đầu là index.html Canvas 512 × 328, 60 vị trí cây minh họa, bán ngay khi bấm thu, nút chỉnh thời tiết và gió. Giữ bản này để đối chiếu mỹ thuật. Không chuyển 1.250 tiền demo thành số dư khởi đầu.
- Đích đến là game có thể chơi dài hạn với một hồ sơ lưu cục bộ. Mỗi lần quay lại người chơi thấy đã kiếm được bao nhiêu, chỗ nào đang tắc và một việc đáng làm tiếp theo.

## 1. Phạm vi và quyết định chuyển thể

| Thành phần | Quyết định cho web |
|---|---|
| Không gian | Một farm 6 × 6. Hai ô đã mở là ruộng và quầy. Đường chính nối cửa hàng giống, thiết bị, vật nuôi, quảng trường và bến. Bệ Mega ở rìa, ngoài 36 ô. Giữ sông và cầu của demo. |
| Khách và xã hội | NPC mua thật theo sổ giao dịch. Thay bảng server bằng kỷ lục cá nhân theo tuần và trọn đời. Festival dùng chỉ tiêu cá nhân theo năng lực. Bỏ yêu cầu bạn bè tưới, không tạo 5 farm giả. |
| Mỹ thuật | Pixel art top-down thấy mặt trước công trình, bóng và chiều cao qua lớp vẽ. Tự làm sprite, màu và hình dáng riêng. Dùng Tiny Terraces làm tham khảo về cảm giác thư giãn. |
| Kinh tế | Không rebirth. Tiền và RP là hai tài nguyên tiêu được. Mở mọi công cụ bằng gameplay. Không Robux, quảng cáo, mua bán tiền thật hay bắt đăng nhập. |
| Lưu và thời gian | IndexedDB trên trình duyệt hiện tại. Chuyển máy bằng tệp JSON. Khi đóng tab, tính bù lúc mở lại. Không có tiến trình máy chủ. Chỉnh đồng hồ hoặc save có thể ảnh hưởng kết quả. |
| Về sau | Giữ ranh giới lệnh và trạng thái để có thể thêm server. Đồng bộ thời gian thực, chống gian lận, tài khoản, cloud save và bản Roblox là dự án sau. |

### Các mốc bàn giao

| Mốc | Phạm vi phải chơi được |
|---|---|
| P00–P03 | Bản mới có thể mở trên điện thoại, trồng cà rốt, bày hàng, bán, lưu và quay lại. |
| P04–P08 | Một phiên có Rush, xe hàng, cây kỷ lục, trứng, nước ép, tự động hóa, chuyến xe và nghiên cứu đầu. |
| P09–P10 | Mốc giữa kỳ theo GDD. 24 ô, 15 giống, 6 mutation, 6 size, 6 tier, 3 loài, 3 máy, 5 công cụ, 3 tuyến, 3 nhánh, offline và lặp đơn. |
| P11–P13 | 36 ô, 17 giống đã nêu tên, 9 mutation, 9 tier, 6 máy, 7 bậc tự động hóa, 10 tuyến + Galaxy, sự kiện, nghệ thuật và âm thanh hoàn chỉnh. |
| P14 | Phát hành 1.0 sau kiểm thử lưu cũ, cân bằng dài hạn và khôi phục bản deploy. |

Ba loài có chuỗi kinh tế rõ là gà, bò và ong. Cừu, vịt, dê và biến thể hiếm được đưa vào P11 với sản phẩm đề xuất bên dưới. Lái xe giao hàng thủ công là nội dung sau 1.0. Các tính năng chưa mở trong build trung gian chỉ hiện khi đã có đường mở khóa hoạt động.

## 2. Kiến trúc dùng xuyên suốt

**TypeScript strict + Vite + PixiJS v8/WebGL + HTML/CSS cho giao diện + IndexedDB.** Dùng npm lockfile, Vitest cho mô phỏng, Playwright cho tương tác. Chốt phiên bản sau lần build P00. Tự đóng gói asset cùng bản phát hành. Không cần dịch vụ trả phí.

| Vị trí dự kiến | Trách nhiệm | Điều cấm |
|---|---|---|
| src/core/ | Kiểu ID, đồng hồ, bộ phát số ngẫu nhiên có seed, phép tính số lớn, hàng đợi sự kiện | Không đọc DOM hay giờ hệ thống trực tiếp |
| src/sim/ | applyCommand, advanceTo, truy vấn, quy tắc ruộng, kho, bán, đơn, RP, nhiệm vụ | Không gọi Pixi, IndexedDB hoặc phát âm thanh |
| src/content/ | Danh mục, bảng giá, trọng số, unlock, bản dịch vi, khóa sprite và âm thanh | Không lấy chuỗi hiển thị làm ID |
| src/platform/ | Đồng hồ thật, lưu, chuyển schema, khóa tab, input, âm thanh, vòng đời trang | Không tự quyết định thưởng |
| src/view/ | Camera, tilemap, nhân vật, path, NPC, hiệu ứng, shader, atlas | Không sửa tồn kho khi animation kết thúc |
| src/ui/ | HUD, bảng quản lý, tutorial, cài đặt, thông báo, điều hướng bàn phím | Không có công thức giá riêng |
| src/app/ | Khởi động, nạp save, nối lệnh, xác nhận cập nhật, dựng scene | Không chứa logic từng loại cây |
| tests/ và tools/ | Fixture save, replay, benchmark, kiểm tra nội dung, tạo atlas | Không đưa nút gian lận vào build phát hành |

### Hợp đồng ghi dữ liệu

1. UI gửi lệnh gồm commandId, loại, ID đối tượng, payload và revision dự kiến. Ví dụ Harvest(fieldId, cycleId), StockShelf(sku, qty), AcceptOrder(offerId), Dispatch(orderId). Không nhận giá bán hoặc tiền thưởng từ UI.
2. Đồng bộ thời gian tới lúc ra lệnh. Kiểm tra trạng thái, quyền mở khóa, vật phẩm khóa và sức chứa. Thất bại trả mã lý do kèm hướng giải quyết, không sửa nửa chừng.
3. Tính một thay đổi hợp lệ trên bản nháp. Ghi số dư, trạng thái đơn, dấu đã nhận và mốc thời gian cùng nhau. Tăng revision, phát sự kiện hiển thị sau khi giao dịch quan trọng lưu thành công. Animation chỉ đọc kết quả.
4. Thứ tự khi trùng thời điểm: kết thúc buff và hết hạn đơn → hoàn tất mẻ và vụ → tách mẫu, giữ nguyên liệu, chia hàng → giao tự động → bổ sung kệ và bán → khởi động mẻ tiếp → cập nhật nhiệm vụ. Lệnh thủ công chạy sau các mốc đến hạn. Dùng ID ổn định để phá hòa.
5. Tồn kho là số nguyên không âm. Mỗi món chỉ thuộc một nơi. Mỗi giao dịch có sổ thay đổi theo SKU. Tổng đầu + tạo + mua = cuối + bán + giao + tiêu hao. Ghi riêng đầu vào và đầu ra chế biến. Tiền tính bằng đơn vị nguyên nhỏ nhất, tỷ lệ bằng điểm cơ bản trên 10.000, giữ dư khi chia.
6. Tiền, số lượng, RP và doanh thu dùng bigint, JSON lưu chuỗi thập phân theo schema. Dùng phép tính hữu tỉ hoặc bảng định sẵn khi nội suy. Không ép sang Number để so sánh giao dịch. Ký hiệu rút gọn chỉ dùng khi vẽ. Thử các mốc 10²¹, 10²⁴ và cao hơn.

### Trạng thái lưu tối thiểu

| Nhóm | Trường phải khôi phục |
|---|---|
| Header | saveId, schemaVersion, contentVersion, revision, savedAtUtc, simulatedThroughUtc, seed và vị trí từng luồng RNG |
| World | ô đất, buildingId, level, vị trí, cycleId, giống, thời điểm chín, tác vụ máy, bệ Mega và lựa chọn còn chờ |
| Economy | ví, kho, phần giữ trước, hàng đang chế biến, kệ, kho đơn, đồ khóa, hàng chờ, phần dư chia hàng, phần dư tốc độ bán |
| Progress | cờ tutorial, lượt quà và xe, chỉ số bán theo SKU, mastery, rank, nghiên cứu, hợp đồng, lịch sự kiện, kỳ ngày/tuần |
| Preferences | âm thanh, chất lượng, giảm chuyển động, ngôn ngữ, điều khiển và cách hiển thị số |

Dùng khóa lưu có tiền tố my-farm-market để tránh va chạm với site khác cùng origin. Một tab được ghi, tab khác chỉ xem và cho nhận lại quyền khi tab cũ đóng. Ghi revision có điều kiện trong transaction để chặn tab cũ ghi đè. Không lưu node hiển thị, đường đi NPC hoặc hàng triệu đối tượng cây.

## 3. Quy trình thực hiện

Các phase dưới đây nối tiếp nhau. Có thể vẽ asset trước nhưng chỉ ghép vào game khi dữ liệu và tương tác tương ứng hoạt động. Mỗi dòng checkbox là một nhóm commit có thể kiểm tra độc lập.

### P00 · Giữ bản đang chạy và tạo đường deploy

- [ ] Kiểm kê HEAD, nhánh, Pages, workflow và quyền ghi. Chụp ảnh gốc ở desktop và mobile, ghi lại thu hoạch, trồng lại và đổi thời tiết. Tạo tag tham chiếu bản ổn định trước khi thay file.
- [ ] Khởi tạo cấu trúc mục 2, scripts dev, typecheck, lint, test, build, preview và test:e2e. Thiết lập Vite base /My-Farm-Market/. Dùng URL tương đối cho atlas, worker, font và âm thanh.
- [ ] Giữ demo làm trang mặc định đến khi P03 đạt. Đưa bản mới lên đường dẫn preview riêng trong cùng artifact. Không đưa GDD riêng tư vào thư mục public.
- [ ] PR chạy npm ci → typecheck → lint → unit → build → smoke test dưới đúng đường dẫn con. Push main đã qua kiểm tra mới publish dist bằng Pages Actions. Đổi nguồn Pages từ branch sang Actions khi workflow đã sẵn sàng. Nếu thiếu quyền workflow hoặc Settings, giữ nguồn cũ và báo rõ.
- [ ] Ghi mã build trên màn hình cài đặt. Lưu artifact ổn định trước đó và thực tập triển khai lại. Không chạy hai cách publish cùng lúc.

**Đạt khi** URL chính còn chơi được, preview tải JS và ảnh không 404, một test lỗi chặn deploy. Chưa thay cơ chế lưu của người chơi.

### P01 · Simulation và save có thể phục hồi

- [ ] Cài GameState, command handler, đồng hồ giả, seed riêng cho vụ mùa, shop và sự kiện. Tách RNG mỹ thuật. Tạo NewGame với 2 ô và một lượt gieo miễn phí.
- [ ] Viết adapter IndexedDB với current, backup và settings. Tự lưu khi có thay đổi mỗi 10 giây, lưu ngay sau mua, claim, giao và đổi quan trọng. Khi ẩn tab cố ghi thêm, không dựa hoàn toàn vào lúc đóng.
- [ ] UI Tiếp tục / Farm mới / Sao lưu / Nhập tệp. Xác thực phiên bản, định dạng, giới hạn kích thước, số âm và ID lạ. Xem trước tên farm, thời gian và số dư trước khi ghi đè. Giữ backup trước migration, reset hoặc import. Save mới hơn app thì từ chối ghi và cho tải bản gốc.
- [ ] Nếu hết quota, mất quyền lưu hoặc hỏng cả hai bản, hiện cảnh báo, cho xuất tệp, không tự reset. Dùng thời gian giả thử lùi đồng hồ và mở tab thứ hai.

**Đạt khi** replay cùng seed và lệnh cho cùng state dù FPS khác nhau. Tải lại giữa giao dịch nhận được trạng thái trước hoặc sau trọn vẹn. Import sai không làm đổi save.

### P02 · Thế giới 2D và điều khiển

- [ ] Vẽ sơ đồ 6 × 6 bằng tọa độ logic. Khởi điểm đề xuất tile 16 px, ô đất 4 × 4 tile. Chia lớp nền, bờ, nước, vật thể theo chân Y, tán cây, hiệu ứng, HUD. Có dữ liệu vùng đi được và điểm đứng tương tác.
- [ ] Dựng đường chính, quầy, ruộng, bệ Mega, shop, bến, sông và cầu. Công trình cao mờ khi che nhân vật. Kiểm tra không làm lẫn đất có thể mua với nền cảnh.
- [ ] PC dùng WASD, click để đi, E tương tác, cuộn zoom, Esc đóng. Mobile chạm để đi và thao tác, kéo để pan, hai ngón zoom. Phân biệt tap và drag. Chạm mục tiêu xa tự đi đến cạnh và kiểm tra lại khi tới. Lệnh mới hủy đường cũ.
- [ ] Camera follow, giới hạn map, nút về farm, culling và scale pixel nguyên khi phù hợp. Tìm đường A* trên lưới, cập nhật khi dời nhà. HUD gọn với tiền, mục tiêu kế tiếp, kho và xây dựng.

**Đạt khi** đi từ shop qua cầu tới bến, chạm đúng ô sau zoom, không đi xuyên sông. Khung 360 × 800 và 1366 × 768 đều tương tác được bằng một tay hoặc chuột.

### P03 · Từ cà rốt đến đồng tiền đầu tiên

- [ ] Tạo cây theo dữ liệu giống, chi phí, thời gian, sản lượng và sprite. Gieo → đang lớn → chín → thu vào kho → đưa lên kệ → thanh toán. Chặn thu hai lần bằng cycleId. Bỏ hành vi nhận tiền ngay khi bấm thu của demo.
- [ ] Làm thùng gỗ tier 1, sức chứa 10, tốc độ 1 món/5 giây. Có khách đi tới, lấy hàng, thanh toán, rời đi. Giao dịch chạy theo công suất và hàng có thật. Gộp giỏ để số NPC không giới hạn kinh tế.
- [ ] Dạy bằng một mục tiêu trên HUD, tô đúng đối tượng, cho bỏ hướng dẫn. Bảo đảm còn đường gieo cơ bản khi hết tiền, hết giống và không còn gì bán. Không cấp hạt cứu trợ nếu còn tài sản dùng được.
- [ ] Fixture khởi điểm đề xuất: 4 cà rốt sau 15 giây, 40 tiền/món, gieo lại 10 tiền. Hai vụ bán đủ thu ròng 310 sau một lần mua hạt, đủ mua ô thứ ba giá 250. Đo lại với thời gian đi bộ và thao tác thực.

**Đạt khi** người mới nhìn thấy lần thanh toán đầu khoảng giây 30, tối đa mục tiêu một phút. Tắt animation vẫn thu cùng tiền. Reload khi quầy còn 3 món không nhân hàng. Đưa bản mới lên URL chính khi không còn lỗi chặn chơi.

### P04 · Đất, cửa hàng và nguồn giống

- [ ] Mua ô chung cạnh theo thứ tự mua ở phụ lục. Xem trước giá và số dư sau mua. Hỗ trợ đặt, di chuyển miễn phí, hủy thao tác và giữ nguyên ID, level, mẻ đang chạy. Cấm chặn lối vào. Nhà kính và đồ trang trí dùng cùng hệ đặt công trình.
- [ ] Mở tier 2–4 theo bảng. Mỗi tier có silhouette riêng, vẫn chiếm một ô mặt tiền. Kệ có bốn trạng thái trống, ít, vừa, đầy. Cho bổ sung cả lô và lựa chọn SKU ưu tiên.
- [ ] Thêm táo và lúa mì. Seed Shop đổi danh sách mỗi 5 phút theo seed và mã kỳ, giống cơ bản luôn còn. Hiện giá, chu kỳ, sản lượng, khóa mở và đồng hồ đổi hàng. Lưu lượt mua theo kỳ.
- [ ] Nhu cầu thị trường thay mỗi 5 phút, hệ số thử 1,5–5 lần trên đúng SKU tại lúc bán. Tách giá cơ bản và tiền thưởng trong biên lai. Ghi nhận số loại hàng thực sự bán.

**Đạt khi** mua được ô thứ ba bằng doanh thu bình thường khoảng phút 1. Đủ điều kiện lên tier 3 trước Rush nếu đầu tư quầy. Reload không đổi hàng shop. Mua chéo góc hoặc dời máy chồng ô không trừ tiền.

### P05 · Shopping Rush và Mega Crop

- [ ] Dùng Tourist Bus với các trạng thái chờ hàng, báo trước 30 giây, chạy 60 giây, tổng kết. Chỉ bắt đầu lượt hướng dẫn sau lần bán đầu và có hàng. Nếu hết sạch, giữ lượt cho vụ tới. Không chồng hai lượt.
- [ ] Cho 15 lượt khách xuống theo nhóm, tăng nhu cầu và tốc độ thanh toán tối đa 10 lần, combo 1–50 chỉ để hiển thị. Thêm nút tiếp hàng nhanh. Báo cáo số món, doanh thu thật, giây kệ trống và một gợi ý tái đầu tư.
- [ ] Bệ ngoài farm nhận một Mega Crop. Gieo khoảng phút 3, sau 7 phút tăng trưởng cơ bản cho gọi cẩu. Hiện bóng kích thước, cân nặng và lựa chọn chăm tiếp. Chăm bằng tưới, bón và nguyên liệu tự chọn có xác nhận. Không lấy từ kệ, hàng giữ hay đồ khóa.
- [ ] Vẽ các mốc 1, 10, 100, 1.000 và 10.000 kg. Giới hạn kích thước hiển thị. Lưu trạng thái chờ bán hoặc trưng bày trước cutscene. Cho skip, so kỷ lục và gieo vụ mới. Tách biệt hoàn toàn với mẫu Giant.

**Đạt khi** Rush bán 0 thì thu 0. Thoát lúc xe tới, lúc cẩu nhổ hay lúc chọn phần thưởng đều khôi phục đúng. Người chơi đơn tự đạt mốc cẩu mà không cần trợ giúp.

### P06 · Lucky Harvest, Mystery Truck và bộ sưu tập

- [ ] Áp bảng Lucky ở phụ lục đúng một lượt mỗi chu kỳ hợp lệ. Vụ hướng dẫn khoảng phút 1:30 thay kết quả bằng Golden Carrot một lần. Lưu dấu tutorial cùng vật phẩm. Extra chỉ thêm hàng thường. Double Money chỉ có hiệu lực cho một mẫu bán lẻ một lần.
- [ ] Roll kích thước và mutation cho tối đa một mẫu trong lô. Kết quả Lucky bảo đảm Golden hoặc Giant cố định đúng thuộc tính đó. Trừ một đơn vị hàng thường khi tách mẫu. Lưu trọng lượng, nguồn, kỷ lục và ID mẫu. Chặn mọi luồng tự động lấy Giant trở lên hoặc mutation hiếm đang bảo vệ.
- [ ] Collection Index có bộ lọc giống, size, mutation, dấu mới, khóa, so sánh, trưng bày và xác nhận bán. Đồ trưng bày dùng tham chiếu cùng ID. Chỉ phát hiệu ứng lớn khi phá kỷ lục.
- [ ] Mystery Truck ghé mỗi 5 phút trong 90 giây với 3 món thấy trước, giá và hạn mức theo mã chuyến. Gói táo đầu miễn phí. Nếu lỡ xe, nhận tại Seed Shop bằng cùng cờ. Không ngắt camera lúc Rush.

**Đạt khi** tổng mỗi bảng xác suất bằng 10.000 điểm cơ bản. Test biên từng nhánh bằng RNG ép kết quả, test mẫu lớn với seed cố định. Chia lô hay reload không tạo lượt mới. Xe bán hàng, xe khách và xe xuất đi dễ phân biệt bằng hình và biểu tượng.

### P07 · Vật nuôi, nhà máy và tự động hóa

- [ ] Đơn nhà hàng riêng quanh phút 8 dùng hàng phổ thông, nhận chuồng gà một lần, không kiểm tra unlock Export. Thêm trứng, bò sữa, ong mật, thức ăn và sức chứa. Nếu thiếu thức ăn thì tạm ngừng sản xuất, không chết. Có cách bổ sung thức ăn cơ bản.
- [ ] Làm máy ép, lò bánh, máy phô mai theo phụ lục. Cấu hình nguyên liệu giữ trước và công thức. Trừ đầu vào một lần lúc bắt đầu, giữ đầu ra nếu kho đầy. Hiện thiếu gì và thời gian mẻ tiếp. Không yêu cầu nối dây chuyền.
- [ ] Mở Sprinkler → Auto Planter → Harvester → Auto Stocker → Auto Feeder. Thêm máy kéo thu nhiều ô khi chủ động. Lệnh thu nhiều vẫn kiểm tra từng cycleId. Không tự mua giống vượt ngân sách cài đặt.
- [ ] Bảo đảm đủ 3 táo trước phút 12 nếu vụ đầu chưa có. Dùng nhiệm vụ ép nước có phần nguyên liệu dành riêng. Nếu bán mất táo, chỉ đường nhận giống cơ bản và trồng lại. Không cấp táo vô hạn bằng bán rồi reload.
- [ ] Bảng kho hiển thị sản xuất, tiêu thụ, bán, tồn mỗi phút và ETA đầy. Một cảnh báo ưu tiên kèm nút mở đúng máy hoặc quầy. Có trạng thái bán một phần và tạm ngừng.

**Đạt khi** chuỗi táo → ép → lên kệ → tiền chạy tự động sau khi mở đủ công cụ. Dừng đúng lúc thiếu hạt, thiếu nguyên liệu hay hết chỗ và chạy tiếp khi khắc phục. Di chuyển máy giữa mẻ không sinh thêm nước ép.

### P08 · Xuất khẩu đầu tiên, RP và hành trình 30 phút

- [ ] Mở bến khi tier ≥ 4 và đã bán ít nhất 3 SKU, ví dụ cà rốt, trứng, nước ép. Hiện điều kiện còn thiếu từ farm. Ba thẻ đơn có hàng, lượng, tỷ lệ, ETA, tiền, RP. Đơn đầu dùng một giống đang trồng, dự kiến 3–5 phút sau phân bổ. Khi công suất bằng 0, hiển thị lý do và hành động sửa.
- [ ] Cài Offered → Active → Ready → Delivered. Cho hủy Active hoặc Ready, hoàn hàng, phần tràn vào chờ nhận. Đóng băng yêu cầu, tuyến và thưởng khi nhận. Chỉ một đơn active. Một transaction duy nhất ghi trạng thái giao, trừ hàng ký gửi và cộng tiền/RP.
- [ ] Tách mẫu khóa và giữ nguyên liệu trước, rồi xuất 0/25/50/75/100%, mặc định 25%. Giữ dư theo SKU và đơn. Giới hạn ở chỗ còn thiếu. Auto Stocker đưa phần còn lại lên kệ, dư về kho. Đơn đủ thì ngừng nhận. Không bỏ hàng khi kho đầy.
- [ ] Mở Research sau chuyến đầu với ít nhất 10 RP. Cài một nâng cấp có xem trước và xem sau. Thêm VIP có giá chào mua rõ và mưa hướng dẫn nếu chưa gặp thời tiết. Gắn chuỗi mục tiêu trong phụ lục vào sự kiện gameplay đã đạt, không khóa theo đồng hồ.
- [ ] Chạy từ save mới không may mắn, rồi thử bỏ xe, tiêu tiền sai thứ tự, bán sạch táo và reload sau từng mốc. Đo thời gian tới lần bán, Rush, nhổ cây, chuyến đầu và công nghệ đầu tiên.

**Đạt khi** có đường đi trọn 30 phút bằng thao tác thật, không cần dev menu. 120 táo trừ 20 dự trữ, còn 100, đơn chỉ thiếu 10 thì xuất 10 và 90 về quầy/kho. Xe đủ 100 táo giá 5 nhận 400 tiền cộng RP đúng một lần.

### P09 · Progression dài hạn và mốc nội dung giữa kỳ

- [ ] Mở 24 ô, tier 6, 15 giống đầu theo thứ tự bảng giống, đủ 6 size và 6 mutation đầu. Kiểm tra mỗi giống có cách lấy, đầu ra, hình lúc non/chín và mục Collection.
- [ ] Field Level và Factory Level tăng theo lô. Nội suy hình học giữa hai mốc sản lượng trong bảng, làm tròn một lần và kiểm từng điểm neo. Sau 1.000 cấp, thử nhân đôi mỗi 100 cấp. Factory vẫn phải trả đủ nguyên liệu từng mẻ. Store Level tăng công suất độc lập tier. Hiện nâng 1, 10, 100 và tối đa, so giá tổng với mua lẻ.
- [ ] Tính Mastery từ vụ hợp lệ, Farm Rank từ doanh thu thực nhận suốt đời. Cấp không giảm khi mua đồ. Tách quà, hoàn tiền khỏi doanh thu. Cho xem mốc kế tiếp và skin đã mở.
- [ ] Mở ba tuyến đầu và Express, Standard, Bulk. Dùng công suất chuẩn theo tuyến để tính chỉ tiêu, công suất thật sau chia để dự báo. Kiểm tra trùng nguyên liệu giữa nhiều món. Luôn có đơn cơ bản khả thi. Đơn thường không hết hạn.
- [ ] Mở Auto Dispatch sau 3 chuyến thành công, hàng đợi tối đa 3 hoặc lặp mẫu thường của tuyến hiện tại. Mỗi vòng một ID mới. Không tự nhận đơn sự kiện hoặc tự đổi tuyến.
- [ ] Hoàn thiện ba nhánh Research. Giữ Auto Stocker là công cụ cơ bản, Commerce thêm chính sách ưu tiên kệ. Technology thêm preset hàng đợi, không khóa lại Auto Dispatch. Tăng sản lượng 5% cộng dồn trong nhánh, giá thử 10 × (1 + cấp hiện tại)² RP. Đạt 90% offline thì chuyển sang tăng công suất.

**Đạt khi** mua tối đa không âm tiền, nâng giữa hợp đồng chỉ giảm ETA, hủy không có RP. Fixture 120 táo/phút, xuất 30, bán 60, còn 300 chỗ phải báo đầy sau 10 phút. Đối chiếu toàn bộ hàng mốc P09–P10 trước khi mở rộng.

### P10 · AFK, offline và báo cáo quay lại

- [ ] Khi game hiện và chạy tự động tính 100%. Khi ẩn hoặc đóng, chốt mốc để tính offline cơ bản 70%, tối đa 90%. Không dùng số frame đã render để tính chu kỳ. Không thưởng chỉ vì di chuyển. Hiệu suất chủ động 200–300% và sự kiện 300–500% là mục tiêu đo.
- [ ] Tách giờ thực của lịch và thời gian sản xuất. Chia khoảng vắng tại biên buff, sự kiện, đầy kho, hết hạt, xong máy và đầy xe. Áp hiệu suất đúng một lần cho khoảng mô phỏng. Không hồi tố giá hôm nay cho đêm qua. Khi đồng hồ lùi, không hạ mốc đã xử lý.
- [ ] Gộp các chu kỳ tương đương, giữ phần dư và tiến độ dở. Dùng worker khi mô phỏng dài. Bỏ qua đoạn bất động đến biến cố kế tiếp. Với RNG, lưu số lượng theo nhóm và kỷ lục, không tạo đối tượng cho từng món. Chạy đối chiếu bằng bản chậm trên fixture nhỏ.
- [ ] Không có Harvester thì ruộng dừng khi chín. Không tự bán Mega hoặc nhận quà yêu cầu lựa chọn. Máy và chuồng tuân theo nguyên liệu. Chỉ chạy công cụ đã mở và bật. Không cắt bỏ ngày vắng một cách im lặng.
- [ ] Báo cáo giờ vắng, tiền ròng trừ chi phí, hàng, mẫu quý, RP, chuyến, thời gian dừng và hành động sửa. Commit kết quả và simulatedThroughUtc trước khi hiện báo cáo. Nút đóng chỉ ẩn báo cáo.

**Đạt khi** 8 giờ ở 70% bằng 5 giờ 36 phút tự động trong fixture không RNG/buff. Thử 1, 7, 30 ngày, đóng khi đang tính bù, hai tab, reload liên tiếp, kho đầy, thiếu hạt, xe giao cuối kỳ. Không có khoảng nào được tính hai lần.

### P11 · Kín đất và tiến trình sau tuyến 10

- [ ] Mở 36 ô và 9 tier. Thêm Sunflower King và Galaxy Fruit để đủ 17 giống. Hoàn thiện Golden, Frozen, Crystal, Rainbow, Magma, Toxic, Angelic, Celestial và Galaxy. Định nghĩa nguồn, điều kiện, trọng số, giá, bảo vệ và hiệu ứng riêng cho từng mutation.
- [ ] Bổ sung nồi mứt, máy kem, lò pizza. Thêm cừu cho len, vịt cho trứng vịt, dê cho sữa dê và ngoại hình giống hiếm. Đây là sản phẩm đề xuất cho web, trước mắt bán lẻ và xuất trực tiếp. Không tự thay thế nguyên liệu công thức nếu chưa được khai báo.
- [ ] Drone thu gom nhiều khu theo bộ lọc, Farm Manager áp preset gieo, lượng giữ kho và phân bổ theo SKU. Dùng cùng lệnh với thao tác tay. Xem trước ảnh hưởng rồi mới áp dụng. Không rút đồ khóa hay đổi đơn đã nhận.
- [ ] Mở tuyến 4–10. Mỗi tuyến cần 5 chuyến thành công và một đơn mốc riêng để tiến lên. Luôn được quay về tuyến cũ. Galaxy I trở đi thử tăng 25% khối lượng mỗi bậc, RP theo bảng riêng. Đổi phương tiện và phông khi giao, tái sử dụng bến.
- [ ] Mastery cà rốt có mốc sản lượng 10, giá 25, skin 50, Super 100, Giant 250, Crystal 500, Galaxy 1.000, Cosmic 2.500, Secret 5.000. Sau đó thưởng chuyên môn và huy hiệu mỗi 100 cấp. Mở quyền tiếp cận không đồng nghĩa bảo đảm trúng. Sau Divine Farmer I tăng bậc khi doanh thu tích lũy tăng 1.000 lần.
- [ ] Màn hình kế hoạch trước khi thoát cho biết ETA đơn, công đoạn dừng đầu tiên và nâng cấp nào làm thay đổi kết quả. Dùng fixture full farm kiểm tra ở cấp 1.000 và 5.000.

**Đạt khi** đã mua hết ô vẫn có thể chọn giữa nâng năng suất, quầy, máy, Mastery và tuyến. Lô 10²¹ xử lý đúng đến từng đơn vị. Số sprite không tăng theo số món.

### P12 · Thời tiết, lịch chơi và thử thách cá nhân

- [ ] Tạo lịch theo UTC, mỗi lượt có mã kỳ và mốc đóng. Sự kiện lớn cách nhau khoảng 10–15 phút. Luân phiên ngày đêm, mưa tăng tốc, tuyết, sấm, cầu vồng, thiên thạch và cực quang mở nhóm biến thể. Tách trạng thái thời tiết khỏi cường độ hiệu ứng.
- [ ] Cấu hình ưu tiên khi trùng giờ. Rush giữ quà xe tại shop. Black Friday tăng tốc quầy có giới hạn, Night Market cho chọn bán đồ hiếm, Harvest Festival chỉ nhận đóng góp đã xác nhận. Đơn có hạn hiện đồng hồ trước khi nhận, quá hạn hoàn hàng như hủy.
- [ ] Nhiệm vụ ngày thu, bán, giao. Tuần có kỷ lục Mega và chỉ tiêu xuất. Sổ thành tích giữ điều kiện, tiến độ, đã nhận và phần thưởng. Đổi kỳ không xóa dữ liệu trọn đời. Không cho lùi đồng hồ nhận lại quà.
- [ ] Tổng kết kỷ lục doanh thu, chuyến, cây và bộ sưu tập. Không tạo bảng người thật giả. Lưu lịch sử cục bộ có giới hạn, gộp số liệu cũ.

**Đạt khi** qua nửa đêm, đổi tuần hoặc bỏ lỡ một sự kiện không khóa nhiệm vụ chính. Bật giảm hiệu ứng không làm thay đổi mutation, giá hay thời lượng.

### P13 · Hoàn thiện đồ họa, âm thanh và trải nghiệm mobile

- [ ] Mỗi phase trước phải có hình đọc được ngay. Ở đây rà soát toàn bộ atlas theo manifest: ID, pivot, hướng, hitbox, shadow, frame, thời lượng và nguồn sử dụng. Hoàn thiện bộ tile bờ nước, cầu, đường, cây, nhà, quầy, máy, phương tiện và vật nuôi. Loại sprite tạm trước phát hành.
- [ ] Mỗi cây có ít nhất gieo, mầm, non, trưởng thành, chín. Nhân vật có đứng, đi bốn hướng, tưới, thu và mang hàng. NPC có vào, chọn, xếp hàng và rời đi. Máy có nghỉ, chạy, kẹt và sẵn nhận. Nút bỏ qua chỉ rút ngắn hình ảnh.
- [ ] Shader nước dùng mặt nạ bờ và gợn theo thời gian. Gió tác động ngọn, giữ gốc. Ánh sáng gồm lớp ngày đêm, bóng chân, đèn cửa hàng và bloom giới hạn. Giảm cường độ tự động nếu GPU yếu. Preset thấp dùng sprite nước động và màu phủ.
- [ ] Âm thanh gốc cho thu, chuông bán, xe tới, máy và mưa. Khởi động sau thao tác đầu, tắt khi ẩn. Có thanh âm lượng và tắt riêng. Thông tin quan trọng có chữ hoặc hình thay thế âm thanh, không dựa vào màu duy nhất.
- [ ] Chạm tối thiểu đề xuất 44 px CSS. Hỗ trợ safe area, tooltip bằng chạm, số dài, chế độ ít chuyển động, tắt rung và nhấp nháy. Không che lối chơi bằng bảng thông báo. Giới hạn 12–16 khách minh họa, tối đa 49 cây mỗi ruộng gần, giảm ở xa.

**Đạt khi** chụp và so sánh farm mới, giữa game, kín đất, mưa và đêm. Đọc rõ kệ trống, cây chín, máy kẹt ở zoom chơi bình thường. Không còn nút debug thời tiết thay đổi kinh tế trong bản phát hành.

### P14 · Cân bằng, kiểm thử và phát hành 1.0

- [ ] Chạy kịch bản phụ lục bằng mô phỏng và người chơi thật. Ghi số liệu trên máy, cho xuất JSON tùy chọn. Đo thời gian bán lần đầu, lần thứ hai tự gieo Mega, tỷ lệ hết kệ Rush, mở Harvester, mở bến, RP đầu tiên và kho đầy khi quay lại. Không suy ra retention cộng đồng từ một save.
- [ ] Kiểm tra đường cong 0–20 phút, 20 phút–4 giờ, 4–30 giờ và sau 30 giờ. Giá theo thu nhập ròng tham chiếu × thời gian mục tiêu, cố định trong config. So thời gian hoàn vốn trước/sau. Không tăng giá theo số dư người đang chơi.
- [ ] Chạy Chromium, Firefox, WebKit, ít nhất một Android và một iPhone thật nếu có. Ghi rõ thiết bị chưa test. Đề xuất mục tiêu p95 frame ≤ 16,7 ms desktop và ≤ 33,3 ms mobile ở preset phù hợp. Đo 60 giây khi 36 ô chạy, Rush và mưa. Chạy thêm 30 phút để phát hiện rò bộ nhớ. Đo chi phí 30 ngày offline và hiển thị tiến độ nếu kéo dài.
- [ ] Thử save từ tất cả schema đã phát hành, tab trùng, import cũ, hỏng JSON, hết dung lượng, reload lúc đang giao xe. Test mất WebGL context và tải lại asset. Cảnh báo lưu cục bộ trước khi người dùng xóa dữ liệu trang.
- [ ] Gắn release tag, changelog, ID build, hướng dẫn backup và lỗi đã biết. Kiểm tra HTTPS tại URL thật, tạo mới → thu → bán → reload → tiếp tục → export/import. Nếu lỗi nghiêm trọng thì deploy lại artifact tương thích. Nếu schema đã đổi, phục hồi bản app đọc được schema mới hoặc phát hành hotfix, không tự hạ cấp save.

**Đạt khi** không còn lỗi mất save, nhân tiền, âm hàng, khóa tiến độ hay màn hình trống trên cấu hình hỗ trợ. Mọi mốc nội dung có đường mở khóa thực tế và mọi ngoại lệ chưa thử được ghi trong biên bản release.

## 4. Ma trận kiểm thử bắt buộc

| ID | Thiết lập | Kết quả cần chứng minh |
|---|---|---|
| SIM-01 | Cùng seed, lệnh, mốc UTC ở 30/60/120 FPS | Số dư, kho, đơn, RNG kinh tế giống nhau |
| FARM-01 | Hai lệnh thu cùng cycleId, một từ Harvester | Chỉ một lô, một lượt Lucky |
| FARM-02 | Chỉ có một món Giant đã khóa | Không bán, không ép, không giao. Có thể chủ động mở khóa |
| SHOP-01 | Hết hàng giữa Rush, nạp lại và reload | Doanh thu theo số món, không cộng combo vào giá |
| MEGA-01 | Đóng tab sau nhổ, trước chọn | Mở lại đúng một lựa chọn. Bán xong không còn mẫu trưng bày |
| MACH-01 | Mẻ ép đang chạy, di chuyển máy rồi làm đầy kho | Trừ đúng 3 táo, nhận đúng 1 nước sau khi có chỗ |
| EXP-01 | 4 lô đơn chiếc ở 25%, thử thêm 0/50/75/100% | Lần lượt giao 1 trên 4 ở 25%. Tổng không đổi ở mọi tỷ lệ |
| EXP-02 | Hủy và giao cùng lúc ở Ready, kho đầy | Chỉ một kết thúc. Hoặc hoàn đủ vào kho và chờ nhận, hoặc trả tiền và RP |
| EXP-03 | Đơn 2 SKU cùng dùng táo, tăng cấp sau nhận | Không tính cùng nguyên liệu hai lần. Chỉ tiêu cũ giữ nguyên |
| OFF-01 | Vắng 8 giờ, có và không có buff | Áp hiệu suất một lần, chỉ hưởng buff trong khoảng hợp lệ |
| OFF-02 | Vắng 30 ngày, hàng đợi lặp và hết hạt | Báo đúng điểm dừng, reload không trả thưởng thêm |
| SAVE-01 | Mở hai tab, tab cũ ghi revision thấp | Chặn ghi đè, có cách đọc lại dữ liệu mới |
| NUM-01 | Ví 10²⁴, trừ 1, export và import | Khớp tuyệt đối giá trị 10²⁴ − 1 |
| WEB-01 | Đường dẫn con, refresh và upgrade build | Không 404 asset, không tạo farm mới ngoài ý muốn |

## 5. Cách bàn giao giữa các phiên code

Mỗi phase bắt đầu bằng đọc HEAD, kiểm tra thay đổi mới, save schema, CI và bản Pages. Ưu tiên sửa hồi quy chặn tiến độ trước khi thêm nội dung. Hạn chế commit vào phạm vi phase. Không đưa khóa truy cập, save thật hoặc tài liệu riêng tư lên repo public.

**Mẫu ghi sau mỗi phase**

~~~md
Phase và trạng thái
Commit / build / URL
Tính năng người chơi đã dùng được
Cách thử trong 60 giây
Test đã chạy, kết quả và thiết bị
Thay đổi schema, migration, cách khôi phục
Tham số balance mới và lý do
Lỗi còn mở hoặc chưa xác minh
Việc đầu tiên của phase kế tiếp
~~~

Không coi push thành công là deploy thành công. Kiểm tra workflow và mã build tại URL thật. Khi không kiểm tra được, tách rõ trạng thái đã code, đã test và đã lên web. Mỗi lần thay quy tắc kinh tế, bổ sung ít nhất một fixture trước/sau.

## Phụ lục A · Phiên đầu từ save trắng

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

Dùng thời gian làm mục tiêu quan sát. Đủ điều kiện sớm thì mở sớm. Nếu chậm, giữ hướng dẫn tại đúng trở ngại. Chừa đường lên quầy mái che trước phút 6 và Auto Planter giữa Sprinkler với Harvester. Chuyến hướng dẫn không chịu hạn mức 1.000 món của tuyến mẫu.

## Phụ lục B · Bảng đầu vào cho config

Chỉ mua ô liền cạnh. Giá mẫu theo **thứ tự ô sắp mua** từ ô 3 đến 36 lần lượt là 3–4 giá 250, 5–8 giá 2.500, 9–12 giá 25.000, 13–18 giá 250.000, 19–24 giá 2,5 triệu, 25–30 giá 25 triệu, 31–36 giá 250 triệu.

### B1 · Lucky Harvest

| Kết quả loại trừ nhau | Tỷ lệ thử | Hiệu ứng |
|---|---:|---|
| Thu hoạch thường | 69,9% | Nhận sản lượng gốc |
| Extra Harvest | 15% | Thêm 25% sản phẩm thường, tối thiểu 1 |
| Double Money Crop | 8% | Một mẫu bán lẻ được giá gấp đôi một lần |
| Lucky Seed | 4% | Một hạt trong nhóm giống đã mở |
| Golden Crop | 2% | Một mẫu Golden |
| Giant Crop | 1% | Một mẫu Giant |
| Secret Seed | 0,1% | Một hạt sưu tập hiếm |

### B2 · Giống và chu kỳ

| Nhóm | Giống mẫu | Chu kỳ cơ bản |
|---|---|---|
| Common | Carrot, Potato, Tomato | 10–20 giây |
| Uncommon | Corn, Strawberry, Wheat | 30–60 giây |
| Rare | Watermelon, Pumpkin, Apple | 90–180 giây |
| Epic | Pineapple, Grape, Mango | 4–6 phút |
| Legendary | Dragon Fruit, Star Fruit | 10–15 phút |
| Mythic | Moon Melon, Sunflower King | 20–30 phút |
| Secret | Galaxy Fruit | 60 phút |

### B3 · Kích thước

| Kích thước | Xác suất mẫu | Hệ số giá |
|---|---:|---:|
| Normal | 75% | ×1 |
| Large | 18% | ×2 |
| Huge | 5% | ×5 |
| Giant | 1,8% | ×15 |
| Titanic | 0,19% | ×50 |
| Colossal | 0,01% | ×250 |

### B4 · Cửa hàng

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

### B5 · Công thức một mẻ

| Công trình | Đầu vào cho một mẻ mẫu | Đầu ra |
|---|---|---|
| Máy ép | 3 táo | 1 nước táo |
| Lò bánh | 2 lúa mì | 1 bánh mì |
| Máy phô mai | 2 sữa | 1 phô mai |
| Nồi mứt | 3 dâu | 1 mứt |
| Máy kem | 1 sữa + 1 trái cây | 1 kem |
| Lò pizza | 1 bánh mì + 1 phô mai + 1 cà chua | 1 pizza |

### B6 · Field Level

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

### B7 · Farm Rank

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

### B8 · Thời lượng dự kiến

| Loại đơn | Mục tiêu thời gian | Đặc điểm |
|---|---|---|
| Express | 5–15 phút | Một sản phẩm, phù hợp đang chơi |
| Standard | 30–90 phút | 1–2 sản phẩm, cân bằng tiền và RP |
| Bulk | 4–8 giờ | Khối lượng lớn, phù hợp trước khi offline |

### B9 · Tuyến xuất khẩu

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

### B10 · Research

| Nhánh | Nâng cấp lặp lại | Mốc mở tính năng |
|---|---|---|
| Agriculture | Sản lượng, trọng lượng, giá trị biến thể | Lưu cấu hình gieo trồng |
| Commerce | Giá trị giỏ, sức chứa, hiệu quả bán | Dự báo nhu cầu và tự bổ sung kệ |
| Technology | Công suất máy, hiệu suất offline | Hàng đợi chế biến, cấu hình tự giao |

### B11 · Nhịp nâng cấp

| Giai đoạn | Khoảng chờ nâng cấp nhỏ mục tiêu | Mục tiêu lớn |
|---|---|---|
| 0–20 phút | 10–60 giây | Quầy mái che, tưới, chuồng gà |
| 20 phút–4 giờ | 2–5 phút | Máy ép, Fruit Shop, chuyến đầu |
| 4–30 giờ | 10–30 phút | Supermarket, tự giao, chuyên môn hóa |
| Sau 30 giờ | 30–120 phút | Tuyến mới 6–12 giờ, thành tựu hiếm 1–3 ngày |

### B12 · Quy tắc bổ sung

- Giá trị đơn thử bằng 80% tổng giá cơ bản. RP bằng 10 × số tuyến × hệ số 1, 4, 16 tương ứng Express, Standard, Bulk. Galaxy sau tuyến 10 dùng bảng riêng. Không áp dụng nhu cầu bán lẻ, Rush hoặc Double Money cho tiền xuất.
- Mega Crop là cây riêng. Giant 1% của bảng Lucky là nhánh bảo đảm. Những lượt không cố định size vẫn có thể ra Giant theo bảng kích thước. Không cộng hai tỷ lệ thành xác suất cuối.
- Chưa chốt trong GDD: giá từng giống và công trình, sức chứa kho đầu, tiêu hao thức ăn, tỷ lệ mutation theo thời tiết, tốc độ tăng kg của Mega, chi phí nâng cấp lặp và ưu đãi VIP. Đặt mặc định có phiên bản trong content của phase phụ trách, kèm phép tính và fixture. Không xem số thử là thông số đã được người chơi xác nhận.
- Khi build, kiểm tra ID duy nhất, đủ sprite, mọi công thức có nguồn nguyên liệu, xác suất đúng tổng, unlock không tạo vòng phụ thuộc và các mốc số lớn tăng đơn điệu. Nếu sai, dừng build và báo tên bảng cùng ID.

