# My Farm Market · Master plan triển khai web 2D single-player

**Phiên bản tài liệu: 2.0.1 · Ngày: 29/12/2026 · Bộ cân bằng đề xuất: WEB_BALANCE_V2**

**Mục tiêu:** xây một game web 2D hoàn chỉnh, chơi dài hạn, lưu được tiến trình, phát hành qua GitHub Pages; người viết code có thể thực hiện lần lượt từng phase mà không phải tự nghĩ lại luật gameplay.

Đây là đặc tả để triển khai. Các checkbox chưa đánh dấu không phải tính năng đã hoàn thành. Các con số mới là mặc định thiết kế có thể đưa vào config ngay, sau đó đo và điều chỉnh; không phải số liệu đã được playtest chứng minh.

Nguồn gốc thiết kế là [MY_FARM_MARKET_GDD.md](https://github.com/Dreagont/My-Farm-Market/blob/main/MY_FARM_MARKET_GDD.md) v2.1 và master plan v1.0. Bản 2.0 thay thế toàn bộ master plan v1.0. GDD tiếp tục mô tả ý tưởng chung và hướng Roblox; tài liệu này quyết định cách làm bản web single-player khi hai nền tảng khác nhau. Xem [ba quyết định SPEC-01–03 của bản 2.0.1](docs/decisions.md).

## Mục lục

| Phần | Nội dung |
|---|---|
| 0 | [Cách đọc, mức độ chốt và hiện trạng](#mfm-0) |
| 1 | [Quyết định sản phẩm và ranh giới bản web](#mfm-1) |
| 2 | [Kiến trúc thực thi và ranh giới module](#mfm-2) |
| 3 | [Hợp đồng mô phỏng, vật phẩm và giao dịch](#mfm-3) |
| 4 | [Lưu dữ liệu, phục hồi và mô phỏng offline](#mfm-4) |
| 5 | [Danh mục nội dung và bộ thông số WEB_BALANCE_V2](#mfm-5) |
| 6 | [Đặc tả gameplay từ lệnh người chơi đến kết quả kinh tế](#mfm-6) |
| 7 | [Xuất khẩu, nghiên cứu và progression không rebirth](#mfm-7) |
| 8 | [Bản đồ, điều khiển, màn hình và hướng dẫn](#mfm-8) |
| 9 | [Mỹ thuật, âm thanh, sự kiện và quan sát](#mfm-9) |
| 10 | [Lộ trình triển khai chi tiết P00–P14](#mfm-10) |
| 11 | [Ma trận nghiệm thu và chất lượng](#mfm-11) |
| 12 | [Quy trình tiếp tục code, bàn giao và quản lý thay đổi](#mfm-12) |

**Đi thẳng tới phase:** [P00](#phase-p00) · [P01](#phase-p01) · [P02](#phase-p02) · [P03](#phase-p03) · [P04](#phase-p04) · [P05](#phase-p05) · [P06](#phase-p06) · [P07](#phase-p07) · [P08](#phase-p08) · [P09](#phase-p09) · [P10](#phase-p10) · [P11](#phase-p11) · [P12](#phase-p12) · [P13](#phase-p13) · [P14](#phase-p14)

<a id="mfm-0"></a>

## 0. Cách đọc, mức độ chốt và hiện trạng

### 0.1. Đọc theo công việc, không bắt mỗi phiên đọc lại toàn bộ

| Người thực hiện | Phần cần đọc trước | Kết quả cần tạo |
|---|---|---|
| Bắt đầu dự án | Mục 0–4, mục 10/P00–P03, mục 12 | Nền code, save và vòng trồng–bán có thể chạy |
| Code gameplay | Mục 3, 5–7 và phase đang làm | Luật trong simulation + UI + dữ liệu lưu tương ứng |
| Làm UI/đồ họa | Mục 1, 8–9 và hợp đồng selector ở mục 2 | Hình ảnh, tương tác và thông báo đọc dữ liệu thật |
| Làm offline/save | Mục 3–4, 7, P10 và ma trận mục 11 | Kết quả bù thời gian đúng, không nhân thưởng |
| Cân bằng | Mục 5–7, first30 ở mục 8, P14 | Config có phiên bản và báo cáo trước/sau |
| Tiếp tục sau khi đổi phiên AI | Mục 12, file progress của repo, phase còn dở | Tiếp tục đúng commit và hạng mục chưa đạt |

Các mục 2–9 là **hợp đồng chức năng**; mục 10 là **thứ tự thực hiện**; mục 11 là **cách chứng minh đã đạt**. Chỉ đọc checklist phase mà bỏ qua luật tương ứng sẽ thiếu yêu cầu.

### 0.2. Quy tắc ưu tiên

1. Yêu cầu mới, rõ ràng của chủ dự án.
2. Quyết định chuyển thể web trong mục 1 và các hợp đồng chi tiết của bản 2.0.1.
3. Giá trị có tên trong WEB_BALANCE_V2 ở mục 5–7 và lịch ở 9.14.
4. GDD v2.1 cho ý định thiết kế chưa bị thay thế.
5. Mã hiện tại là bằng chứng trạng thái thực tế, không tự động là luật đúng nếu đang là demo.

Khi phát hiện xung đột, ghi một quyết định ngắn trong `docs/decisions.md`, sửa đúng nơi định nghĩa gốc và fixture liên quan. Không giải quyết bằng hai công thức khác nhau cho online/offline hoặc UI/simulation.

### 0.3. Các nhãn phải dùng trong quá trình thực hiện

| Nhãn | Ý nghĩa | Cách xử lý |
|---|---|---|
| LOCKED | Quyết định sản phẩm đã chốt: single-player, không rebirth, 36 ô, tiến trình dài hạn | Không tự đổi để làm nhanh hơn |
| DEFAULT_V2 | Giá, thời gian, xác suất mới được điền để có thể code ngay | Đưa vào config; chỉ đổi có lý do, diff và fixture |
| TARGET | Mốc trải nghiệm/hiệu năng mong muốn, như chuyến đầu khoảng phút 28 | Phải đo; không tuyên bố đạt từ phép tính đơn lẻ |
| VERIFIED_SOURCE | Điều đã kiểm tra từ file hoặc repository | Nêu thời điểm/commit khi có liên quan |
| NOT_IMPLEMENTED | Mục cần làm, chưa có bằng chứng code/test | Giữ checkbox trống |
| DEFERRED_AFTER_1_0 | Phần đã chủ động loại khỏi bản 1.0 | Không hiện nút giả để người chơi tưởng dùng được |

### 0.4. Hiện trạng repository đã đối chiếu khi viết tài liệu

- Repository: [Dreagont/My-Farm-Market](https://github.com/Dreagont/My-Farm-Market).
- URL chơi được ghi nhận trong kế hoạch: [dreagont.github.io/My-Farm-Market](https://dreagont.github.io/My-Farm-Market/).
- HEAD đã đọc khi soạn: `d511374533c96fd76655975fe3f63584f59f3eee`. Trước mỗi phiên code phải đọc HEAD mới; không hard-code commit này làm điểm tiếp tục.
- Thư mục gốc tại thời điểm kiểm tra có hai tài liệu Markdown và `index.html`; chưa thấy cấu trúc TypeScript/package/workflow trong danh sách gốc.
- Mã demo là Canvas 2D 512 × 328, tiền minh họa khởi tạo 1.250, điều khiển thời tiết và gió trực tiếp. Tiền minh họa không được chuyển thành tiền đầu game thật.
- Hai tài liệu trên GitHub có nội dung khớp bản đã lưu được dùng để biên soạn. Việc cập nhật tài liệu không có nghĩa đã triển khai các phase hay đã kiểm thử bản chơi.
- Kiểm tra Pages, workflow, thiết bị và quyền phát hành là nhiệm vụ P00/P14; không suy ra trạng thái deploy chỉ từ việc đọc được file.

### 0.5. Sản phẩm cuối cùng phải có

| Nhóm | Phạm vi 1.0 |
|---|---|
| Farm | Một farm 6 × 6, mở từ 2 lên 36 ô, bố trí lại công trình miễn phí |
| Trồng trọt | 17 giống, chu kỳ/sản lượng/giá rõ, tưới, hạt, cây lâu năm, nâng ruộng |
| Sưu tập | 6 size, 9 mutation, Lucky Harvest, mẫu khóa, kỷ lục và trưng bày |
| Bán hàng | 9 tier cửa hàng, các chỉ số nâng độc lập, khách minh họa, giao dịch thật |
| Chăn nuôi | 6 loài: gà, bò, ong, cừu, vịt, dê; biến thể hiếm là archetype, không tính thêm loài |
| Chế biến | 6 máy và các công thức có nguyên liệu, thời gian, công suất, đầu ra |
| Tự động hóa | Sprinkler, Auto Planter, Harvester, Auto Stocker, Auto Feeder, Drone, Farm Manager |
| Điểm nhấn | Lucky Harvest, Mystery Truck, Shopping Rush/Tourist Bus, Mega Crop |
| Dài hạn | Field/Factory/Store Level, Mastery, Farm Rank, Export Level, Research; không reset farm |
| Xuất khẩu | 10 tuyến + Galaxy tiếp diễn, 3 loại đơn, chia hàng, tự giao và lặp đơn |
| Offline | 70% mặc định, nghiên cứu tới 90%; không cắt ngày vắng; chỉ chạy công cụ đang sở hữu và bật |
| Trình duyệt | Lưu cục bộ, backup/import, một tab ghi, khôi phục lỗi, PC và mobile |
| Hoàn thiện | Mỹ thuật nhất quán, âm thanh gốc, cài đặt, hướng dẫn, hiệu năng, phát hành và rollback |

<a id="mfm-1"></a>

## 1. Quyết định sản phẩm và ranh giới bản web

### 1.1. Trải nghiệm cần đạt

Trong 30 giây đầu, người chơi thấy bó cà rốt mình vừa trồng xuất hiện trên quầy rồi đổi thành tiền. Trong vài phút, tiền mua thêm đất và quầy có hình dáng mới. Trong nửa giờ, người chơi trải qua một đợt khách đông, nuôi cây kỷ lục, có trứng và nước ép, mở tự thu, giao chuyến hàng đầu và mua nghiên cứu đầu tiên.

Sau khi đã kín 36 ô, câu hỏi tiếp theo phải là: “Tăng khâu nào để chuyến hàng sắp tới xong nhanh hơn?” hoặc “Đổi một phần farm sang sản phẩm giá trị hơn có đáng không?”. Mỗi quyết định có số liệu trước/sau: hàng/phút, tiền/phút, RP/chuyến, ETA đầy xe, ETA đầy kho. Không kéo dài game chỉ bằng số tiền rất lớn hoặc buộc xóa tiến trình.

### 1.2. Chuyển thể từ GDD Roblox

| Ý tưởng GDD | Quyết định web | Chi tiết bắt buộc |
|---|---|---|
| 6 người/server | 1 hồ sơ, 1 farm | Không dựng 5 farm giả hoặc tên người chơi giả |
| Server authority | Simulation cục bộ là nơi quyết định luật | View/DOM không được tự cộng tiền hoặc tạo hàng |
| Đường chung, cửa hàng, bến | Khu phố nhỏ của người chơi | NPC và phương tiện là phần minh họa, không là server |
| Giúp tưới giữa bạn bè | Tự chăm Mega bằng hành động | Cây hướng dẫn vẫn đạt mốc cẩu bằng tăng trưởng cơ bản |
| Leaderboard server | Kỷ lục cá nhân ngày/tuần/trọn đời | Hiển thị rõ là thành tích của farm này |
| Festival cộng đồng | Chỉ tiêu cá nhân dựa trên bậc đã mở | Chốt mục tiêu khi nhận; chỉ lấy hàng đã xác nhận |
| Robux và gamepass | Mọi chức năng mở bằng gameplay | Không thanh toán, quảng cáo hoặc yêu cầu tài khoản |
| Blocky/studded 3D | Pixel art top-down 2D | Giữ cảm giác farm phát triển thành market, không giả lập 3D Roblox |
| Thời gian server | Đồng hồ nền tảng + mốc đã xử lý | Có chính sách đồng hồ lùi/nhảy; không hứa chống sửa save |
| Offline server | Tính bù lúc quay lại | Không cần thuê server hoặc giữ máy ở nhà chạy |

### 1.3. Đâu là “hoàn chỉnh” trong từng giai đoạn

| Mốc | Điều người chơi phải làm được | Mục chưa mở |
|---|---|---|
| P00–P03 | Chạy trên web, đi lại, trồng, thu, bày, bán và lưu | Nội dung sâu chưa xuất hiện trong UI nếu không có đường mở |
| P04–P08 | Trọn phiên đầu có bốn cơ chế điểm nhấn, chuồng, máy, automation đầu, export/RP | Không xem đây là điểm kết thúc dự án |
| P09–P10 | 24 ô, 15 giống, 6 mutation đầu, 6 tier, 3 loài đầu, 3 máy đầu, 5 công cụ đầu, 3 tuyến, 3 nhánh nghiên cứu, offline/lặp đơn | Nội dung cuối mở ở P11 |
| P11–P13 | Đủ phạm vi 1.0 tại mục 0.5, sự kiện và polish | Chỉ còn cân bằng và nghiệm thu phát hành |
| P14 | Build được kiểm chứng, có backup/migration/release notes | Kế hoạch 1.0 hoàn tất khi có bằng chứng đạt, không chỉ commit |

### 1.4. Những quyết định triển khai đã chốt

- PC và điện thoại dùng cùng save schema, cùng công thức và cùng dữ liệu nội dung.
- Một cây/khách/xe nhìn thấy không tương đương một sản phẩm trong mô phỏng. Lô hàng có thể rất lớn mà số sprite không tăng theo số lượng.
- Thu hoạch đưa sản phẩm vào luồng hàng. Tiền chỉ phát sinh khi có giao dịch bán/giao hợp lệ.
- Ô đất không có dây chuyền vật lý cần nối. Người chơi chọn cấu hình, simulation chuyển hàng theo thứ tự cố định.
- Di chuyển công trình không đổi ID, level, vụ, mẻ, phần dư hoặc thứ tự RNG.
- Tự động hóa là quyền điều khiển các lệnh vốn có. Nó không được dùng công thức thưởng riêng.
- Hướng dẫn mở theo hành động. Mốc phút là mục tiêu kiểm tra, không phải lệnh “đứng chờ đủ thời gian”.
- Đơn thường không hết hạn. Chỉ đơn sự kiện có deadline hiển thị trước khi nhận.
- Đồ khóa, đồ trưng bày và hàng ký gửi không là nguồn nguyên liệu tự động.
- Mọi giá trị dùng cho giao dịch đến từ content/simulation; UI chỉ gửi ID và ý định.
- Thay đổi hình ảnh, tắt âm thanh, skip cutscene, giảm FPS hoặc thu nhỏ cửa sổ không thay đổi tiền/hàng.
- Không đưa tài nguyên đồ họa hay nhạc của game tham khảo vào dự án. Asset hoàn thiện có nguồn, manifest và quyền sử dụng rõ.

### 1.5. Sau bản 1.0

Multiplayer thật, tài khoản, cloud save, chống gian lận máy chủ, chuyển sang Roblox/3D, giao hàng tự lái và monetization là các dự án tiếp theo. Có ranh giới command/state để thuận tiện chuyển đổi, nhưng không xây server rỗng, màn hình đăng nhập giả hoặc thanh toán trong phạm vi này.

### 1.6. Sổ quyết định của bản 2.0.1

| ID | Vấn đề ở bản 1.0 | Quyết định cần thực thi |
|---|---|---|
| D01 | Nhiều bảng chỉ ghi “đề xuất/chốt trong phase” | Bổ sung bộ DEFAULT_V2 đầy đủ ở mục 5–7 |
| D02 | “Offline 8 giờ” dễ bị hiểu là giới hạn | 8h chỉ fixture; 1/7/30 ngày phải được tính, có tiến độ khi xử lý lâu |
| D03 | Tài liệu có thể bị hiểu thành prototype ngắn | P09–P10 là mốc trung gian; 1.0 kết thúc ở P14 |
| D04 | “Sản lượng lớn” dễ kéo theo hàng triệu object | Số lượng bigint; mô phỏng theo lô; view có ngân sách hữu hạn |
| D05 | Rush và đơn xuất có thể tạo tiền không có hàng | Mọi thưởng dựa ledger; combo là phản hồi hình ảnh |
| D06 | Auto Stocker/Auto Dispatch bị khóa trùng ở Research | Tool mở chức năng cơ bản, research nâng chính sách/công suất |
| D07 | Nâng cấp có thể làm quota đơn tự tăng | Chốt hợp đồng khi nhận; nâng cấp rút ETA của đơn đó |
| D08 | Hủy đơn khi kho đầy dễ làm mất hàng | Hàng hoàn vào mục chờ nhận, không xóa hoặc bán ngầm |
| D09 | Kết quả sample/animation dễ reroll sau reload | Chốt kết quả và ID trước trình diễn; đúng một lượt/vụ |
| D10 | Khó tiếp tục sau khi đổi phiên AI | Task ID, phase ledger, tiêu chí nghiệm thu và prompt mục 12 |
| D11 | Lặp hợp đồng từ kho lớn có thể gây quá nhiều giao dịch cùng mốc | Xe có cooldown theo work clock, vẫn gom hàng đơn kế; tutorial một lần không chờ |
| D12 | Kín đất cần đổi công trình mà không làm mất nâng cấp | Cất vào depot khi đã trống và ngừng chạy, giữ ID/level, đặt lại miễn phí; không hoàn tiền |

### 1.7. Luồng hàng dùng chung cho mọi hệ thống

```mermaid
flowchart TD
    Source["Thu hoạch hoặc hoàn mẻ"] --> Protect{"Mẫu cần bảo vệ?"}
    Protect -->|"Có"| Archive["Kho sưu tập"]
    Protect -->|"Không"| Reserve["Giữ nguyên liệu đã cấu hình"]
    Reserve --> Input["Đầu vào máy"]
    Input --> Factory["Chế biến theo mẻ"]
    Factory --> Source
    Reserve --> Free["Phần hàng còn lại"]
    Free -->|"Theo tỷ lệ, đủ quota thì dừng"| Cargo["Kho hợp đồng"]
    Cargo --> Dispatch["Giao: tiền và RP"]
    Free -->|"Có Auto Stocker, kệ còn chỗ"| Shelf["Kệ bán lẻ"]
    Shelf --> Sale["Thanh toán: tiền"]
    Free -->|"Phần dư"| Warehouse["Kho chung"]
    Warehouse --> Reserve
    Free -->|"Không còn đích nhận"| Pending["Giữ tại nguồn, tạm dừng"]
```

Sơ đồ thể hiện thứ tự ưu tiên, không chia ba bản sao của một lô. Mỗi lần chuyển phải trừ đúng lượng ở nguồn. Khi chưa có Auto Stocker, người chơi dùng lệnh bày hàng để chuyển từ kho lên kệ. Chi tiết về mẫu, khóa thủ công, phần dư phân bổ và trường hợp tràn nằm ở mục 3 và 6.

<a id="mfm-2"></a>

## 2. Kiến trúc thực thi và ranh giới module

### 2.1. Những quyết định đã chốt cho bản web

Các quyết định trong mục 2–4 là hợp đồng triển khai của bản web; con số cân bằng ở các mục nội dung là cấu hình có thể đổi sau playtest. Chưa có dòng nào trong tài liệu này chứng minh tính năng đã được code.

| Hạng mục | Quyết định | Hệ quả khi code |
|---|---|---|
| Ngôn ngữ | TypeScript bật `strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes` | Không dùng `any` để bỏ qua trạng thái thiếu dữ liệu; kết quả tra catalog có nhánh lỗi |
| Build | Vite, npm và lockfile được commit | Pin phiên bản thực tế ở P00; không dùng `latest` trong CI; ghi Node và npm đang kiểm thử |
| Thế giới | PixiJS major 8, ưu tiên WebGL; HTML/CSS cho bảng và HUD | Không đặt gameplay trong ticker của sprite; DOM có thể render lại mà không sinh hàng |
| Nguồn sự thật | Một `SimulationHost` sở hữu `GameState` | UI, NPC, audio và camera không ghi trực tiếp vào trạng thái kinh tế |
| Lưu | IndexedDB cùng origin; một hồ sơ chính và bản sao phục hồi | Không coi `localStorage` là kho save lớn; không hứa đồng bộ giữa máy |
| Giả lập dài | Cùng engine trong Web Worker ở P10 | Worker trả patch/checkpoint; không xây một công thức offline độc lập |
| Giao tiếp | Command vào, query/snapshot và domain event ra | Mỗi lệnh được kiểm tra lại ở engine, kể cả lệnh do Auto Manager tạo |
| Tiền và hàng | `bigint`, lượng nguyên; tỷ lệ dùng basis point | Không mất 1 coin ở số dư `10^24`; chuyển chuỗi khi ghi JSON |
| Lịch | UTC cho kỳ, thời gian thực và hiệu lực buff | Giờ địa phương chỉ dùng hiển thị; đổi múi giờ không tạo quà mới |
| Chạy nền | Tab ẩn/đóng tính offline; tab hiện tính online | Không yêu cầu timer chạy khi trình duyệt đã đóng |
| Backend | Không có trong 1.0 single-player | Không thêm tài khoản, WebSocket hoặc cloud save vào các phase này |

PixiJS v8 khởi tạo bằng `new Application()` rồi `await app.init(...)`; chỉ gắn canvas sau khi init thành công. Tham khảo API chính thức: [Application](https://pixijs.com/8.x/guides/components/application), kiểm tra ngày 29/12/2026. Renderer chính xác và tùy chọn phải được xác minh lại với phiên bản đã pin trong lockfile, không suy ra từ một ví dụ v7.

GitHub Pages của repo dùng đường dẫn con `/My-Farm-Market/`. Vite `base` phải khớp đường dẫn đó; bản production là artifact `dist` sau build. `vite preview` chỉ phục vụ kiểm tra build tại máy phát triển. Tham khảo [Vite static deploy](https://vite.dev/guide/static-deploy), kiểm tra ngày 29/12/2026.

### 2.2. Cấu trúc file bắt buộc và trách nhiệm cụ thể

Tên file có thể đổi có kiểm soát; trách nhiệm và hướng phụ thuộc dưới đây phải giữ. Không tạo một `GameManager.ts` chứa đồng thời save, công thức giá, vẽ nhân vật và tutorial.

| File/thư mục | Phải chứa | Không được chứa |
|---|---|---|
| `src/core/ids.ts` | Kiểu ID, tạo ID từ bộ đếm đã lưu, kiểm tra định dạng | Tên tiếng Việt làm khóa catalog |
| `src/core/numeric.ts` | Nhân/chia nguyên, ceil-div, tỷ lệ, tổng giá nâng cấp | Format `1.2M` dùng ngược lại cho giao dịch |
| `src/core/rng.ts` | PRNG gameplay có phiên bản, seed, cursor, `drawBelow` | `Math.random()` cho loot hoặc shop |
| `src/core/time.ts` | Kiểu UTC, work units, quy đổi khoảng thời gian | Tự gọi `Date.now()` ở giữa công thức |
| `src/core/heap.ts` | Hàng đợi sự kiện theo thời điểm, priority, ID | Timer riêng cho từng cây minh họa |
| `src/content/schema.ts` | Schema của crop, building, recipe, research, event | Trạng thái người chơi |
| `src/content/catalog.ts` | Catalog đã validate, lookup bằng ID ổn định | Cập nhật bảng giá từ URL không kiểm soát |
| `src/content/balance.ts` | Hằng số có `balanceVersion`, công thức và điểm neo | Giá khác nhau theo số dư người chơi |
| `src/content/locales/vi.ts` | Chuỗi UI, thông báo lỗi và mô tả | Điều kiện mở khóa được viết lại bằng văn bản |
| `src/sim/state.ts` | Trạng thái lưu và các union có trạng thái rõ | Pixi Container, DOM node, AudioNode |
| `src/sim/commands.ts` | Union lệnh, payload, kết quả, mã lỗi | Giá hay RP mà client tự quyết định |
| `src/sim/engine.ts` | `advanceTo`, phân xử lệnh, tăng revision | API IndexedDB hoặc thao tác camera |
| `src/sim/inventory.ts` | Chuyển, dự trữ, gộp, bảo vệ và đối chiếu hàng | Tự tạo sản phẩm khi đích đầy |
| `src/sim/farming.ts` | Vụ mùa, nước, thu hoạch, mẫu vật, mastery | Quyết định người chơi đang nhìn sprite nào |
| `src/sim/market.ts` | Nhu cầu, quầy, giá giao dịch, VIP, Rush | Đợi NPC đi hết animation để cộng tiền |
| `src/sim/production.ts` | Máy, chuồng, đầu vào, mẻ và pending output | Nối dây chuyền theo tọa độ sprite |
| `src/sim/export.ts` | Sinh đơn, giữ hàng, giao/hủy, tuyến, tự lặp | Đổi mục tiêu của đơn đã nhận khi nâng cấp |
| `src/sim/progression.ts` | Rank, research, milestone, unlock | Tự tăng tiền để đảm bảo tutorial nhanh |
| `src/sim/schedules.ts` | Weather, market period, truck, daily/weekly | Lịch phụ thuộc FPS hoặc số lần mở panel |
| `src/sim/queries.ts` | DTO chỉ đọc: tooltip, giá, ETA, bottleneck | Viết save trong lúc UI đọc dữ liệu |
| `src/platform/save/` | Codec, schema migrations, IDB adapter, backup | Bổ sung phần thưởng còn thiếu khi deserialize |
| `src/platform/ownership.ts` | Lease tab, epoch, thông báo chuyển quyền | Tin rằng chỉ có một tab vì chưa thấy broadcast |
| `src/platform/lifecycle.ts` | Visibility, resume, đồng hồ thật, lưu cuối phiên | Cắt bỏ thời gian offline khó tính |
| `src/platform/audio.ts` | Khởi động âm thanh sau tương tác, volume, pooling | Phát thưởng bằng callback khi sound kết thúc |
| `src/platform/worker/` | Worker protocol, catch-up, tiến độ, cancellation | Tự đọc DOM hoặc mở panel |
| `src/view/world/` | Tile layers, sprite pool, culling, Y-sort | Thay tồn kho khi một hiệu ứng biến mất |
| `src/view/navigation/` | A*, vùng đi, điểm đứng, hàng đợi tương tác | Tự trả tiền trước khi người chơi tới điểm mua |
| `src/ui/` | HUD, panel, dialog, focus, mobile gestures | Bản sao công thức giá hoặc unlock |
| `src/app/bootstrap.ts` | Nối adapter, lifecycle và engine | Logic của từng loại hạt |
| `tests/fixtures/` | Save nhỏ có version, seed, chuỗi lệnh, kết quả chuẩn | Save cá nhân của người chơi thật |
| `tools/validate-content.ts` | ID duy nhất, nguồn nguyên liệu, vòng unlock, atlas | Sửa âm thầm content lỗi rồi tiếp tục build |
| `docs/progress.md` | Phase thật, bằng chứng test, build đang chạy | Đánh dấu hoàn thành dựa trên dự định |

Quy tắc import: `core` không phụ thuộc các tầng khác; `content` chỉ phụ thuộc `core`; `sim` chỉ phụ thuộc `core/content`; `platform/view/ui` được gọi API công khai của `sim`; `app` kết nối các tầng. Test được thay clock, RNG và storage qua interface. Thêm luật lint kiểm tra ranh giới này ngay từ P00.

### 2.3. Trình tự khởi động và trạng thái lỗi

1. Hiện shell HTML ngay: logo, tiến độ, nút hỗ trợ lưu khi có lỗi; chưa hiện số dư giả.
2. Đọc cài đặt nhẹ, phát hiện WebGL, IndexedDB và API worker. Không đòi microphone, notification hoặc đăng nhập.
3. Mở database, xác định hồ sơ và quyền ghi. Tab phụ chuyển sang chế độ xem trước khi gửi bất kỳ lệnh kinh tế nào.
4. Đọc save, validate cấu trúc, kiểm tra schema/content; backup và migration nếu cần.
5. Nạp catalog có phiên bản phù hợp với save. Nếu thiếu một ID còn được save sử dụng, dừng ở màn phục hồi; không thay ID bằng cà rốt.
6. Tính bù đến mốc mở game đã chốt. Trong lúc đó được tải atlas, font và audio độc lập.
7. Commit kết quả catch-up; dựng world từ snapshot đã nhận. Mở báo cáo quay lại nếu có dữ liệu mới.
8. Cho nhập lệnh sau khi trạng thái `Ready` và không có tác vụ khôi phục đang chờ.

| Boot state | Chuyển tiếp hợp lệ | Nội dung người chơi nhìn thấy |
|---|---|---|
| `OpeningStorage` | `ValidatingSave`, `StorageUnavailable` | Đang mở dữ liệu |
| `ValidatingSave` | `MigratingSave`, `CatchingUp`, `RecoveryRequired` | Đang kiểm tra farm |
| `MigratingSave` | `CatchingUp`, `RecoveryRequired` | Đang cập nhật dữ liệu; giữ bản gốc |
| `CatchingUp` | `LoadingWorld`, `SaveBlocked` | Thời gian đã tính, thời gian còn lại, lý do lâu |
| `LoadingWorld` | `Ready`, `AssetLoadFailed`, `RendererUnavailable` | Tải thế giới; có nút thử lại khi lỗi |
| `Ready` | `ReadOnly`, `CatchingUp`, `SaveBlocked` | Game bình thường |
| `ReadOnly` | `CatchingUp` sau khi nhận quyền | Farm đang được mở ở tab khác |
| `SaveBlocked` | `Ready` sau khi lưu lại thành công | Dừng lệnh tiêu/nhận; vẫn cho xuất dữ liệu |
| `RecoveryRequired` | Chọn backup/import hợp lệ | Không có nút reset tự kích hoạt |

WebGL không khả dụng thì hiện hướng dẫn mở bằng trình duyệt được hỗ trợ và nút tải save; không tạo một engine Canvas dự phòng ở P00 chỉ để che lỗi. Preview phát triển dùng database khác release, ví dụ `my-farm-market-preview`; bản demo cũ không được ghi vào hồ sơ 1.0.

### 2.4. Kiểu dữ liệu và đơn vị đo

```ts
type Coin = bigint;
type Qty = bigint;
type ResearchPoint = bigint;
type ProgressLevel = bigint; // cấp lặp và mastery, không phải tier hữu hạn
type Revision = bigint;
type WorkQ = bigint; // 1 Q = 1/10.000 millisecond sản xuất chuẩn
type UtcMs = number; // số nguyên an toàn, millisecond UTC
type DurationMs = number; // số nguyên dương đã validate
type Bps = number; // số nguyên; 10.000 = 100%
type EntityId = string;
type SkuId = string;
type DecimalInteger = string;

interface Rational {
  numerator: bigint;
  denominator: bigint; // > 0
}

interface SaveHeader {
  saveId: string;
  schemaVersion: number;
  contentVersion: string;
  balanceVersion: string;
  rngVersion: number;
  revision: Revision;
  savedAtUtc: UtcMs;
  simulatedThroughUtc: UtcMs;
  producedWorkQ: WorkQ;
  nextEntitySequence: bigint;
  nextOrderSequence: bigint;
}

interface Wallet {
  coins: Coin;
  researchPoints: ResearchPoint;
  lifetimeRetailRevenue: Coin;
  lifetimeExportRevenue: Coin;
  lifetimeGiftCoins: Coin;
  lifetimeSpending: Coin;
}

interface ItemStack {
  sku: SkuId;
  qty: Qty;
  quality: {
    sizeId: string; // hàng thường dùng normal
    mutationId: string; // hàng thường dùng none
    doubleMoney: boolean;
  };
  specimenId?: string; // nếu có thì qty = 1; giữ tham chiếu record riêng
}

interface PendingOutput {
  sourceId: EntityId;
  operationId: string;
  items: readonly ItemStack[];
  createdAtUtc: UtcMs;
  allocationBatchId: string;
  exportSplitApplied: boolean; // phần dư bán lẻ không bị chia xuất lần hai
  allocationOrderId?: string;
}

type CropState =
  | { kind: 'empty' }
  | { kind: 'growing'; cropId: string; cycleId: string;
      progressQ: WorkQ; requiredQ: WorkQ; yieldSnapshot: Qty; watered: boolean }
  | { kind: 'ripe'; cropId: string; cycleId: string;
      yieldSnapshot: Qty; lootTableSnapshotId: string }
  | { kind: 'output_blocked'; cropId: string; cycleId: string;
      output: PendingOutput };

type MachineState =
  | { kind: 'idle'; blockedBy: 'none' | 'input' | 'output' | 'disabled' }
  | { kind: 'working'; batchId: string; recipeId: string;
      batchCount: Qty; progressQ: WorkQ; requiredQ: WorkQ;
      inputSnapshot: readonly ItemStack[];
      outputSnapshot: readonly ItemStack[] }
  | { kind: 'output_blocked'; batchId: string; output: PendingOutput };
```

Đây là giao diện tối thiểu của hợp đồng, không phải toàn bộ file source để chép vào repo. Mỗi trường bổ sung phải có người sở hữu và quy tắc migration. `cropId`, `sku`, `recipeId`, `buildingId` khác vai trò dù dùng string; ở code chính thức dùng kiểu ID phân biệt hoặc validator ở biên module.

Cấp nâng lặp, XP và counter dài hạn dùng BigInt; tier 1–9, ô 0–35 và index nhỏ có miền rõ dùng Number. `Bps` dạng Number chỉ dành cho tỷ lệ bị chặn có kiểm miền; multiplier tăng theo research/level dùng `Rational` BigInt, không đổi một cấp rất lớn sang Number để nhân 5%. Chỉ đổi sang Number sau khi đã chứng minh index nằm trong bảng tối đa 1.000 phần tử.

ID nội dung dùng `snake_case`, ví dụ `carrot`, `apple`, `wheat`, `egg`, `apple_juice`, `strawberry_jam`. Plot có ID `plot:r:c` với `r,c` từ 0 đến 5. Công trình có ID độc lập vị trí; di chuyển máy không đổi `buildingId`, batchId hay RNG stream.

Trong Wallet, `lifetimeRetailRevenue` tổng hợp doanh thu thực từ kệ, VIP, bán Mega và Night Market; ledger giữ subtype để báo cáo từng nguồn. Farm Rank đọc tổng này cộng `lifetimeExportRevenue`. Không bỏ sót doanh thu Mega chỉ vì tên field dùng chữ Retail; quà và hoàn tiền vẫn ở nhóm riêng.

### 2.5. State tree phải lưu và dữ liệu được dựng lại

| Nhánh | Trường bắt buộc | Không lưu |
|---|---|---|
| `header` | Các version, revision, các sequence, mốc UTC/workQ | Thời gian từng frame |
| `farm` | 36 plot, owned, building reference, vị trí nhân vật an toàn | Lưới A* đã cache |
| `fields` | Level, giống, cycle, yield/duration snapshot, tiến độ, nước, loot table khi chín, auto config, RNG | Sprite của từng củ cà rốt |
| `store` | Tier, cấp từng chỉ số, shelf stacks, ưu tiên, sale remainder | Vị trí của mọi khách NPC |
| `warehouse` | Free/reserved/locked stacks, mức kho, reservation owner, ngoại lệ vượt sức chứa do migration | DTO đã format thành M/B/T |
| `animals` | Loài, level, feed, progress, output, enabled | Trạng thái vẫy đuôi |
| `machines` | Recipe, level, mẻ snapshot, queue, output, reserve policy | Animation bánh răng |
| `export` | Offers hiện hành, đơn active, escrow, remainder, queue, template lặp, `transportAvailableAtWorkQ` | Cảnh xe đi trên đường |
| `mega` | Vụ, progress, gram, buffs, harvest snapshot, lựa chọn đang chờ | Góc cần cẩu khi dừng app |
| `collection` | Named specimens, protected piles, best records, discovery | Thumbnail GPU |
| `progression` | Mastery XP, rank revenue, research levels, route progress | Progress bar pixel |
| `tutorial` | Step/event đã đạt, grants đã phát, step đang ghim | Tooltip đang hover |
| `schedules` | Kỳ, lần mua theo kỳ, buff active, mục tiêu và grants | Hạt mưa đang rơi |
| `ledger` | Tổng tạo/tiêu theo SKU, receipts gần nhất, counter chống lặp | Log từng món ở endgame |
| `catchup` | Session tính bù còn dở, mốc đích, báo cáo cộng dồn | Một bản sao GameState trên mỗi cycle |

Cài đặt âm thanh, ngôn ngữ, chất lượng, phóng to UI, giảm chuyển động và kiểu số ở store `settings`; xuất cùng save như một mục tùy chọn. Import dữ liệu farm có thể giữ cài đặt hiện tại theo lựa chọn trong màn preview.

### 2.6. API duy nhất cho gameplay

```ts
interface CommandEnvelope {
  commandId: string;
  expectedRevision: DecimalInteger;
  type: string;
  targetId?: EntityId;
  quoteId?: string;
  payload: unknown; // parse thành discriminated union trước khi xử lý
}

interface CommandFailure {
  ok: false;
  commandId: string;
  code: CommandErrorCode;
  currentRevision: DecimalInteger;
  details: Readonly<Record<string, string>>;
}

interface CommandReceipt {
  ok: true;
  commandId: string;
  revision: DecimalInteger;
  receiptId: string;
  appliedAtUtc: UtcMs;
  durability: 'committed';
  replayed: boolean; // retry nhận lại receipt cũ thì true; UI không phát thưởng lại
  events: readonly DomainEvent[];
}

interface SimulationHost {
  query<T extends QueryName>(name: T, args: QueryArgs<T>): QueryResult<T>;
  dispatch(command: CommandEnvelope): Promise<CommandReceipt | CommandFailure>;
  advanceTo(targetUtc: UtcMs, mode: 'online' | 'offline'): Promise<void>;
  subscribe(listener: (update: QueryUpdate) => void): () => void;
}
```

`DomainEvent`, `QueryName`, `QueryArgs` và `QueryResult` là union riêng trong module API; phần này mô tả chữ ký, không dùng `unknown` sau bước parse. Lệnh được xử lý tuần tự trong host. UI không gửi `nowUtc`; clock adapter của app xác định thời điểm đáng tin trong phạm vi máy cục bộ.

Mỗi domain event có `eventId`, `sourceOperationId`, `occurredAtUtc` và payload định kiểu. Các tên nền gồm `Harvested`, `ItemsMoved`, `RetailSaleRecorded`, `OrderDispatched`, `OrderCancelled`, `GrantClaimed`, `ResearchPurchased`, `MegaChoicePending` và `CollectionRecordBroken`. Tutorial/achievement nghe những event này hoặc đọc counter bền vững; không nghe callback animation. Event nhận lại từ receipt `replayed=true` không phát confetti/âm thanh/notification lần nữa.

Một query trả `revision` đã commit và `viewSequence` của snapshot RAM. `revision` chỉ tăng khi ghi durable; `viewSequence` tăng khi dữ liệu hiển thị thay đổi giữa các lần ghi và không cần lưu. Quote mua giữ ID cùng các input giá liên quan. Query không roll RNG, không claim reward và không đổi tỷ lệ phân bổ. ETA trả kiểu `known`, `blocked`, hoặc `insufficient_history`, không dùng chuỗi `Infinity phút`.

### 2.7. Hợp đồng các nhóm lệnh

| Lệnh | Payload người gọi được gửi | Engine bắt buộc kiểm tra | Kết quả kinh tế |
|---|---|---|---|
| `Plant` | fieldId, cropId, seedSource | Đất trống; giống mở; đủ seed/giá; không pending output | Trừ đúng nguồn hạt, tạo cycle mới |
| `WaterField` | fieldId, cycleId | Đúng vụ đang lớn; chưa dùng lượt tưới tương ứng | Thêm tiến độ/hiệu ứng đúng rule, không thu tiền |
| `Harvest` | fieldId, cycleId | Đúng vụ chín; chưa thu; chỗ nhận hoặc pending hợp lệ | Một sản lượng, một Lucky, một lần mastery |
| `StockShelf` | sku, qty dưới dạng chuỗi | Chỉ lấy kho free; đủ hàng; đủ chỗ | Chuyển kho sang kệ, chưa cộng doanh thu |
| `PurchasePlot` | plotId | Chưa mua; chung cạnh; đủ giá theo thứ tự ô | Trừ tiền và mở đất cùng transaction |
| `PlaceBuilding` | plotId, buildingTypeId, orientation | Đất owned; trống; hợp lệ lối đi; đủ blueprint/tiền | Đặt một buildingId mới |
| `MoveBuilding` | buildingId, destinationPlotId | Đích trống/hợp lệ; không chắn interaction | Đổi vị trí, giữ level/mẻ/ID |
| `PackBuilding` | buildingId | Idle; không active crop/in-process/pending; không main store/Mega; kho phụ tháo ra vẫn đủ cap | Giải phóng reserve, cất depot giữ ID/level; không hoàn tiền |
| `PlaceStoredBuilding` | buildingId, plotId | Building thuộc depot; ô owned/trống/hợp lệ | Đặt lại cùng ID, không thu phí; giữ config nhưng automation riêng của building tắt tới khi chủ bật |
| `UpgradeBuilding` | buildingId, statId, count hoặc max | Nội dung cấp; tổng giá; khả năng nhận cấp mới | Trừ một lần; không lấy Number để tính Max |
| `SetMachineRecipe` | machineId, recipeId, mode | Recipe mở; `after_current_batch` nếu đang chạy | Thay recipe kế tiếp, không đổi mẻ snapshot |
| `SetAutomation` | toolId, enabled, config | Đã mở tool; budget không âm; SKU hợp lệ | Thay policy và áp từ ranh giới xử lý kế tiếp |
| `SetAllocation` | sku hoặc default, ratioBps | Chỉ 0/2500/5000/7500/10000 ở UI 1.0 | Thay phân bổ tương lai; không rút lại hàng trong xe |
| `AcceptOrder` | offerId | Offer còn tồn tại; đủ slot; nội dung vẫn khả dụng | Snapshot đơn; không thu phí nhận |
| `DispatchOrder` | orderId | Đơn Ready, xe hết cooldown, chưa Delivered, chưa hết hạn nếu event | Tiêu escrow, cộng tiền/RP/chuyến đúng một lần; đặt mốc xe kế tiếp |
| `CancelOrder` | orderId | Đơn Active hoặc Ready | Hoàn escrow vào kho/chờ nhận; không RP |
| `SetRepeatOrder` | templateId, enabled | Đã hoàn thành mẫu thường; đúng tuyến được chọn | Thiết lập đơn tương lai, không nhận event |
| `BuyResearch` | nodeId, count | Mở nhánh; đủ RP; trần riêng từng chỉ số | Trừ RP, tăng cấp, áp hiệu ứng tương lai |
| `ClaimGrant` | grantId | Điều kiện đạt; chưa claim; grant còn hợp lệ | Quà và dấu claim trong một lần ghi |
| `LockSpecimen` | specimenId hoặc pileKey, qty, enabled | Đang tồn tại; không ở giao dịch khác; khi mở bảo vệ phải có đủ chỗ kho | Mở bảo vệ chuyển atomic về warehouse với đủ quality; không bật auto-consume ngay trong archive |
| `SellSpecimen` | specimenId/pileKey, qty, quoteId | Có xác nhận; đồ không còn trong showcase; quote hợp lệ | Bán đúng món; xử lý cờ Double Money một lần |
| `ShowcaseSpecimen` | specimenId, slotId | ID còn giữ, slot cho phép | Gắn tham chiếu; không sao chép vật phẩm |
| `HarvestMega` | megaCycleId | Đạt ngưỡng; chưa nhổ | Chốt một kết quả và chuyển sang pending choice |
| `ResolveMega` | megaCycleId, `sell` hoặc `showcase` | Pending choice đúng vụ, chưa resolve | Thực hiện đúng một nhánh; bệ sẵn sàng |
| `RestorePending` | pendingId, qty | Hàng chờ nhận còn đó; kho có chỗ | Chuyển lượng hợp lệ; không tái tạo phần đã nhận |

Các thao tác `BuySeed`, `BuyTruckOffer`, `FeedAnimal`, `SetReservePolicy`, `ChooseVIPOffer` dùng cùng envelope và cùng quy tắc transaction; khai báo payload cụ thể trước phase tương ứng. Không thêm đường gọi nội bộ bỏ qua invariant chỉ vì đó là automation.

### 2.8. Mã lỗi và cách UI phục hồi

| Mã | Tình huống | Phản hồi UI |
|---|---|---|
| `STALE_STATE` | Revision/quote đã cũ do auto sale hoặc một lệnh khác | Refresh dữ liệu, giữ lựa chọn hợp lệ, yêu cầu bấm lại khi giá/qty đổi |
| `NOT_ENOUGH_MONEY` | Ví thấp hơn giá tổng | Hiện phần còn thiếu và nguồn kiếm phù hợp |
| `NOT_ENOUGH_ITEMS` | Hàng đã được máy/đơn khác giữ | Hiện free/reserved rõ ràng; không trừ một phần |
| `CAPACITY_FULL` | Kệ/kho/đích không đủ chỗ cho lệnh all-or-nothing | Hiện chỗ trống và nút chọn lượng vừa chỗ |
| `LOCKED_ITEM` | Mẫu được bảo vệ hoặc đang trưng bày | Chỉ dẫn quản lý mẫu, không tự mở khóa |
| `NOT_UNLOCKED` | Chưa đạt điều kiện | Hiện điều kiện còn thiếu từ cùng query unlock |
| `INVALID_PLACEMENT` | Chồng ô, ngoài đất, chắn điểm đứng | Tô đỏ ô/điểm bị chắn; giữ công trình ở vị trí cũ |
| `NOT_READY` | Vụ/mẻ/đơn chưa sẵn sàng | Cập nhật tiến độ; không rung cảnh báo liên tục |
| `TRANSPORT_BUSY` | Đơn đủ hàng nhưng chưa đến `transportAvailableAtWorkQ` | Hiện thời gian xe sẵn sàng; vẫn cho xem/đổi phân bổ |
| `ALREADY_APPLIED` | Vụ/grant/đơn đã xử lý | Trả receipt cũ khi còn; không phát tiền/âm thanh lần nữa |
| `EXPIRED_OFFER` | Truck, VIP hoặc event offer đã hết | Làm mới thẻ, giữ panel tại cùng nhóm |
| `INVALID_PAYLOAD` | Qty âm, ID lạ, tỷ lệ ngoài miền | Hủy lệnh; ghi diagnostic nội bộ |
| `READ_ONLY_TAB` | Tab không còn lease/epoch | Khóa nút ghi, đọc snapshot mới, cho nhận lại quyền |
| `SAVE_FAILED` | Transaction không commit được | Giữ kết quả chưa công bố; vào SaveBlocked và cho export |

Thao tác nhanh như auto stock có thể dùng chế độ `up_to` được khai báo rõ để chuyển `min(requested, free, capacity)`; các nút mua, claim, giao và nâng cấp luôn all-or-nothing. Không tự chuyển mọi lỗi thiếu hàng thành thành công một phần.

<a id="mfm-3"></a>

## 3. Hợp đồng mô phỏng, vật phẩm và giao dịch

### 3.1. Một lệnh phải đi qua những bước nào

1. Parse payload và kiểm tra quyền ghi hiện hành.
2. Tìm `commandId` trong receipt cache; nếu đã commit, trả kết quả đã có.
3. Đưa simulation đến mốc lệnh bằng clock đã chuẩn hóa; xử lý hết biến cố đến hạn trước lệnh.
4. Kiểm tra target/cycleId, trạng thái, unlock, tiền, free inventory, quote còn đúng và sức chứa; dùng expectedRevision làm ngữ cảnh stale của UI.
5. Dựng transaction draft gồm delta kinh tế, trạng thái mới, flags, RNG và domain events.
6. Kiểm tra invariant ở phạm vi thay đổi; bản dev/fixture kiểm thêm toàn state.
7. Với lệnh kinh tế, commit snapshot/receipt/mốc simulation trong IndexedDB transaction có kiểm tra revision và epoch.
8. Sau `transaction.complete`, mới công bố snapshot và sự kiện thành công cho UI/audio.
9. Nếu commit thất bại, không hiện “Đã mua” hoặc cộng tiền bay; hủy draft lệnh chưa được xác nhận, giữ snapshot đã commit gần nhất và mở màn phục hồi. Export mặc định dùng snapshot hợp lệ này, không lén đưa phần thưởng chưa commit vào file.

Revision ở UI có thể cũ vì thời gian trôi. Chênh expectedRevision tự nó không bắt mọi lệnh thất bại: engine revalidate các điều kiện liên quan. Lệnh có giá snapshot như mua/nâng cấp phải xác nhận lại nếu quote thay đổi; lệnh mang ID bất biến như Harvest dùng cycleId để kiểm đúng vụ. Không làm Harvest hoặc mua nâng cấp giá cố định thất bại liên tục chỉ vì quầy vừa bán một món. CAS ở storage dùng `baseCommittedRevision` do host giữ, khác expectedRevision của UI.

Không giữ IndexedDB transaction mở trong suốt lúc tính offline, tải asset hoặc chạy animation. Mô phỏng trên draft trước; chỉ mở transaction ngắn để kiểm tra phiên bản và ghi kết quả.

### 3.2. Thứ tự tại cùng một thời điểm

Interval tính toán là `[start, end)`. Khi tiến đến `end`, xử lý các biến cố tại đó theo bảng dưới đây. Buff hết hạn đúng `end` không tác dụng lên lượt bán/thu sau mốc này. Phần tiến độ đã tích lũy trước `end` vẫn giữ nguyên.

| Priority | Nhóm sự kiện | Quy tắc phá hòa |
|---:|---|---|
| 10 | Kết thúc buff, đóng offer, hết hạn đơn event, đổi kỳ | eventId rồi orderId |
| 20 | Hoàn tất tăng trưởng/mẻ/chuồng/Mega threshold | buildingId rồi cycleId/batchId |
| 30 | Thu tự động đủ điều kiện; Lucky, size, mutation, mastery | fieldId và chỉ số vụ |
| 40 | Giải phóng pending có chỗ; giữ nguyên liệu; chia hàng xuất | priority policy rồi sourceId |
| 50 | Đơn đủ: đánh Ready, auto dispatch, khởi tạo đơn lặp tiếp theo | orderId |
| 60 | Auto Stocker, service bán hàng đến hạn | ưu tiên SKU đã lưu, sau đó sku ID |
| 70 | Bắt đầu mẻ/chu kỳ mới, auto plant, auto feed | buildingId |
| 80 | Đánh giá unlock, tutorial, achievement và bottleneck | goalId |
| 90 | Lệnh thủ công đang chờ tại mốc này | command sequence tại host |

Một sự kiện có thể làm phát sinh sự kiện cùng thời điểm ở priority cao hơn về số. Nếu nó tạo việc ở priority đã qua, đưa vào lượt giải quyết tiếp theo của cùng timestamp. Vòng này phải có tiến triển cụ thể: chuyển hàng, đổi state, tiêu input hoặc tăng cycle. Nếu lặp mà không thay đổi trạng thái, dừng với lỗi invariant; không dùng vòng `while(true)` chờ kho tự trống.

Ở timestamp một đơn event vừa hết hạn và vừa đủ hàng, hết hạn thắng: hoàn escrow, không nhận RP. Đơn thường không có deadline. Nếu người chơi bấm hủy đồng thời auto dispatch, thứ tự trên quyết định một kết quả duy nhất; UI đọc receipt, không giả định nút mình bấm luôn thắng.

**Mặc định web bổ sung — chu kỳ phương tiện:** Dispatch trả thưởng ngay và đặt `transportAvailableAtWorkQ = currentWorkQ + cooldownMs × 10.000`. Express chờ 60 giây work, Standard/đơn mốc 180 giây work, Bulk 600 giây work; chuyến tutorial một lần có cooldown 0. Có thể nhận và nạp hàng đơn sau trong lúc chờ, nhưng không dispatch trước mốc xe. ETA giao là giá trị lớn hơn giữa ETA đầy hàng và ETA xe sẵn sàng. Đây là quyết định `WEB_BALANCE_V2`, không phải quy tắc đã có trong GDD; nó giữ nhịp giao hàng và chặn vòng tự lặp vô hạn tại cùng timestamp khi có lượng kho rất lớn.

### 3.3. Hai loại thời gian và công thức hiệu suất

`wallUtc` dành cho lịch, hiệu lực buff, hạn offer và ngày/tuần. `workQ` dành cho sự tiến triển sản xuất và năng lực phục vụ. Không dùng ngày thực để mở khóa một công nghệ vốn phải mở theo gameplay.

Với đoạn dài `dtMs`, hiệu suất `effBps` và không đổi mode:

```text
deltaWorkQ = BigInt(dtMs) × BigInt(effBps)
online:  effBps = 10.000
offline: effBps = 7.000 + researchBonusBps, tối đa 9.000
requiredWorkQ = BigInt(baseDurationMs) × 10.000
```

Đơn vị Q cố định tránh làm tròn ở mỗi frame. Một giây online tăng `10.000.000 Q`; một giây offline 70% tăng `7.000.000 Q`. Không cần ép `workQ` sang Number.

Nếu mưa hoặc nâng cấp tốc độ làm source chạy ở `speedBps`, source nhận:

```text
raw = deltaWorkQ × speedBps + sourceSpeedRemainder
sourceProgressQ += raw div 10.000
sourceSpeedRemainder = raw mod 10.000
```

Chỉ áp offline ở `deltaWorkQ`. Không nhân 70% lần nữa cho số cà rốt, lượng nước ép, năng lực bán hoặc tiền thu. Các source đều nhận cùng delta work nhưng được phép có tốc độ/content buff riêng.

Một buff 10 phút có hiệu lực theo wall time, dù offline chỉ tạo 7 phút work. Nếu offline bắt đầu lúc buff còn 2 phút, tách đúng đoạn 2 phút đó; 6 giờ còn lại không được dùng buff. Nhu cầu thị trường cũng phải tách tại kỳ đổi giá.

Vụ trồng snapshot yield và required work ở lúc Plant; nâng Field Level áp từ vụ sau. Tưới chỉ cộng work/hiệu ứng của vụ hiện tại và không thay yield; phần tưới vượt ngưỡng không chuyển sang vụ kế. Mẻ máy và chuồng snapshot lượng, đầu vào, đầu ra và duration lúc start. Mega tích lũy gram/work theo từng đoạn; đổi buff chỉ ảnh hưởng tương lai.

### 3.4. Quy tắc số nguyên và làm tròn

| Đại lượng | Quy tắc |
|---|---|
| Tiền mua nâng cấp | Tính giá tổng bằng hữu tỉ hoặc bảng rồi `ceil` một lần theo định nghĩa giá |
| Doanh thu lô | Nhân các hệ số hợp lệ trên giá cơ bản; làm tròn tại đơn vị giao dịch đã định nghĩa |
| Giá bán thường một SKU | Tính đơn giá nguyên từ catalog và modifier; `qty × unitPrice`, không floor từng frame |
| Phân bổ phần trăm | Giữ remainder theo SKU + order; không floor riêng từng lô rồi bỏ dư |
| Công suất bán | Giữ phần service dưới một món; cơ hội bán nguyên khi không có hàng bị mất, không tích thành hàng giờ bán tức thì |
| Yield mỗi cycle | Sau bước xác định base yield theo level ở mục 7.8, nhân toàn bộ modifier yield hợp lệ rồi floor một lần tại cycle; không giữ phần lẻ yield sang vụ khác. Base 4 × 1,05 vẫn là 4 mỗi vụ; base 25 × 1,05 là 26 |
| Extra Harvest | Theo rule nội dung `max(1, floor(baseYield × 25/100))` khi trúng nhánh; không đổi thành 25% mọi vụ |
| Tăng cấp nhiều lần | Tổng đúng bằng mua lẻ tuần tự cùng giá; Max tìm số cấp lớn nhất đủ ví |
| Số rút gọn | Chỉ format khi hiển thị; tooltip/detail luôn đọc được giá trị đầy đủ |
| JSON | BigInt thành chuỗi thập phân không dấu phân cách; không lưu `1e24`, `1,000` hoặc `10n` |

Nếu công thức cho phép các lô khác nhau có đơn giá khác nhau, kho phải giữ economic key cần thiết để không gộp nhầm. Không trung bình hai giá rồi làm mất phần lẻ. Không đổi giá cơ bản của hợp đồng đã nhận khi balance mới được tải.

BigInt không được `JSON.stringify` trực tiếp mặc định. Codec chuyển các trường xác định trong schema sang string và parse ngược theo schema; không vá toàn cục `BigInt.prototype`. Tham khảo [MDN BigInt — JSON](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt#use_within_json), kiểm tra ngày 29/12/2026.

### 3.5. Các nơi một món hàng có thể nằm

| Location | Có tính vào sức chứa kho chung? | Tự bán/tự lấy làm input? |
|---|---|---|
| `warehouse.free` | Có | Có, sau khi kiểm policy |
| `warehouse.reserved` | Có, cùng một món chỉ tính một lần | Chỉ reservation owner được lấy |
| `warehouse.locked` | Có; khóa hàng thường không tạo kho miễn phí | Không tự lấy cho tới khi chủ mở khóa |
| `store.shelf` | Không; tính sức chứa kệ | Chỉ retail service |
| `order.escrow` | Không; tối đa nhu cầu đơn | Chỉ dispatch/cancel của đúng đơn |
| `machine.inProcess` | Đã tiêu input; ghi trong snapshot chuyển hóa | Không lấy lại giữa mẻ |
| `machine.pendingOutput` | Không; chứa tối đa output của mẻ đang chặn | Phải giải phóng trước mẻ mới |
| `field.pendingOutput` | Không; chứa tối đa một vụ đã thu | Phải giải phóng trước vụ tiếp theo |
| `animal.pendingOutput` | Không; chứa tối đa một chu kỳ | Phải giải phóng trước chu kỳ tiếp theo |
| `collection.protected` | Không; chỉ mẫu vật có quality đặc biệt đủ điều kiện sưu tập | Không tự bán, xuất, ép hoặc feed |
| `reclaim.pending` | Không; chỉ nhận hàng hoàn/cứu dữ liệu có nguồn | Không phải đích tùy chọn để né dung lượng kho |

`reserved` là một phần của kho vật lý, không phải bản sao bên cạnh `free`. Ví dụ kho tổng 100 táo gồm free 80 và reserve 20; tổng tồn của location đó là 100, không phải 120.

Khóa thủ công một lô hàng thường chuyển từ free sang `warehouse.locked`, vẫn chiếm dung lượng. Không biến 1000 táo thường thành pile ngoài kho bằng cách bấm khóa. Auto archive ngoài kho chỉ nhận specimen có quality đặc biệt do quy tắc thu hoạch tạo; kỷ lục cân nặng của hàng Normal/none/không Double Money chỉ là dữ liệu lịch sử, không tạo vật phẩm ngoài kho.

Mọi chuyển hàng gọi `moveItems(source, destination, qty, reason)`. Hàm chỉ được chuyển cái đang có; không vừa trừ free vừa giảm một “tổng kho” độc lập khác có thể lệch. Tổng kho là query từ stacks hoặc cache được kiểm invariant.

Economic key được suy ra từ SKU và toàn bộ quality; chuyển warehouse, shelf, escrow hoặc archive không được bỏ size/mutation/Double Money. Named specimen còn giữ specimenId và chỉ có quantity 1. Normal/none/không Double Money dùng default quality và stack bulk chung.

Mở bảo vệ pile để đưa vào luồng tự động phải chuyển lượng đã chọn từ archive sang warehouse trong cùng transaction và kiểm sức chứa. Nếu thiếu chỗ, thất bại toàn phần hoặc dùng chế độ `up_to` đã hiện rõ; không chỉ đổi cờ trong archive rồi cho máy dùng nó như kho miễn phí. `SellSpecimen` là hành động chủ động riêng: xác nhận rồi tiêu hàng và nhận tiền atomic trực tiếp từ archive, không yêu cầu đặt tạm vào kho và không được automation tự gọi.

Đầu vào của máy được tiêu ở lúc `StartBatch`; output của mẻ chưa tồn tại trong kho. Ledger ghi input consumed và planned output riêng. Khi mẻ kết thúc, output mới được tạo một lần rồi vào kho/pending. Di chuyển máy, đổi recipe sau mẻ hoặc reload không tạo lần trừ thứ hai.

### 3.6. Dự trữ nguyên liệu và ưu tiên nhận hàng

Mỗi máy có policy reserve theo recipe tiếp theo, gồm số mẻ dự trữ, enabled và thứ tự ưu tiên. Mặc định dự trữ cho một mẻ kế tiếp; không dự trữ vô hạn rồi làm đói quầy.

Reservation owner là union `machine` hoặc `quest`, không chỉ machineId. Ba táo quà ép nước thuộc reserve `quest:tut.juice_1`; khi người chơi xác nhận công thức đầu, một transaction chuyển owner sang máy ép được chọn rồi StartBatch tiêu đúng 3 táo. Nếu chủ bỏ giữ, táo về free và quà không phát lại. Không để reserve nhiệm vụ giữ táo vĩnh viễn trong khi máy ép báo thiếu nguyên liệu.

1. Loại các mẫu tự bảo vệ, explicit lock và đồ trưng bày khỏi nguồn phân phối.
2. Hoàn thiện reserve còn thiếu: quest đã nhận có priority 0, máy mặc định priority 100; người chơi có thể sắp ưu tiên giữa các máy. Hòa bằng owner/entity ID. Quyền quà ba táo chỉ được chuyển cho đúng recipe như trên, không phát lại khi thiếu.
3. Lấy phần còn lại phân cho order active theo tỷ lệ đã chọn.
4. Phần dư vào shelf nếu Auto Stocker đã mở/bật và kệ nhận SKU này.
5. Phần còn lại vào kho free.
6. Nếu không đủ đích, giữ phần dư ở pending source; source không được tạo lứa mới.

Thay reserve policy không rút hàng khỏi kệ hay escrow. Khi hạ reserve hoặc tắt máy, trả phần reserve chưa tiêu về kho free trong cùng transaction. Không hoàn input của mẻ đã bắt đầu. Nếu hai máy cùng cần táo, chỉ lượng đã chuyển vào reserve của máy thứ nhất mới bị trừ khỏi nguồn cho máy thứ hai.

Ví dụ chuẩn: nhận 120 táo; máy cần giữ 20; phần chia còn 100; tỷ lệ 25% nhưng xe chỉ thiếu 10. Kết quả máy giữ 20, xe nhận 10, free/shelf nhận 90. Remainder của phân bổ phản ánh 100 đã xét; 15 món vượt nhu cầu xe không thành “nợ xuất” cho đơn sau.

### 3.7. Phân bổ không mất phần lẻ

Với lượng hợp lệ `q`, tỷ lệ `r` theo bps và dư `d` của đúng cặp SKU/order:

```text
raw = q × r + d
intendedExport = raw div 10.000
nextRemainder = raw mod 10.000
actualExport = min(intendedExport, orderRemaining)
retailOrWarehouse = q - actualExport
```

Khi đơn hoàn tất/hủy/hết hạn, xóa dư của đơn đó. Đơn mới bắt đầu dư bằng 0. Khi người chơi đổi tỷ lệ của đơn đang chạy, giữ phần dư đã tích lũy nhưng không áp cho SKU/đơn khác; nếu muốn reset phải là hành động đã ghi rõ trong rule và test.

Fixture bắt buộc: bốn lô mỗi lô 1 món ở 25% cho kết quả xuất lần lượt 0,0,0,1; tổng quầy/kho là 3. Đổi sang 0% không tự xuất khoản dư; dư chỉ có thể đạt một món khi có thêm lượng phân bổ. Khi không còn active order, không tích dư mới.

**Chia đúng một lần cho một lượng đầu ra:** việc áp tỷ lệ Export chỉ chạy khi một lượng hàng mới đi qua router, hoặc khi người chơi chủ động dùng lệnh phân bổ hàng tồn có mô tả rõ. Không chạy lại tỷ lệ trên toàn kho free mỗi tick. Mỗi pending output giữ allocationBatchId, dấu đã xét tỷ lệ, orderId đã xét và phần còn chờ chuyển theo kênh. Hàng đã được quyết định là phần bán lẻ vẫn giữ quyết định đó khi kho đầy rồi có chỗ; thay active order không tự biến nó thành một lô thu hoạch mới. Máy vẫn được lấy hàng kho để làm input và Stocker vẫn được tiếp kệ theo quyền của chúng, nhưng các thao tác này không tạo lượt chia Export mới.

Fixture bắt buộc: tạo 100 carrot, reserve0, Export25%, đơn còn thiếu100 và kho/kệ đầy. Xe nhận25, còn75pending kênh thường. Giải phóng kho từng phần qua nhiều tick; kết thúc xe vẫn25, phần thường75, tổng100. Nếu muốn đưa thêm vào xe, người chơi dùng DepositOrder từ hàng free theo số lượng đã chọn.

### 3.8. Quầy bán hàng và NPC

Trong mỗi đoạn không đổi rate, tính công suất bán bằng giới hạn nhỏ hơn giữa nhu cầu và checkout. Tồn kho kệ giới hạn lượng thực bán. Giá được lấy tại thời điểm giao dịch; hàng đã bày trước kỳ demand mới vẫn dùng giá của lúc thanh toán.

Source mới nạp kệ ở giữa đoạn bắt buộc chia đoạn tại thời điểm nạp. Không lấy toàn sản lượng cuối 10 phút rồi giả sử kệ có đủ ngay từ đầu. Cơ hội bán lúc kệ trống bị bỏ, vì không có hàng để khách mua.

Một receipt bán có thể gộp `quantity > 1` ở endgame; game không cần một receipt/NPC cho từng món. Receipt vẫn chứa SKU, quantity, đơn giá/các hệ số, tổng tiền và kỳ giá. Ledger tổng giữ số món/coin chính xác; UI chỉ hiện một combo ngắn.

Service accumulator giữ phần dư hữu tỉ chính xác hoặc cùng mẫu số cố định đã chọn cho mọi rate trong catalog. Đổi tốc độ quầy không được xóa phần đã phục vụ dở; khi chưa có hàng, bỏ các cơ hội phục vụ nguyên đã trôi qua, chỉ giữ phần nhỏ hơn một món. Scheduler không tạo một event cho mỗi món: tích hợp cả lượng phục vụ trong đoạn và chỉ cắt khi kệ hết, hàng mới tới, giá/rate đổi hoặc milestone có ảnh hưởng.

HUD tiền và khách có thể phản hồi từ trạng thái RAM của auto sale, với trạng thái lưu riêng; không phải mỗi coin bay là một receipt durable. Lần bán đầu gắn tutorial là checkpoint quan trọng và được flush ngay. Lệnh người chơi nhận/mua/giao vẫn đợi commit như mục 3.1. Cách này giữ phản hồi nhanh mà không buộc IndexedDB ghi cho từng món cuối game.

NPC được dựng từ các receipt/demand cues có giới hạn hiển thị. Tắt animation, giảm NPC, camera ở xa hoặc mất focus không làm tăng/giảm doanh thu ngoài chuyển mode online/offline đã quy định.

### 3.9. RNG và một lần xét mẫu mỗi vụ

Chốt PRNG gameplay `mfm-sfc32-v1`, gồm bốn word uint32; đây là bộ tạo số cho game, không dùng cho bảo mật. Không đổi phép chuyển trạng thái trong save cũ mà giữ nguyên `rngVersion`. Hàm dưới đây định nghĩa chính xác phiên bản của dự án; mỗi lần gọi ghi lại bốn word mới và tăng draw counter.

```ts
type RngWords = [number, number, number, number];

function nextU32(s: RngWords): number {
  const a = s[0] >>> 0, b = s[1] >>> 0;
  const c = s[2] >>> 0, d = s[3] >>> 0;
  const t = ((a + b) | 0) + d | 0;
  s[3] = (d + 1) >>> 0;
  s[0] = (b ^ (b >>> 9)) >>> 0;
  s[1] = (c + (c << 3)) >>> 0;
  s[2] = (((c << 21) | (c >>> 11)) + t) >>> 0;
  return t >>> 0;
}

function drawBelow(s: RngWords, n: number): number {
  if (!Number.isInteger(n) || n < 1 || n > 0x100000000) {
    throw new Error('INVALID_RNG_BOUND');
  }
  const limit = Math.floor(0x100000000 / n) * n;
  let x: number;
  do { x = nextU32(s); } while (x >= limit);
  return x % n;
}
```

Fixture raw state `[1,2,3,4]`, chưa warm-up, phải cho tám giá trị đầu: `7, 34, 56623200, 188882296, 3431242869, 399395954, 785775158, 3843710725`. Đây là fixture chức năng, không phải tuyên bố chất lượng thống kê đã được benchmark.

NewGame nhận bốn word seed từ platform một lần và lưu nguyên chúng. Stream cấp phát đối tượng khởi tạo từ seed đó, chạy bỏ 12 bước warm-up. Mỗi field/Mega mới lấy bốn word kế từ stream cấp phát, chạy bỏ 12 bước warm-up riêng rồi lưu state/cursor; đổi vị trí không tạo stream mới. Test truyền seed cố định thay nguồn seed platform.

Các lịch cần truy cập trực tiếp một kỳ dùng `period` dạng bigint, không lặp từ kỳ đầu tới hôm nay. Lấy `lo = Number(period & 0xffffffffn)`, `hi = Number((period >> 32n) & 0xffffffffn)`. Khởi tạo bốn word lần lượt bằng XOR seed gốc với `(lo ^ streamTag)`, `(hi ^ 0x9e3779b9)`, `(lo ^ 0x85ebca6b)`, `(hi ^ 0xc2b2ae35)`, ép uint32 rồi warm-up 12 bước. Tag cố định trong catalog: Seed Shop 1, Truck 2, Weather 3, Market Demand 4, Event 5. Offer xuất khẩu dùng stream riêng và sequence đã lưu. Không dùng cơ chế này làm chữ ký save hoặc kiểm soát truy cập.

| Stream | Scope | Không được dùng chung với |
|---|---|---|
| Farm loot | Mỗi fieldId, duy trì qua di chuyển và đổi giống | NPC idle animation |
| Mega mutation/weight | Mỗi Mega cycle | Vụ thường |
| Shop/truck | Seed hồ sơ + mã kỳ + loại shop | Số lần mở bảng |
| Weather/event | Seed hồ sơ + kỳ lịch | Thời gian tải atlas |
| Export offers | Seed hồ sơ + route/Galaxy + offerPeriodId + type/slot; sequence riêng cho contract ID | Số lần refresh tooltip ETA |
| Cosmetic | Tùy renderer | Bất kỳ kết quả kinh tế nào |

Mỗi cycle đã thu lấy đúng một bộ draw cho Lucky, size, mutation, weight và seed bonus. Lấy theo thứ tự cố định kể cả khi nhánh Golden/Giant ghi đè một thuộc tính, để thêm/bớt hiệu ứng không làm lệch stream. Draw chọn số nguyên dưới N dùng rejection sampling từ uint32 để bảng bps khớp miền 0–9999; không quy xác suất từ số ngẫu nhiên mỹ thuật.

Chỉ `Harvest` hợp lệ mới tiêu bộ draw đó. Khi vụ chuyển sang ripe, chốt snapshot bảng mutation/weather/điều kiện có hiệu lực; để cây chín qua thời tiết khác rồi mới bấm thu không đổi bảng này. Chạm lại, chuyển hàng, tách stack, vào Collection hoặc reload không roll lại. Thu tự động gọi cùng logic; offline không đổi sang “15% mỗi sản phẩm”. Mega có quy tắc riêng: chốt một kết quả khi Uproot hợp lệ, không roll lại ở nút bán/trưng bày.

Kết quả tối đa một sample được tách khỏi sản lượng thường. Nếu candidate cuối là Normal, không mutation và không Double Money, luôn giữ nó trong bulk; nếu cân nặng phá kỷ lục thì chỉ ghi record lịch sử, không lấy mất một món khỏi kho thường. Extra Harvest bổ sung hàng thường theo content; không tạo một sample thứ hai.

Golden từ Lucky cố định mutation Golden; Giant từ Lucky cố định size Giant. Thuộc tính còn lại vẫn xét theo rule đã công bố. Không cộng trực tiếp 1% Giant Lucky với 1,8% Giant size để ghi một tỷ lệ cuối sai.

### 3.10. Lưu sưu tập mà không tạo hàng triệu object

Giá specimen phụ thuộc SKU, size, mutation và cờ Double Money cùng modifier giao dịch; cân nặng chỉ phục vụ kỷ lục/trưng bày, không nhân giá lần thứ hai. Quyết định này phải thống nhất với bảng economy.

Một sample được người chơi đặt tên hoặc đưa lên showcase giữ exact specimenId, gram, cycleId, thời điểm và nguồn. Named slot là tài nguyên trình bày, đề xuất tối đa 256 record riêng; số lượng hàng được khóa trong pile không có giới hạn gameplay vì dùng bigint. Hết named slot chỉ chặn đặt tên thêm, không mở khóa/xóa đồ hiếm.

Nếu một save cũ hợp lệ đã có nhiều named records hơn giới hạn mới, giữ nguyên toàn bộ record đó và chặn tạo thêm cho đến khi phù hợp; migration không được xóa hoặc gộp các món người chơi đã khóa riêng. Chỉ auto-protected record chưa được người chơi chọn mới đủ điều kiện gộp tự động.

Đồ tự bảo vệ chưa được đặt tên gộp theo economic key: SKU, size, mutation, Double Money, protection policy. Pile giữ qty, min/max gram, bestRecordId và khoảng nguồn/chu kỳ tổng hợp. Record tốt nhất cần trưng bày được giữ riêng như một đơn vị thật, trừ khỏi qty pile nếu chuyển location.

Khi gộp, chỉ bỏ chi tiết cân từng món không kỷ lục; không bỏ số lượng hay giá trị. UI ghi đó là lô sưu tập, không cho mở lô thành các specimen có cân nặng được bịa lại. Người chơi bán một lượng của pile với giá đúng; bảo vệ toàn pile vẫn hiệu lực.

Collection discovery, best weight và count sở hữu là ba chỉ số riêng. Bán một mẫu không xóa discovery hoặc kỷ lục lịch sử, nhưng showcase không được tiếp tục trỏ đến món đã bán.

### 3.11. Bất biến cần kiểm ở mọi hệ thống

| Invariant ID | Điều phải luôn đúng |
|---|---|
| `INV-01` | Tiền, RP, qty, level và tiến độ không âm; mẫu số tỷ lệ lớn hơn 0 |
| `INV-02` | Mỗi món chỉ ở một physical location; reserve không đếm hai lần |
| `INV-03` | Free + reserved + locked không vượt kho; kệ không vượt capacity; escrow không vượt requirement, trừ ngoại lệ migration được ghi rõ |
| `INV-04` | Source có pending output không bắt đầu lứa/mẻ tiếp |
| `INV-05` | Vụ đã thu không được tạo thêm yield, Lucky hoặc mastery |
| `INV-06` | Đơn Delivered/Cancelled/Expired không trở lại Active cùng ID |
| `INV-07` | Quà có grantId và một dấu nhận bền vững; toast không phải dấu đã nhận |
| `INV-08` | Doanh thu lifetime chỉ cộng tiền bán/giao thật, không cộng quà/hoàn hàng |
| `INV-09` | Đồ khóa/showcase không thuộc nguồn automation |
| `INV-10` | simThroughUtc, revision và sequence không đi lùi |
| `INV-11` | Unlock không khiến recipe đòi sản phẩm chưa có cách tạo |
| `INV-12` | `baseCommittedRevision` và lease epoch khớp trước mọi save commit |

Với từng SKU: `tồn đầu + tạo + mua + quà = tồn cuối + bán + giao + tiêu recipe/feed/Mega + tiêu có lý do khác`. Recipe chuyển hóa phải ghi tiêu input và tạo output riêng; không đòi tổng số món đầu vào bằng tổng số món đầu ra. Với ví: `đầu + bán + giao + quà + hoàn tiền = cuối + chi`. Những đẳng thức này là fixture chính, không chỉ kiểm UI đẹp.

Nếu migration làm capacity nhỏ hơn lượng đang giữ, bảo toàn mọi món và ghi `overCapacity` với nguồn version/migration. Đích đó tạm không nhận thêm hàng; bán, xuất, chuyển ra hoặc nâng capacity vẫn được phép. Xóa ngoại lệ khi lượng trở lại trong ngưỡng. Ngoại lệ này không cho phép một command bình thường tạo hàng vượt chỗ và không cho phép importer âm thầm bỏ hàng để đạt invariant.

<a id="mfm-4"></a>

## 4. Lưu dữ liệu, phục hồi và mô phỏng offline

### 4.1. Database và version

Database release có tên `my-farm-market`, object store không dùng tên repo chung như `game`. Đổi URL build trong cùng origin không tự tạo save mới; đổi sang origin khác cần export/import.

| Store | Key | Dữ liệu |
|---|---|---|
| `profiles` | `main` | Save envelope/DTO hiện tại đã commit |
| `backups` | `last_good`, `before_migration`, `before_import` | Snapshot đầy đủ và lý do giữ |
| `settings` | `device` | Cài đặt thiết bị, không chứa ví thứ hai |
| `ownership` | `main` | ownerId, epoch, expiresAtUtc, savedRevision |
| `reports` | reportId | Báo cáo offline chưa đọc/gần nhất; không chứa thưởng có thể claim lại |
| `diagnostics` | sequence | Ring log lỗi/lần save, đã giới hạn số bản ghi |

`databaseVersion` của IndexedDB chỉ đổi khi thay object store/index. `schemaVersion` của save đổi khi shape/ý nghĩa dữ liệu thay đổi. `contentVersion` mô tả danh mục ID. `balanceVersion` mô tả tham số kinh tế. Bốn version này không được gộp thành một số khó migration.

### 4.2. Chính sách ghi và điều kiện thành công

- Mua, nâng cấp, claim, thủ công harvest, dispatch/cancel, nhổ/resolve Mega, đổi bố cục và đổi cấu hình automation: commit trước phản hồi thành công.
- Simulation liên tục: đánh dirty và snapshot tối đa mỗi 10 giây khi có thay đổi; gộp các lượt bán để tránh ghi đĩa từng món.
- Trước export save: đưa host tới mốc hiện tại, hoàn tất lệnh pending, tạo snapshot nhất quán.
- Khi `visibilitychange` sang hidden: chốt đoạn online, ghi mốc mode offline và snapshot ngay nếu có thể; sau đó dừng vẽ/audio.
- Khi bấm thoát trong menu: lưu trước, báo trạng thái lưu; không tuyên bố code có thể đảm bảo callback lúc hệ điều hành kill process.
- Sau migration/import/catch-up: phải commit xong mới mở game nhận lệnh.

Thành công của một request `put()` chưa phải thành công của toàn transaction; adapter phải chờ `complete`. Transaction cũng có thể abort do quota, lỗi I/O hoặc lỗi ứng dụng. Tham khảo [MDN IDBTransaction](https://developer.mozilla.org/en-US/docs/Web/API/IDBTransaction), kiểm tra ngày 29/12/2026. Backup và export vẫn cần thiết vì “commit thành công” không phải lời bảo đảm tuyệt đối trước mọi sự cố thiết bị.

Visibility hidden là điểm thích hợp để chốt phiên và ngừng cập nhật UI. Không đặt toàn bộ việc lưu vào `beforeunload`. Tham khảo [MDN visibilitychange](https://developer.mozilla.org/en-US/docs/Web/API/Document/visibilitychange_event), kiểm tra ngày 29/12/2026.

Nếu app đóng đột ngột trước snapshot định kỳ, đoạn tối đa khoảng 10 giây chưa commit sẽ được dựng lại theo dữ liệu gần nhất và xử lý như khoảng vắng. Các lệnh quan trọng đã nhận receipt bền vững vẫn còn. Không hứa “không bao giờ mất một giây” khi hệ điều hành kill tab.

### 4.3. Ghi có điều kiện và chống thực hiện lại

Trong một transaction `readwrite` gồm `profiles`, `ownership` và store liên quan:

1. Đọc ownership hiện tại; ownerId và epoch phải trùng với token của host.
2. Đọc revision của hồ sơ; phải bằng `baseCommittedRevision` mà host dùng để tạo draft. Những thay đổi RAM chưa lưu không được tự sửa revision durable.
3. Nếu sai, abort; host bỏ draft và đọc lại current, không tự merge hai ví.
4. Nếu đúng, ghi snapshot mới cùng receipt/flags/mốc simulation và tăng revision.
5. Cập nhật backup nếu đến kỳ/điểm bảo vệ, rồi kết thúc transaction.

Giữ tối đa 512 receipt command gần nhất để trả lại kết quả khi UI retry nhanh. Đây chỉ là cache tiện lợi. Chống lặp dài hạn nằm trong state thực: cycle đã hoàn thành, order terminal, grant flags, next sequence và period watermark. Không thể nhân tiền bằng cách chờ receipt cũ bị dọn rồi gửi lại orderId đã giao.

Delivered order cũ có thể gộp lịch sử sau khi cập nhật counter tuyến và ledger; chỉ giữ một danh sách receipt gần nhất cần UI. Một ID không còn trong active/ready không được API dispatch phục hồi trở lại.

### 4.4. Một tab ghi, các tab khác xem

Sự đúng đắn dựa vào transaction kiểm tra ownership epoch, không dựa riêng vào broadcast. Mặc định lease sống 15 giây, owner hiện cập nhật heartbeat mỗi 5 giây; đây là hằng kỹ thuật có fixture, không phải thưởng gameplay.

- Tab đầu lấy lease trong transaction IDB và tăng epoch khi có phiên sở hữu mới.
- Tab thứ hai thấy lease sống thì mở read-only; được xem và xuất snapshot hiện tại, không gửi lệnh.
- Nút “Chơi ở tab này” gửi handoff request. Tab cũ lưu, nhả lease rồi chuyển read-only; tab mới đọc snapshot, tính bù và nhận quyền.
- Nếu owner chết hoặc không phản hồi và lease đã hết, tab mới lấy lease bằng transaction so sánh; epoch mới vô hiệu mọi draft cũ.
- Tab cũ resume phải đọc ownership trước khi tiếp tục simulation; nếu token cũ, dừng ghi và nhận snapshot mới.
- BroadcastChannel chỉ giúp thông báo nhanh. Nếu không hỗ trợ, polling IDB khi focus/heartbeat vẫn phải chặn ghi đè.

Web Locks có thể dùng để điều phối đoạn nhận lease ngắn khi API khả dụng; không cần giữ một lock vô hạn trong tab bị treo. Dù có Web Locks, vẫn giữ kiểm tra epoch/revision trong IDB. API này hỗ trợ phối hợp tab/worker cùng origin và yêu cầu secure context ở các trình duyệt hỗ trợ: [MDN Web Locks](https://developer.mozilla.org/en-US/docs/Web/API/Web_Locks_API), kiểm tra ngày 29/12/2026.

Không dùng thao tác đọc localStorage rồi ghi localStorage riêng lẻ làm khóa độc quyền. Nếu storage không dùng được, không tự chuyển sang hai tab cùng ghi file tạm; hiển thị chế độ phiên tạm với cảnh báo rõ và nút xuất nếu người chơi chọn tiếp tục.

### 4.5. Backup và phục hồi

`last_good` được luân phiên từ một snapshot trước đó đã validate; giữ ít nhất một bản trước migration và một bản trước import cho tới khi người chơi xác nhận farm mới mở được. Không ghi đè toàn bộ backup bằng cùng một payload vừa lỗi.

Khi đọc current lỗi:

1. Giữ nguyên bytes current để người chơi có thể tải chẩn đoán.
2. Validate các backup theo version tương thích, xếp theo mốc lưu và hiển thị thời điểm/tiền/farm.
3. Cho chọn phục hồi bản hợp lệ. Preview chỉ đọc dữ liệu, không nhận phần thưởng hoặc chạy offline lên current.
4. Khi xác nhận, backup current bị lỗi ở file xuất/chẩn đoán nếu lưu được; thay main bằng bản đã chọn, tăng storage epoch.
5. Tính offline từ mốc của bản vừa phục hồi đúng một lần và hiển thị báo cáo.

Nếu current và mọi backup đều hỏng, dừng tại RecoveryRequired với Import, Export dữ liệu lỗi và Farm mới có xác nhận. Không tự đoán farm bằng số tiền ở HUD cũ.

Hết quota: dừng tăng log/thumbnail, thử dọn cache không phải save, giữ snapshot trong memory, cho tải JSON; chỉ resume sau ghi thành công hoặc người chơi chủ động chọn phiên tạm. Không xóa hồ sơ để “sửa lỗi quota”.

Sau khi người chơi đã tạo farm và hiểu lưu cục bộ, có thể gọi `navigator.storage.persist()` nếu hỗ trợ. Kết quả có thể là false và không thay thế export backup. Tham khảo [MDN StorageManager.persist](https://developer.mozilla.org/en-US/docs/Web/API/StorageManager/persist), kiểm tra ngày 29/12/2026.

### 4.6. Format export/import

```json
{
  "format": "my-farm-market-save",
  "schemaVersion": 1,
  "contentVersion": "web-1.0-content",
  "balanceVersion": "web-1.0-balance-a",
  "exportedAtUtc": 1798500000000,
  "save": {
    "header": { "saveId": "example-only", "revision": "42" },
    "wallet": { "coins": "1000000000000000000000000", "researchPoints": "10" }
  }
}
```

Ví dụ trên chỉ minh họa envelope và cách lưu BigInt; không phải save đầy đủ để import. Export thật chứa toàn bộ state cần khôi phục. Tên file mặc định `my-farm-market_<farm-slug>_<UTC-date>.json`; tên farm không trở thành HTML/script.

Importer cần thực hiện theo thứ tự:

1. Kiểm tra file tối đa 16 MiB ở format 1; nếu export thật có thể vượt mức, nâng format/limit trước khi phát hành, không tạo file mà chính app không đọc lại.
2. Parse JSON như dữ liệu; không `eval`, không gọi URL/asset từ file, không dùng object import làm prototype/config executable.
3. Xác nhận `format`, version, các field bắt buộc và array/object size hợp lệ.
4. Các bigint chỉ nhận chuỗi thập phân chuẩn `0` hoặc chữ số không có dấu cộng, dấu cách, phân số hay exponent; giới hạn parser 4.096 chữ số mỗi scalar để không treo vì file bất thường.
5. Kiểm tra nonnegative, cap bps, ID catalog, uniqueness, ownership plot, state union và reference không mồ côi.
6. Chạy invariant vật phẩm, không có cùng specimen trong showcase và shelf; escrow không lớn hơn requirement.
7. Nếu schema mới hơn app, từ chối import nhưng giữ file gốc; không hạ cấp bằng cách bỏ field lạ.
8. Nếu schema cũ, migrate trên bản sao, validate lại, rồi hiển thị preview tên farm, mốc lưu, coin, rank và khác biệt sẽ ghi đè.
9. Chỉ sau xác nhận ghi đè mới backup current và commit bản import trong transaction.

Import là chuyển một hồ sơ, không cộng ví nhập vào ví hiện có. Save không được ký như tài khoản server; người dùng có thể sửa file cục bộ. Bản single-player không cần xây hệ chống gian lận giả để che thực tế này.

### 4.7. Migration bắt buộc có đường đi rõ

Mỗi migration `vN -> vN+1` là hàm thuần nhận DTO cũ và trả DTO mới, không RNG, không clock thật và không cấp quà theo thời điểm chạy. Migration phải chạy lặp kiểm tra trên bản gốc cho cùng kết quả.

| Loại thay đổi | Cách xử lý |
|---|---|
| Thêm field với default không tạo lợi ích | Đặt default rõ và giữ các giá trị cũ |
| Đổi tên SKU/building | Bảng alias một-một; chuyển mọi reference cùng lúc |
| Gộp stack | Cộng qty bằng bigint; bảo toàn economic/protection key |
| Đổi recipe | Mẻ đang chạy dùng input/output snapshot đã chốt; mẻ sau dùng content mới |
| Đổi giá hợp đồng | Đơn đã nhận giữ reward snapshot; offer chưa nhận được sinh lại có mã mới |
| Đổi công thức level | Ghi policy chuyển quyền lợi; không tự reset level hoặc giảm ví |
| Bỏ content | Giữ legacy ID cho save hoặc migration bồi hoàn cụ thể có fixture |
| Đổi RNG | Giữ stream/version cũ cho vụ đang chạy; điểm chuyển có migration/version rõ |

Thư mục fixture chứa ít nhất một save đại diện cho mỗi schema đã public, gồm một mẻ dở, một đơn Ready, một specimen locked và một lựa chọn Mega chưa resolve. Test migration không chỉ dùng save trắng.

**Offline đi qua một lần cập nhật content:** giữ balance/schedule pack của các version đã phát hành trong bundle hoặc resource tĩnh có version bất biến. Startup migrate hình dạng save trước nhưng giữ version mô phỏng cũ; tính khoảng vắng đến mốc mở app bằng pack cũ, commit, sau đó chuyển version cho phần thời gian tương lai. Mẻ/cycle/đơn đã snapshot giữ cam kết của chúng. Offer chưa nhận được làm mới có ID mới và không lặp quà tutorial.

Không lấy giá/yield của patch mới rồi áp hồi tố cho cả tháng offline. Nếu thay đổi thuật toán khiến pack cũ không đủ tái tạo, bản phát hành phải có runner/migration tương thích được kiểm trên fixture đó trước khi deploy. Thiếu pack/runner là lỗi tương thích cần hotfix hoặc mở bản app phù hợp; không tự reset save và không âm thầm đoán doanh thu. Đây là lý do release phải giữ fixture cho mọi phiên bản đã public, không chỉ schema gần nhất.

### 4.8. Xử lý đồng hồ và khoảng vắng

Trong phiên hiện, clock adapter neo một mốc UTC với `performance.now()` để thời lượng nội bộ không nhảy theo mỗi lần đọc giờ hệ thống. Khi resume/reload, lấy UTC hệ thống mới và so với `simulatedThroughUtc`.

- Nếu giờ mới nhỏ hơn mốc đã xử lý, delta tính bù bằng 0; giữ nguyên mốc cũ, ghi `clock_backwards` và thông báo nhẹ trong cài đặt.
- Không trừ mùa vụ, không đưa đơn Delivered về Active, không giảm ngày đã claim vì đồng hồ lùi.
- Khi giờ thực vượt mốc cũ trở lại, tiếp tục tính từ đúng mốc đó; không cộng lại khoảng đã xử lý.
- Nếu giờ nhảy tới tương lai, bản local không có nguồn server để xác minh; xử lý như khoảng vắng và giữ cảnh báo chẩn đoán, không quảng cáo khả năng chống chỉnh giờ.
- Khi đổi múi giờ, chỉ đổi cách hiển thị giờ; mã kỳ UTC và watermark quà giữ nguyên.

Period grant lưu `lastClaimedPeriod` hoặc tập kỳ gần nhất có watermark, vì một ring receipt command ngắn không đủ chặn nhận lại daily bằng cách lùi lịch. Weekly dùng chuẩn tuần được chốt trong content, không lấy locale trình duyệt ngầm định.

### 4.9. Offline không có trần thời gian

**Không giới hạn 8 giờ.** GDD và master cũ chọn tính toàn bộ khoảng vắng. Mốc 8 giờ là fixture đối chiếu 70% với 5 giờ 36 phút; 1 ngày, 7 ngày và 30 ngày là fixture hiệu năng/đúng đắn. Không âm thầm bỏ ngày thứ 9 hoặc đổi toàn bộ khoảng dài thành một khoản tiền ước tính.

Offline chỉ thực hiện các automation đã mở và bật. Ruộng không có Harvester dừng ở chín. Cây một vụ không có Planter thì dừng sau thu; cây lâu năm đã trồng tự bắt đầu vụ quả sau khi thu và giải phóng output, không cần Planter hay mua lại cây. Máy thiếu input dừng; chuồng thiếu feed dừng; kệ hết hàng không bán; không Auto Dispatch thì xe Ready đứng chờ; Mega đạt ngưỡng không tự bán.

Đơn thường đang active tiếp tục dù quá ETA ban đầu. Đơn event dùng deadline thật. Đơn/offer cần người chơi chọn không được worker tự nhận. Quà có lựa chọn và VIP offer không được tự quyết theo “giá tốt nhất” nếu người chơi chưa bật một policy có mô tả đó.

### 4.10. Thuật toán catch-up chuẩn

1. Chốt `targetUtc` tại lúc bắt đầu lần tính bù; đọc state ở `simulatedThroughUtc` đã commit.
2. Xác định mode offline và hiệu suất hiện hành; research không tự đổi trong thời gian vắng vì không có lệnh mua.
3. Tính ranh giới gần nhất: hết buff, đổi market/weather, hết hạn order, vụ/mẻ chín, kệ hết, kho đầy, seed/feed/budget hết, order đủ, xe hết cooldown hoặc target.
4. Tích hợp tiến độ và service trên đoạn không đổi rate bằng bigint/remainder.
5. Đến ranh giới, chạy thứ tự priority ở mục 3.2; cập nhật nguồn, reserve, escrow, hàng bán, trạng thái pending và goals.
6. Nếu mọi producer bị chặn và không có consumer tự giải phóng, nhảy đến biến cố lịch liên quan/target, không lặp mỗi giây.
7. Nếu source có thể chạy nhiều cycle giống nhau trong một đoạn an toàn, dùng batch engine với điều kiện mục 4.11.
8. Lặp đến target trong worker; gửi tiến độ và checkpoint; commit xong rồi mới công bố báo cáo.

Hàm dự đoán ranh giới phải giải `ceil` chính xác số work/wall units còn thiếu. Không để rate nhỏ gây event ở quá khứ hoặc bước 0 lặp vô tận. Mọi source có duration dương; tăng level chủ yếu tăng lượng theo mẻ, không giảm duration về 0.

Nhu cầu/giá kỳ trước phải tái tạo được bằng seed và mã kỳ, không cần lưu hàng ngàn bản tin thị trường. Nếu một loại sự kiện chỉ kích hoạt khi đang chơi, interval offline không tự sinh lượt đó; quy tắc này nằm trong event catalog và báo cáo, không được worker suy đoán.

### 4.11. Batch engine: điều kiện được gộp và điều kiện phải tách

Batch không có nghĩa lấy số phút nhân thu nhập hiện tại. Chỉ gộp một đoạn khi chứng minh tất cả các điều kiện cần thiết cho phép tính gộp còn đúng.

| Được gộp | Phải cắt batch tại |
|---|---|
| Nhiều món giống nhau trong một output | Thay cycle/yield snapshot hoặc recipe |
| Nhiều giao dịch cùng SKU/đơn giá khi hàng luôn đủ | Kệ hết, có SKU ưu tiên mới, demand đổi |
| Nhiều cycle với cùng input/output và không chạm capacity | Thiếu seed/feed/input, đầy kho, hết budget |
| Các lần phân bổ cùng tỷ lệ | Đơn đủ/hủy/hết hạn, đổi active order |
| Ledger/counter cộng dồn | Unlock tự làm đổi policy hoặc multiplier |
| Các random outcomes đã tính theo từng cycle | Mốc event/mutation table thay đổi |

PRNG vẫn xét từng cycle hợp lệ; không tạo draw cho từng sản phẩm trong lô `10^21` món. Dùng bộ đệm block, ví dụ 256 cycle, để thu outcomes và gộp delta cùng loại, nhưng chỉ áp cả block nếu không có barrier bên trong. Precompute dùng cursor tạm và lưu cursor tại từng ranh giới cycle. Nếu phải cắt block, cursor authoritative chỉ tiến đến phần đã tiêu; phần chưa dùng có thể bỏ và tái tạo cùng kết quả sau checkpoint, không được âm thầm làm mất lượt RNG.

Khi random Extra Harvest làm thay đổi thời điểm đầy kho/đủ đơn, batch phải dùng các outcome thật để tìm điểm cắt; không lấy kỳ vọng 15% để quyết định đã đầy xe. Kết quả tối ưu phải khớp engine tham chiếu theo cùng seed trên fixture nhỏ. Không gọi phép lấy số kỳ vọng là “cùng RNG”.

Ví dụ để ước tính khối lượng: 36 source cùng chu kỳ hiệu dụng 10 giây work, không có buff tăng tốc/tưới thêm, chạy liên tục 30 ngày ở 70% sẽ có khoảng 6,53 triệu vụ. Đây chỉ là phép tính minh họa theo các giả định vừa nêu, không phải trần đã chứng minh cho mọi weather/upgrade. Benchmark phải lấy duration hiệu dụng thấp nhất thực sự hợp lệ từ catalog. Chi phí đi theo số vụ/biến cố, không theo số món; một vụ sinh `10^21` món vẫn chỉ xét Lucky một lần. Worker có tiến độ và resume là fallback chính xác nếu máy yếu; không cắt thời gian để đạt benchmark đẹp.

### 4.12. Worker protocol và checkpoint tính bù

| Message | Hướng | Payload chính |
|---|---|---|
| `START_CATCHUP` | Main → Worker | sessionId, baseRevision, state DTO, targetUtc, catalog version |
| `PROGRESS` | Worker → Main | processedThroughUtc, targetUtc, eventsProcessed, stage |
| `CHECKPOINT_READY` | Worker → Main | next state DTO, report delta, base revision, resume marker |
| `CHECKPOINT_COMMITTED` | Main → Worker | committed revision/epoch để tiếp tục |
| `CANCEL_AFTER_CHECKPOINT` | Main → Worker | Dừng ở ranh giới commit; không bỏ phần đã ghi |
| `COMPLETE` | Worker → Main | Final checkpoint và report tổng |
| `FAILED` | Worker → Main | Mã lỗi, last safe marker, diagnostic không chứa save thật trong analytics |

Main vẫn là nơi quản lý storage/ownership. Worker không tự commit cạnh tranh với main. Sau khi gửi checkpoint, worker không chạy tiếp trên revision chưa được main xác nhận. Nếu epoch đã mất, main không commit và hủy worker; tab read-only đọc dữ liệu chủ mới.

Chia công việc theo budget xử lý, ví dụ nhường để gửi progress sau khoảng 50 ms CPU; gửi checkpoint khi đã xử lý thêm tối đa 6 giờ game hoặc khoảng 5 giây CPU, chọn mốc tới trước. Đây là mặc định kỹ thuật cần đo ở P10, không phải giới hạn tiến trình được thưởng.

Checkpoint chứa cả state mới, `simulatedThroughUtc`, RNG cursors, fractional remainders và báo cáo cộng dồn của session. Đóng tab giữa hai checkpoint chỉ phải tính lại đoạn chưa commit từ state cũ; không nhận lại phần đã commit.

Khi mở lại một session catch-up chưa xong, tiếp tục từ checkpoint, rồi mở rộng target đến mốc mở lại mới bằng cùng logic. Báo cáo giữ `fromUtc` ban đầu và cộng dồn chính xác; không tạo nút claim cho từng checkpoint.

Không cần Worker riêng cho từng ruộng. Một worker mô phỏng đủ 36 ô; không truyền toàn GameState mỗi frame. Online dùng host có cùng core, query update theo revision/viewSequence và khoảng refresh UI phù hợp. Bản 1.0 không bắt buộc service worker hoặc cài PWA: có tiến trình offline nghĩa là tính bù khi mở lại, không tự đồng nghĩa mọi asset tải được khi thiết bị mất mạng.

### 4.13. Báo cáo quay lại và ý nghĩa từng con số

| Dòng báo cáo | Cách tính |
|---|---|
| Vắng bao lâu | `toUtc - fromUtc`, theo thời gian thực đã xử lý |
| Hiệu suất | Các đoạn 70–90% đã dùng; nếu thay version phải ghi rõ |
| Tiền bán lẻ | Tổng receipt retail thực trong khoảng |
| Tiền xuất khẩu | Tổng reward các đơn Delivered thực |
| Chi phí tự động | Seed, feed và chi mua tự động đã cho phép |
| Tiền ròng | Bán lẻ + xuất khẩu + quà tự động hợp lệ - chi tự động; tách riêng quà |
| Hàng tạo | Số lượng output nguồn tạo, không phải tất cả còn trong kho |
| Hàng đang có | Snapshot free/reserved/shelf/escrow/pending ở cuối |
| Mẫu nổi bật | Kỷ lục mới, mutation mới, count pile được bảo vệ |
| RP và chuyến | Chỉ từ dispatch thật, không từ xe Ready |
| Điểm nghẽn | Source bị chặn, loại thiếu, thời gian bị chặn theo wall/work ghi rõ |
| Gợi ý tiếp theo | Một hành động có tác động đo được, không tự tiêu tiền |

Ví dụ “Máy ép dừng 48 phút vì thiếu táo” phải đo tổng wall time ở trạng thái thiếu input, không lấy thời gian offline trừ thời gian chạy rồi gán tất cả cho táo nếu còn lý do kho đầy.

State và report được lưu trước khi mở panel. Nút đóng chỉ đánh đã xem, không cộng coin. Reload khi panel đang mở hiện lại report chưa đọc hoặc bản tổng hợp mới; số dư không đổi chỉ vì panel xuất hiện lại.

### 4.14. Fixture kỹ thuật tối thiểu trước khi nối nội dung lớn

| Fixture | Input | Kết quả cần bằng tuyệt đối |
|---|---|---|
| `NUM_BIGINT_01` | Ví `10^24`, mua giá 1, export/import | Ví `999999999999999999999999` |
| `TIME_OFFLINE_01` | 8h offline70%, không buff/RNG/đổi lịch, automation tương đương | Cùng economy với 5h36 work online100% |
| `TIME_OFFLINE_02` | 8h offline90% cùng điều kiện | 7h12 work online100% |
| `TIME_BUFF_01` | Buff còn120s wall, vắng600s | Chỉ84s work ở70% chịu buff; 336s work còn lại không buff |
| `RNG_REPLAY_01` | Cùng save/seed/lệnh tại30/60/120FPS | State kinh tế, stream cursor và sample cùng kết quả |
| `ALLOC_01` | 4 lô1 món ở25%, xe thiếu10 | Export1, free/shelf3, remainder0 |
| `ALLOC_02` | 120 táo, reserve20,25%, xe thiếu10 | reserve20,escrow10,còn90 |
| `MACHINE_01` | Máy ép3 táo→1 nước, di chuyển giữa mẻ, kho đầy | Trừ3 táo một lần, đúng1 nước pending, không start mẻ mới |
| `ORDER_01` | Dispatch/hủy/spam cùng Ready ID | Một terminal state; chỉ một payout hoặc một refund |
| `ORDER_COOLDOWN_01` | Một Express Ready tại t0, bật repeat; nguồn tạo đủ hàng cho đơn kế ở t30s work, xe ban đầu sẵn sàng | Một dispatch tại mốc0, lần sau sớm nhất60s work; offline70% cần ít nhất khoảng85,715s wall |
| `SAVE_EPOCH_01` | TabA epoch1, TabB lấyepoch2, A tiếp tục save | A bị từ chối, state B nguyên vẹn |
| `SAVE_IMPORT_01` | JSON âm, ID lạ, future schema, file quá limit | Main và backup hiện tại không bị thay |
| `OFF_LONG_01` | 1/7/30 ngày; seed/feed hết; queue3 và repeat | Dừng đúng nguồn; không mất hàng; resume checkpoint không lặp |
| `OFF_COMPARE_01` | Nhiều seed fixture nhỏ, engine chậm và batch engine | State, remainders, RNG, ledger giống nhau |
| `CLOCK_01` | Lùi1 ngày rồi tiến lại, đã claim daily | Không sim âm, không claim lại kỳ cũ |

Fixture chỉ kiểm lõi cần bảo toàn dữ liệu và tính toán. Không viết hàng trăm test sao chép CSS hoặc đếm đúng tên hàm. Khi một fixture tìm thấy sai lệch, giảm thành trường hợp nhỏ nhất và sửa nguyên nhân trước khi mở rộng phase.

### 4.15. Điều kiện bàn giao phần kỹ thuật

- Có file cấu hình phiên bản và các interface công khai; phase sau không cần tự đoán đơn vị qty/money/time.
- Save trước/sau lệnh critical có thể chứng minh atomic; import lỗi giữ nguyên hồ sơ.
- Replay độc lập renderer cho cùng kết quả trong miền test.
- Tách chính xác real clock và work clock; không cap offline, không nhân hiệu suất nhiều lần.
- Phần gộp chỉ tối ưu những đoạn có bằng chứng tương đương; pending output, reserve, RNG và order deadlines có fixture.
- Mọi thiếu sót benchmark hoặc thiết bị chưa thử được ghi là chưa xác minh, không đánh dấu hoàn tất vì worker đã chạy một lần.

<a id="mfm-5"></a>

## 5. Danh mục nội dung và bộ thông số WEB_BALANCE_V2

### 5.1. Cách hiểu các con số và nguồn quyết định

- Các mục giữ nguyên GDD v2.1: 36 ô; mua đất liền cạnh; 17 giống; bảng 6 size; bảng Lucky; 9 tier với sức chứa và nhịp bán cơ bản; 6 công thức; 7 công cụ; 10 tuyến; 3 nhánh nghiên cứu; không rebirth.
- `WEB_BALANCE_V2` bổ sung giá, sản lượng, điều kiện, thời gian máy, nguyên liệu phụ và giới hạn thao tác còn thiếu. Đây là cấu hình đầu tiên để triển khai và đo, chưa phải kết quả cân bằng đã được người chơi xác nhận.
- ID nội dung dùng `snake_case`, ID nhiệm vụ dùng `tut.<action>`. Tên tiếng Việt, tên tiếng Anh, sprite và tooltip cùng tham chiếu một ID.
- Mỗi hàng config có `introducedPhase`, `contentVersion`, `enabled`, `unlockRule`, `iconKey`, `descriptionKey`. Build thiếu asset hoặc thiếu nguồn mở khóa của nội dung đang enabled phải lỗi ở bước validate-content. Nội dung ở phase sau được khai báo nhưng disabled không buộc tải asset chưa triển khai; bản 1.0 phải bật đầy đủ catalog đã cam kết.
- `money`, `quantity`, `RP`, XP tích lũy và mục tiêu hợp đồng là `bigint`. Trong JSON, dùng chuỗi số nguyên thập phân. Ví dụ giá 2.500 tiền lưu là `"2500"`.
- Giá trong bảng là giá cho một đơn vị hàng thường, chưa có size, mutation, mastery, nghiên cứu hoặc nhu cầu thị trường.
- Đơn vị thời gian trong bảng là giây để người đọc dễ kiểm tra; config chuyển sang số nguyên millisecond. Tỷ lệ config dùng basis point, 10.000 bps = 100%.
- Giá và yêu cầu mở khóa là cố định theo content version; không tăng giá vì người chơi đang giàu hoặc vì họ vừa kiếm được quà.
- Một công trình sản xuất chiếm một ô 4 × 4 tile trong lưới 6 × 6. Tăng level, tier hoặc số mẻ song song không chiếm thêm ô.
- Kho chung ban đầu nằm trong dịch vụ farm, không cần ô đất. Bệ Mega, bến, cửa hàng NPC và khu trưng bày mặc định cũng nằm ngoài 36 ô.
- Vật phẩm mua bằng tiền hoặc RP dùng gameplay bình thường. Bản web không có Robux, nạp tiền, quảng cáo thưởng hoặc điều kiện mời bạn.
- Dấu `∞` trong cửa hàng nghĩa là mua không giới hạn số gói nếu đủ tiền; không phải tài nguyên tự sinh miễn phí.

### 5.2. Fixture farm mới và chi phí đất

| Thuộc tính | Giá trị khởi đầu | Quy tắc |
|---|---:|---|
| Tiền | 0 | Không nhập 1.250 tiền của demo |
| RP | 0 | Chỉ bắt đầu nhận sau xuất khẩu |
| Ô sở hữu | 2 | Một quầy tier 1, một ruộng carrot level 1 |
| Hàng trong kho/kệ | 0 | Không cấp sản phẩm bán ngay |
| Kho chung | 400 món | Hàng thường và nguyên liệu dự trữ cùng tính sức chứa |
| Hạt đầu tiên | 1 quyền gieo carrot | `grant.initial_carrot_seed`, chỉ dùng một lần |
| Gieo carrot lần sau | 10 tiền/lần | Một gói gieo cả ruộng, không tính từng cây minh họa |
| Kệ | 10 món | Bán 1 món mỗi 5 giây có hàng |
| Giống đã mở | carrot | Những giống khác mở bằng các điều kiện dưới đây |
| Tool bật | Không có | Người chơi gieo, thu, tiếp hàng bằng tay |
| Bảng bảo vệ | Rỗng | Tự bảo vệ mẫu hiếm từ lần nhận đầu |
| Phân bổ xuất khẩu | 25% | Chỉ có hiệu lực khi có đơn đang chạy và đúng SKU |
| Tự mua hạt/thức ăn | Tắt | Phải bật bằng lựa chọn có ngân sách |

| Ô sắp mua | Giá mỗi ô | Tổng tiền để mua đủ nhóm, chưa tính nhóm trước |
|---|---:|---:|
| 3–4 | 250 | 500 |
| 5–8 | 2.500 | 10.000 |
| 9–12 | 25.000 | 100.000 |
| 13–18 | 250.000 | 1.500.000 |
| 19–24 | 2.500.000 | 15.000.000 |
| 25–30 | 25.000.000 | 150.000.000 |
| 31–36 | 250.000.000 | 1.500.000.000 |

1. Giá lấy theo `ownedPlotCount + 1`, không theo tọa độ hoặc khoảng cách tới cửa hàng.
2. Một ô hợp lệ phải chung cạnh với ô đã mua. Chung góc không đủ điều kiện.
3. Đường công cộng ngoài footprint không mua được và không thể bị công trình chặn.
4. Mua đất chỉ mở đất; không tự dựng công trình hoặc tự chọn giống. Sau mua, UI gợi ý đào ruộng miễn phí hoặc dùng kit đang có.
5. Đào ruộng và đổi ruộng trống thành nền xây dựng miễn phí. Xóa công trình có hàng hoặc mẻ đang chạy phải xử lý quy tắc tháo dỡ ở chương 6 trước.
6. Gợi ý 5 ô đầu: quầy, carrot, apple, chuồng gà, máy ép. Trước khi có apple, ô thứ ba có thể làm ruộng carrot thứ hai.
7. Người chơi được chọn bố cục khác. Hướng dẫn phải tìm ô phù hợp theo dữ liệu, không bắt tọa độ cứng.
8. Kín đất vẫn nâng level, nghiên cứu, mastery và quy mô đơn. Không bán thêm diện tích vượt 36 ô trong 1.0.

### 5.3. Danh mục 17 giống có đủ đầu vào để code

`Một vụ` cần một gói hạt mỗi lần gieo. `Lâu năm` chỉ trả giống khi trồng mới; sau thu tự bắt đầu đợt quả mới, nhưng vẫn cần thu hoặc Harvester để giải phóng đợt cũ.

| ID / tên | Nhóm | Loại | Chu kỳ cơ bản | Sản lượng level 1 | Giá bán/món | Giá hạt hoặc cây giống | Mở khóa cố định |
|---|---|---|---:|---:|---:|---:|---|
| `carrot` / Cà rốt | Common | Một vụ | 15 s | 4 | 40 | 10 | Có sẵn |
| `potato` / Khoai tây | Common | Một vụ | 20 s | 4 | 55 | 20 | Mua ô thứ ba |
| `tomato` / Cà chua | Common | Một vụ | 20 s | 5 | 60 | 30 | Quầy tier 2 |
| `corn` / Bắp | Uncommon | Một vụ | 45 s | 6 | 90 | 60 | Quầy tier 3 |
| `strawberry` / Dâu | Uncommon | Một vụ | 45 s | 6 | 110 | 90 | Đã bán 5 apple |
| `wheat` / Lúa mì | Uncommon | Một vụ | 30 s | 6 | 50 | 30 | Hoàn tất `tut.restaurant` |
| `watermelon` / Dưa hấu | Rare | Một vụ | 90 s | 6 | 220 | 160 | Tier 4 và giao 1 đơn Export |
| `pumpkin` / Bí đỏ | Rare | Một vụ | 120 s | 6 | 300 | 220 | Tier 4 và carrot mastery 10 |
| `apple` / Táo | Rare | Lâu năm | 120 s | 6 | 160 | 300 | Nhận `tut.apple_gift`; đường thay thế: tier 2 |
| `pineapple` / Dứa | Epic | Một vụ | 240 s | 8 | 650 | 800 | Tier 5 và mở tuyến 2 |
| `grape` / Nho | Epic | Lâu năm | 300 s | 8 | 900 | 3.500 | Tier 5 và Agriculture Yield cấp 3 |
| `mango` / Xoài | Epic | Lâu năm | 360 s | 10 | 1.200 | 6.000 | Tier 6 và mở tuyến 3 |
| `dragon_fruit` / Thanh long | Legendary | Lâu năm | 600 s | 12 | 3.500 | 20.000 | Tier 6 và Farm Rank 5 |
| `star_fruit` / Khế sao | Legendary | Lâu năm | 900 s | 12 | 5.500 | 45.000 | Tier 6 và 5 chuyến thường tuyến 3 |
| `moon_melon` / Dưa trăng | Mythic | Một vụ | 1.200 s | 16 | 18.000 | 60.000 | Tier 6, một giống mastery 50 và mở tuyến 3 |
| `sunflower_king` / Hướng dương vua | Mythic | Một vụ | 1.800 s | 20 | 32.000 | 120.000 | Tier 7 và mở tuyến 4; P11 |
| `galaxy_fruit` / Quả thiên hà | Secret | Lâu năm | 3.600 s | 24 | 100.000 | 1.000.000 | Tier 9 và mở tuyến 8; P11 |

- P04 triển khai carrot và apple; khai báo wheat trong catalog nhưng giữ khóa. P07 mở wheat khi nhiệm vụ nhà hàng đã hoạt động, đồng thời bổ sung nguyên liệu của các máy đã mở.
- Mốc 15 giống của P09 gồm tất cả hàng từ carrot đến moon_melon. Hai giống cuối thuộc P11, không tự thêm giống để đủ số.
- Giá hạt là chi phí cả chu kỳ, độc lập với field level. Nâng ruộng tăng lô thu hoạch; đây là lợi ích progression có chủ ý.
- Mỗi ruộng giữ một `cropId`; không trồng 49 loại ứng với 49 sprite. Sprite chỉ minh họa mật độ.
- Đổi giống khi đang Growing phải xác nhận hủy vụ. Không hoàn hạt đã dùng và không nhận sản lượng của vụ bị hủy.
- Đổi giống cây lâu năm cũng hủy cây cũ. UI hiện rõ mất cây giống; di chuyển nguyên công trình không làm mất cây.
- Thu cây lâu năm tạo `cycleId` mới, Lucky mới và XP mới đúng một lần. Không roll lặp khi còn quả cũ chưa chuyển hết.
- Mỗi giống có 5 sprite state: seed, sprout, growing, mature, ready. Màu xanh/vàng không thay cho nhãn Ready trên mobile.
- Hiện ROI trong bảng giống bằng giá cơ bản, chưa tính may mắn: `netPerCycle = yield × basePrice − seedCost`. Với cây lâu năm, trình bày phí trồng một lần riêng.
- Không khẳng định giống mới luôn tốt hơn mọi mặt. Cây ngắn ngày linh hoạt và tạo nhiều lượt mastery; cây lâu năm ít thao tác; cây giá trị cao giảm sức ép lên quầy.

### 5.4. Seed Shop, hàng cơ bản và hàng xoay vòng

| Phần của shop | Nội dung | Giá / hạn mức | Khi reload |
|---|---|---|---|
| Danh mục chuẩn | Tất cả giống đã mở | Giá bảng; luôn mua được | Không đổi |
| Ưu đãi 5 phút | 3 giống khác nhau trong nhóm đã mở | Giảm 10% theo từng giống được chọn mỗi kỳ. Common 10 gói, Uncommon 5, Rare 3, Epic 2, Legendary 1, Mythic 1, Secret 1 | Cùng kỳ giữ cùng hàng và lượng đã mua |
| Vật tư | Feed, phân cơ bản, hạt Mega | Giá cố định | Không tự refill quà |
| Quà hướng dẫn | Gói apple chưa nhận nếu đã đủ điều kiện | Miễn phí một lần | Chung `grantId` với xe Mystery |
| Giống chưa mở | Thẻ xem trước | Nút dẫn tới điều kiện còn thiếu | Không cho mua nhầm |

- `shopPeriodId = floor(realUtcMs / 300000)`; seed danh mục phụ thuộc save seed, period ID và shop ID.
- Tiền trong ví, số lần mở bảng và thời điểm click không được tham gia seed của danh mục.
- Chỉ làm mới khi đổi kỳ. Theo dõi lượng ưu đãi đã mua theo `saveId + shopPeriodId + cropId`. Mỗi giống Legendary đã mở có thể được chọn, không bảo đảm xuất hiện. Mua hết một giống không ảnh hưởng giống khác. Reload hoặc nhập lại cùng save trong kỳ không phục hồi lượt đã mua.
- Khi người chơi lùi đồng hồ, không phục hồi stock của một period đã đi qua; dùng mốc period lớn nhất đã xử lý.
- Nếu ít hơn 3 giống đã mở, điền bằng vật tư có ích, không tạo ba thẻ cùng một món.
- `Mua 1 / 5 / 10 / Tối đa` kiểm tiền, tồn ưu đãi và chỗ trống trước khi commit. Số lượng cố định phải đủ toàn bộ, Tối đa chỉ tính phần còn mua được theo giá đang xem. Hết ưu đãi vẫn mua được ở danh mục chuẩn theo giá gốc nếu người chơi chủ động chọn. Không tự bù phần thiếu bằng giá gốc.
- Hạt, kit và vật tư lưu trong kho vật tư riêng; không chiếm 400 chỗ hàng nông sản. Mọi loại có stack `bigint`, không tạo object từng hạt.
- Hạt Secret do Lucky có thể đến trước điều kiện trồng. Giữ trong sưu tập hạt, ghi rõ điều kiện còn thiếu; không tự mở toàn bộ endgame.
- Lối cứu trợ: chỉ cấp một quyền gieo carrot khi không có tiền mua hạt, không có hạt dùng được, không có sản phẩm bán được và không có nguồn sản xuất sắp cho hàng. Không cấp nếu còn tiền trong kệ chờ bán, hàng thường ở pending hoặc máy đang chạy.
- Cứu trợ không hoàn thành nhiệm vụ, không tăng doanh thu trọn đời và không cho bán hạt lấy tiền. Quyền chỉ được dùng vào một ruộng trống đã có.

### 5.5. Chín tier cửa hàng và điều kiện chuyển tier

| Tier / ID | Ngoại hình | Sức chứa cơ bản | Nhịp bán cơ bản | Chi phí lên tier này | Điều kiện bổ sung |
|---|---|---:|---:|---:|---|
| 1 / `wood_crate` | Thùng gỗ | 10 | 1 món/5 s | 0 | Farm mới |
| 2 / `wood_table` | Bàn gỗ | 30 | 1 món/4 s | 200 | Đã bán 8 món, tier trước |
| 3 / `roof_stall` | Quầy mái che | 100 | 1 món/3 s | 800 | Đã bán 20 món, tier trước |
| 4 / `fruit_shop` | Tiệm trái cây | 300 | 1 món/2 s | 8.000 | Đã bán 80 món, tier trước |
| 5 / `grocery_store` | Grocery Store | 1.000 | 1 món/s | 120.000 | 3 chuyến Export, tier trước |
| 6 / `mini_market` | Mini Market | 3.000 | 3 món/s | 2.500.000 | Mở tuyến 3, tier trước |
| 7 / `supermarket` | Supermarket | 10.000 | 10 món/s | 50.000.000 | Mở tuyến 4, tier trước; P11 |
| 8 / `hypermarket` | Hypermarket | 50.000 | 50 món/s | 2.000.000.000 | Mở tuyến 6, tier trước; P11 |
| 9 / `mega_market` | Mega Market | 250.000 | 250 món/s | 1.000.000.000.000 | Mở tuyến 8, tier trước; P11 |

- Điều kiện `đã bán N món` dùng tổng số món thanh toán thành công, không phải tổng tiền và không tính di chuyển hàng lên kệ.
- Tier 4 không cần trước đó đã bán 3 SKU; yêu cầu 3 SKU thuộc mở Export. Tách hai điều kiện để tránh vòng phụ thuộc.
- Upgrade giữ nguyên shelf, policy, store levels và chân công trình. Không hủy khách đang minh họa mua hàng.
- Sức chứa tăng áp dụng ngay. Tốc độ mới áp dụng từ mốc upgrade, không bán bù cho khoảng trước đó.
- Không bán tiền hàng theo tier nhân đôi lần nữa. Tier chỉ tạo base capacity và base throughput, giá từng SKU do pipeline giá quyết định.
- Nút preview luôn cho thấy `capacity trước → sau`, `throughput trước → sau`, tiền còn lại và điều kiện thiếu.
- Hình nhiều tầng không tăng vùng va chạm. Mái che có thể mờ khi che người chơi.
- Store Level vẫn mua được sau tier 9. Không đặt thông báo “đã hoàn thành game” khi mua Mega Market.

### 5.6. Kho chung, kho vật tư và kho bổ sung

| Kho / nguồn sức chứa | Giá trị | Mục đích |
|---|---|---|
| Kho chung level 0 | 400 món | Nông sản, sản phẩm và nguyên liệu đã giữ |
| Nâng kho chung từ level `n` | `ceil(500 × (5/2)^n)` tiền | Level 0 → 1 giá 500 |
| Sức chứa kho chung level `n` | `400 × 2^n` | Không chiếm thêm đất |
| Nhà kho phụ level 1 | Xây 5.000 tiền, chiếm 1 ô | Thêm 50% sức chứa kho chung hiện tại |
| Nhà kho phụ level `l` | Hệ số thêm `0,5 × 2^(l−1)` | Giá lên level `l+1`: `ceil(2500 × (5/2)^(l−1))` |
| Kho vật tư | Stack vật tư, không cap theo món | Hạt, feed, kit, phân; không chứa nông sản |
| Kệ cửa hàng | Theo tier và Store Capacity | Chỉ hàng đã bày; không tính vào kho chung |
| Kho hợp đồng | Đúng quota còn thiếu | Chỉ hàng của đơn đó; không tính vào kho chung |
| Pending máy/ruộng | Tối đa một lô đang bị nghẽn mỗi nguồn | Không được bắt đầu lô kế khi chưa chuyển hết |
| Chờ nhận hoàn trả | Hoàn hàng do hủy/reset công trình | Không cho bán tự động; nhận lại khi có chỗ |
| Archive bảo vệ | Không giới hạn theo 400 chỗ kho thường | Chỉ sample tự bảo vệ; gộp theo economic key |

- Tổng cap kho = kho chung × (1 + tổng hệ số nhà kho phụ), làm tròn xuống sau cùng. Các kho phụ không nhân lẫn nhau.
- Hàng đã reserve cho máy vẫn nằm vật lý trong kho và chiếm chỗ. Không tạo bản sao để “giữ nguyên liệu”.
- `usedStorage = freeInventory + reservedInventory + explicitlyLockedOrdinary`; mỗi phần là một partition rời nhau, không cộng hai lần reserved hoặc locked.
- Tháo kho phụ phải kiểm tra cap sau tháo. Nếu hàng vượt cap mới, từ chối và hiện cần giải phóng bao nhiêu; không xóa hàng.
- Sample hiếm tự bảo vệ đi thẳng vào `collection.protected`, không chiếm 400 chỗ kho thường. Đây là archive sưu tập, không là nguồn máy/kệ/order tự động.
- Hàng thường mà người chơi tự khóa khi đang trong kho vẫn nằm ở kho và chiếm cap. Không cho chuyển bulk thường vào archive để làm kho vô hạn.
- Bỏ bảo vệ sample rồi chuyển về kho phải kiểm tra cap; thiếu chỗ thì giữ ở archive với trạng thái cũ. Có thể bán trực tiếp từ panel Collection bằng xác nhận riêng.
- Mẫu đã chuyển vào Showcase dùng một slot trưng bày. Không thể đồng thời nằm ở kho chung và Showcase.
- Không giới hạn số lượng sản xuất bằng số sprite. Mỗi SKU có một dòng và `bigint` quantity.
- Cảnh báo vàng khi dùng 80%, đỏ khi 100%. Hiện ETA đầy chỉ khi net input đang dương và estimator có dữ liệu đủ.
- Khi output của một mẻ lớn hơn toàn bộ cap, preview phải nói rõ. Người chơi được nâng kho, tăng phân bổ xuất hoặc giảm batch multiplier trước khi chạy.
- “Hủy đơn” được hoàn vào pending return để không mất hàng, nhưng không dùng luồng này làm kho tự động vô hạn.

### 5.7. Vật nuôi: sáu loài và một biến thể hiếm

| ID | Sản phẩm | Giá sản phẩm | Chu kỳ | Sản lượng pen level 1 | Feed/mẻ | Giá xây chuồng | Mở khóa |
|---|---|---:|---:|---:|---:|---:|---|
| `chicken` | `egg` | 65 | 45 s | 2 | 1 basic | 1.500 hoặc kit tutorial | `tut.restaurant` |
| `cow` | `milk` | 250 | 90 s | 3 | 3 basic | 12.000 | Tier 4 và 1 Export |
| `bee` | `honey` | 420 | 120 s | 2 | 1 flower | 25.000 | Tier 5 và 3 Export |
| `sheep` | `wool` | 900 | 180 s | 3 | 4 basic | 80.000 | Tier 7; P11 |
| `duck` | `duck_egg` | 280 | 60 s | 3 | 2 basic | 60.000 | Tier 7; P11 |
| `goat` | `goat_milk` | 700 | 90 s | 4 | 3 basic | 120.000 | Tier 7 và tuyến 4; P11 |
| `golden_hen` | `egg` | 65 | 45 s | 4 | 2 basic | Đổi biến thể 2.000.000 | Đã bán 10.000 egg và tuyến 5; P11 |

- Golden Hen là biến thể của gà, không phải loài thứ bảy hoặc SKU trứng mới. Có ngoại hình vàng, tăng throughput và chi phí feed cùng tỷ lệ.
- `feed_basic` giá 5 tiền/đơn vị; `feed_flower` giá 10. Luôn mua được ở Animal Shop sau khi loài tương ứng đã mở.
- Feed không bán ngược cho shop, không lên kệ, không tính 3 SKU mở Export và không tham gia mutation.
- Một lần feed trừ ở đầu chu kỳ, snapshot lượng feed và output. Hủy sản xuất không hoàn feed của chu kỳ đã chạy.
- Đói chỉ dừng chu kỳ mới. Vật nuôi không chết, mất level hoặc mất biến thể khi offline.
- Chuồng level cao dùng nhiều “mẻ chăn nuôi” song song; feed × batch count và output × batch count cùng nhau.
- Nếu chỉ đủ feed cho một phần công suất, chạy đúng số mẻ đủ nguyên liệu khi policy `allowPartialBatch` bật. UI ghi `2/5 mẻ`.
- Kit tutorial tạo chuồng gà level 1 trên một ô trống thuộc farm, không tự mua đất. Nếu chưa có ô, giữ kit trong vật tư và dẫn người chơi tới mua ô.
- Vật nuôi có tối đa 3 sprite minh họa trên chuồng gần camera; 1 sprite khi xa. Số lượng minh họa không phải số mẻ.
- `goat_milk` không tự thay `milk` trong cheese/ice cream. `duck_egg` không tự thay `egg` khi đơn yêu cầu chính xác.
- Đổi gà thường thành Golden Hen giữ pen ID, level và vị trí. Hoàn tất chu kỳ hiện có rồi đổi ở biên chu kỳ, tránh nâng output giữa mẻ.

### 5.8. Sáu máy và công thức 1.0

| Máy / recipe ID | Đầu vào một mẻ | Đầu ra một mẻ | Giá bán đầu ra | Thời gian/mẻ | Giá máy | Điều kiện |
|---|---|---|---:|---:|---:|---|
| `juicer` / `apple_juice` | 3 apple | 1 apple_juice | 600 | 30 s | 1.200 | Đã nhận gói apple và hoàn `tut.restaurant` |
| `bakery` / `bread` | 2 wheat | 1 bread | 140 | 45 s | 5.000 | Tier 4 và đã thu wheat |
| `cheese_maker` / `cheese` | 2 milk | 1 cheese | 700 | 60 s | 15.000 | Có chuồng cow, tier 4 |
| `jam_pot` / `strawberry_jam` | 3 strawberry | 1 strawberry_jam | 480 | 60 s | 75.000 | Tier 7; P11 |
| `ice_cream_maker` / `ice_cream` | 1 milk + 1 apple | 1 ice_cream | 650 | 90 s | 250.000 | Tier 7 và tuyến 4; P11 |
| `pizza_oven` / `pizza` | 1 bread + 1 cheese + 1 tomato | 1 pizza | 1.400 | 90 s | 1.000.000 | Tier 8 và tuyến 5; P11 |

- Trong công thức kem 1.0, “một trái cây” của GDD được chốt thành apple. Không tự cho mọi quả thế chỗ với cùng giá đầu ra.
- Cấu trúc recipe hỗ trợ thêm flavor về sau; muốn thêm phải khai báo recipe ID, whitelist input, giá đầu ra và migration rõ ràng.
- Sản phẩm chế biến không kế thừa size/mutation của input. Tự động chỉ lấy hàng thường; muốn dùng mẫu quý phải mở khóa và xác nhận đúng món trước.
- Bản 1.0 không roll mutation/Lucky trên thành phẩm, không tặng thêm mastery crop khi ép hoặc bán.
- Công thức có đồ thị không vòng: wheat → bread; milk → cheese; bread + cheese + tomato → pizza. Validator phải phát hiện cycle nếu thêm recipe về sau.
- Giá thành phẩm cao hơn tổng giá nguyên liệu thường trong bảng, nhưng không chắc cao hơn giá nguyên liệu đang có nhu cầu ×5. UI so sánh cơ hội bán tại thời điểm xem.
- Máy level 1 chạy 1 mẻ. Các level cao tăng batch count, không làm mỗi mẻ tiêu đầu vào ít đi nếu chưa có research khai báo tiết kiệm.
- Máy nhận output vào `pendingOutput`, rồi router chuyển tới kho, kệ hoặc đơn. Chỉ bắt đầu batch mới sau khi pending cũ đã ra hết.
- Recipe, batch count, input consumed và thời điểm hoàn tất được snapshot khi start. Nâng level giữa mẻ chỉ tác động mẻ sau.
- Nút `Dừng sau mẻ` không hủy đầu ra đang chạy. Nút đổi recipe đặt `nextRecipeId`, áp dụng khi mẻ hiện tại và pending output đã xong.

### 5.9. Bảy bậc tự động hóa và máy kéo chủ động

| Thứ tự / ID | Giá | Điều kiện mua | Hành động tự động | Cấu hình bắt buộc |
|---|---:|---|---|---|
| 1 `sprinkler` | 100 | Đã mua ô thứ ba | Tưới một lần khi chu kỳ bắt đầu | Bật/tắt toàn farm; không cần vật phẩm nước |
| 2 `auto_planter` | 400 | Có Sprinkler, thu 12 chu kỳ | Gieo giống đã chọn sau khi ruộng trống | Hạt tồn; tự mua phải opt-in và có ngân sách |
| 3 `harvester` | 1.500 | Có Planter, thu 30 chu kỳ | Thu ruộng Ready qua cùng lệnh Harvest | Bộ lọc giống; dừng nếu output chưa chuyển được |
| 4 `auto_stocker` | 2.500 | Có Harvester, đã bán 3 SKU | Đưa hàng không bị giữ lên kệ | Ưu tiên SKU, giữ tối thiểu, ngưỡng tiếp hàng |
| 5 `auto_feeder` | 8.000 | Có Stocker và ít nhất 1 chuồng | Cấp feed cho chu kỳ mới | Tồn feed; tự mua có ngân sách riêng |
| 6 `drone` | 150.000 | Có Feeder, mở tuyến 3 | Áp bộ lọc thu gom nhiều khu | Không lấy protected/locked/showcase |
| 7 `farm_manager` | 2.000.000 | Có Drone, mở tuyến 4 | Áp preset gieo, dự trữ và phân bổ | Preview diff, chọn phạm vi, xác nhận một lần |
| Chủ động `tractor` | 1.800 | Tier 3, mua ít nhất 4 ô | Thu tất cả ruộng Ready được chọn bằng một lệnh | Tôn trọng `cycleId`; không tự bán |

- Tool mua một lần cho farm; không phải mua lại 36 Sprinkler hoặc 36 Harvester.
- Sprinkler thực hiện đúng phần tăng trưởng của một lần tưới tay; không cộng thêm nếu người chơi đã tưới chu kỳ đó.
- Planter, Harvester và Stocker là ba chức năng khác nhau. Có Harvester không đồng nghĩa hạt hoặc kệ tự đầy.
- Machine repeat là chức năng của máy sau khi chọn recipe; Auto Feeder chỉ quản lý chuồng, không khóa khả năng tự chạy máy.
- Mặc định `autoBuySeeds=false`, `autoBuyFeed=false`. Sau khi bật, UI yêu cầu trần chi theo giờ thực và số tiền tối thiểu giữ lại.
- Preset gợi ý cho một ruộng cà rốt: tối đa 3.000 tiền/h cho hạt, 500 tiền/h cho feed, giữ lại 300 tiền. Cà rốt không tưới dùng 240 gói/h ×10 =2.400 tiền/h; 3.000 tạo khoảng đệm cho Sprinkler. Khi đổi số ruộng/giống, UI tính nhu cầu hạt/giờ theo config ×1,25 và đưa ra hạn mức đề xuất mới để người chơi xác nhận; không tự tăng quyền chi tiêu. Người chơi có thể nhập mức khác hoặc chủ động dùng ngân sách thấp để giảm hoạt động.
- Trần chi kiểm tra theo fixed UTC hour ID và lưu số tiền đã dùng; lùi đồng hồ không hoàn ngân sách giờ cũ.
- Nếu một giao dịch vượt trần, không mua một phần ngầm. Có thể giảm số batch tự chạy để dùng tồn còn lại.
- Drone không tăng xác suất rare, không nâng công suất ngoài số liệu đã ghi và không mở thêm đất.
- Farm Manager không được tự đổi hợp đồng đang Active, mua upgrade, bán mẫu quý hoặc thay chính sách khi chưa xác nhận.
- Auto Dispatch thuộc Export, mở sau 3 chuyến; không bắt mua Farm Manager hay nghiên cứu mới được tự giao.
- Hết tiền/hạt/feed là trạng thái có lý do rõ, không phải lỗi cần reset game. Bộ quản lý chỉ gợi ý một hành động sửa ưu tiên.

### 5.10. Bộ vật tư và phần thưởng có thể cấp

| ID | Giá mua chuẩn | Công dụng | Nguồn miễn phí |
|---|---:|---|---|
| `mega_seed` | 200 | Gieo một vụ Mega | `tut.mega_sow`, một lần |
| `fertilizer_basic` | 100 | +200 bps mutation của một vụ Mega, tối đa 5 lần/vụ | Daily tùy chọn |
| `feed_basic` | 5 | Feed gà, bò, cừu, vịt, dê | 20 đơn vị từ đơn nhà hàng đầu |
| `feed_flower` | 10 | Feed ong | Không cần quà để mua |
| `chicken_pen_kit` | Không bán | Đặt một chuồng gà level 1 | `tut.restaurant`, một lần |
| `rush_ticket` | Không bán trong 1.0 | Gọi một Shopping Rush khi có hàng | Lượt hướng dẫn và daily cụ thể |
| `cosmetic_token` | Không dùng trong 1.0 | Không tạo tiền tệ thứ ba | Dùng unlock cosmetic trực tiếp |

- Vật tư không tự hết hạn; vé Rush chưa dùng được giữ khi đóng tab.
- Quà đã cấp gắn `grantId`; bấm nhận lại, đổi sang shop hoặc replay không cấp thêm.
- Reward bằng kit giữ lựa chọn bố cục. Nếu inventory vật tư đang hiển thị bộ lọc khác, toast phải có nút “Đặt công trình”.
- Quà tiền, refund và cứu trợ không tăng Farm Rank. Bán sản phẩm được cấp trực tiếp cũng không cần tạo một định nghĩa doanh thu khác: giao dịch bán vẫn là doanh thu, nhưng nguồn quà được giữ trong ledger để đo cân bằng.
- Không thưởng hạt/recipe không có trong build phase hiện tại. Reward pool lọc theo `enabled` rồi theo unlock.

<a id="mfm-6"></a>

## 6. Đặc tả gameplay từ lệnh người chơi đến kết quả kinh tế

### 6.1. Một chu kỳ ruộng và thời điểm chốt thông số

| State | Điều kiện vào | Người chơi thấy | Lệnh hợp lệ | Điều kiện ra |
|---|---|---|---|---|
| `Empty` | Ruộng mới hoặc vụ một lần đã thu hết | Đất trống, nút Gieo | Plant, chọn giống, di chuyển | Có hạt hoặc đủ tiền và Plant thành công |
| `Growing` | Plant commit | Cây non, thanh tiến độ, còn bao lâu | Water, di chuyển, hủy có xác nhận | Đủ work đã snapshot |
| `Ready` | Tiến độ đủ | Cây chín, icon thu | Harvest, di chuyển | Một lần Harvest commit đúng cycleId |
| `OutputBlocked` | Thu nhưng lô chưa chuyển hết | Bao hàng, lý do thiếu chỗ | Chuyển phần còn lại, mở kho | Pending của vụ về 0 |
| `WaitingSeed` | Planter bật nhưng thiếu hạt/ngân sách | Hạt thiếu, nút mua | Mua hạt, đổi policy, gieo tay | Có đầu vào |

1. `Plant` xác thực ô, giống đã mở, trạng thái, số hạt, phí, seed budget và revision. Hạt trừ đúng một lần khi lệnh thành công.
2. Lúc Plant, snapshot `cropId`, level, baseYield, requiredWork, bộ nhân yield và nguồn hạt. Upgrade sau đó chỉ tác động chu kỳ kế tiếp.
3. Lệnh `WaterField` tưới tay thêm một lượng work bằng 10% requiredWork, tối đa một lần mỗi cycle. Không thu phí nước và không đổi quantity.
4. Sprinkler gọi cùng quy tắc tưới ở đầu cycle. Nếu người chơi đã tưới thì không thêm lần thứ hai.
5. Modifier thời tiết thay đổi tốc độ work trong đoạn thời gian nó có hiệu lực; không thay lại requiredWork của cây đang lớn.
6. Mưa mặc định tăng tốc ruộng 20% trong khoảng mưa. Hiệu suất offline áp một lần trước khi tốc độ làm việc được đưa vào dây chuyền chung.
7. Khi đủ work, ghi `weatherAtMaturity` và trạng thái Ready. Cây không chết và không sinh thêm sản lượng nếu người chơi để chín lâu.
8. Lucky/size/mutation roll một lần khi thu hợp lệ, dùng cycle ID và weather đã chốt lúc chín. Chờ đến một thời tiết khác rồi mới bấm thu không đổi cơ hội của vụ cũ.
9. Nếu kho không đủ, tạo một lô pending gắn cycle ID. Chuyển được bao nhiêu thì chuyển, nhưng không có cycle kế tiếp trước khi pending cũ đã ra hết.
10. Thu bằng tay, Harvester, Tractor, Drone và offline đều gọi cùng handler. Mỗi nguồn chỉ khác cách chọn mục tiêu, không có bảng thưởng riêng.
11. Ruộng một vụ trở về Empty khi lô được giải phóng hết. Planter kiểm tra policy rồi gieo tiếp; chưa có Planter thì chờ người chơi.
12. Cây lâu năm bắt đầu đợt quả kế khi output cũ đã ra hết, không cần Planter; vẫn cần thao tác thu hoặc Harvester.
13. Hủy Growing không cấp XP hoặc roll Lucky. Hủy Ready trước thu cũng không tạo thưởng. UI phải nêu số hạt sẽ mất.
14. Di chuyển ruộng giữ entity ID, cycle ID, progress, snapshot và pending. Không “nhổ lên trồng lại” để reset thời gian.
15. `Harvest` trùng cycle ID trả `ALREADY_APPLIED` hoặc kết quả đã ghi, không lấy RNG lần nữa.
16. Mức tốc độ tổng không làm requiredWork hoặc duration thành số âm; nếu dùng duration quy đổi UI, hiển thị tối thiểu 1 ms và vẫn bảo toàn lượng work.

### 6.2. Lucky Harvest: một nhánh và tối đa một mẫu mỗi vụ

| Nhánh | Weight bps | Hành động bổ sung | Không được làm |
|---|---:|---|---|
| `normal` | 6.990 | Giữ sản lượng cơ bản | Không nghĩa là cấm size/mutation |
| `extra_harvest` | 1.500 | Thêm `max(1, floor(baseYield/4))` hàng thường | Không tạo thêm lượt sample |
| `double_money_crop` | 800 | Gắn cờ Double Money vào 1 mẫu | Không nhân đôi cả lô hoặc RP |
| `lucky_seed` | 400 | Thêm 1 gói hạt của pool đã mở | Không thay sản lượng thành hạt |
| `golden_crop` | 200 | Ép mutation của mẫu thành Golden | Không tạo mẫu Golden thứ hai |
| `giant_crop` | 100 | Ép size của mẫu thành Giant | Không cộng size Giant lên size đã roll |
| `secret_seed` | 10 | Thêm 1 gói Galaxy seed sưu tập | Không tự bỏ điều kiện trồng Galaxy |
| **Tổng** | **10.000** | | |

**Trình tự tạo lô**

1. Tính `baseYield` từ snapshot chu kỳ. Trong gameplay bình thường luôn ít nhất một món.
2. Chọn đúng một Lucky outcome. Nếu còn quyền `tut.lucky_sample`, thay outcome bằng Golden và tiêu quyền trong cùng giao dịch nhận sample.
3. Tính Extra nếu outcome tương ứng. Extra luôn vào hàng thường, không nằm trong pool sample mới.
4. Xét một candidate từ một đơn vị của baseYield. Roll size, mutation và weight theo luồng RNG của cycle.
5. Golden outcome ghi đè mutation thành Golden; Giant outcome ghi đè size thành Giant; Double Money bật flag cho candidate đó.
6. Nếu candidate là Normal, không mutation và không Double Money, cộng lại vào bulk bình thường, không tạo item object riêng. Kỷ lục Normal chỉ ghi metadata lịch sử; không tự tách mất một carrot trong những vụ đầu.
7. Nếu candidate đặc biệt, tách đúng 1 đơn vị khỏi bulk và đưa vào stack/sample tương ứng. Tổng bulk + sample bằng baseYield + Extra.
8. Hạt Lucky thêm vào kho vật tư, không trừ thêm một đơn vị nông sản. Seed reward có nguồn cycle ID để chống nhận lại.
9. Mastery chỉ nhận một event harvest của cycle, lấy quantity thực tạo; không cộng XP riêng vì có sample hoặc seed.
10. UI chỉ phát cảnh lớn khi sample là kỷ lục mới hoặc lần đầu của một ô Collection; các lần thường gộp toast nhỏ.

- Tổng xác suất Giant thực tế không bằng 1% của nhánh bảo đảm. Những nhánh khác vẫn có thể roll size Giant trở lên.
- Không cộng hai con số 1% và 1,8% để quảng cáo “2,8% chính xác”; còn nhánh bảo đảm, override và các size cao hơn cần tính theo cây xác suất đầy đủ.
- Quyền Golden tutorial có khi đã mua ô thứ ba. Lần thu carrot hợp lệ tiếp theo dùng quyền đó; không gắn cứng “lần thu thứ ba” trên farm có nhiều ruộng.
- Quyền này đã dùng thì không quay lại sau import cùng revision, hủy mẫu, bán mẫu hoặc tắt hướng dẫn.
- Sample Double Money bán một lần và biến mất như hàng bình thường. Đưa lên kệ, lấy xuống, đổi vị trí không nhân thêm cờ.
- Double Money chỉ nhân giá bán lẻ của mẫu đó. Export, Mega feed, recipe và XP không nhân đôi.

### 6.3. Size, khối lượng và giá trị mẫu

| Size ID | Weight bps | Hệ số giá | Khoảng khối lượng so với cân cơ sở | Mặc định bảo vệ |
|---|---:|---:|---|---|
| `normal` | 7.500 | ×1 | 80–120% | Không, trừ mutation hiếm |
| `large` | 1.800 | ×2 | Trên 120–200% | Không, trừ mutation hiếm |
| `huge` | 500 | ×5 | Trên 200–500% | Không, trừ mutation hiếm |
| `giant` | 180 | ×15 | Trên 500–1.500% | Có |
| `titanic` | 19 | ×50 | Trên 1.500–5.000% | Có |
| `colossal` | 1 | ×250 | Trên 5.000–25.000% | Có |
| **Tổng** | **10.000** | | | |

| SKU | Cân cơ sở (gram) | SKU | Cân cơ sở (gram) |
|---|---:|---|---:|
| carrot | 100 | potato | 200 |
| tomato | 150 | corn | 300 |
| strawberry | 30 | wheat | 20 |
| watermelon | 3.000 | pumpkin | 5.000 |
| apple | 200 | pineapple | 1.500 |
| grape | 50 | mango | 400 |
| dragon_fruit | 500 | star_fruit | 150 |
| moon_melon | 10.000 | sunflower_king | 500 |
| galaxy_fruit | 1.000 | | |

- Mỗi khoảng được đổi thành đầu mút gram nguyên, dưới dùng ceil và trên dùng floor; interval sau bắt đầu lớn hơn upper của interval trước ít nhất 1 gram.
- Roll gram cơ sở trong khoảng crop × size trước khi áp nghiên cứu, rồi nhân modifier Weight bằng BigInt và floor một lần. Khoảng RNG cơ sở lớn nhất hiện tại là 2.500.000 g, nằm trong miền drawBelow uint32; nghiên cứu không làm cận RNG vượt miền đó. Weight phục vụ kỷ lục và hình ảnh; không nhân giá thêm lần nữa sau size multiplier.
- Field level tăng số lượng lô, không tự nhân trọng lượng của từng mẫu. Nghiên cứu Weight áp modifier được khai báo tại thời điểm tạo mẫu.
- Kích thước sprite giới hạn trong footprint; Giant/Titanic/Colossal khác nhau bằng bóng, icon, viền và trạng thái Collection khi đã chạm giới hạn vẽ.
- Giá sample trước các buff bán lẻ = base price × size multiplier × mutation multiplier × Double Money nếu có.
- Ví dụ Golden Giant carrot: 40 × 15 × 3 = 1.800 tiền cơ bản. Nếu có Double Money thì 3.600; nếu chỉ cân nặng gấp đôi trong cùng size, giá vẫn giữ nguyên.
- Retail pipeline nhân tất cả tỷ lệ hợp lệ của một món rồi floor đúng một lần để có `unitPrice` nguyên; tổng trả = quantity × unitPrice. Không round riêng sau từng multiplier.
- Chia hoặc gộp một lô cùng economic key giữ nguyên tổng tiền vì cùng unitPrice nguyên. Không lưu phần lẻ tiền; chỉ work, công suất dịch vụ và phân bổ hàng cần remainder.

### 6.4. Chín mutation và bảng theo thời tiết

| ID | Giá nhân | Dấu hình ảnh | Bảo vệ mặc định | Nội dung tối thiểu |
|---|---:|---|---|---|
| `golden` | ×3 | Viền vàng, đốm sáng | Có | Lucky hoặc mọi thời tiết |
| `frozen` | ×2 | Lớp băng xanh | Có | Snow/Aurora |
| `crystal` | ×5 | Tinh thể tím | Có | Rain/Thunder |
| `rainbow` | ×8 | Dải màu chậm | Có | Rainbow |
| `magma` | ×10 | Vệt đỏ nóng | Có | Meteor |
| `toxic` | ×12 | Bong bóng xanh | Có | Thunder |
| `angelic` | ×20 | Cánh và ánh trắng | Có | Harvest Festival; P11 |
| `celestial` | ×35 | Vòng sao xanh | Có | Aurora/Galaxy Storm; P11 |
| `galaxy` | ×60 | Vòng thiên hà | Có | Galaxy Storm; P11 |

| Profile khi chín | Trọng số mutation khác None | None bps | Tổng bps | Điều kiện profile được dùng |
|---|---|---:|---:|---|
| `clear` | Golden 100 | 9.900 | 10.000 | Mặc định |
| `rain` | Golden 100; Crystal 50 | 9.850 | 10.000 | Mưa |
| `snow` | Golden 100; Frozen 200 | 9.700 | 10.000 | Tuyết |
| `thunder` | Golden 100; Crystal 150; Toxic 100 | 9.650 | 10.000 | Sấm |
| `rainbow` | Golden 100; Rainbow 300 | 9.600 | 10.000 | Cầu vồng |
| `meteor` | Golden 100; Magma 250 | 9.650 | 10.000 | Thiên thạch |
| `aurora` | Golden 100; Frozen 100; Celestial 200 | 9.600 | 10.000 | Cực quang; Celestial từ P11 |
| `festival` | Golden 100; Angelic 300 | 9.600 | 10.000 | Festival đang chạy; Angelic từ P11 |
| `galaxy_storm` | Golden 100; Celestial 100; Galaxy 200 | 9.600 | 10.000 | Tuyến 8 đã mở; P11 |

- Mutation trong 1.0 loại trừ nhau; một mẫu không vừa Golden vừa Rainbow. Size là trục độc lập và có thể đi cùng bất kỳ mutation nào.
- Nếu một mutation chưa `enabled` trong build, chuyển weight của nó vào None. Không chia lại cho các mutation đang mở, vì sẽ làm odds giữa phase thay đổi ngoài ý muốn.
- Khi nhiều sự kiện cùng ảnh hưởng, chọn một profile theo ưu tiên: Galaxy Storm → Festival → thời tiết hiện tại → Clear. Không cộng chồng tất cả bảng.
- Golden từ Lucky là nhánh bảo đảm và ghi đè profile roll. Đây là ngoại lệ duy nhất của mutation table cho ruộng thường.
- Weather profile không lấy từ cường độ shader hoặc preset chất lượng. Tắt mưa hình ảnh vẫn giữ mưa simulation.
- Một sample có `mutationId`, `sizeId`, `doubleMoney`, `sourceCycleId`, `weightGram` và cờ bảo vệ. Mọi đường bán/chế biến phải đọc cờ bảo vệ.
- Người chơi có thể mở bảo vệ theo mẫu hoặc cả stack bằng xác nhận cụ thể; Auto Stocker không tự làm thao tác này.
- Thu offline dùng cùng bảng profile tại thời điểm vụ chín, không áp thời tiết lúc người chơi mở lại cho mọi vụ trong đêm.
- Các tỷ lệ trên là đề xuất cân bằng mới, không diễn giải thành tỷ lệ cố định của Roblox hoặc của game khác.

### 6.5. Collection, khóa mẫu và nén dữ liệu dài hạn

| Loại dữ liệu | Giữ gì | Cách dùng |
|---|---|---|
| Index theo crop × size × mutation | Seen, firstSeen, số lượng thu trọn đời, best weight | Bộ sưu tập, thành tích |
| Mẫu kỷ lục | Exact ID, exact weight, nguồn, modifiers | So kỷ lục, trưng bày |
| Stack cùng giá trị | SKU, size, mutation, Double Money, protection, quantity | Lưu nhiều mẫu không tạo hàng triệu object |
| Mẫu người chơi pin/đặt tên | Exact ID và thông tin gốc | Không tự gộp mất tên hoặc khóa |
| Lịch sử nổi bật | 100 lần phá kỷ lục gần nhất | Các lần cũ gộp vào số liệu tổng |

- Stack chỉ gộp khi economic key và protection giống nhau. Không gộp Double Money với mẫu thường.
- Vì weight không tham gia giá, sample không phải kỷ lục có thể gộp quantity mà không làm mất tiền bán. Giữ min/max weight và một representative cho UI.
- Nếu user chọn tách một mẫu từ stack, chỉ cấp representative weight có sẵn hoặc metadata được bảo toàn; không roll một weight mới để săn kỷ lục.
- Những mẫu user pin/showcase giữ metadata chính xác. Tối đa 256 mẫu có tên/exact detail trong 1.0 để bảng dễ dùng; đạt ngưỡng thì phải bỏ pin một mẫu trước khi pin thêm, không tự bỏ mẫu cũ. Số lượng protected stack và index kỷ lục không bị giới hạn bởi 256.
- Chuyển vào Showcase đổi vị trí sở hữu của cùng item, không clone. Tháo trưng bày cần chỗ hoặc trả vào pending return.
- Mỗi lần “Bán mẫu” hiện ảnh, SKU, size, mutation, weight, giá và trạng thái kỷ lục. Bán mẫu đã trưng bày cần tháo khỏi Showcase trước.
- Nút “Bán tất cả thường” chỉ chọn bulk Normal/None/unlocked; tên nút không được bao gồm một Huge/Golden đã mở khóa mà người chơi chưa thấy.
- Bộ lọc giữ `All / New / Protected / Showcase / Records`, tìm theo tên crop và sắp theo giá hoặc weight.
- Sưu tập được ghi nhận từ event nhận hàng, không từ event bán. Bán mẫu không xóa dấu đã sưu tập hoặc best historical record.
- Trophy giữ lịch sử kỷ lục ngay cả khi vật phẩm đã bán; tooltip phải phân biệt “đã từng đạt” với “đang sở hữu”.

### 6.6. Bán lẻ, kệ và khách hàng

1. Lệnh `StockShelf` chuyển hàng thực từ kho sang kệ. Chỉ nhận quantity khả dụng, không lấy hàng locked, reserved, quest hoặc order.
2. Không có Auto Stocker: nút `Bổ sung cả lô` chọn hàng theo policy trong panel; phải preview nếu trộn nhiều SKU. Có Auto Stocker: router làm việc tại biên có hàng hoặc kệ xuống ngưỡng.
3. Tốc độ thực = min(nhu cầu khách, checkout capacity). Tiếp theo giới hạn bởi hàng có trên kệ; không cộng tiền cho công suất chưa được dùng.
4. Dùng phần dư công suất để 1 món/3 giây đúng ở mọi FPS. Khi kệ trống, không tích “lượt bán” vô hạn cho tương lai.
5. Khi có nhiều SKU, policy mặc định round-robin theo SKU để một món mới được bán và tutorial không bị nghẹt sau hàng nghìn carrot.
6. Người chơi được đổi policy sang ưu tiên nhu cầu, ưu tiên giá hoặc danh sách pin. Policy chỉ ảnh hưởng lần bán kế tiếp.
7. Khách có thể cầm giỏ nhiều món để minh họa. Tổng số giỏ và NPC không quyết định số món bán trong sổ giao dịch.
8. Transaction thanh toán trừ shelf quantity, cộng tiền, cộng recognized revenue và cập nhật sold SKU cùng nhau.
9. Sự kiện hiển thị gồm `RetailSale {sku, qty, unitPriceFactors, paidAmount}`. UI không tính lại giá từ current weather khi animation chậm.
10. Thay tier hoặc Store Level giữa giỏ không đổi giá giao dịch đã commit. Tương tác tiếp hàng vẫn dùng revision mới.
11. Khi có hai cửa sổ UI gửi tiếp hàng cùng lúc, chỉ lệnh đầu lấy lượng còn sẵn; lệnh sau nhận trạng thái kho mới.
12. Tooltip kệ hiển thị trống/ít/vừa/đầy theo 0%, 1–25%, 26–75%, trên 75%. Luôn có số chính xác khi mở panel.
13. Tiền bay thành nhiều số nhỏ chỉ là animation. Tắt hiệu ứng hoặc gộp số không được thay đổi số dư.
14. Nếu quầy không thể tiếp hàng do mọi món đều đang giữ, hiện đúng “Hàng đang giữ cho máy/đơn”, không báo chung “Không có hàng”.

**Nhu cầu thị trường**

- Mỗi kỳ 5 phút có tối đa 2 SKU nhu cầu tăng. Chọn từ nhóm đã mở và có nguồn sản xuất; luôn cho thấy một lựa chọn cơ bản.
- Hệ số một thẻ lấy từ pool: ×1,5 weight 6.000; ×2 weight 2.500; ×3 weight 1.000; ×5 weight 500; tổng 10.000.
- Mỗi SKU chỉ có một hệ số Market Demand trong kỳ. Nếu pool ít sản phẩm thì giảm số thẻ, không nhân cùng SKU hai lần.
- Snapshot danh sách khi kỳ bắt đầu; mở bảng hoặc unlock thêm crop giữa kỳ không reroll thẻ đang có.
- Giá áp tại lúc thanh toán thành công. Hàng đã đặt lên kệ trước đó có thể hưởng nhu cầu mới nếu bán trong kỳ mới.
- Export và Mega sale không lấy Market Demand. VIP offer có giá chốt riêng và nói rõ bên dưới.
- Offline tái dựng từng period đã đi qua; không áp ×5 hiện tại lên tất cả doanh thu nhiều ngày.

### 6.7. Shopping Rush và vé xe khách

| State | Duration/điều kiện | Tác dụng kinh tế | UI |
|---|---|---|---|
| `Available` | Có vé hoặc lượt tutorial chưa dùng | Chưa cộng buff | Nút Gọi xe, dự báo hàng có |
| `WaitingForStock` | Kệ và kho hợp lệ đều trống | Không tiêu lượt | “Chuẩn bị hàng trước khi gọi” |
| `Announced` | 30 giây thực | Chưa tăng tốc | Bus ETA, nút Bổ sung |
| `Running` | 60 giây thực | Nhu cầu và checkout ×10, không nhân giá | 15 lượt khách theo nhóm, combo |
| `SummaryPending` | Sau khi kết thúc | Số liệu đã chốt | Món đã bán, tiền, giây trống kệ |
| `Completed` | Đóng tổng kết | Không thưởng lần hai | Đề xuất đầu tư |

- Lượt tutorial có sau first sale; khuyến nghị dùng khi đã có tier 3 và một lượng hàng dự trữ. Người chơi có thể gọi sớm nếu muốn.
- Nếu gọi khi không có hàng, giữ vé. Nếu người chơi đã xác nhận và bán hết hàng trong 30 giây báo trước, Rush vẫn chạy; không hoàn vé vì quyết định đó.
- Chỉ một Rush trên farm. Nút gọi thêm chuyển sang Disabled với lý do còn bao lâu; không tiêu thêm vé.
- 15 khách là 15 lần biểu diễn xuống xe, dùng pool tối đa khách hiển thị của renderer. Họ không giới hạn tối đa 15 món bán.
- Combo `min(50, soldUnitsDuringRush)` là trình bày; không nhân tiền, RP hoặc giá từng món.
- Khi kệ trống, throughput chưa dùng bị bỏ, timer vẫn trôi theo giờ thực. Người chơi có động lực chuẩn bị và tiếp hàng.
- Nếu đóng tab trong Rush, buff chỉ tồn tại trong phần real time còn lại. Mô phỏng offline vẫn giảm productivity một lần; không kéo Rush thành 60 giây sản xuất hiệu dụng.
- Thông báo xe hàng Mystery không cướp camera hoặc đóng panel Rush. Quà apple vẫn nhận ở Seed Shop.
- Tổng kết đọc sale ledger trong khoảng Rush, không lấy chênh số dư ví vì khoảng đó có thể mua hạt và nâng cấp.
- Doanh thu 0 khi bán 0; không có khoản tiền thưởng “hoàn thành Rush” ẩn.

### 6.8. Mystery Truck: ba món công khai và quà apple

1. Chuyến thường xuất hiện mỗi 300 giây thực, ở lại 90 giây. Một chuyến có `visitId`, thời điểm đến/đi, ba offer ID và lượng đã mua.
2. Offer 1: một gói hạt đã mở giảm 10%, hạn 1–3 theo rarity. Offer 2: 5 fertilizer_basic hoặc 20 feed_basic, giá chuẩn giảm 10%. Offer 3: vật tư hoặc crop giống ít dùng đã mở, giá chuẩn.
3. Không bán loot box, không mua lượt roll và không giấu nội dung trong hình dấu hỏi.
4. Nếu chưa có đủ nhóm nội dung, lặp nhóm nhưng đổi SKU; khi thực sự không đủ, chỉ hiện hai món và ghi số thật.
5. Quà lần đầu nằm ngoài ba offer: 1 cây giống apple và 3 apple thường. Chung `grant.tut.apple_gift` giữa Truck và Seed Shop.
6. Ba apple được reserve mặc định cho tutorial ép nước. UI có nút “Bỏ giữ”; nếu người chơi bỏ rồi bán, không cấp lại, chỉ hướng tới vụ apple kế tiếp.
   Khi người chơi chạy recipe đầu, StartBatch chuyển đúng 3 apple từ owner `tut.juice_1` sang owner machine ID rồi consume trong cùng transaction. Không yêu cầu người chơi tự mở khóa ba apple hoặc trừ chúng hai lần. Nếu người chơi đã bỏ giữ, máy dùng free inventory bình thường.
7. Claim ở shop sau khi xe đi vẫn hợp lệ khi đã đủ điều kiện; claim ở truck sau đó chỉ hiển thị “Đã nhận”.
8. Món quà không đòi mua hàng trước, không đòi đứng chờ đủ 5 phút và không gắn vào một khoảng UTC dễ bỏ lỡ.
9. Mua khi timer vừa hết phải kiểm tra ở simulation, không theo chữ countdown chưa kịp cập nhật. Nếu expired, không trừ tiền.
10. Màu/biểu tượng phân biệt: xe này chở hàng **vào** để bán; Bus chở **khách mua**; xe Export chở hàng **ra**.
11. Hàng tới muộn khi offline không tự mua hoặc tự claim quà. Lượt chưa nhận giữ ở shop, nội dung thường theo lịch hiện tại.
12. Một lần người chơi đổi đồng hồ hoặc reload không đổi offer của visit đã chốt.

### 6.9. Mega Crop: tăng cân, chăm, nhổ và quyết định bán

**Dữ liệu cho một vụ**

- `megaCycleId`, crop skin, seed source, state, plantedAtUtc, baseGrowthWork, weightGram, growth remainder, fertilizerCount, lastWaterAtUtc, feedsBySku, harvestedSnapshot và claim state.
- Các state: `Empty → Growing → Liftable → HarvestedPendingChoice → Sold | Showcased`. `Liftable` vẫn tăng cân; không tự chuyển sang Harvested.
- Bệ ngoài 36 ô chỉ có một vụ đang lớn. Sau nhổ, khóa thao tác gieo tới khi `ResolveMega` hoàn tất bán hoặc chuyển Showcase; không tích nhiều màn lựa chọn chờ.

| Tham số | WEB_BALANCE_V2 | Ý nghĩa |
|---|---:|---|
| Giá hạt | 200 | Hạt đầu từ tutorial miễn phí |
| Cân ban đầu | 1.000 g | 1 kg |
| Work cơ bản để Liftable | 420.000 ms | 7 phút ở online 100%, chưa tưới |
| Cân tại ngưỡng cơ bản | 100.000 g | 100 kg nếu không thêm chăm/buff |
| Tăng trước ngưỡng | `99.000 g / 420.000 ms work` | Tích lũy remainder nguyên |
| Tăng sau ngưỡng | `100.000 g / 420.000 ms work` | Không đặt cap cân nặng |
| Tưới tay | +15.000 ms growth work | Cooldown 60 giây thực, không tự tưới Mega bằng Sprinkler |
| Bón phân | Tối đa 5 lần/vụ | Mỗi lần +200 bps cơ hội mutation, xem quy tắc dưới |
| Hấp thụ hàng | 200 tiền giá cơ bản → 1 kg | Trừ hàng thường thực; đổi bằng giá cơ bản, không theo thị trường |
| Giá bán Mega | 20 tiền/kg × mutation | Không nhân Market/Rush/Double Money |

- Bệ có nút Gieo, Tưới, Bón, Cho ăn, Nhổ và Xem kỷ lục tùy state. Không dùng E để tự động chọn cả sáu hành động.
- Cân tăng theo work thực đã chạy. Modifier nghiên cứu hoặc mưa tác động đoạn tăng trưởng sau khi áp dụng, không tính lại toàn bộ cân quá khứ.
- Ngưỡng Liftable kiểm tra work gốc lũy kế, có tính work từ tưới. Không cần mua phân, hiến hàng hoặc người chơi khác để đạt.
- Nút Cho ăn mở danh sách SKU thường + quantity. Preview số hàng mất, số kg thêm và cơ hội bán lẻ đã bỏ qua; phải xác nhận.
- Lượng kg thêm từ feed = floor(tổng `basePrice × qty` × 1000 / 200) gram, giữ remainder theo vụ. Không dùng mutation value làm đầu vào để né bảo vệ.
- Giá trị bán tăng do feed chỉ bằng 10% giá cơ bản đã hiến trước mutation; feed chủ yếu phục vụ phá kỷ lục, không phải vòng kiếm tiền chắc lời.
- Chỉ lấy free inventory. Không lấy đồ trên kệ, reserved cho máy, quest/order, protected hoặc Showcase.
- Fertilizer chuyển tối đa 1.000 bps từ None sang các mutation đang đủ điều kiện, phân bổ tỷ lệ theo weights của profile tại lúc nhổ; làm tròn bằng largest remainder và ID ổn định.
- Nếu profile chưa có mutation nào enabled, fertilizer vẫn giữ trong vụ đến lúc có profile hợp lệ; UI không cho tiêu thêm khi đã đủ 5 lần.
- Mutation được roll đúng một lần trong lệnh `HarvestMega`; dùng current eligible profile và fertilizer. Snapshot trước animation, không roll lại khi mở lại màn lựa chọn.
- Weight, giá và mutation ở `HarvestedPendingChoice` không tiếp tục tăng. Chỉ sau khi đã chọn Bán hoặc Trưng bày thành công thì bệ trở về Empty và có thể gieo vụ mới.
- “Bán” trả `floor(weightGram × 20 × mutationBps / (1000 × 10000))` và đánh dấu snapshot đã tiêu. “Trưng bày” chuyển cùng mẫu sang Showcase.
- Sau khi chọn trưng bày, bán về sau dùng snapshot giá cơ bản đã giữ; không nhận lại phần thưởng nhổ. Vẫn là một lần tiêu vật phẩm.
- Skip cutscene chỉ rút ngắn hình ảnh. Reload khi cẩu đang nhổ phải mở lại đúng snapshot còn lựa chọn.
- Kỷ lục cập nhật ngay khi nhổ và so weight, không chỉ cập nhật khi bán. Huy hiệu mốc 1/10/100/1.000/10.000 kg là lịch sử cá nhân.
- Đồ họa chạm giới hạn ở khoảng 100 kg; số cân và badge tiếp tục tăng. Không để cây phủ cả map hoặc che panel.
- Mega sale là giao dịch bán sản phẩm thực và vào recognized revenue; gieo/nhổ không tự cộng tiền trước khi người chơi chọn bán.

### 6.10. Chuồng, máy và bộ phân phối hàng

**Thứ tự router khi nhận một lô mới**

1. Tách sample tự bảo vệ sang archive `collection.protected`, giữ hàng thường đã khóa đúng location và ghi nhận Collection.
2. Hoàn phần còn thiếu của reservation đã được cấu hình cho quest hoặc tối đa những mẻ máy kế tiếp.
3. Phần free còn lại đi vào bộ chia Export theo tỷ lệ của SKU và quota chưa đủ.
4. Auto Stocker đưa phần bán lẻ lên kệ còn chỗ theo ưu tiên; không có Stocker thì để trong free inventory.
5. Dư còn lại nằm kho; thiếu cap thì giữ trong pending của nguồn, kèm dấu tỷ lệ Export đã xét cho lượng đó. Khi giải phóng pending, không lấy 25% thêm lần nữa trên phần thường còn lại; giữ allocationBatchId/kênh theo mục 3.7. Nguồn bị nghẽn, những nguồn khác vẫn được chạy nếu có đường ra.

| Cấu hình máy | Mặc định | Quy tắc |
|---|---|---|
| Repeat | Bật sau khi người chơi chọn recipe và xác nhận chạy | Không tự chọn recipe mới |
| Input reserve | 1 mẻ kế | Có thể 0/1/2/5; cap bằng nhu cầu recipe × batch count |
| Batch multiplier | Toàn bộ công suất | Có slider hoặc ô nhập để chạy nhỏ hơn |
| Allow partial | Bật | Chạy số mẻ nguyên đủ tất cả input |
| Output priority | Theo router chung | Không tự tạo policy vượt Export/lock |
| Stop after current | Tắt | Bật thì hoàn mẻ hiện tại rồi nghỉ |

- Reservation là lượng được đánh dấu trong kho, không là hàng đã tiêu. Khi StartBatch thành công mới trừ đầu vào khỏi tồn vật lý.
- Hai máy cùng cần apple được cấp theo priority rõ và entity ID ổn định. Không máy nào thấy cùng một apple là khả dụng sau khi máy trước đã reserve.
- Nếu một recipe cần nhiều input, chỉ reserve một bộ mẻ nguyên; không ôm vô hạn tomato trong khi cheese bằng 0.
- Chọn “Giữ 2 mẻ” nghĩa là tối đa input của 2 batch đã cấu hình, không 2 triệu mẻ khi field level tăng.
- Khi đổi batch count/recipe, giải phóng reservation thừa về free inventory trong cùng command; không làm tăng cap đang dùng.
- Hủy máy giữa mẻ không hoàn đầu vào đã tiêu. Mặc định UI chỉ cho “Dừng sau mẻ”; thao tác hủy thật cần xác nhận số input sẽ mất.
- Output sau hoàn tất phải được ghi dù kho đầy. Pending đó không được phát thưởng lần thứ hai khi có chỗ.
- Máy tạm dừng có một reason ưu tiên: output blocked → missing input → disabled → waiting cycle. Tooltip có thể mở thêm các lý do phụ.
- Không có băng chuyền bắt buộc. Đường đi nhân vật và NPC không quyết định có chuyển được vật phẩm từ kho đến máy hay không.
- Tự động hóa còn thiếu vẫn có thao tác tay tương đương trong panel. Không bắt người chơi mua một tool chỉ để lấy output của máy đã trả tiền.

### 6.11. VIP, đơn nhà hàng nhỏ và đường không bị kẹt

**Đơn nhà hàng hướng dẫn**

- Sau Rush đầu hoặc sau khi đã bán và nhận apple, hiển thị offer giao 8 carrot thường. Đây là quest container riêng, không dùng slot Export chưa mở.
- Khi nhận, UI đề nghị giữ 8 carrot từ vụ tới; người chơi có thể giao lượng đã có. Hàng đã giao không nằm ở kệ hoặc kho thường.
- Khi đủ, một command hoàn đơn trừ quest cargo, cấp `chicken_pen_kit` + 20 `feed_basic` và mở wheat; không thưởng tiền hoặc RP.
- Nếu hủy, trả đúng số carrot đã góp vào kho/pending return. Có thể nhận lại offer cùng nội dung; reward vẫn chỉ một lần.
- Bỏ qua nhiệm vụ không phá game. Animal Shop chỉ rõ chuồng gà mở bằng nhiệm vụ và có nút pin lại.
- Nếu mất nguồn carrot vì đổi cả hai ruộng, shop và panel quest hướng người chơi đổi một ruộng về carrot; không tạo sản phẩm miễn phí để sửa lựa chọn.

**VIP**

- Từ tier ≥ 4, giữ quyền `tut.vip_1` cho tới khi được xử lý theo §8.20. Chỉ phát đề nghị khi tab đang hoạt động, đã tính bù xong, hết bận theo §9.14C và có ít nhất 2 món thường cùng SKU tại **một nguồn** (hàng rảnh trong kho hoặc hàng trên kệ có thể lấy lại). Không cộng kho với kệ hay hai SKU khác nhau. Loại mẫu, hàng khóa, trưng bày, dự trữ, quest, escrow và pending.
- Nếu chưa đủ hàng, chỉ hiện gợi ý chuẩn bị, không bắt đầu đếm giờ hay mất quyền. Xét lại khi nguồn, tier hoặc trạng thái bận thay đổi. Khi phát, chốt SKU, lượng từ 2 đến `min(5, available)` của nguồn đủ hàng và giá lô. VIP hướng dẫn trả ×2 giá cơ bản, VIP thường áp thêm điều chỉnh Marketing nếu có theo §7.9. Thời hạn 90 giây thực tính từ lúc phát.
- Panel so sánh với giá quầy hiện tại, gồm Market Demand. Chấp nhận VIP có thể kém lời hơn thị trường ×5; đây là lựa chọn có thông tin.
- Đề nghị không giữ hàng. Khi nhận, kiểm lại ID, hạn và lượng tại đúng nguồn người chơi chọn. Nếu thiếu thì báo thiếu, giữ nguyên giá, lượng và hạn, cho bổ sung hàng hoặc chủ động chọn lại nguồn đủ điều kiện. Không tự đổi nguồn, chia nhỏ hoặc đổi SKU. Trừ hàng và trả tiền trong cùng một giao dịch.
- Hết hạn không lấy hàng, không phạt và không chặn Export. Nếu người chơi chưa xem đề nghị hướng dẫn trước khi hết hạn, giữ quyền và cho gọi lại khi đủ điều kiện. Một khi đã xem và nhận, từ chối hoặc để hết hạn, đánh dấu hoàn tất đúng một lần. Không thưởng thêm ngoài tiền bán thật.
- Khách VIP thường dùng marketing probability đã cap; mỗi offer cần active interaction, không tự lấy rare stack khi người chơi offline.
- VIP tính là bán lẻ hợp lệ cho sold SKU và recognized revenue. Không tạo RP.

### 6.12. Ví dụ xuyên suốt để kiểm tra bảo toàn hàng

| Tình huống | Đầu vào | Kết quả chính xác |
|---|---|---|
| Thu thường có sample | Base 4, sample Golden | 3 bulk + 1 Golden; không phải 4 + 1 |
| Extra cùng sample | Base 4, Extra +1, sample Large | 4 bulk + 1 Large; tổng 5 |
| Chế biến | 6 apple, batch count 2 | Trừ 6 apple; sau 30 s nhận 2 juice |
| Thiếu input một phần | 5 apple, capacity 2, partial bật | Chạy 1 mẻ, trừ 3, giữ 2; không cho 2 juice |
| Router mẫu GDD | 120 apple, reserve 20, xuất 25%, đơn thiếu 10 | Reserve 20, order 10, free/kệ 90 |
| Kệ gần đầy | Kho 20 carrot, kệ còn 3 chỗ | Chuyển 3, kho còn 17 |
| Kho đầy khi máy xong | Mẻ đã trừ input, không còn chỗ | Giữ output ở máy, không chạy mẻ mới |
| Lệnh Harvest lặp | Cùng cycle ID hai lần | Chỉ lô đầu được tạo, Lucky và XP một lần |
| Mega nhổ rồi reload | Snapshot 100 kg chưa chọn | Vẫn một lựa chọn 100 kg, không có cây thứ hai |
| Đồ bảo vệ | Chỉ còn 1 Giant carrot locked | Không có hàng khả dụng cho máy/kệ/order; kho vẫn giữ 1 |

### 6.13. Cất, đặt lại và thay công trình khi kín đất

1. `PackBuilding` chuyển nguyên công trình vào depot ngoài lưới; giữ entity ID, level, cosmetic, recipe và policy. Không hoàn tiền và không xóa vĩnh viễn.
2. Chỉ cất khi công trình idle, không có crop đang lớn/chín, input đã tiêu, mẻ đang chạy hoặc pending output. Nếu không đạt, chỉ rõ mẻ/cycle phải xử lý trước.
3. Reservation chưa tiêu được giải phóng thành free inventory trong cùng command. Không hoàn input của mẻ đã bắt đầu.
4. Muốn đổi một ruộng đang trồng, dùng luồng Hủy vụ có xác nhận trước; mất hạt theo quy tắc 6.1. Không cho cất để reset thời gian hoặc lấy lại hạt.
5. Nhà kho phụ chỉ cất khi cap sau cất vẫn lớn hơn hoặc bằng free + reserved + explicitly locked ordinary. Archive protected không tham gia phép kiểm này.
6. Không cất quầy chính, bệ Mega, bến hoặc công trình dịch vụ ngoài farm. Quầy chỉ di chuyển trong vùng mặt tiền hợp lệ.
7. `PlaceStoredBuilding` dùng cùng ID, không thu tiền xây lại, cần một ô đã mua còn trống và điểm tương tác có đường tới.
8. Công trình đặt lại giữ config nhưng `enabled=false` cho tới khi người chơi bật; không tự tiêu nguyên liệu vì vừa chọn preview đặt.
9. Depot không chứa hàng nông sản hoặc mẻ đang chạy. Nó chỉ chứa các công trình đã rỗng, nên không thay vai trò kho.
10. Ở 36 ô, người chơi có thể cất một ruộng để đặt máy, cất máy rồi đặt lại hoặc thay nhà kho bằng ruộng. Không cần rebirth để sửa chiến lược bố cục.

<a id="mfm-7"></a>

## 7. Xuất khẩu, nghiên cứu và progression không rebirth

### 7.1. Mở Export và mô hình ba thẻ đơn

- Điều kiện mở bến: `storeTier >= 4` và ít nhất 3 SKU đã có giao dịch bán lẻ thành công. SKU khác mutation/size không tính là sản phẩm thứ tư.
- Carrot, egg, apple_juice là đường hướng dẫn; apple, wheat hoặc sản phẩm khác hợp lệ vẫn được tính. Không bắt người chơi bán đúng ba món mẫu.
- Quest nhà hàng đầu không tăng Export completion, không cho RP và không chiếm active slot.
- Ban đầu có một active contract. Màn hình mở bằng bến hoặc nút HUD sau unlock, không bắt đi bộ tới bến để chỉnh phân bổ.
- Ba thẻ thường gồm Express một SKU, Standard một hoặc hai SKU, Bulk tối đa hai SKU. Luôn có một Express dùng raw crop đã mở và đang có đường sản xuất.
- Mỗi thẻ hiện tuyến, loại, hàng, quota, lượng free hiện có, lượng đã reserve, ETA, tiền, RP và cooldown xe sau chuyến.
- Không nhận phí đặt cọc. Nhận đơn snapshot điều kiện và reward; hủy chỉ hoàn hàng thực đã góp.
- Đơn thường không có deadline. ETA dài hơn 8 giờ không biến thành thua hoặc tự hủy.
- Đơn sự kiện có deadline UTC riêng và badge “Có hạn”; không trộn deadline với dòng ETA.
- Chuyến hướng dẫn chỉ xuất hiện một lần. Nó được thiết kế bằng năng suất hiện tại để dạy phân bổ; các chuyến thường dùng công thức tuyến cố định dưới đây.

### 7.2. Mười tuyến và quy mô tham chiếu

`Qroute` là số carrot tương đương của một Standard tham chiếu; mục đích giữ đường cong quy mô GDD. Nó không phải minimum quota của mọi chuyến.

| Tuyến / ID | Khách | `Qroute` | Phương tiện | Điều kiện mở |
|---|---|---:|---|---|
| 1 / `restaurant` | Nhà hàng | 1.000 | Xe bán tải | Mở Export |
| 2 / `school` | Trường học | 10.000 | Xe tải | 5 chuyến tuyến 1 và milestone 1 |
| 3 / `company` | Công ty | 100.000 | Xe container | 5 chuyến tuyến 2 và milestone 2 |
| 4 / `town` | Thị trấn | 1.000.000 | Tàu hỏa | 5 chuyến tuyến 3 và milestone 3 |
| 5 / `city` | Thành phố | 10.000.000 | Tàu hàng | 5 chuyến tuyến 4 và milestone 4 |
| 6 / `country` | Quốc gia | 1.000.000.000 | Tàu container | 5 chuyến tuyến 5 và milestone 5 |
| 7 / `continent` | Châu lục | 1.000.000.000.000 | Máy bay | 5 chuyến tuyến 6 và milestone 6 |
| 8 / `space_station` | Trạm vũ trụ | 1.000.000.000.000.000 | Tên lửa | 5 chuyến tuyến 7 và milestone 7 |
| 9 / `planet` | Hành tinh | 1.000.000.000.000.000.000 | Tàu vũ trụ | 5 chuyến tuyến 8 và milestone 8 |
| 10 / `galaxy` | Thiên hà | 1.000.000.000.000.000.000.000 | Hạm đội | 5 chuyến tuyến 9 và milestone 9 |

- Chuyến hướng dẫn thành công được tính là một trong 5 chuyến tuyến 1; không cấp lại bằng tạo offer tutorial mới.
- Chuyến Cancelled/Expired không tăng đếm. Cùng một Delivered ID replay không tăng đếm lần nữa.
- Đủ 5 chuyến thì xuất hiện thẻ milestone ở một ô riêng, không tự thay active contract.
- Milestone yêu cầu Standard quy mô `Qroute`, ưu tiên 2 SKU đã mở có nguồn; nếu chỉ có một nguồn hợp lệ, dùng một SKU và giữ tổng giá trị quy mô. Quota được chốt lúc tạo offer, không tăng sau upgrade.
- Không chọn SKU cần tier/tuyến mà milestone đó đang có nhiệm vụ mở: milestone 3 không yêu cầu jam tier 7; milestone 5 không yêu cầu pizza tier 8. Validator chạy đồ thị unlock để chặn vòng này.
- Milestone trả tiền/RP của Standard, ghi trophy một lần và mở tuyến kế. Nó không tự cộng thêm 5 chuyến sang tuyến mới.
- Tuyến cũ luôn chọn lại được. Không tự đổi tuyến vì vừa mở tuyến mới hoặc vừa nhận research.
- P09 cho tuyến 1–3 hoạt động; P11 mở tuyến 4–10 và Galaxy tiếp diễn. Các tuyến chưa enabled chỉ hiện preview trong cây tiến độ nếu có mô tả rõ.
- Tuyến 10 hoàn 5 chuyến + milestone 10 thì mở Galaxy I. Không reset level, quầy, đất, tiền hoặc lịch sử.

### 7.3. Thuật toán sinh quota thường, không tự đuổi theo sức mạnh

| Loại | Hệ số `Qroute` | Reference duration | Số SKU | RP multiplier | Cooldown xe |
|---|---:|---:|---:|---:|---:|
| Express | 4% | 10 phút | 1 | ×1 | 60 s work |
| Standard | 100% | 60 phút | 1–2 | ×4 | 180 s work |
| Bulk | 600% | 360 phút | 1–2 | ×16 | 600 s work |

1. Tính carrot-equivalent quantity: `Qtype = ceil(Qroute × typeBps / 10000)`.
2. Tính budget hàng theo giá cơ bản: `valueBudget = Qtype × 40`. Đây là đơn vị nội bộ để so các SKU có giá khác nhau, không phải tiền trả thêm.
3. Chọn SKU từ candidate có unlock, nguồn hoặc dây chuyền đang sở hữu/đặt được. Crop/recipe disabled, feed, seed, Mega và mẫu vật không nằm trong pool.
4. Với một SKU, quota = `max(1, ceil(valueBudget / basePriceSku))`.
5. Với hai SKU, chọn tỷ trọng cố định 50/50 hoặc 70/30 từ offer seed. Quota từng món = `max(1, ceil(valueBudget × weightBps / (10000 × basePriceSku)))`.
6. Sau khi làm tròn quota, tính lại actual base value từ các quota nguyên để chốt payout. Không trả theo valueBudget cũ nếu actual lớn hơn.
7. Khác nhau về số lượng/giá sản phẩm là chủ ý: 40 carrot hoặc 10 apple đều tương đương 1.600 giá trị cơ bản ở Express tuyến 1.
8. Mỗi route/type có reference rate riêng vì người chơi thường nâng cấp trước khi làm Standard/Bulk. Không mặc định cả ba loại đều hoàn thành cùng tốc độ từ farm trắng.
9. Không dùng số dư, recent windfall hoặc field level hiện tại để tăng quota thường. Nâng ruộng thật sự rút ngắn thời gian đơn sau, không chỉ đơn đang chạy.
10. Chỉ thay tuyến hoặc bậc Galaxy khi người chơi chủ động chọn. Đây là lựa chọn tăng quy mô, không điều chỉnh độ khó kín.
11. Offer giữ seed và requirements cho tới refresh period tiếp theo; nút mở/đóng không reroll. Không thu tiền refresh trong 1.0.
12. Khi có less than 3 candidate hợp lệ, có thể tạo ba loại cùng raw SKU; sự khác biệt là quy mô, RP, thời gian dự kiến.
13. Nếu một công trình vừa bị cất làm offer không còn khả dụng, thẻ vẫn có thể xem nhưng nút nhận phải chỉ rõ nguồn thiếu. Luôn tạo fallback Express từ raw crop đã mở, không khóa toàn bảng.
14. Xác nhận Accept lưu `offerId`, `contractId`, quotas, per-unit base prices, reward, route, type, acceptedContentVersion và deadline nếu có.
15. Patch content hoặc nâng cấp sau Accept không sửa quota/reward đang active. Offer mới dùng version mới.

**Kỳ đổi thẻ và việc giữ một lời hứa đã chọn**

- `exportOfferPeriodMs = 300000`; `offerPeriodId = floor(realUtcMs / 300000)`. Bộ ba thẻ phụ thuộc save seed, route/bậc Galaxy đang chọn, type, slot và period ID; không phụ thuộc số lần mở bảng.
- Thẻ chưa được nhận đổi ở biên kỳ 5 phút. Lệnh Accept tại biên kiểm tra offer ID mới, trả `EXPIRED_OFFER` nếu người chơi đang bấm thẻ cũ; không tự nhận một sản phẩm khác.
- Trong cùng kỳ, có thể nhận lại mẫu đơn thường đã hoàn tất với cùng quota/reward; mỗi Accept tạo contract ID mới. Không reroll thẻ để tìm quà; cooldown phương tiện vẫn áp dụng. Tutorial và milestone không thuộc ngoại lệ nhận lặp này.
- Đơn đã Active không thay khi kỳ thẻ đổi. Entry thường đã được người chơi xác nhận đưa vào queue trở thành template có snapshot riêng, không hết hạn theo kỳ của thẻ gốc.
- Khi kích hoạt queue, kiểm tra nguồn hợp lệ và nội dung tương thích; deadline chỉ áp cho loại có deadline riêng. Queue 1.0 chỉ nhận đơn thường, nên một Standard kéo dài hơn 5 phút không làm mất cả hàng đợi.
- Đổi tuyến làm lại bộ ba thẻ theo seed/tuyến/kỳ tương ứng, không xóa active contract hoặc cho nhận lại quà tuyến.

**Ví dụ tuyến 1**

| Loại / SKU | Quota | Base value | Tiền trả 80% | RP | ETA ở nguồn mẫu sau chia |
|---|---:|---:|---:|---:|---|
| Express carrot | 40 | 1.600 | 1.280 | 10 | 10 phút nếu xuất 4 carrot/phút |
| Express apple | 10 | 1.600 | 1.280 | 10 | 13 phút 20 giây nếu xuất 0,75 apple/phút |
| Express apple_juice | 3 | 1.800 | 1.440 | 10 | 12 phút nếu xuất 0,25 juice/phút |
| Standard carrot | 1.000 | 40.000 | 32.000 | 40 | 40 phút nếu xuất 25 carrot/phút |
| Bulk carrot | 6.000 | 240.000 | 192.000 | 160 | 4 giờ nếu xuất 25 carrot/phút |

- Reference duration 10/60/360 phút là mục tiêu thiết kế, không lời hứa trên mọi farm. UI luôn dùng nguồn thật để báo ETA hiện tại.
- Nếu người chơi tier 4 nhưng chưa nâng sản lượng, Standard có thể mất vài giờ; gợi ý nâng ruộng hoặc chọn Express, không âm thầm giảm quota của họ.
- Carrot level 10 cho 25 món/vụ cơ bản, 100 món/phút trước tưới; phân bổ 25% đạt 25/phút. Vì vậy Standard/Bulk tuyến 1 có đường đạt nhịp mục tiêu bằng upgrade cụ thể.

### 7.4. Chuyến hướng dẫn riêng

- Chọn một crop đang sản xuất và đã bán được, ưu tiên carrot. Không chọn sample, thành phẩm nhiều input hoặc sản phẩm chỉ có từ quà.
- Tính `netRateAt25Percent` bằng dây chuyền hiện tại với policy đề xuất, không trừ hàng đang có thành sản lượng mới.
- `tutorialQuota = clamp(ceil(netRatePerMinute × 3), 4, 60)`; 4–60 là phạm vi riêng của tutorial, không của đơn thường.
- Nếu rate bằng 0 vì không còn crop/hạt/tool, chỉ rõ cần trồng/gieo/thu. Không sinh quota 0 và không phát RP miễn phí.
- First order không có deadline, không có phí và cooldown sau giao bằng 0. Flag đã dùng tutorial bảo vệ nhánh này khỏi vòng auto-repeat.
- Payout dùng 80% base value của quota, cộng 10 RP cố định. Crop có giá cao không tăng 10 RP tutorial thành quà vô hạn.
- Ở baseline carrot 4/15 s, phân bổ 25% cho 4/phút: quota 12; trả `12 × 40 × 0,8 = 384` và 10 RP; thời gian fill khoảng 3 phút.
- Có nút “Dùng hàng đang có” để góp free inventory. Không tự lấy hàng trên kệ hoặc input reserve để làm xe đầy ngay.
- Tutorial không bắt chờ đúng 3 phút nếu người chơi đã chuẩn bị hàng hoặc nâng ruộng. Nhanh hơn là kết quả được phép.
- Sau giao mở bảng Research với ba lựa chọn cấp 1 cùng giá 10 RP; mục được ghim mặc định là Commerce Value, giúp giá carrot cơ bản tăng từ 40 lên 41 sau floor, nhìn thấy ngay ở lô nhỏ. Người chơi vẫn được chọn Agriculture hoặc Technology.
- Template tutorial không nằm trong danh sách Repeat và không được cộng lại bằng đổi route rồi quay về.

### 7.5. Phân bổ, tiền thưởng, hủy và cooldown phương tiện

| State | Chuyển tới | Điều kiện |
|---|---|---|
| Offered | Active | Accept còn hiệu lực, có slot |
| Active | Ready | Mọi quota đã đủ hàng riêng của đơn |
| Active/Ready | Cancelled | Người chơi hủy trước Dispatch commit |
| Active/Ready | Expired | Deadline sự kiện đã tới |
| Ready | Delivered | Dispatch hợp lệ và xe đã sẵn sàng |
| Delivered/Cancelled/Expired | Không quay lại | Trạng thái kết thúc bất biến |

1. Default allocation 2.500 bps; preset 0/2.500/5.000/7.500/10.000. Tùy chọn nâng cao cho từng SKU không mở trước khi người chơi hiểu preset.
2. Với mỗi SKU và contract, giữ `allocationRemainder`. Ví dụ bốn lô một món ở 25% phải đưa đúng một món vào đơn.
3. Không đổi remainder thành tiền. Khi một đơn kết thúc, remainder của đơn đó bị bỏ như phần tỷ lệ chưa tạo thành hàng; không hoàn một đơn vị vật phẩm tưởng tượng.
4. Lượng đưa vào cargo luôn `min(splitResult, quotaRemaining)`. Phần vượt quota quay về luồng retail/free, không giữ ngoài đơn.
5. Khi Ready, dừng phân bổ ngay. Nếu xe đang cooldown, người chơi có thể dùng sản lượng mới cho kệ hoặc kho trong lúc chờ.
6. Payout thường = `floor(sum(quota_i × acceptedBasePrice_i) × 8 / 10)`; floor một lần trên tổng giá trị đơn.
7. RP = `10 × routeNumber × typeMultiplier`. Không áp Market, Rush, VIP, Double Money, size hay mutation vào Export.
8. Dispatch consume toàn cargo, cộng tiền/RP, đánh dấu Delivered, cập nhật count và cooldown trong một transaction.
9. Cooldown là quyết định mới của WEB_BALANCE_V2: Express 60 s, Standard/milestone 180 s, Bulk 600 s theo work clock. Mục tiêu là tránh vòng giao vô hạn cùng timestamp và cho phương tiện có nhịp quay đầu rõ.
10. Tiền/RP nhận ngay khi Dispatch commit; cooldown không giữ tiền thêm một chuyến đi. Người chơi được nhận và fill đơn kế trong lúc xe quay đầu.
11. ETA giao thực = max(ETA đủ hàng, thời gian xe còn bận). UI đổi work time thành wall time theo chế độ hiện tại, không ghi 60 giây online cho 70% offline.
12. Hủy Active/Ready hoàn hàng trong cargo vào kho. Phần không vừa chuyển pending return. Không trừ phí và không thưởng tiền/RP.
13. Nếu Cancel và Dispatch cùng tranh một revision, chỉ một lệnh thắng. Lệnh còn lại trả trạng thái mới, không được vừa hoàn hàng vừa trả thưởng.
14. Event expiration chạy trước Dispatch khi cùng timestamp; tới đúng deadline không giao được. UI ghi rõ “trước hh:mm:ss”, không dùng ngày mơ hồ.
15. Hàng protected không vào cargo tự động. Muốn giao sample đã bỏ bảo vệ, panel cảnh báo chỉ nhận giá cơ bản của SKU; mặc định 1.0 ưu tiên giữ sample ở Collection.
16. Thay tỷ lệ từ 100% về 0% không rút cargo đã góp. Muốn lấy lại phải hủy đơn hoặc dùng luồng trả hàng rõ ràng được thiết kế riêng, không giả lập bằng một tỷ lệ âm.

### 7.6. ETA và tránh đếm trùng đầu vào

- ETA dùng một bản state clone và cùng rules simulation với hàng, hạt, feed, reservations, shelf, cargo và cooldown hiện có. Bản dự báo không commit, không tiêu RNG của game thật.
- Tối thiểu phải kiểm tra đồ thị recipe theo thứ tự topological. Một apple không đồng thời được tính là raw apple giao đơn và input của juice.
- Ví dụ đơn cần 10 apple + 5 juice: phần nguồn apple cần ít nhất 25 apple nếu chưa có juice/input tồn; không được lấy max(10, 15) thành 15.
- Với nhiều máy chung raw input, chia năng lực theo policy/priority thật. Không cộng tất cả maximum throughput độc lập rồi coi đó là nguồn đồng thời.
- Thời gian máy dự kiến bao gồm batch đang chạy, output pending, lượng input còn giữ và số mẻ nguyên có thể chạy.
- Nếu không có Harvester, crop Ready có thể tạo hàng chỉ khi người chơi tiếp tục thao tác. Panel phân biệt “khi chơi chủ động” với “tự chạy khi rời game”.
- Nếu thiếu Planter mà crop một vụ sắp hết, offline ETA phải báo dừng sau vụ hiện tại. Không lấy rate của vụ đầu kéo dài cả đêm.
- Ngân sách tự mua hạt/feed, mức tiền giữ lại và kho đầy đều có thể làm ETA vô hạn; hiển thị nguyên nhân + cách sửa, không in NaN/Infinity.
- Chạy forecast lại khi đổi allocation, recipe, level, công trình, policy hoặc có một lượng tồn đáng kể; debounce UI để không chạy mỗi frame.
- Với dự báo dài, có thể dừng ở horizon 30 ngày và ghi “trên 30 ngày với cấu hình hiện tại”. Đây là giới hạn estimator UI, không phải cap offline hoặc cap hợp đồng.
- Không dự báo lợi ích từ action tương lai chưa cam kết như mua thêm máy, bán Mega, claim quà, gọi Rush hoặc thắng rare roll.
- Cho người chơi bật “giả định không có event” để nhìn công suất ổn định; nhãn phải cho biết forecast đang dùng lịch đã biết hay baseline.
- Nút “Tại sao lâu?” trình bày tối đa ba bottleneck: raw supply, machine capacity, quota allocation, seed/feed budget, storage hoặc vehicle.

**Ngân sách cho bộ dự báo:** query HUD dùng ước tính lưu lượng theo đồ thị và cache tối thiểu 2 giây. Dự báo chi tiết chỉ chạy trong worker khi mở panel/nhấn “Tính lại”, debounce 300 ms và hủy job cũ khi snapshot thay đổi. Mỗi job dùng tối đa 500 ms CPU trước khi trả tiến độ/kết quả tạm; nếu chưa tới đích, ghi “đang tính” hoặc cận đã biết, không trả số chính xác giả. Chỉ giữ một forecast job cho một farm; simulation thật và lưu dữ liệu có ưu tiên cao hơn. Các mốc này là ngân sách kỹ thuật cần đo, không thay đổi quota hoặc cap offline.

### 7.7. Auto Dispatch, hàng đợi và Repeat

1. Sau 3 Delivered contract hợp lệ, mở Auto Dispatch miễn phí và thông báo một lần. Tutorial đầu được tính trong ba chuyến.
2. Auto Dispatch mặc định tắt khi mới unlock; người chơi bật sau khi xem nó sẽ tiêu cargo và nhận thưởng tự động.
3. Có hai mode loại trừ nhau: queue tối đa 3 offer/template đã chọn, hoặc repeat một template thường đã hoàn thành ở tuyến hiện tại.
4. Queue entry chứa requirements/reward snapshot phù hợp lúc chọn. Trước khi activate, kiểm tra slot, eligibility, deadline và version; entry không còn hợp lệ được đánh dấu cần xem, không tự thay món khác.
5. Mỗi vòng repeat có contract ID mới, cargo mới, remainder mới và phần thưởng riêng. Giữ `templateId`, không copy trạng thái Delivered của vòng trước.
6. Chỉ repeat normal Express/Standard/Bulk. Không repeat tutorial, milestone, event hoặc offer VIP.
7. Không tự đổi tuyến hoặc bậc Galaxy. Chọn template mới có preview quota/RP/cooldown, không phụ thuộc một click vào hình phương tiện.
8. Khi người chơi đổi policy, đơn đang nhận giữ quota. Các vòng tiếp theo dùng template đã chọn cho tới khi đổi template rõ ràng.
9. Dừng repeat không hủy đơn hiện tại; dừng sau đơn đó. Hủy ngay phải đi qua xác nhận hoàn cargo.
10. Nếu không thể cấp đầu vào, repeat dừng sản xuất theo các nguồn thật. Không sinh hợp đồng đã hoàn tất từ công suất giả.
11. Offline chỉ chạy mode đã bật. Không tự bật queue sau khi đạt 3 chuyến trong khoảng offline nếu người chơi chưa từng bật.
12. Khi quay lại sau nhiều chuyến, hiển thị count, tổng cash, tổng RP và một xe đại diện. Không bắt xem 4.000 cutscene.
13. Cooldown đảm bảo hai lần Dispatch thường liên tiếp không xảy ra cùng timestamp. Các đoạn lặp ổn định có thể được batch theo quy tắc kỹ thuật mà vẫn bảo toàn chính xác số chuyến.
14. Có cảnh báo “sản phẩm này đang phục vụ máy” khi template cần raw input của recipe đã bật; người chơi được chọn lại reserve hoặc allocation trước khi đi offline.

### 7.8. Field Level, Factory Level và công thức số nguyên

**Hàm sản lượng carrot chuẩn `F(L)`**

| Level `L` | `F(L)` | Dấu mốc |
|---:|---:|---|
| 1 | 4 | Luống đất |
| 10 | 25 | Hàng rào |
| 25 | 100 | Tưới rõ hình |
| 50 | 500 | Máy thu hoạch minh họa |
| 100 | 5.000 | Golden Field |
| 250 | 50.000 | Crystal Field |
| 500 | 500.000 | Rainbow Field |
| 1.000 | 10.000.000 | Galaxy Field |

- Giữa hai neo `(La,A)` và `(Lb,B)`, đặt `n=Lb−La`, `k=L−La`; `F(L)` là số nguyên nhỏ nhất `x` sao cho `x^n >= A^(n−k) × B^k`.
- Đây là nội suy hình học rồi ceil đúng một lần, không dùng float để làm sai neo. Build tạo sẵn bảng 1–1.000 bằng BigInt integer root, runtime đọc bảng.
- Sau level 1.000: `F(L)=ceil(10.000.000 × 2^((L−1000)/100))`. Định nghĩa nguyên tương đương: tìm x nhỏ nhất sao cho `x^100 >= 10.000.000^100 × 2^(L−1000)`. Cache theo level/block, không thay bằng float thiếu chính xác.
- Những cấp đầu theo quy tắc ceil: 1→4, 2→5, 3→7, 4→8, 5→10, 6→12, 7→14, 8→17, 9→21, 10→25.
- Crop khác: `yieldBeforeBonuses = max(1, floor(baseYieldCrop × F(L) / 4))`. Carrot phải khớp tuyệt đối bảng neo.
- Yield cuối = floor(yieldBeforeBonuses × tất cả multiplier yield hợp lệ), round một lần. Không dùng size/mutation để nhân toàn bộ lô.
- Chuồng/máy: `parallelBatches(L)=max(1, floor(F(L)/4))`. Level 10 có 6 mẻ song song, cần đầy đủ input của 6 mẻ.
- Research Parallel tăng batch count bằng số nguyên; nếu chưa đủ để tăng một mẻ, UI phải hiện tiến độ tới mẻ kế và không quảng cáo “đã thêm 1 mẻ”.
- Các level không giảm cycle duration. Sản lượng tăng theo batch, giúp render và offline không cần xử lý từng sản phẩm.

**Giá nâng một cấp ruộng: `Cfield(L)` là giá từ L lên L+1**

| Level hiện tại | Giá cấp tiếp theo |
|---:|---:|
| 1 | 60 |
| 10 | 1.500 |
| 25 | 15.000 |
| 50 | 250.000 |
| 100 | 2.500.000 |
| 250 | 100.000.000 |
| 500 | 5.000.000.000 |
| 1.000 | 1.000.000.000.000 |

- Nội suy giá giữa neo bằng cùng integer-root/ceil rule. Giá tăng đơn điệu và không phụ thuộc số dư của người chơi.
- Sau 1.000: `Cfield(L)=ceil(10^12 × (41/20)^((L−1000)/100))`, tăng ×2,05 mỗi 100 cấp; yield tăng ×2. Tương đương tìm x nhỏ nhất với `x^100 × 20^(L−1000) >= (10^12)^100 × 41^(L−1000)`. Đây là đường thử cho endgame, phải đo lại P14.
- Giá nâng máy/chuồng = `ceil(Cfield(L) × buildPrice / 1500)`, tối thiểu 1. Chicken thường dùng buildPrice 1.500; Golden Hen giữ giá nâng theo pen chicken, không phạt gấp hàng nghìn vì cosmetic variant.
- Level hiện có không giảm khi di chuyển/cất. Crop mới trên một field giữ field level; mastery vẫn theo riêng crop.
- Mua 10/100 cấp phải tính tổng từng `Cfield` trong khoảng, rồi thanh toán một lần. Không lấy giá cấp hiện tại nhân số cấp.
- `Max` tìm `n` lớn nhất với tổng giá ≤ ví, dùng prefix sum vùng 1–1.000 và exponential/binary search ở vùng cao. Preview và commit dùng cùng hàm.
- UI “tăng sản lượng” cho biết batch đang chạy vẫn dùng snapshot cũ; tooltip “áp dụng từ vụ kế tiếp”.
- Ở mức quá lớn để vẽ từng level, giữ cùng sprite theo mốc và thêm badge số. Không sinh model mới cho mỗi cấp 1.001, 1.002…

### 7.9. Store Level và bảng điểm nghẽn

Đặt `R(n)=F(n+1)/4` là tỷ lệ hữu tỉ tăng công suất, với `n` là số cấp upgrade riêng của nhánh; `R(0)=1`.

| Upgrade ID | Hiệu ứng ở cấp `n` | Giá cấp `n+1` | Điều cần UI nói rõ |
|---|---|---|---|
| `customer_flow` | Nhu cầu × R(n) | ceil(Cfield(n+1)/2) | Có thể vẫn nghẽn checkout |
| `basket_size` | Nhu cầu × (1 + 0,02n) | 100 × (n+1)³ | Tăng giỏ, không tạo hàng |
| `checkout` | Checkout × R(n) | ceil(Cfield(n+1)/2) | Có thể vẫn thiếu khách/hàng |
| `shelf_capacity` | Cap kệ × R(n), floor | ceil(Cfield(n+1)/3) | Không tự tăng throughput |
| `product_value` | Giá bán lẻ × (1 + 0,02n) | 200 × (n+1)³ | Không tăng giá Export |
| `marketing` | VIP chance +25 bps/cấp tới cap; giá VIP tăng sau cap | 500 × (n+1)³ | Không cho xác suất vượt 20% |

- Base demand và checkout cùng lấy rate của tier. `saleRate=min(demand,checkout)` trước kiểm hàng sẵn.
- Nếu mua flow mà checkout đang thấp hơn, preview phải nói “Chưa tăng doanh thu hiện tại: quầy thanh toán đang nghẽn”. Vẫn cho mua nếu người chơi hiểu và muốn chuẩn bị.
- Gợi ý `Nâng thông lượng` có thể gom một cấp flow + một cấp checkout thành preview tổng; không mua gói ẩn hoặc tự dùng tiền.
- Marketing thường bắt đầu 100 bps khi đã mở VIP. `vipChance=min(2000,100+25n)`; các cấp vượt phần cap thêm 1% giá offer VIP mỗi cấp, không cộng lại vào chance.
- Giá trị Product Value cộng dồn trong nhánh, nhân với các nhánh khác theo pipeline. Không cộng 2% vào giá đã tăng ở cấp trước để biến thành lũy thừa ngoài ý muốn.
- Throughput và capacity dùng tỷ lệ BigInt, không ép R(n) sang Number. UI chỉ rút gọn khi hiển thị.
- Bảng điều hành lấy cửa sổ 60 giây gần nhất: tạo, input máy, xuất, bán, thay đổi kho. Số đo ngắn phải có nhãn “đang ước tính”.
- Ví dụ 120 apple/phút, reserve/máy 0, export 30, retail 60: net kho +30/phút. Còn 300 chỗ → đầy sau 10 phút.
- Ví dụ cùng farm có máy tiêu 45 apple/phút: net kho =120−45−30−60=−15/phút; không được vẫn cảnh báo đầy sau 10 phút.
- Mỗi lúc chỉ ghim một bottleneck chính theo thiệt hại dự kiến: output blocked, thiếu input, thiếu hạt/feed, checkout, thiếu khách hoặc tỷ lệ allocation.
- Nút gợi ý đi tới đúng panel và highlight đúng mục; không thay config cho người chơi.

### 7.10. Crop Mastery, chuyên môn và Farm Rank

**XP mastery**

- Khi một cycle đã thu hợp lệ, `xp = 10 + min(100, floor(log2(1 + quantityCreated)))`.
- Dùng bit-length BigInt để tính floor log2, không chuyển quantity 10²¹ sang Number.
- Quantity gồm bulk + sample + Extra của cycle, không gồm seed reward. Một million-item batch không được cộng XP một triệu lần.
- Ngưỡng XP tổng để đạt mastery level `m` là `50 × m × (m+1)`, level 0 có 0 XP; từ m lên m+1 cần `100 × (m+1)` XP.
- Harvest manual/auto/offline cùng XP. Bán, ép, chuyển kho và giao lại không tăng mastery crop.
- Counter theo crop ID; đổi field sang apple giữ carrot mastery nhưng bắt đầu/tiếp tục apple mastery của farm.

| Mốc mastery mỗi giống | Phần thưởng | Quy tắc |
|---:|---|---|
| 10 | +10% yield giống đó | Áp từ cycle kế |
| 25 | +5% giá bán lẻ giống đó | Không tăng Export base price |
| 50 | Skin vàng | Cosmetic, không ép mutation Golden |
| 100 | Super cultivation, thêm +10% yield | Cộng vào bonus mastery của giống |
| 250 | Hình thái Giant và +5% sample weight | Không bảo đảm Giant ở mọi lần thu |
| 500 | Skin Crystal | Không khóa Crystal ngẫu nhiên trước mốc này |
| 1.000 | Skin Galaxy | Không biến SKU thành galaxy_fruit |
| 2.500 | Skin Cosmic và badge | Không thêm tiền tệ |
| 5.000 | Huy hiệu Secret mastery | Vẫn tiếp tục nhận XP |
| Mỗi 100 cấp sau 5.000 | 1 mức chuyên môn | Chọn yield +1%, retail value +0,5% hoặc weight +1% cho giống |

- Các mốc skin không cấm người chơi sớm roll được mutation tương ứng. Mastery mở hình thái chăm trồng, không thay bảng rare thành guaranteed.
- Chuyên môn là phân bổ tiến độ đã kiếm, không một ví tiền thứ ba. Cho đổi phân bổ miễn phí trong giai đoạn cân bằng, áp modifier mới từ cycle tiếp theo.
- Reset phân bổ không hoàn XP thành tiền hoặc RP và không làm giảm best historical records.

**Farm Rank**

| Rank | Recognized revenue trọn đời tối thiểu | Danh hiệu |
|---:|---:|---|
| 1 | 0 | Beginner Farmer |
| 2 | 10.000 | Farmer |
| 3 | 100.000 | Skilled Farmer |
| 4 | 1.000.000 | Farm Owner |
| 5 | 10.000.000 | Entrepreneur |
| 6 | 100.000.000 | Millionaire |
| 7 | 1.000.000.000 | Billionaire |
| 8 | 10¹² | Farming Tycoon |
| 9 | 10¹⁵ | Agriculture King |
| 10 | 10¹⁸ | Farm Emperor |
| 11 | 10²¹ | Farming Legend |
| 12 | 10²⁴ | Divine Farmer I |

- Divine Farmer `k` yêu cầu `10^(24+3×(k−1))`; tăng doanh thu ×1.000 để lên bậc kế.
- Recognized revenue gồm tiền từ giao dịch bán thực: kệ, VIP, Mega/Night Market và Export. Không tính grant, refund, di chuyển nội bộ hoặc tiền nhập vào từ dev fixture.
- Chi tiền không giảm rank. Import save không “cộng lại” doanh thu vốn đã nằm trong hồ sơ.
- Mỗi rank mở bảng tên/cổng/cosmetic tương ứng; các unlock economy đã nêu phải đọc đúng rank hiện tại, không tính theo ví.
- Tiến độ tới rank tiếp hiển thị trên thang log cho số quá lớn nhưng tooltip luôn có current/target chính xác.

### 7.11. Research: ba nhánh, cấp lặp và các tiện ích

Mỗi node lặp ở cấp hiện tại `n` có giá cấp tiếp theo `10 × (n+1)² RP`, trừ khi bảng ghi one-time. Chi phí lưu theo purchase ledger để respec hoàn đúng số từng tiêu.

| Node ID | Nhánh | Hiệu ứng mỗi cấp | Cap | Unlock |
|---|---|---|---|---|
| `agri_yield` | Agriculture | +5% yield, cộng dồn trong node | Không đặt cap gameplay | Chuyến đầu |
| `agri_weight` | Agriculture | +3% sample/Mega growth weight | Không đặt cap gameplay | agri_yield ≥1 |
| `agri_mutation_value` | Agriculture | +5% giá trị phần mutation của bán lẻ | Không đặt cap gameplay | agri_yield ≥2 |
| `commerce_value` | Commerce | +3% giá bán lẻ | Không đặt cap gameplay | Chuyến đầu |
| `commerce_capacity` | Commerce | +10% cap kệ | Không đặt cap gameplay | commerce_value ≥1 |
| `commerce_throughput` | Commerce | +5% cho cả demand và checkout | Không đặt cap gameplay | commerce_value ≥2 |
| `tech_parallel` | Technology | +5% công suất batch máy/chuồng | Không đặt cap gameplay | Chuyến đầu |
| `tech_offline` | Technology | +2 điểm % hiệu suất offline | 10 cấp: 70→90% | tech_parallel ≥1 |
| `tech_storage` | Technology | +10% cap kho chung | Không đặt cap gameplay | tech_parallel ≥2 |

- Agriculture Yield cấp 1 giá 10 RP và biến yield 4 thành floor(4 ×1,05)=4 trong riêng carrot level 1. Preview phải trung thực: bonus 5% có thể chưa tạo thêm một món ở lô nhỏ.
- Yield chốt floor một lần trên toàn bộ modifier của mỗi cycle; không mang phần lẻ quantity qua vụ khác. Carrot level 1 với bonus 5% vẫn thu 4 mỗi vụ, không tự ra 5 ở vụ thứ năm.
- Preview ghi đúng số trước/sau. Gợi ý Commerce Value cho nghiên cứu đầu, hoặc nâng field tới level 9: base 21, thêm 5% thành floor(22,05)=22. Không hiển thị “4→5” để làm đẹp hiệu ứng.
- `agri_mutation_value` chỉ tăng phần premium: mutation factor mới = `1 + (mutationFactor−1) × (1+0,05n)`. Hàng None không được hưởng node này.
- Weight tăng lượng weight tạo mới; không làm giá sample tăng vì sample price không phụ thuộc weight. Mega hưởng tốc độ tăng cân tương lai, không cộng lại cân của cả vụ.
- Khi tech_offline đạt 10, nút mua chuyển Disabled “Đã đạt 90%”, panel gợi ý tech_parallel. Không lén chuyển RP mua level 11 sang một node khác.
- Commerce Value tăng giá bán lẻ, không vào base Export. Tech Storage nhân kho chung trước hệ số nhà kho phụ.
- Các modifier cùng node cộng dồn; khác node nhân theo pipeline nguyên. Snapshot cycle/machine ngăn respec làm thay output giữa chừng.

| Tiện ích one-time | Giá RP | Điều kiện | Tác dụng |
|---|---:|---|---|
| `agri_presets` | 50 | agri_yield ≥2 | Lưu 3 preset giống theo ô, áp khi ô trống |
| `commerce_forecast` | 50 | Tổng level Commerce ≥3 | Xem dự báo period nhu cầu kế đã xác định |
| `commerce_priority` | 100 | Tổng level Commerce ≥5 | Thêm policy ưu tiên SKU trên Auto Stocker đã mua |
| `tech_queue_presets` | 100 | Tổng level Technology ≥5 | Lưu 3 preset queue/recipe; không mở lại Auto Dispatch |
| `tech_offline_report` | 50 | tech_offline ≥1 | Thêm breakdown điểm dừng; báo cáo cơ bản luôn có |

- Tiện ích không khóa cơ chế cốt lõi: vẫn gieo được khi chưa agri_presets, vẫn Stocker khi chưa commerce_priority, vẫn Auto Dispatch sau 3 chuyến khi chưa tech_queue_presets.
- Preview research có giá, level trước/sau, ảnh hưởng tới entity đang chọn và phần chưa áp dụng cho mẻ đang chạy.
- Chỉ một command `BuyResearch` trừ RP và tăng level. Click nhiều lần với cùng command ID không mua nhiều cấp.
- `RespecResearch` trong giai đoạn cân bằng hoàn toàn bộ RP đã tiêu của nhánh, tắt tiện ích không còn đủ điều kiện, không xóa hàng/đất hoặc hoàn tiền công trình.
- Trước respec, preview tất cả modifier và sức chứa sau đổi. Nếu cap kho mới < free + reserved + locked ordinary, hoặc cap kệ mới < hàng đang bày, từ chối toàn bộ với `CAPACITY_FULL`; không xóa hàng, không hoàn RP một phần rồi báo lỗi.
- Giá trị hoàn RP lấy từ purchase ledger của đúng node/nhánh đã mua, không lấy giá bảng hiện tại nhân level. Xác thực revision, tổng RP đã chi và quyền respec trước khi ghi một transaction reset node + refund + cập nhật derived capacity.
- Các giống và tuyến đã từng mở được giữ bằng cờ unlock vĩnh viễn; respec không thu hồi cây đang trồng, item đã có hoặc khóa lại grape chỉ vì Agriculture Yield vừa giảm. Tiện ích nghiên cứu đã refund có thể tắt cho các thao tác mới; snapshot chu kỳ/mẻ cũ vẫn giữ nguyên.
- Respec khi offline catch-up đang chạy bị khóa cho tới commit kết quả; không thay hiệu suất áp ngược vào thời gian đã xử lý.
- Trước release 1.0, nếu vẫn giữ respec miễn phí, dùng cùng dữ liệu ledger; không tự đổi sang phí mới mà không cập nhật spec và UI.

### 7.12. Galaxy sau tuyến 10 và bảo toàn mục tiêu dài hạn

- Bậc Galaxy `g` bắt đầu từ 1; `Qgalaxy(g)=ceil(10²¹ × (5/4)^g)` cho Standard. Express/Bulk dùng cùng hệ số loại như tuyến thường.
- RP Express Galaxy `g = ceil(100 × (5/4)^g)`; Standard ×4, Bulk ×16. Các bậc đầu: 125, 157, 196, 245, 306 RP Express.
- Payout vẫn 80% actual base value. Không thêm hệ số 80% lần thứ hai vì hợp đồng ở Galaxy.
- Mỗi bậc cần 5 chuyến thành công + milestone ở bậc đó để mở bậc tiếp. Bậc trước vẫn làm lại được.
- Bậc không tự tăng theo doanh thu hoặc thời gian offline; người chơi chọn mục tiêu trước khi rời farm.
- Phương tiện tái dùng hạm đội, đổi palette/background/badge theo nhóm bậc; không tạo asset riêng vô hạn.
- Không tăng số NPC, sprite cây hoặc bản ghi inventory theo Qgalaxy. Số lớn nằm ở quantity và counters.
- Giới hạn an toàn định dạng/import của ứng dụng là giới hạn kỹ thuật chống file hỏng, không được đưa thành “max cấp 1.000” trong gameplay.
- Nếu một giá trị vượt phạm vi renderer/formatter, chuyển sang ký pháp khoa học và cho copy số nguyên; không kẹp số trong simulation.
- Sau 36 ô và tier 9, bảng mục tiêu vẫn đề xuất một trong: tăng supply, tăng retail, tăng máy, tăng Galaxy, nâng mastery hoặc săn record. Không buộc rebirth.

### 7.13. Chuỗi nhiệm vụ 30 phút: điều kiện mở, hoàn thành và phần thưởng

Thời gian ở cột đầu là mục tiêu quan sát. Cờ gameplay quyết định mở bước; người chơi nhanh được đi trước, người chơi chậm giữ nguyên quyền nhận quà.

| Mốc | Quest ID | Điều kiện gợi ý / hoàn thành | Phần thưởng hoặc quyền mở một lần |
|---|---|---|---|
| 0:00 | `tut.sow_first` | Farm mới → Plant carrot đầu | Dùng quyền gieo miễn phí ban đầu |
| 0:15 | `tut.first_harvest` | Cây chín → Harvest hợp lệ | Hiện nút StockShelf, không tặng tiền |
| 0:30 | `tut.first_sale` | Thanh toán đầu tiên | Ghim giá ô thứ ba; mở lượt Rush hướng dẫn |
| ~1:00 | `tut.buy_plot_3` | Đủ 250 → mua ô liền cạnh | Mở potato, lượt Golden hướng dẫn cho lần thu tiếp theo |
| ~1:30 | `tut.lucky_sample` | Thu carrot sau mua ô 3 | Thay một món bằng Golden, vào archive |
| ~2:00 | `tut.store_2` | Đã bán ≥8 món, đủ 200 → tier 2 | Mở tomato và mua apple chuẩn |
| ~3:00 | `tut.mega_sow` | Đã bán + mua ô 3 → gieo bệ | 1 mega_seed; ghi quyền nhận trước khi gieo |
| ~4:00 | `tut.sprinkler` | Mua Sprinkler 100 | Không thêm quà tiền |
| ~5:00 | `tut.apple_gift` | Tier 2 + đã mua ô 3 → nhận tại xe hoặc shop | 1 cây giống apple + 3 apple dành riêng cho recipe |
| ~6:00 | `tut.rush_1` | Gọi xe khi có hàng → kết thúc lượt Running | Bảng số bán thật, không tặng tiền riêng |
| ~8:00 | `tut.restaurant` | Nhận quest, giao 8 carrot | Chicken kit + 20 feed, mở wheat |
| ~10:00 | `tut.mega_lift` | Mega đủ work → HarvestMega + ResolveMega | Ghi kỷ lục; chỉ nhận tiền nếu chọn bán |
| ~12:00 | `tut.juice_1` | Đặt juicer, chạy recipe, nhận juice | Chuyển reserve 3 apple sang máy đúng một lần khi bắt đầu mẻ |
| ~15:00 | `tut.weather_rain` | Đã làm juice, chưa thấy mưa | Một lượt mưa hướng dẫn dùng profile thật, chỉ 1 lần |
| ~17:00 | `tut.harvester` | Có Planter + 30 cycles → mua Harvester | Hiện công tắc automation |
| ~20:00 | `tut.store_4` | Tier 3 + đã bán 80 món + 8.000 → tier 4 | Bến hiện điều kiện 3 SKU |
| ~22:00 | `tut.vip_1` | Tier ≥ 4 mở quyền. Có ít nhất 2 món thường cùng SKU ở một nguồn và hết bận → xem đề nghị | Dạy so giá và nhận hoặc từ chối. Không chặn Export |
| ~25:00 | `tut.export_1` | Tier 4 + 3 SKU → nhận/giao tutorial | 80% giá trị cơ bản + 10 RP |
| ~30:00 | `tut.research_1` | Mua 1 research bằng RP thực có | Hiện đơn kế và kế hoạch offline |

- Điều kiện hoàn thành đọc event gameplay thật dù người chơi làm trước khi UI ghim nhiệm vụ đó. Không yêu cầu làm lại hoặc mua tier lần hai.
- Bỏ hướng dẫn chỉ ẩn chỉ dẫn; các quyền nhận quà cần thiết vẫn nhận được qua shop/journal khi đủ điều kiện.
- Các cờ offer, granted và completed được lưu tách biệt: mở panel không đồng nghĩa nhận quà; đóng panel không tiêu quyền.
- Nếu người chơi đã mua chuồng gà trước khi nhận kit, vẫn giữ kit để đặt chuồng thứ hai hoặc cất; không tự đổi thành tiền ngoài bảng.
- Mưa hướng dẫn không reset crop progress. Nó dùng profile Rain trong khoảng có hiệu lực, ghi event ID để không lặp sau reload.
- Store tier 3 là mục tiêu giữa tier 2 và Rush, mua khi đã bán 20 món và có 800 tiền; Auto Planter giữa Sprinkler và Harvester, mua 400 khi đủ 12 cycles. Hai bước này cần hiện trong checklist dù không chiếm một popup tutorial riêng.
- Có tối đa một mục tiêu chính và một lựa chọn phụ. Nếu đang Rush, giữ popup Mega/Truck ở thông báo nhỏ để không chặn nút tiếp hàng.
- Mua nghiên cứu đầu có thể trước phút 30. Không khóa người chơi bằng một bộ đếm 30 phút cho khớp bảng.

### 7.14. Kiểm tra ngân sách đầu game đã tính bằng controller tham chiếu

Đã chạy một controller số học với bước 1 giây trên các giá và chu kỳ nêu ở đây để kiểm tra đường tiền. Đây **không phải game đã triển khai hoặc kết quả playtest**: controller thu hoạch và tiếp hàng ngay, không mô phỏng thời gian đi bộ, đọc UI hay thao tác hụt. Nó cũng bỏ lợi ích Sprinkler, mưa, VIP, mọi Lucky ngẫu nhiên và tiền bán Mega.

**Giả định cố định của phép kiểm**

- Farm bắt đầu 0 tiền, field carrot 4/15 s, hạt đầu miễn phí, sau đó 10 tiền/vụ. Không có nâng field hoặc buff giá.
- Ô 3 được dùng làm carrot thứ hai rồi đổi thành apple ở giây 300. Cây giống apple miễn phí từ quyền nhận quà; apple đầu ở giây 420.
- Golden tutorial lấy đúng 1 carrot khỏi lượng bán và giữ trong archive. Các vụ khác được cố định là Normal/None, không Extra hoặc Double Money.
- Bus được gọi ở giây 330, báo trước 30 s, Running trong khoảng 360–420. Kệ chỉ bán hàng có thật, capacity theo tier.
- Quest nhà hàng giữ 8 carrot sau Rush, nhận chicken ở giây 480; 20 feed miễn phí rồi tự thao tác mua đủ feed giá 5 tiền.
- Mua ô 5 ở giây 690, juicer ở giây 720 dùng 3 apple đã reserve rồi duy trì recipe. Trong phép kiểm này, đặt dự trữ input cho 2 mẻ khi đã có máy; không bày những apple này lên quầy.
- Mua Planter ở giây 420, Harvester ở giây 1.020; controller mô phỏng người chơi chủ động trước khi có tool, không giả lập tự thu offline khi còn thiếu Harvester.
- Mua tier 4 ở giây 1.200; nhận đơn xuất 12 carrot ở giây 1.500, chia 25% các vụ tới, giao khi đủ; 10 RP đủ một research.

| Thời điểm controller | Hành động thực hiện | Tiền còn ngay sau giao dịch |
|---:|---|---:|
| 0:50 | Mua ô 3 giá 250 | 10 |
| 1:20 | Mua tier 2 giá 200 | 10 |
| 1:48 | Mua ô 4 giá 250 | 0 |
| 3:20 | Mua tier 3 giá 800 | 0 |
| 4:00 | Mua Sprinkler 100 | 360 |
| 5:00 | Nhận apple, đổi một ruộng | 1.080 |
| 7:00 | Hết Rush, mua Planter 400 | 4.400 |
| 8:00 | Nhận chicken kit, đặt chuồng | 5.560 |
| 11:30 | Mua ô 5 giá 2.500 | 7.000 |
| 12:00 | Mua juicer 1.200 | 6.470 |
| 17:00 | Mua Harvester 1.500 | 11.870 |
| 20:00 | Mua tier 4 giá 8.000 | 8.030 |
| 25:00 | Nhận đơn 12 carrot | 15.165 |
| 27:53 | Giao đơn, +384 tiền +10 RP | 19.099 |
| 30:00 | Mua 1 research 10 RP | 21.944 và 0 RP |

| Ledger đến phút 30 | Số lượng / tiền |
|---|---:|
| Carrot bán lẻ | 518 × 40 = 20.720 |
| Apple bán lẻ trước/ngoài reserve máy | 18 × 160 = 2.880 |
| Egg bán lẻ | 58 × 65 = 3.770 |
| Apple juice bán lẻ | 18 × 600 = 10.800 |
| Tổng bán lẻ | 38.170 |
| Export | 384 |
| Tổng chi: hạt 1.360, đất 3.000, tier 9.000, tool 2.000, máy 1.200, feed 50 | 16.610 |
| Số dư | 38.170 + 384 − 16.610 = 21.944 |

- Bảng giao dịch cho thấy bảng giá có đường tới Research mà không cần bán Mega hoặc trúng rare. Nó chưa chứng minh mọi người mới hoàn thành trong 30 phút.
- P08 phải đối chiếu controller lý tưởng bằng thao tác thật trên map, ghi lần bán đầu, ô đất 3, tier 3, thời gian kệ trống trong Rush, juice, Harvester, tier 4, Export và Research.
- Nếu thời gian thao tác làm nhịp quá chậm, ưu tiên giảm quãng đi, giảm click, tăng dung lượng kệ đầu hoặc sửa giá. Không thêm grant tiền lặp hoặc chỉnh RNG làm giả khả thi.
- Nếu tiền dư quá nhiều ở phút 20, không tăng giá động theo người chơi. Đổi phiên bản WEB_BALANCE cố định và chạy lại trace cùng controller để thấy chênh lệch.
- Test thêm người bỏ Rush, không bán apple tươi, trưng bày Mega, mua sai thứ tự, ngừng chơi 10 phút và bỏ qua hướng dẫn. Cho phép chậm hơn mốc nhưng không mất đường tiến.

<a id="mfm-8"></a>

## 8. Bản đồ, điều khiển, màn hình và hướng dẫn

Các kích thước, ngưỡng thao tác và cách bố trí trong chương này là quyết định triển khai web v2. Có thể tinh chỉnh sau khi chơi thử trên thiết bị thật; khi đổi phải sửa cùng dữ liệu layout và kịch bản nghiệm thu. Giá, lượng thưởng, thời lượng kinh tế và điều kiện mở khóa lấy duy nhất từ chương 5–7.

### 8.1. Hệ tọa độ và dữ liệu bản đồ

- Bản đồ logic rộng 64 tile, cao 56 tile; một tile bằng 16 world pixel. World pixel độc lập với CSS pixel, độ phân giải màn hình và device pixel ratio.
- Gốc `(0,0)` ở góc trên trái; x tăng sang phải, y tăng xuống dưới. Tâm tile `(tx,ty)` có tọa độ world `((tx+0.5)*16,(ty+0.5)*16)`.
- Lưới farm gồm 6 hàng `r=0..5`, 6 cột `c=0..5`. ID ổn định `plot:r:c`; không đổi ID khi đổi camera, màu đất, hoặc dời công trình.
- Góc trên trái của ô farm là `(6+5*c,8+5*r)` theo tile. Mỗi ô chiếm 4×4 tile; khoảng cách một tile giữa hai ô là lối đi công cộng, không mua và không xây lên.
- Phạm vi 36 ô là x=6..34, y=8..36. Vành đường ngoài nằm ở x=5/35 và y=7/37; lối liên ô luôn giữ khả năng đi lại.
- Ô bắt đầu: cửa hàng tại `plot:5:2`, ruộng cà rốt tại `plot:5:3`. Nhân vật xuất hiện ở tâm tile `(21,38)`, quay về phía bắc.
- Đất chưa mua vẽ cỏ, cọc ranh và giá khi chọn. Nó vẫn là nền đi được; mua đất mở quyền sản xuất, không xây một bức tường chắn đường đi.
- Chỉ ô đã mở mới nhận công trình; việc mua phải chung cạnh với tập ô đã mở. Chạm một ô chéo chỉ hiện lý do và đánh dấu các ô cạnh có thể mua.
- `world.layout.json` giữ vùng nền, collider tĩnh, đường, cổng, điểm tương tác, điểm spawn và vùng đặt xe. State chỉ lưu phần thay đổi của người chơi.
- Vẽ và tìm đường dùng chung dữ liệu hình học đã chuẩn hóa. Không suy collider từ màu pixel hoặc kích thước vùng trong suốt của sprite.

| Khu vực | Tọa độ tile đề xuất | Kích thước/chức năng | Điểm đứng thao tác |
|---|---|---|---|
| Farm | x6..34, y8..36 | 36 ô theo công thức trên | Hàng phía nam của từng ô hoặc lối kế bên |
| Cổng farm | x18..22, y38 | Nối farm với đường chính | `(20,38)` |
| Đường chính | x2..61, y39..42 | Đường người và xe, không dùng làm ô xây | Dải đi bộ phía bắc tại y38 |
| Sông | x44..47, y0..55 | Nước không đi được, trừ cầu | Không có điểm thao tác giữa sông |
| Cầu | x43..48, y39..42 | Kết nối hai bờ, cao độ vẽ khác nước | Các tile cầu đều đi được |
| Đường đến cửa hàng | x49, y8..43 | Trục đi bộ phía đông | Kết nối các cửa shop |
| Seed Shop | x51..55, y10..13 | Nguồn giống thường trực | `(53,14)` |
| Equipment Shop | x57..61, y10..13 | Công cụ và tự động hóa | `(59,14)` |
| Animal Shop | x51..55, y19..23 | Vật nuôi/thức ăn | `(53,24)` |
| Research Center | x57..61, y19..23 | Ngoại hình cố định, nghiên cứu mở theo progression | `(59,24)` |
| Quảng trường | x50..61, y28..37 | Xe hàng, sự kiện, bảng thành tích cá nhân | `(50,33)` |
| Điểm Mystery Truck | x51..54, y29..32 | Xe bán hàng đỗ trong vịnh riêng | `(52,33)` |
| Điểm Tourist Bus | x56..61, y34..37 | Khách xuống xe, nối đường chính | `(55,37)` |
| Bệ Mega | x37..42, y23..28 | Ngoài 36 ô, một cây hoạt động | `(39,30)` |
| Sân cần cẩu | x37..42, y31..37 | Hoạt cảnh Mega; không thay collider lúc diễn | `(36,33)` để xem gần |
| Bến xuất khẩu | x49..61, y45..52 | Một bến dùng cho mọi tuyến | `(51,45)` |
| Bảng kỷ lục | x57..60, y28..30 | Kỷ lục cá nhân, không có người chơi giả | `(58,31)` |

Khoảng tọa độ trong bảng tính cả hai đầu. Asset có thể vươn ra ngoài footprint để tạo mái hoặc tán, nhưng collider và quyền xây vẫn theo footprint. Khu vực đẹp mắt ngoài đường chơi không được tạo nút tương tác giả.

### 8.2. Footprint, va chạm và dời công trình

1. Mỗi công trình kinh tế chiếm đúng một ô farm. Cửa hàng nâng tier vẫn dùng một ô; mở tầng bằng hình vẽ, không nuốt đất bên cạnh.
2. Farm chỉ có một cửa hàng. Cửa hàng được dời sang một ô đã mở ở hàng mặt tiền `r=5`; lệnh bị từ chối nếu ô đó đang chứa công trình khác.
3. Ruộng có nền đi được; sprite cây không chặn chân. Chuồng/máy dùng collider lùi vào trong ô và chừa dải thao tác phía nam.
4. Collider chuẩn của công trình 4×4 tile nằm trong vùng x+0.25..x+3.75, y+0.15..y+3.0. Biến thể có cửa riêng được khai báo collider riêng, không vượt ranh ô.
5. Người chơi có collider chân 8×8 world pixel; sprite có thể lớn hơn. Không dùng toàn bộ sprite tóc/mũ làm collider.
6. Hàng rào trang trí và các lối giữa ô là nền không xây. Mọi cấu hình hợp lệ phải còn một đường từ cổng đến điểm thao tác của mọi công trình.
7. Kho quản lý chung theo chương 5 không tiêu thêm ô farm. Kho phụ là công trình riêng có thật, chiếm một ô và cộng sức chứa theo công thức chương 5; không nhầm nó với icon mở bảng kho chung.
8. Đặt công trình hiển thị bóng preview, footprint và cửa. Preview xanh khi hợp lệ; đỏ có nhãn “Ô chưa mua”, “Đã có công trình”, hoặc “Không đủ tiền”.
9. Bấm xác nhận gửi một lệnh; đến khi nhận kết quả lưu thành công, nút không gửi lại và preview có trạng thái đang đặt.
10. Dời miễn phí giữ `buildingId`, level, recipe, lượng thức ăn, mẻ đang chạy và đầu ra chờ. Không thực hiện bán công trình cũ rồi tạo công trình mới.
11. Lúc kéo preview, công trình gốc vẫn ở vị trí cũ. `Esc`/Hủy trả lại giao diện mà không gửi lệnh kinh tế.
12. Nếu NPC đang đi qua ô đổi collider, tìm lại đường hoặc fade NPC về điểm gần hợp lệ. Không hủy giao dịch đã ghi vì hình nhân vật không đến được quầy.
13. Nếu người chơi đứng trong collider mới, lệnh đặt bị từ chối hoặc di chuyển người chơi tới ô đứng đã xác định trước trong cùng thao tác bố trí; chọn một chính sách duy nhất là **từ chối và chỉ điểm đứng cản** trong bản v2.
14. Bản 1.0 dùng **Cất công trình** và **Xây trở lại** thay cho xóa vĩnh viễn. `PackBuilding` chỉ hợp lệ khi không có vụ đang lớn/chín, mẻ đang chạy hoặc pending output; release reserve chưa tiêu trong cùng transaction, giữ ID, level và cấu hình, không hoàn tiền.
15. Cửa hàng chính và bệ Mega không được cất. Kho phụ chỉ cất khi sức chứa còn lại đủ cho toàn bộ hàng thường, hàng giữ và hàng khóa; preview nêu chính xác lượng cần giải phóng nếu thiếu.
16. Công trình đã cất nằm trong depot riêng, không đếm sức chứa nông sản và không sản xuất. `PlaceStoredBuilding` đặt lại miễn phí bằng đúng ID vào ô hợp lệ; cấu hình giữ nhưng automation của công trình để tắt tới khi người chơi bật lại.

### 8.3. Đi lại và tương tác từ xa

- Nhân vật đi 5 tile/giây ở tốc độ cơ bản; đây là tốc độ hình ảnh/đi lại, không phải hệ số sản xuất. Không bán nâng tốc độ đi để sửa nhịp kinh tế.
- Tìm đường 4 hướng trên lưới tile; không cắt góc xuyên collider. Nén các đoạn thẳng để vẽ chuyển động mượt.
- Click nền đi được: đặt đích đến và hủy đích cũ. Click đối tượng: chọn điểm đứng khả dụng gần nhất rồi xếp một ý định tương tác với ID đối tượng.
- Trong phạm vi 1.25 tile từ điểm thao tác và có đường nhìn không qua collider, thực hiện tương tác ngay.
- Nếu đang xa, hiển thị vòng đích và dòng nhỏ “Đang đến ruộng”; khi tới, đọc lại trạng thái hiện tại trước khi gửi lệnh.
- Ý định tương tác lưu `targetId` và loại hành động, không lưu giá, sản lượng hoặc `cycleId` cũ làm kết quả mặc định. Nếu chu kỳ đã đổi, mở panel hoặc báo “Ruộng đã được thu”.
- Tối đa một ý định di chuyển và một tương tác chờ. Click mới/WASD/Esc hủy ý định trước; không chạy hàng đợi 20 click mua/thu.
- Khi điểm đến bị chặn, tìm lại đường một lần sau thay đổi collider. Nếu vẫn không thể đến, dừng, giữ vị trí an toàn và hiện “Chưa có lối đi đến đây”.
- Mở bảng quản lý bằng HUD không cần nhân vật đi tới công trình. Các hành động quản lý như đổi recipe, chia hàng, xem research có thể làm từ bảng đó sau khi mở khóa.
- Tưới, thu và gieo trực tiếp dùng tương tác tại ruộng; công cụ tự động dùng command chuẩn mà không cần một nhân vật chạy đến từng ô.
- Khi cửa sổ mất focus hoặc mở input chữ, xóa trạng thái phím đang giữ để tránh nhân vật đi mãi.

### 8.4. Quy tắc input chung

| Thiết bị/cử chỉ | Điều kiện | Hành động | Chặn xung đột |
|---|---|---|---|
| PC, WASD hoặc phím mũi tên | Không gõ input, không có modal chặn | Đi theo hướng đang giữ | Hủy click-to-move trước đó |
| PC, E | Có mục tiêu hợp lệ gần nhất | Mở/thu/tưới theo action chính hiển thị | Không chọn mục tiêu ở sau panel |
| PC, click trái | Pointer-up chưa vượt ngưỡng kéo | Đi hoặc chọn đối tượng | Chỉ một hành động trên một pointer sequence |
| PC, kéo nút giữa | Con trỏ ở world | Pan camera | Không đặt đích đi |
| PC, cuộn | Con trỏ ở world, không cuộn panel | Zoom quanh vị trí con trỏ | Ngăn trang web cuộn chỉ trong vùng world |
| PC, Esc | Có panel/preview/đích chờ | Đóng lớp gần nhất → hủy preview → hủy đi | Không đóng cả ứng dụng |
| Mobile, tap | Di chuyển ≤8 CSS px, thời gian ≤350 ms | Đi hoặc chọn | Không dùng độ phân giải backing canvas để tính |
| Mobile, kéo một ngón | Di chuyển >8 CSS px | Pan camera | Hủy tap ngay khi vượt ngưỡng |
| Mobile, hai ngón | Có hai pointer trong world | Pan tâm + pinch zoom | Hủy ý định đi của cả hai pointer |
| Mobile, giữ 450 ms | Không di chuyển >8 CSS px | Mở thông tin nhanh/tooltip | Không tự mua hoặc bán khi giữ |
| Mobile, chạm nút hành động | Mục tiêu đang chọn | Thực hiện action hiện nhãn | Không yêu cầu giữ E giả trên màn hình |
| Keyboard, Tab/Shift+Tab | Trong UI | Chuyển focus theo thứ tự đọc | World không ăn sự kiện khi đang focus nút |
| Keyboard, Enter/Space | Nút đang focus | Kích hoạt một lần | Key repeat không gửi lại giao dịch |

Tất cả pointer được chuyển CSS→world bằng ma trận camera ở thời điểm pointer-up. Sau một pinch, phải có pointer-up hết rồi mới nhận tap mới. Cuộn trong bảng có ưu tiên cao hơn zoom camera. Thay đổi kích thước cửa sổ hủy cử chỉ đang dang dở và giữ đối tượng được chọn.

### 8.5. Camera và khả năng đọc

- Camera dùng world pixel và một giá trị zoom thống nhất cho vẽ/hit-test. Không lưu camera vào dữ liệu kinh tế; vị trí camera là preference có thể bỏ nếu màn hình đổi.
- Zoom chơi mặc định PC 1.5, mobile 2.0 CSS pixel/world pixel; dải cho phép 0.6–4.0. Ngưỡng này điều chỉnh bằng user setting, không đổi kích thước collider.
- Tại mức zoom gần 1, 2 hoặc 3 trong sai số 5%, có thể snap về mức nguyên sau khi gesture kết thúc. Không snap khi đang pinch làm giật tay.
- Nút “Về farm” đưa camera về cửa hàng, giữ zoom đang dùng. Nút phụ “Xem toàn farm” fit cả farm và bệ Mega trong vùng world còn nhìn thấy sau HUD.
- Follow player bắt đầu lại khi nhấn “Theo nhân vật” hoặc khi đi bằng bàn phím sau pan; pan tay luôn tạm ngưng follow.
- Camera không bay tự động khi xe xuất hiện, giá đổi hoặc có mẫu quý. Thông báo có nút “Xem” để người chơi tự chọn.
- Cần cẩu và chuyến đầu được phép dùng hoạt cảnh sau nút xác nhận; luôn có “Bỏ qua” và trả về camera trước hoạt cảnh.
- Công trình che chân nhân vật được giảm opacity phần mái/tán xuống 45%; chân, icon, outline mục tiêu vẫn rõ.
- Cây Mega đạt kích thước tối đa hình ảnh thì giữ sprite, tăng cân nặng bằng huy hiệu. Không zoom out tự động đến mức không thấy ruộng.
- Số nổi thu tiền gộp trong cửa sổ 250 ms theo nguồn và tối đa ba cụm đồng thời. Số dư HUD luôn cập nhật theo state, không đợi đếm xong animation.
- Khi có lỗi WebGL/asset, giữ state và mở panel khôi phục; không thay bằng farm trắng như một “fallback” mặc định.

### 8.6. Khung giao diện và trạng thái chung

UI là HTML/CSS trên world renderer. Một `UIStore` chỉ giữ panel mở, tab, bộ lọc, preview và pending command; state kinh tế nằm trong simulation. Query DTO chứa revision để UI biết dữ liệu hiển thị đã cũ.

| Vùng | Desktop từ 1024 CSS px | Mobile dưới 768 CSS px |
|---|---|---|
| HUD trên | Tiền, RP, mục tiêu, trạng thái lưu | Hai dòng tối đa; tiền và RP không bị cắt chữ số quan trọng |
| Thanh chức năng | Cạnh dưới hoặc trái, icon kèm nhãn | Bốn mục: Farm, Kho, Xây/Nâng, Thêm |
| Panel đối tượng | Cột phải 360–420 px | Bottom sheet tối đa 78% chiều cao khả dụng |
| Panel quản lý lớn | Modal tối đa 960×720 px | Toàn màn hình, header và action cố định |
| Mục tiêu ghim | Góc trên trái, một mục tiêu chính | Một thẻ gọn, chạm để mở nhật ký |
| Thông báo | Tối đa ba toast góc ngoài đường đi | Một toast phía trên thanh dưới; hàng đợi gộp |
| Thanh chọn số lượng | Cùng hàng input và tổng tiền | Nút 1/10/100/Max và input riêng, không tràn ngang |
| Safe area | Padding thường | Cộng vùng an toàn thiết bị vào header/footer |

- Mục tiêu kích thước chạm là ít nhất 44×44 CSS px; nút nhỏ về hình ảnh vẫn có hit area đủ lớn.
- Font nội dung tối thiểu 14 CSS px, nội dung chính mobile ưu tiên 16 px; font pixel chỉ cho tiêu đề và số ngắn nếu vẫn đọc rõ tiếng Việt.
- Không yêu cầu hover để biết giá, điều kiện, tỷ lệ mutation hoặc cách sửa lỗi. Tooltip phải mở được bằng focus/tap.
- Một modal chính tại một thời điểm. Mở chi tiết từ modal dùng đường quay lại trong cùng khung, không chồng ba lớp panel.
- Dialog xác nhận khóa focus vào các điều khiển của nó; đóng xong trả focus về nút đã mở. Nền không nhận phím di chuyển khi dialog hoạt động.
- Panel quản lý không tự dừng kinh tế. Những giá trị có thể đổi được cập nhật từ query; giao dịch vẫn kiểm tra lại lúc người chơi xác nhận.
- Chỉ rõ khi “Đang lưu”, “Đã lưu”, “Chưa lưu được” và “Chỉ xem ở tab này”; không dùng cùng một biểu tượng cho bốn trạng thái.
- Pending command khóa đúng nút đang xử lý, không làm toàn bộ game mất phản hồi. Có spinner sau 150 ms; lỗi giữ panel và lựa chọn để sửa.
- Nếu `STALE_STATE`, làm mới preview và hiện phần thay đổi; không tự mua bằng giá/số lượng khác mà chưa cho người chơi thấy.
- Mở game lần đầu hoặc sau migration không hiện cùng lúc tutorial, offline report, festival và patch notes. Thứ tự ưu tiên: lỗi lưu → khôi phục/cần lựa chọn bắt buộc → offline report → mục tiêu tutorial → thông báo thường.

### 8.7. Hiển thị số lớn và giá trị dự đoán

- Số lượng gửi command là chuỗi chữ số thập phân; input dùng dạng text với bàn phím số, không qua `parseFloat` hoặc một input làm tròn số lớn.
- Màn hình gọn dùng K/M/B/T rồi ký pháp khoa học khi cần. Nhấn vào số hiển thị giá trị nguyên đầy đủ, có nút sao chép.
- Hai giá trị rút gọn bằng nhau nhưng khác ở phần bị ẩn vẫn được so sánh chính xác. Nút “Đủ tiền” dựa vào query boolean, không so chuỗi “1.2M”.
- Nhãn lượng hàng phân biệt “Trong kho”, “Có thể dùng”, “Trên kệ”, “Đang giữ cho đơn”, “Đồ khóa” và “Chờ nhận”. Không cộng các tập đã giao nhau.
- ETA được gắn nhãn “Ước tính”; hiện giả định tỷ lệ chia, công suất và nguồn còn bật. ETA bằng 0 khi đã đủ; không có nguồn thì “Chưa thể hoàn thành” kèm nguyên nhân.
- Khi sản lượng vượt phần hiển thị, dùng cùng một icon bó hàng với số lượng; không đẻ thêm một sprite cho mỗi món.
- Preview nâng cấp tách “Công suất tăng” và “Doanh thu dự kiến tăng”. Nếu quầy đang nghẽn, không hứa doanh thu tăng theo phần trăm ruộng.

### 8.8. HUD và bảng mục tiêu

HUD thường trực hiển thị tiền, RP sau khi mở, tier cửa hàng, một mục tiêu chính, nút kho và chỉ báo lưu. Khi chưa mở RP, dành chỗ cho tiền; không vẽ 20 tài nguyên bị khóa.

| Thành phần | Nội dung | Thao tác | Trường hợp đặc biệt |
|---|---|---|---|
| Tiền | Số dư hiện tại | Mở phân tích thu/chi gần đây | Tiền tăng do quà có nhãn khác doanh thu |
| RP | Số dư và icon Research | Mở Research nếu đã mở | Trước chuyến đầu chỉ hiện ở phần thưởng xem trước |
| Mục tiêu chính | Tên việc, tiến độ, nút đến | Chọn đúng đối tượng hoặc mở đúng panel | Hoàn thành trước thì tự ghi nhận, không ép làm lại |
| Cảnh báo điểm nghẽn | Một vấn đề ưu tiên | Mở panel có cách khắc phục | Không đẩy lỗi lưu ra khỏi vị trí ưu tiên |
| Sự kiện | Icon, còn bao lâu | Xem điều kiện và giá thực | Có tối đa hai biểu tượng gọn, phần còn lại trong lịch |
| Lưu | Đã lưu/đang lưu/lỗi | Mở dữ liệu & sao lưu | Lỗi tồn tại thì không tự biến mất sau toast |

Không cho thông báo “Nâng cấp ngay!” che thao tác thu lứa đầu. Sau một lần thất bại do thiếu tiền, thông tin thiếu được đặt tại nút mua thay vì lặp toast mỗi lần query chạy.

### 8.9. Panel ruộng và cây lâu năm

- Header: tên ô, giống hiện tại, level, biểu tượng tự động hóa đang bật. Có nút đổi tên ô tùy chọn, không dùng tên này làm ID.
- `Empty`: nút Gieo; danh sách giống đủ điều kiện; số hạt và chi phí mua thiếu được hiện riêng. Gieo không âm thầm mua hạt nếu auto-buy chưa bật.
- `Growing`: tiến độ, thời gian còn lại, sản lượng dự kiến và nút Tưới nếu còn quyền tưới. Phân biệt thời gian nền với phần giảm nhờ tưới.
- `Ready`: nút Thu toàn ruộng; preview “N món, có thể có mẫu đặc biệt”. Không tiết lộ RNG chưa chốt bằng mở/đóng panel.
- `OutputBlocked`: vụ đã thu và đã chốt Lucky, nhưng một phần hàng nằm ở `field.pendingOutput`; hiện lượng chờ, chỗ kho và nút mở kho/quầy. Không roll lại khi nhận phần còn lại và không bắt đầu vụ mới trước khi pending về 0.
- Cây lâu năm: thêm nhãn “Tự ra quả; không cần hạt sau mỗi vụ”. Đổi giống cần xác nhận hủy cây hiện tại và hiển thị chính xác cái mất theo luật chương 6.
- Nút nâng ruộng hiển thị level sau mua, số lượng/vụ, thời gian/vụ, tổng giá và tác động dự báo; dùng query chung với bảng upgrade.
- Tắt Auto Planter không làm mất hạt đã chi cho vụ đang lớn. Tắt Harvester giữ cây ở trạng thái chín vào cuối vụ.
- Khi một món được tách thành mẫu, kết quả thu hiển thị “3 thường + 1 Golden”, không hiển thị “4 thường + 1 Golden” nếu tổng gốc là 4.
- Cử chỉ thu nhiều bằng công cụ gửi danh sách mục tiêu hợp lệ; UI nhận kết quả từng ô và ghi rõ ô nào chưa thu được.

### 8.10. Kho, đồ khóa và hàng chờ nhận

Các tab chính: **Hàng thường / Mẫu vật / Nguyên liệu / Hạt & công cụ / Công trình đã cất / Chờ nhận**. Tab là bộ lọc trên các vị trí dữ liệu thực, không tạo bản sao món hàng.

| Trạng thái hoặc vùng | Nội dung bắt buộc | Hành động cho phép |
|---|---|---|
| Kho trống | “Thu hoạch để có hàng”, nút về ruộng gần chín | Xem giống, xem sức chứa |
| Hàng thường | Icon, tên, qty có thể dùng, giá cơ bản | Đưa lên kệ, giữ cho máy, cấp cho đơn |
| Hàng đã giữ | Số lượng, máy/đơn sử dụng, trạng thái | Mở đối tượng đích; không bán trực tiếp |
| Mẫu vật khóa | Size, mutation, cân nặng, nguồn, icon khóa | Xem, trưng bày, chủ động mở khóa |
| Gần đầy | Lượng dùng/tổng, ETA đầy nếu tính được | Bán/bổ sung kệ/nâng kho |
| Đầy | Nguồn đang dừng, vị trí chờ đầu ra | Mở cảnh báo điểm nghẽn, giải phóng chỗ |
| Chờ nhận | Lý do: hủy đơn/hoàn hàng/đầu ra đang chờ | Nhận phần vừa chỗ hoặc tất cả nếu đủ |
| Công trình đã cất | Loại, level, ID, cấu hình giữ, không hoạt động | Xây trở lại vào ô trống; không hiện nút mua lại |
| Không có kết quả lọc | Bộ lọc đang áp dụng | Xóa bộ lọc; không báo “Bạn mất hàng” |

Chọn nhiều SKU thường có preview tổng số lượng và sức chứa kệ. Nếu chỉ một phần vừa, nút nói “Chuyển N món”; không hiển thị “Tất cả” khi thực tế chỉ chuyển được một phần. Đồ khóa và đồ trưng bày không được chọn mặc định trong thao tác hàng loạt.

### 8.11. Quầy hàng, kệ và bảng quản lý cửa hàng

- Header: tier, tên cửa hàng, lượng trên kệ/tổng sức chứa, tốc độ bán hiện tại và doanh thu/phút đo theo cửa sổ gần đây.
- Tab Kệ: hàng theo SKU; qty trên kệ; qty sẵn trong kho; giá lúc này; biểu tượng nhu cầu và thời điểm hết buff.
- Tab Nâng cấp: tier kế tiếp và các nhánh Store Level; không gộp tier ngoại hình với cấp công suất thành một con số khó hiểu.
- Tab Tự động: Auto Stocker bật/tắt; ưu tiên SKU; mức giữ kho; chỉ những tính năng đã mở mới được chỉnh.
- Tab Phân tích: sản xuất/phút, tiêu thụ cho máy, xuất khẩu, bán lẻ, lượng tồn thay đổi; mỗi dòng có cùng đơn vị/phút.
- Nút “Tiếp hàng nhanh” chuyển hàng thường theo chính sách ưu tiên hiện tại, giới hạn sức chứa; không lấy hàng dành cho máy, hợp đồng, hoặc mẫu được bảo vệ.
- Kệ trống có biểu tượng rỗng, biển “Cần tiếp hàng” và nút lấy từ kho. Nếu kho cũng trống, dẫn tới ruộng gần chín hoặc nguồn ngừng.
- NPC lấy hàng chỉ là minh họa. Biên lai kinh tế quyết định kệ vơi, số tiền và tiến độ tutorial.
- Biên lai mở rộng gồm SKU, lượng, giá cơ bản, hệ số áp dụng, tiền nhận; tách nhu cầu thị trường khỏi combo Rush.
- Sau Rush hiện đúng một báo cáo: món bán, doanh thu, thời gian kệ trống, phần chưa bán và một gợi ý. Đóng báo cáo không cộng tiền lần nữa.
- Nếu nâng cấp không làm tăng throughput vì nghẽn khác, hiện nhãn “Hiện đang thiếu hàng” hoặc “Hiện đang nghẽn thanh toán” bên cạnh preview.

### 8.12. Xây dựng, nâng cấp và cửa hàng mua vật tư

- Danh mục xây dựng chia Ruộng/Vườn, Chuồng, Máy, Kho phụ, Trang trí; mỗi thẻ có footprint, giá, nguồn đầu ra và điều kiện mở.
- Công trình chưa triển khai trong phase không có thẻ mua hoạt động. Tính năng đã triển khai nhưng chưa mở có điều kiện cụ thể, không dùng “Sắp ra mắt” để che một luồng thiếu.
- Mua đất mở preview ô mới và giá theo số ô đang sở hữu. Nếu một thao tác khác đã mở đất, giá được tính lại trước xác nhận.
- Panel upgrade dùng cùng hàng điều khiển **1 / 10 / 100 / Tối đa**. Tổng giá phải bằng tổng các cấp liên tiếp, không lấy giá cấp đầu nhân số cấp.
- “Tối đa” hiển thị số cấp và tiền còn lại trước khi mua. Nếu không mua được một cấp, nút bị khóa và hiển thị số tiền thiếu.
- Seed Shop có tab Giống cơ bản luôn còn, Danh sách luân phiên và Quà hướng dẫn. Thẻ ưu đãi ghi giá, lượng còn theo giống và thời gian đổi kỳ, mã kỳ chỉ hiện khi debug. Hết ưu đãi thì khóa mua ở thẻ này và cho mở danh mục giá chuẩn riêng.
- Mua sát lúc đổi kỳ nếu offer cũ hết hạn phải làm mới thẻ và hỏi chọn lại; không tự chuyển sang món mới ở cùng vị trí.
- Equipment Shop giải thích từng công cụ tác động việc nào, cần đầu vào gì, bật ở đâu; công cụ mua xong có nút “Thiết lập”.
- Animal Shop hiển thị loài, sản phẩm, chu kỳ, thức ăn và chuồng cần dùng. Có nút mua thức ăn chuẩn ngay cả khi chưa mở nguồn tự sản xuất tương ứng.
- Mua/vật tư dùng confirmation gọn khi tổng giá đáng kể hoặc vật phẩm quý; các lần mua hạt thường giữ một chạm với tổng giá rõ trước nút.
- Giá không tăng theo tiền đang có. UI không tự tính thuật toán giá riêng từ rank hoặc số dư.
- Panel công trình có nút Cất trong menu quản lý. Nếu đang hoạt động, nút giải thích cần dừng/thu/nhận hết output trước; không tự hủy vụ hoặc mẻ để cất cho tiện.
- Khi xây từ depot, header ghi “Xây trở lại · Miễn phí”, giữ level trước đó và cho xem vị trí mới; sau đặt hiện lời nhắc bật automation nếu muốn tiếp tục chạy.

### 8.13. Máy chế biến và chuồng vật nuôi

| Trạng thái | Dòng chính | Thanh phụ | Hành động tiếp theo |
|---|---|---|---|
| Chưa chọn công thức | “Chọn sản phẩm muốn làm” | Các recipe đã mở | Chọn recipe và xem input/output |
| Có thể chạy | “Sẵn sàng làm N mẻ” | Nguyên liệu sẽ tiêu, đầu ra sẽ có | Bắt đầu/bật tự động |
| Đang chạy | Recipe, số mẻ, thời gian còn | Đầu vào đã dùng, đầu ra dự kiến | Xem/nâng cấp/dời; không hoàn tiền giả |
| Thiếu nguyên liệu | “Thiếu 2 táo” | Nguồn có thể bổ sung | Về ruộng/mở kho/đổi recipe kế tiếp |
| Đầu ra kẹt | “N sản phẩm đang chờ chỗ” | Kho còn/tổng | Chuyển hàng hoặc nâng kho |
| Thiếu thức ăn | “Chuồng tạm dừng” | Loại thức ăn, số chu kỳ hỗ trợ | Mua/nạp thức ăn |
| Tắt tự động | “Đã tắt chạy tiếp” | Mẻ hiện tại vẫn hoàn tất nếu đã bắt đầu | Bật lại hoặc chọn thao tác tay |

Máy có hai vùng tách biệt “Mẻ đang chạy” và “Công thức mẻ tiếp”. Đổi recipe khi máy đang chạy chỉ đổi mẻ tiếp; muốn thêm hủy mẻ phải thiết kế riêng, không tự hoàn nguyên đầu vào. Chuồng không hiển thị thú chết/đói sắp chết: thiếu thức ăn chỉ dừng sản xuất. Đổi số lượng mẻ song song luôn preview tổng nguyên liệu, không hứa cấp máy cao tự sinh đầu vào.

### 8.14. Mega Crop và bộ sưu tập

- Bệ trống: nút gieo, giống Mega được phép, chi phí và thời gian cơ bản tới ngưỡng cẩu; quà đầu tiên là entitlement đã lưu.
- Đang lớn: cân hiện tại, kỷ lục, ngưỡng cẩu, buff tưới, nguồn dinh dưỡng đã dùng. Nút tưới nói rõ thời gian tác dụng và cooldown.
- Bón/cho hấp thụ: danh sách hàng thường có thể dùng, số lượng, lợi ích dự kiến và tổng hàng bị tiêu. Không chọn sẵn mẫu quý, đồ khóa, hàng trên kệ hoặc hàng đang giữ.
- Đủ nhổ: hai nút “Gọi cẩu” và “Chăm tiếp”. Không tự nhổ chỉ vì đã tới ngưỡng hoặc người chơi offline.
- Sau `HarvestMega` thành công, mở hoạt cảnh rồi `ResolveMega`. Nếu bỏ qua hoạt cảnh, cùng một màn lựa chọn bán hoặc lưu mẫu xuất hiện.
- Lựa chọn đang chờ được ghim trong HUD sau reload. Không cho gieo cây thứ hai để bỏ qua trạng thái này.
- Giá bán xem trước được ghi theo snapshot thu hoạch. Chọn bán xong mẫu biến mất khỏi nơi sở hữu; chọn trưng bày giữ một ID, không tạo bản sao phần thưởng.
- Collection Index có tab Giống / Size / Mutation / Kỷ lục / Trưng bày. Ô chưa sở hữu hiện bóng và điều kiện nguồn, không tiết lộ thông tin sai về xác suất.
- Thẻ mẫu: icon, giống, size, mutation, trọng lượng, vụ nguồn, ngày nhận, giá cơ bản/giá bán xem trước, trạng thái khóa và vị trí hiện tại.
- So sánh mẫu mới với kỷ lục cũ dùng cùng đơn vị và quy tắc so sánh; không gắn “Kỷ lục” chỉ vì sprite to hơn.
- Bán mẫu được bảo vệ cần mở khóa chủ động rồi xác nhận bán mẫu cụ thể. Bán hàng loạt không được gom vào một nút “Bán tất cả” mơ hồ.
- Khi cất khỏi showcase, xóa tham chiếu trưng bày; mẫu quay về vị trí hợp lệ theo state. Không cộng một món mới vào tổng hàng.
- Bộ sưu tập lớn dùng phân trang/virtual list; giữ vị trí cuộn khi quay từ chi tiết, không dựng hàng nghìn card cùng lúc.
- Lô mẫu hiếm gộp offline hiển thị giống/size/mutation, tổng số món, khoảng cân đã ghi và mẫu tốt nhất còn giữ. Không có nút “mở lô” dựng lại cân nặng từng món chưa được lưu.
- Bán một phần lô gộp dùng qty chính xác; trưng bày chỉ chọn mẫu tốt nhất có bản ghi chính xác hoặc mẫu được đặt tên. Giá không tự nhân thêm cân nặng ngoài công thức size/mutation/Double Money ở chương 6.

### 8.15. VIP và các đề nghị mua đặc biệt

- Khi quyền hướng dẫn đã mở mà thiếu hàng, gợi ý “Để ít nhất 2 món cùng loại trong kho hoặc trên cùng một kệ” kèm lối mở kho. Chưa hiện đồng hồ hoặc nút giao. Thẻ VIP khi phát có tên khách hư cấu, SKU, số lượng, giá đề nghị, giá cơ bản và giá quầy để so, thời hạn và nút nhận/từ chối.
- Mở preview với nguồn đủ lượng, ưu tiên kho thường. Người chơi có thể chọn riêng kệ hợp lệ nếu offer cho phép. Hiện rõ location và qty trước khi xác nhận. Không tự đổi nguồn, rút đồ khóa hoặc lấy đồ đang giữ.
- Đề nghị hướng dẫn chỉ dùng hàng thường. Nếu một đề nghị đặc biệt khác yêu cầu mẫu, người chơi phải chọn mẫu cụ thể. Không tự chọn mẫu trưng bày.
- Hết hạn trong khi panel đang mở chuyển sang thẻ hết hạn; chấp nhận cũ trả `EXPIRED_OFFER`, không cấp tiền và không lấy hàng.
- Khách đặc biệt không cướp focus hoặc đứng chặn điểm tương tác. Có thể bỏ qua và tiếp tục loop chính.
- Nút từ chối không làm giảm progression và không cắt nguồn hàng cơ bản. Lưu kết quả đã xử lý để reload không phục hồi cùng offer.

### 8.16. Export: từ chọn đơn đến lặp tự động

Panel có bốn tab **Đơn có sẵn / Đơn đang chạy / Tuyến / Tự giao**. Header luôn hiện tuyến đang chọn và số chỗ đơn hoạt động; tab Research có lối tắt sau chuyến đầu.

| Màn/trạng thái | Dữ liệu bắt buộc | Điều khiển | Lỗi/ngoại lệ phải xử lý |
|---|---|---|---|
| Chưa mở bến | Tier hiện tại, số SKU đã bán, điều kiện còn thiếu | Mở cửa hàng hoặc nguồn SKU còn thiếu | Không chỉ ghi “Đạt cấp cao hơn” |
| Danh sách ba offer | SKU, lượng, tiền, RP, loại, ETA, thời hạn nếu có | Chọn xem chi tiết, nhận một đơn | Offer thay đổi phải làm mới snapshot trước nhận |
| Xem trước nhận | Lượng cần, lượng có thể dùng, tỷ lệ chia, các nguồn | Nhận đơn, quay lại | Không lấy hàng khi chỉ xem preview |
| Active | Mỗi SKU đã giữ/cần, ETA từng dòng và cả đơn | 0/25/50/75/100%, nạp hàng có sẵn, hủy | Hàng đang trong recipe không được tính hai lần |
| Không có nguồn | Dòng đỏ tên nguyên nhân cụ thể | Bật nguồn/đổi recipe/tăng tỷ lệ | ETA là “Chưa có nguồn”, không là 999 năm |
| Ready | Tất cả dòng đủ, tiền/RP chốt | Giao; hủy trước giao | Không thay giá theo demand lúc bấm |
| Ready, xe chưa về | “Đã đủ hàng · Xe trở lại sau {time}” | Xem hàng; hủy nếu muốn | Giao bị khóa tới mốc vehicle availability |
| Delivering UI | Receipt đã ghi; hoạt cảnh đại diện | Bỏ qua | Lưu lỗi trước receipt thì giữ đơn Ready |
| Delivered | Tiền/RP đã nhận, tuyến tiến độ mới | Research, nhận tiếp | Đóng/mở báo cáo không trả thưởng thêm |
| Cancel preview | Hàng hoàn từng SKU, phần vào kho/chờ nhận | Xác nhận hủy hoặc quay lại | Không RP; không mất hàng nếu kho đầy |
| Hàng đợi | Tối đa ba đơn/mẫu theo luật | Đổi thứ tự, bỏ mục, bật lặp | Không nhận sự kiện và không đổi tuyến ngầm |

- Nút tỷ lệ chia là năm lựa chọn rõ; dưới chúng hiện “Xuất X/phút · Bán lẻ còn Y/phút” theo nguồn hiện tại, kèm nguyên liệu đã giữ.
- Nạp hàng có sẵn vào đơn dùng lượng có thể dùng sau khóa/dự trữ; có preview. Chỉnh tỷ lệ không tự rút ngược hàng đã ký gửi.
- Khi đơn thiếu ít hơn phần được chia, UI cho thấy lượng dư trở về dòng bán lẻ/kho. Tổng hàng trước và sau phải giải thích được.
- Auto Dispatch mở sau đủ số chuyến trong chương 7; trước đó thẻ có tiến độ cụ thể. Khi đã mở, bật/tắt miễn phí, không đặt yêu cầu Research khác để khóa lại.
- Thiết lập lặp nói rõ “Lặp mẫu ở tuyến này; mỗi chuyến có mã mới”. Nếu nguồn không còn khả dụng, giữ trạng thái và lý do dừng, không đổi sang đơn khó hơn.
- Màn Tuyến hiển thị năm chuyến và đơn mốc riêng; không cộng một chuyến thường vừa đủ năm thành đơn mốc nếu chưa giao đúng hợp đồng đó.
- Sau tuyến 10, nút Galaxy hiện bậc, hệ số khối lượng, RP và ETA dự kiến; vẫn có đường quay về tuyến thấp hơn.
- Thời gian quay đầu xe là quyết định `WEB_BALANCE_V2`: tutorial đầu 0, Express 60 giây, Standard/đơn mốc 180 giây, Bulk 600 giây trên đồng hồ sản xuất. Tiền/RP vẫn trả ngay khi Dispatch thành công; có thể nhận và gom đơn kế tiếp trong lúc xe quay đầu.
- ETA giao được là thời điểm muộn hơn giữa đủ hàng và xe sẵn sàng. Countdown xe được đổi sang thời gian thực theo hiệu suất đang áp dụng; không ghi “60 giây thực” cho khoảng offline đang chạy 70%.

### 8.17. Research, mastery, rank và kế hoạch trước khi rời game

- Research ba cột trên desktop, ba tab trên mobile. Mỗi node có level, hiệu ứng hiện tại, hiệu ứng sau mua, giá RP và điều kiện.
- Node chạm trần hiện “Đã đạt trần” cùng lựa chọn công suất thay thế theo chương 7. Không tiếp tục thu RP cho level không có hiệu ứng.
- Preview không nói “Tăng 5% thu nhập” nếu node chỉ tăng sản lượng. Hiển thị đúng chỉ số và cảnh báo nghẽn đang có.
- Mua research cập nhật ví/RP/node trong cùng receipt; animation ánh sáng chỉ phản ánh kết quả đó.
- Mastery cho từng giống hiển thị tiến độ từ vụ hợp lệ, mốc đã mở và mốc tiếp. Bán/chia lô không tăng số vụ.
- Rank hiển thị doanh thu trọn đời riêng với tiền đang có. Tiêu tiền không làm thanh rank giảm.
- Kế hoạch trước khi rời game là panel tự chọn, không chặn đóng trang. Nó tóm tắt nguồn bật, hạt/thức ăn, kho, đơn lặp và điểm dừng sớm nhất.
- Panel cho xem kết quả dự đoán ở 1/4/8 giờ theo cùng mô phỏng query; ghi rõ là dự đoán, không cộng thưởng trước.
- Nếu không có Harvester, panel nói “Ruộng chín rồi sẽ dừng”. Nếu tự mua giống tắt/hết ngân sách, hiện số chu kỳ còn đủ.
- Nút sửa đưa tới đúng cấu hình, sau đó quay lại panel với dự báo mới. Không tự bật một công cụ hoặc tự chi tiền dưới danh nghĩa tối ưu.

### 8.18. Báo cáo quay lại, lưu dữ liệu và cài đặt

| Màn | Nội dung chính | Nút chính | Quy tắc an toàn |
|---|---|---|---|
| Đang tính offline | Giờ vắng, đoạn đã tính, trạng thái tiến trình | Tạm dừng sau checkpoint; tiếp tục tính | Không cho thao tác kinh tế cho tới khi xử lý xong khoảng vắng |
| Báo cáo quay lại | Tiền ròng, chi phí giống/thức ăn, RP, chuyến, sản lượng, mẫu nổi bật, thời gian ngừng | Tiếp tục; sửa điểm nghẽn | Đóng chỉ ẩn; thưởng đã commit trước khi mở |
| Tiếp tục | Tên farm, thời gian lưu, build/schema nếu cần | Tiếp tục | Không chọn backup âm thầm thay current hợp lệ |
| Xuất save | Tên file, ngày lưu, phiên bản | Tải JSON | Không gửi save lên dịch vụ khác |
| Nhập save preview | Farm, tiền, thời gian, version, cảnh báo ghi đè | Xác nhận nhập hoặc hủy | Parse/validate trước; backup bản cũ; không merge hai ví |
| Khôi phục backup | Mốc backup và dữ liệu chính | Khôi phục có xác nhận | Giữ bản lỗi để xuất phục vụ sửa |
| Lỗi lưu | Nguyên nhân đọc được, lần lưu thành công cuối | Thử lại, xuất bản đang có | Không báo “Đã lưu” nếu write thất bại |
| Tab chỉ xem | Farm hiện tại và quyền ghi đang ở tab khác | Đọc lại, yêu cầu nhận quyền khi hợp lệ | Các nút mua/claim/giao bị khóa |
| Farm mới/reset | Việc sẽ mất, lựa chọn xuất save | Xuất trước; xác nhận reset | Không gán reset cho một lần bấm nhầm ở HUD |

Cài đặt gồm nhạc/SFX/ambience riêng, tổng âm lượng, chất lượng, giảm chuyển động, tắt nháy, hiện số đầy đủ/rút gọn, cách điều khiển, ngôn ngữ vi, tên farm và dữ liệu. Nút trợ giúp giải thích lưu trên trình duyệt này và cách chuyển máy bằng JSON. Không hứa cloud save hoặc máy chủ chạy 24/7.

### 8.19. Bảng lỗi và lời nhắc cho người chơi

| Mã từ command | Câu hiển thị mặc định | Cách xử lý UI |
|---|---|---|
| `STALE_STATE` | “Thông tin vừa thay đổi. Xem lại trước khi xác nhận.” | Refresh preview, giữ panel, yêu cầu bấm lại |
| `NOT_ENOUGH_MONEY` | “Cần thêm {amount} tiền.” | Highlight tổng giá và cách kiếm thông thường |
| `NOT_ENOUGH_ITEMS` | “Còn thiếu {qty} {item}.” | Link nguồn hoặc kho, không rút từ đồ khóa |
| `CAPACITY_FULL` | “Chưa đủ chỗ nhận hàng.” | Hiện vị trí đầy và nút giải phóng/nâng kho |
| `LOCKED_ITEM` | “Món này đang được bảo vệ.” | Mở chi tiết món, không tự mở khóa |
| `NOT_UNLOCKED` | “Cần hoàn thành {requirement}.” | Link đúng mục tiêu còn thiếu |
| `INVALID_PLACEMENT` | “Không thể đặt ở ô này: {reason}.” | Giữ preview tại chỗ, tô vùng sai |
| `NOT_READY` | “Chưa sẵn sàng: {remainingOrReason}.” | Cập nhật trạng thái và action hiện tại |
| `TRANSPORT_BUSY` | “Đã đủ hàng. Xe trở lại sau {time}.” | Giữ đơn Ready, đếm tới mốc xe sẵn sàng |
| `ALREADY_APPLIED` | Không toast đỏ; hiển thị kết quả đã có | Dừng pending, không phát thưởng mới |
| `EXPIRED_OFFER` | “Ưu đãi này đã kết thúc.” | Đổi sang danh sách hiện tại |
| `INVALID_PAYLOAD` | “Lựa chọn chưa hợp lệ. Hãy chọn lại.” | Giữ giá trị an toàn, ghi log kỹ thuật cục bộ |
| `READ_ONLY_TAB` | “Tab này đang ở chế độ xem.” | Mở hướng dẫn nhận quyền ghi |
| `SAVE_FAILED` | “Chưa lưu được thay đổi này.” | Giữ receipt chưa thành công; hiện sao lưu/khôi phục |

Không đưa stack trace, IndexedDB transaction code hoặc tên nội bộ dài vào toast người chơi. Chi tiết kỹ thuật chỉ nằm trong màn hỗ trợ có nút sao chép và bản log người dùng chủ động xuất.

### 8.20. Hướng dẫn theo hành động và đường phục hồi

`tutorial.completedFlags`, `grantReceipts` và trạng thái kinh tế là ba khái niệm riêng. Bỏ hướng dẫn chỉ ẩn lời nhắc; không xóa grant, không hoàn lại tiền và không khóa chức năng đã mở. Khi bước đã hoàn thành trước lúc được ghim, ghi nhận ngay từ state/event, không bắt làm lần hai.

| ID bước | Mục tiêu hiển thị | Sự kiện hoàn thành | Hỗ trợ khi bị kẹt |
|---|---|---|---|
| `tut.sow_first` | Gieo luống cà rốt đầu | Vụ đầu được tạo thành công | Tô ruộng, hiện quyền gieo miễn phí một lần |
| `tut.first_harvest` | Thu cà rốt đã chín | `Harvest` thành công trên vụ hợp lệ | Giữ nút Thu nổi ở ruộng; chỉ ETA nếu chưa chín |
| `tut.first_sale` | Bày hàng và đợi khách trả tiền | Biên lai bán lẻ đầu có qty>0 | Tô quầy, nút tiếp hàng; không coi thu hoạch là bán |
| `tut.buy_plot_3` | Mở thêm một ô đất | Số ô sở hữu đạt ít nhất ba | Hiện giá 250 và tiến độ tiền từ nguồn thường |
| `tut.lucky_sample` | Xem mẫu Golden đầu tiên | Mẫu hướng dẫn đã được cấp một lần | Mở thẻ Khóa/Bán; không ép bán để đi tiếp |
| `tut.store_2` | Nâng thùng gỗ thành bàn | Tier cửa hàng đạt ít nhất hai | Mở upgrade và số tiền còn thiếu |
| `tut.mega_sow` | Gieo cây kỷ lục | Mega cycle đầu được tạo | Dẫn tới bệ, giữ entitlement nếu chưa dùng |
| `tut.sprinkler` | Mở tưới tự động | Công cụ được mua/mở và thấy cấu hình | Hiện ô áp dụng, không đòi đứng nhìn đủ chu kỳ |
| `tut.apple_gift` | Nhận giống táo thử | Grant chung xe/shop được claim | Xe vắng thì cùng quà xuất hiện tại Seed Shop |
| `tut.rush_1` | Chuẩn bị hàng cho xe khách | Rush đầu kết thúc và báo cáo tồn tại | Nếu trước khi bắt đầu hết hàng thì giữ lượt |
| `tut.restaurant` | Giao 8 cà rốt cho nhà hàng | Đơn riêng hoàn tất, kit chuồng và thức ăn cấp một lần | Không yêu cầu mở Export; chỉ hàng thường |
| `tut.mega_lift` | Gọi cẩu và quyết định cây đầu | Mega receipt có kết quả bán/trưng bày | Reload trở lại lựa chọn chờ, không gieo cây mới |
| `tut.juice_1` | Làm và bày nước táo | Nước táo đầu được sản xuất; hướng dẫn bán tiếp nếu chưa bán | Ba táo hướng dẫn được giữ cho recipe; đã dùng thì trồng tiếp |
| `tut.weather_rain` | Xem ảnh hưởng của mưa | Đã thấy thẻ thời tiết sau khi sự kiện hợp lệ bắt đầu | Mưa hướng dẫn một lần nếu chưa gặp tự nhiên |
| `tut.harvester` | Cho ruộng tự thu | Công cụ đã mở; một auto harvest hợp lệ được quan sát | Hiện công cụ tắt hoặc kho đầy nếu chưa tự thu |
| `tut.store_4` | Mở Tiệm trái cây | Tier cửa hàng đạt ít nhất bốn | Nêu tiền/điều kiện thiếu, không khóa bằng phút 20 |
| `tut.vip_1` | Xem một đề nghị hướng dẫn theo §6.11 | Đã xem rồi nhận, từ chối hoặc hết hạn. Chưa xem mà hết hạn thì có thể gọi lại | Không bắt phải chấp nhận để mở bến |
| `tut.export_1` | Giao chuyến xuất khẩu đầu | `DispatchOrder` tạo receipt hợp lệ | Dẫn tỷ lệ chia, nêu nguồn bị thiếu |
| `tut.research_1` | Mua công nghệ đầu tiên | `BuyResearch` thành công | Đưa ba lựa chọn đủ RP, giải thích hiệu ứng |

Thứ tự ghim dùng đường chính từ gieo → bán → đất → cửa hàng → dây chuyền → bến → nghiên cứu. Mega, Lucky, xe hàng, VIP và thời tiết là nhánh phụ; chỉ ghim một nhánh phụ khi nó có thể làm ngay và không giành chỗ mục tiêu chính. Nâng tier 3, Auto Planter và các bước cần cho dây chuyền vẫn có mục tiêu hệ thống dù không cần thêm một quà tutorial riêng.

Golden bảo đảm xét ở lần thu cà rốt hợp lệ đầu tiên sau khi đã mua ô thứ ba; không dùng số lần thu cố định khiến nhiều ruộng làm lệch nhịp. Lượt Rush đầu có nút gọi khi đã bán và có hàng; gợi ý gọi sau tier 3 hoặc gói táo, không tự ép một mốc phút. Sau nước ép đầu, nếu chưa từng gặp mưa, nhánh thời tiết cho nút xem mưa hướng dẫn một lần.

### 8.21. Quy tắc chống kẹt hướng dẫn

- Hết tiền, hết hạt và không còn tài sản/hàng/đầu ra có thể tạo thu nhập: query cứu trợ cho biết có đủ điều kiện hay không; nút nhận dùng grant chuẩn, không chạy vòng cấp tiền.
- Người chơi đem bán quà táo: giải thích giống lâu năm và đường trồng lại; không cấp lại ba táo bằng reload hoặc mở lại nhiệm vụ.
- Hết chỗ đặt chuồng: kit chờ trong kho công cụ, chưa tính là đã đặt. Ghim mục tiêu mua/dời ô hợp lệ; không tự ghi đè ruộng.
- Bỏ lỡ Mystery Truck: gói táo dùng cùng grant ID ở shop, không bị mất và không nhận hai nơi.
- Không mua quầy tier 3 trước Rush: vẫn cho xem Rush khi hợp lệ, báo công suất thật; tutorial không bịa doanh thu để bù.
- Rời game trong lúc Rush: tiếp tục theo đồng hồ/simulation đã lưu, báo cáo lúc quay lại; không tạo Rush thứ hai vì chưa thấy cutscene kết thúc.
- Giao đơn đầu trước khi panel Research được giới thiệu: RP và unlock đã có; mở lại chỉ hướng dẫn, không cấp thêm RP.
- Đã mở automation trước lời nhắc: kiểm tra bật/tắt và nguồn, không yêu cầu mua lại công cụ.
- Không phục vụ VIP hoặc không trưng bày Golden: không chặn Export; đó là lựa chọn của người chơi.
- Chọn bỏ hướng dẫn từ đầu: các điều kiện mở khóa vẫn đọc được trong Nhật ký; quyền quà thiết yếu còn hiển thị tại nguồn tương ứng.

<a id="mfm-9"></a>

## 9. Mỹ thuật, âm thanh, sự kiện và quan sát

### 9.1. Ngôn ngữ hình ảnh thống nhất

Web dùng pixel art nhìn từ trên xuống có thấy mặt trước, mái và bóng chân. Giữ cảm giác nông trại nhỏ phát triển thành cơ sở kinh doanh trong cùng bố cục. Mục tiêu là nhận ra công việc và mặt hàng ngay ở zoom chơi bình thường; độ chi tiết bổ sung không được che thông tin.

| Vai trò màu | Màu gợi ý | Cách dùng | Dấu nhận diện ngoài màu |
|---|---|---|---|
| Nền cỏ | `#729B56`, sáng `#94B86B` | Mảng lớn và đường viền farm | Cụm cỏ thưa, ranh đất rõ |
| Đất canh tác | `#8F5E42`, tối `#664132` | Luống và đất mới mở | Vạch luống theo hàng |
| Đường | `#D2B98B`, tối `#AF956D` | Lối chính và lối ô | Viền/sỏi, tương phản với ruộng |
| Nước | `#4D91AA`, sáng `#73B8C6` | Sông và phản sáng | Gợn liên tục, bờ rõ |
| Tương tác được | `#F3D477` | Viền chọn và cửa shop | Icon tay/nhãn hành động |
| Thành công/sẵn sàng | `#82C97B` | Cây chín, mẻ xong | Dấu kiểm và icon sản phẩm |
| Cần chú ý | `#E1A24B` | Sắp đầy, thiếu nguồn | Tam giác và mô tả chữ |
| Lỗi/bị khóa | `#C95F58` | Không đặt được, hết hạn | Dấu X/khóa và lý do |
| RP/công nghệ | `#8E8DD0` | Research | Biểu tượng kính nghiên cứu |
| Mutation quý | Theo từng mutation | Viền, hạt hiệu ứng có giới hạn | Badge chữ/shape khác nhau |

Đây là palette khởi đầu, không phải yêu cầu màu sắc của thương hiệu đã có. Chỉ đổi palette theo một bảng nguồn; không để từng asset dùng một hệ bóng/viền khác nhau. Đường viền ngoài sprite 1 world pixel ở kích thước gốc, hạn chế viền đen hoàn toàn trên mọi chi tiết.

### 9.2. Manifest asset bắt buộc

Mỗi asset phải có `assetId`, `category`, `sourcePath`, `atlasKey`, `frameRect`, `anchor`, `visualBounds`, `shadowKey`, `animationId`, `licenseOrOrigin` và `usageIds`. Với sprite nhiều frame thêm hướng, số frame và frame duration. `sourcePath` là nguồn làm việc; build chỉ đóng gói atlas/font/audio cần dùng.

| Nhóm | Số lượng tối thiểu cho 1.0 | Kích thước gốc gợi ý | Trạng thái bắt buộc |
|---|---:|---|---|
| Tile nền | ≥24 loại gồm biến thể | 16×16 | Cỏ, đất, đường, rìa, góc, bờ nước, cầu |
| Ruộng | 4 lớp nền/viền, dùng chung | 64×64 theo ô | Chưa gieo, gieo, ẩm, chọn |
| Cây thường | 17 giống ×5 giai đoạn | 16×24 hoặc 24×32/cây | Gieo, mầm, non, lớn, chín |
| Cây lâu năm | Đủ giống đánh dấu perennial | 32×48 hoặc 48×64 | Chưa có quả, lớn quả, chín, vừa thu |
| Sản phẩm/icon | Mọi SKU ở chương 5 | 24×24, xuất UI2× | Nguyên liệu và thành phẩm khác nhau rõ |
| Cửa hàng | 9 tier | 64×64 đến 80×112 hình vẽ | Empty/low/medium/full kệ, không đổi footprint |
| Máy | 6 loại | 64×64 hoặc 64×80 | Idle, running, blocked, output ready |
| Chuồng | Theo đủ loài/biến thể content | 64×64 đến 64×80 | Có thức ăn, hoạt động, tạm dừng |
| Kho phụ | Một bộ theo mốc nâng kho | 64×64 đến 64×80 | Hoạt động, gần đầy, đầy, icon trong depot |
| Công cụ | 7 cấp automation + máy kéo | 24×24 icon; sprite tùy chức năng | Bật/tắt, khóa, đang làm việc |
| Nhân vật | 1 bộ avatar đầu tiên | 16×24 hoặc 24×32 | 4 hướng đứng/đi; tưới; thu; mang hàng |
| NPC khách | ≥4 silhouette, đổi palette có kiểm soát | 16×24 hoặc 24×32 | Đi, chọn hàng, thanh toán, rời |
| VIP | ≥3 silhouette theo content | 24×32 hoặc 32×48 | Chờ, giao dịch, rời |
| Xe hàng | 1 thân xe + nhóm hàng khác icon | 64×40 hoặc 80×48 | Đến, đỗ, sắp rời |
| Tourist Bus | 1 bộ rõ biểu tượng khách | 96×48 | Đến, mở cửa, rời |
| Xuất khẩu | 10 phương tiện/tuyến + huy hiệu Galaxy | Tối đa 128×96 ở bến | Idle, loaded, depart |
| Mega | ≥5 silhouette kích thước, mutation overlay | 32×48 đến tối đa 128×160 | Đang lớn, đủ cẩu, nhổ, trưng bày |
| Cần cẩu | 1 bộ cần/xe/dây tách lớp | Tối đa 128×128 | Nghỉ, móc, nâng, đưa hàng |
| Thời tiết | Bộ mưa/tuyết/gió/sấm/cầu vồng/thiên thạch/cực quang | Particle/tile/overlay | Full và reduced-motion |
| UI | Bộ icon tab, trạng thái, khóa, tiền, RP | 20×20 hoặc 24×24 | Bình thường, focus, disabled, selected |

Số cây minh họa tối đa mỗi ruộng gần camera là 49 theo nguồn, nhưng cấu hình chất lượng bình thường ưu tiên 9–16 cây để đọc tốt trên điện thoại. Tăng sản lượng tới hàng tỷ không tăng số cây vẽ. Mỗi giống mới phải đủ icon, năm giai đoạn, silhouette chín, tên tiếng Việt và nguồn âm thanh dùng lại hợp lệ trước khi được mở trong build.

### 9.3. Layers, sorting và bounds

1. Nền tĩnh: cỏ, bờ đất, đường, sàn bến.
2. Nước và chi tiết chạy dưới cầu; nước bị mask đúng trong vùng sông.
3. Bóng nền và dấu ô chọn; không vẽ bóng đè lên HUD.
4. Nhóm vật thể Y-sort theo điểm chân: nhân vật, cây, chuồng, máy, quầy, xe.
5. Mái/tán cây có lớp occlusion để mờ khi che người; phần thân giữ thứ tự chân.
6. Hiệu ứng vật thể: nước tưới, ánh sample, khói máy, tiền nổi.
7. Hiệu ứng thời tiết/phủ ngày đêm; không nhuộm bảng UI đến mức khó đọc.
8. Icon world, thanh tiến độ và label nằm trên vật thể nhưng dưới UI HTML.

`sortY` lấy từ chân/điểm neo, không lấy đỉnh sprite. Xe lớn không được đè lên người đang đứng phía trước do anchor đặt ở giữa xe. Mọi bounds đều tính tại kích thước gốc rồi transform bằng camera; hitbox độc lập visual bounds.

### 9.4. Animation có hợp đồng trạng thái

| Animation | Số frame/thời lượng đề xuất | Kích hoạt | Được phép bỏ qua? |
|---|---|---|---|
| Nhân vật đi | 4 frame/hướng, 100–140 ms/frame | Vận tốc view khác 0 | Có, thay bằng pose nếu reduced |
| Tưới | 4–6 frame, tổng 450–650 ms | Receipt tưới hợp lệ | Có, buff không phụ thuộc frame cuối |
| Thu ruộng | 4–6 frame + bó hàng, 400–600 ms | Receipt Harvest | Có, inventory đã chốt |
| Khách mua | 3–4 pose, 600–1.000 ms | Biên lai bán đã có | Có, có thể gộp nhiều món trong một pose |
| Máy chạy | 2–6 frame lặp, 150–250 ms/frame | Máy đang có mẻ | Có, giữ icon running |
| Nâng tier | 600–900 ms | Upgrade receipt | Có, ngoại hình mới vẫn đổi |
| Xe đến/rời | 1.200–2.000 ms | Lịch/view event | Có, điểm đỗ không chiếm đường đi |
| Cẩu Mega | 4–7 giây, các đoạn state rõ | HarvestMega receipt | Luôn có nút Bỏ qua |
| Mẫu kỷ lục | 800–1.200 ms | Record mới đã ghi | Có, thay bằng thẻ tĩnh |
| Chuyển ngày đêm | Blend liên tục, không nháy | Trạng thái lịch | Có, preset thấp dùng màu tĩnh từng đoạn |

Không dùng “animation complete” để cấp tiền, sản phẩm, RP hay đặt cờ nhiệm vụ. Reload giữa animation được phép kết thúc phần hình ảnh và dựng state cuối đã có. Âm thanh không quyết định thời điểm giao dịch.

### 9.5. Mỹ thuật theo mốc progression

- Farm mới: hai ô có hình rõ, phần đất trống tạo cảm giác còn nơi mở; cửa shop và đường qua cầu dễ thấy nhưng không tranh màu với luống đầu.
- Sau Rush: kệ thêm khay, mái che và biển nhỏ tạo khác biệt ngay; vết bánh xe/khách chỉ để minh họa, không làm đường rối.
- Tier 4: cửa hàng có mặt tiền nhận ra là tiệm, bảng Export sáng nhẹ ở xa và trong HUD, máy ép có icon nước táo.
- Tier 6: thêm chi tiết mái, biển sáng, kho hàng trên bến; lưới ruộng vẫn đọc được khi 24 ô chạy.
- Tier 9: công trình cao hơn và nhiều tầng nằm trong bounds đã chốt; không thêm tòa nhà lớn che nửa farm.
- Level ruộng cao dùng viền/màu vật liệu và badge level ở những mốc nhất định; không thêm 100 model mới cho mỗi 100 level.
- Galaxy dùng icon/huy hiệu và hiệu ứng điểm nhỏ, không phủ toàn màn hình sáng liên tục.
- Màu mutation gắn với shape: Crystal có tinh thể, Frozen có băng, Rainbow có dải, Angelic có cánh, Celestial có vòng sao, Galaxy có quỹ đạo. Reduced-motion giữ badge tương ứng.

### 9.6. Ngân sách hình ảnh và cách giảm chất lượng

| Thành phần | Preset thấp | Preset vừa | Preset cao |
|---|---:|---:|---:|
| NPC khách cùng lúc | 8 | 12 | 16 |
| Cây minh họa/ruộng gần | 9 | 16 | Tối đa49 |
| Cây/ruộng xa | 1 cụm | 4 cụm | 9 cụm |
| Particle thời tiết cùng lúc | 80 | 180 | 300 |
| Particle thu/mutation cùng lúc | 24 | 60 | 100 |
| Bóng | Blob sprite | Blob + một số bóng vật thể | Như vừa, thêm hiệu ứng mềm có giới hạn |
| Nước | 2–4 frame tile | Gợn sprite/mask | Shader nếu benchmark đạt |
| Ánh sáng | Màu phủ | Màu phủ + đèn cục bộ ít | Hiệu ứng đẹp hơn trong budget |
| Mật độ render | Giới hạn DPR1 | Giới hạn DPR1.5 | Giới hạn DPR2 |

Các giới hạn là mục tiêu ngân sách cần đo, không phải số liệu hiệu năng đã chứng minh. Khi giảm quality chỉ thay view; giá, mutation, chu kỳ, khách mua và số đơn không đổi. Không đổi quality tự động mỗi vài giây: nếu cần hạ, đợi cửa sổ đo ổn định và cho người chơi biết setting được đề xuất.

### 9.7. Âm thanh gốc và phân lớp âm lượng

Khi đến phase làm âm thanh, dùng Sound plugin `audiogen:generate-audio` mặc định cho nhạc và âm thanh gốc. Prompt mô tả cảm giác, nhịp, nhạc cụ và độ dài; không yêu cầu dựng lại giai điệu, hook hoặc đoạn nhạc có bản quyền. Không tải nhạc thương mại từ bên ngoài. Nguồn do người dùng cung cấp có thể được biên tập theo phạm vi được phép.

| Audio ID | Mục đích | Độ dài/loop dự kiến | Giới hạn phát |
|---|---|---|---|
| `music.farm_day` | Nền thư giãn ban ngày | Loop 60–120 giây | Một music voice |
| `music.market_rush` | Rush sôi động hơn | Loop 30–60 giây | Crossfade từ nền, không cộng hai track lớn |
| `music.farm_night` | Nền đêm dịu | Loop 60–120 giây | Cùng music bus |
| `ambience.field` | Gió/côn trùng nhẹ | Loop | Tối đa hai ambience voice |
| `ambience.rain` | Mưa | Loop | Fade theo cường độ view, không đổi buff |
| `ui.click` / `ui.error` | Phản hồi thao tác | <250 ms | Debounce, không phát mỗi frame |
| `farm.plant` / `farm.water` | Gieo/tưới | 200–600 ms | Theo receipt và khoảng cách |
| `farm.harvest` | Thu hoạch | 300–700 ms | Gộp nhiều ô, tối đa ba voice |
| `market.sale` | Khách thanh toán | 150–400 ms | Một âm/gộp 250 ms, không 250 âm/giây |
| `market.rush_arrive` | Xe khách tới | 1–2 giây | Một lần mỗi event receipt |
| `truck.arrive` | Xe Mystery tới | 1 giây | Không đè lên thông báo quan trọng |
| `machine.loop` | Máy đang chạy | Loop ngắn | Chỉ máy gần camera, tối đa ba voice |
| `export.dispatch` | Xe xuất đi | 1–2 giây | Một lần; offline nhiều chuyến phát một đại diện |
| `mega.crane` / `mega.record` | Cẩu/kỷ lục | 1–4 giây | Có setting giảm âm hiệu ứng |
| `research.unlock` | Nghiên cứu thành công | <1 giây | Sau durable receipt |

Mặc định tổng 70%, nhạc 35%, SFX 65%, ambience 30% là điểm bắt đầu để chỉnh nghe; lưu preference. Audio chỉ khởi động sau thao tác người dùng được trình duyệt chấp nhận. Khi tab ẩn thì dừng/fade âm, không phát lại hàng trăm tiếng khi trở về. Tắt âm không làm mất thông tin: sự kiện, lỗi, kỷ lục và giao hàng đều có nhãn/icon thay thế.

### 9.8. Phân biệt ba loại phương tiện

| Phương tiện | Vai trò gameplay | Ngoại hình nhận diện | CTA trong UI | Kinh tế |
|---|---|---|---|---|
| Mystery Truck | Bán hàng cho người chơi | Xe có thùng hàng và biển giá | “Xem hàng” | Tiền ra, vật tư vào; có grant đầu theo cờ |
| Tourist Bus | Chở khách mua tại quầy | Xe buýt có cửa bên và icon nhóm người | “Chuẩn bị quầy/Gọi xe” | Chỉ tăng tiền khi bán được hàng thật |
| Export Vehicle | Chở đơn đã gom đi | Hàng niêm phong, icon tuyến | “Xem đơn/Giao hàng” | Trả phần thưởng của hợp đồng một lần |

Không tái dùng cùng một icon xe cho cả ba nguồn trên HUD. Xe đến không chiếm camera tự động. Nếu cả ba cùng hoạt động, ưu tiên khung tương tác người chơi đang mở; các xe còn lại xếp thông báo nhỏ, không nối ba cutscene.

### 9.9. Thời tiết và lịch sự kiện

- Nguồn sự thật là scheduler ở chương 3/6 với hằng số lịch tại 9.14; view đọc `eventId`, trạng thái và thời gian còn lại. Chỉnh bộ lọc ngày đêm hoặc tắt mưa hình ảnh không được sửa lịch kinh tế.
- Thẻ thời tiết hiện tên, hiệu ứng cụ thể và thời gian còn. Chỉ nói “Có thể xuất hiện Frozen” nếu config đang bật nguồn đó; không hứa mutation chắc chắn.
- Thời tiết bắt đầu/đổi không đóng panel đang chỉnh. Một toast gọn xuất hiện tối đa một lần mỗi event ID.
- Khi buff hết ở giữa vụ, tiến độ và mutation dùng luật snapshot/tích phân được chốt ở chương 3/6; UI diễn đạt đúng luật đó, không viết lời quảng cáo khác với simulation.
- Mưa hướng dẫn dùng event ID riêng, chỉ một lần, không đổi seed toàn bộ lịch tự nhiên. Nó không làm người chơi được nhận quà tutorial bằng cách chờ mưa thêm lần nữa.
- Mystery Truck 5 phút/90 giây dùng lịch riêng; khi Rush trùng xe, quà táo đầu có nguồn shop thay thế. Không kéo dài mọi món hàng thường chỉ vì người chơi đang bận.
- Black Friday hiển thị công suất thanh toán tăng trong thời gian còn lại; không tự nhân giá bán nếu event chỉ thay tốc độ.
- Night Market hiển thị các đề nghị mua mẫu, nguồn hàng người chơi chọn và giá; không tự bán mẫu đang khóa hoặc đang trưng bày.
- Harvest Festival là mục tiêu cá nhân theo năng lực đã snapshot khi nhận. Người chơi bấm đóng góp lượng hàng cụ thể; không tự trừ vào farm qua tick.
- Festival/đơn sự kiện có deadline rõ từ trước khi nhận. Hết hạn hoàn hàng đã giữ theo luồng hủy, không mất toàn bộ vì người chơi không mở tab.
- Bỏ lỡ sự kiện không khóa giống cốt lõi, máy cần cho recipe chính, Research hoặc tuyến bắt buộc. Phần thưởng thời vụ ưu tiên trang trí, danh hiệu hoặc nguồn thay thế có thể trở lại.
- Thông báo ngày/tuần cho biết thời điểm kỳ đổi theo giờ địa phương hiển thị, nhưng ID kỳ theo đồng hồ chuẩn trong chương 4; đổi timezone hiển thị không nhận lại thưởng.
- Lịch có tab “Đang diễn ra” và “Sắp tới”; chỉ hiển thị dự báo đã được thiết kế để biết, không cho UI tự đọc RNG tương lai.
- Qua nhiều kỳ offline, báo cáo gộp kết quả có thật. Không mở hàng loạt popup cho từng trận mưa và mỗi lần xe đi ngang.

### 9.10. Nhiệm vụ ngày, tuần và thành tích cá nhân

- Mỗi nhiệm vụ có ID kỳ, điều kiện, tiến độ, phần thưởng và trạng thái chưa nhận/đã nhận. UI không suy “đã nhận” từ việc ví tăng gần đó.
- Tiến độ thu/bán/giao lấy từ sự kiện hợp lệ; chuyển hàng kho↔kệ không tăng nhiệm vụ bán.
- Đổi ngày/tuần không xóa doanh thu trọn đời, Collection, mastery, rank, nghiên cứu hoặc kỷ lục tốt nhất.
- Bảng thành tích có nhãn “Farm của bạn”; các cột là kỷ lục tuần, tuần trước và trọn đời, không có tên người chơi bịa để tạo cảm giác multiplayer.
- Thành tựu chưa đạt ghi điều kiện cụ thể; thành tựu bí mật chỉ giấu mô tả khi đó là lựa chọn thiết kế đã khai báo trong content.
- Nhận thưởng một lần dùng `ClaimGrant`; khi mạng local storage lỗi, giữ nút pending/error theo receipt, không phát hiệu ứng thành công giả.
- Nhiệm vụ không thể làm trong nội dung build hiện tại không được sinh. Nếu content thay đổi, migration phải có quy tắc thay/nới mục tiêu và giữ phần tiến độ hợp lệ.
- Mục tiêu chính tutorial luôn đứng trên nhiệm vụ ngày trong ưu tiên HUD cho tới khi người chơi hoàn tất hoặc bỏ hướng dẫn.

### 9.11. Quan sát và số liệu dùng để chỉnh game

Số liệu mặc định nằm trên thiết bị của người chơi. Trong giai đoạn làm game, màn hỗ trợ cho xuất log JSON do người dùng chủ động chọn. Không đặt analytics bên ngoài hoặc yêu cầu đăng nhập để chơi bản single-player.

| Event cục bộ | Dữ liệu tối thiểu | Câu hỏi nó trả lời |
|---|---|---|
| `first_control_ready` | Build, save mới/cũ, thời điểm | Tính mốc bắt đầu phiên đúng |
| `first_harvest` / `first_sale` | Elapsed active time, SKU, qty | Loop đầu có đến đúng nhịp không |
| `plot_purchased` / `tier_upgraded` | Số ô/tier, chi phí, tiền còn | Có đủ tiền để thấy bước tiến không |
| `tutorial_step_completed` | Step ID, active elapsed, nguồn hoàn thành | Bước nào người chơi hiểu/chưa hiểu |
| `rush_finished` | Qty, revenue, emptyShelfMs, restockCount | Rush có tạo việc đáng làm không |
| `mega_resolved` | Cycle index, sale/showcase, weight, seedNextDelay | Có muốn tự lặp cây thứ hai không |
| `automation_state_changed` | Tool, bật/tắt, lý do thất bại nếu có | Công cụ mua xong có được dùng không |
| `machine_blocked` | Machine type, reason, duration | Thiếu nguồn hay UI không giải thích |
| `export_accepted` / `delivered` | Route/type, ETA lúc nhận, thời gian thật, RP | ETA và chỉ tiêu có hợp lý không |
| `research_purchased` | Node, level, RP cost | Người chơi có dùng điểm mới nhận không |
| `offline_summary` | Khoảng vắng, efficiency, income, blocked times | Farm có công việc rõ trước lúc rời không |
| `save_failure` / `recovery` | Error class, schema, build | Có rủi ro mất tiến độ cần ưu tiên không |

Không ghi tên thật, email, vị trí hoặc nội dung không liên quan. Bản log dùng các ID kỹ thuật và chỉ số trong game; bounded history theo chính sách lưu chương 4. Hộp xuất có preview loại dữ liệu để người dùng biết đang gửi gì nếu họ tự chia sẻ.

### 9.12. Cách dùng số liệu để sửa balance

1. Đo phiên điều khiển thực tế riêng với thời gian mô phỏng. Người đã thoát không được tính là hoàn thành bước phút 30 chỉ vì game tiếp tục offline.
2. Nhịp đầu chậm: kiểm tra thời gian đi lại, khả năng nhìn nút và số lần người chơi chờ thiếu hàng trước khi đổi giá.
3. Rush kệ trống: tách thiếu công suất sản xuất, chưa biết tiếp kệ và giới hạn sức chứa; mỗi nguyên nhân cần chỉnh khác nhau.
4. Mega đầu được nhổ nhưng không gieo tiếp: kiểm tra giá gieo, lý do nuôi tiếp, đường đến bệ và sự rõ ràng của reward; không tự tăng tần suất popup.
5. Export không được nhận: phân biệt chưa đủ tier/SKU, chưa hiểu tỷ lệ chia và ETA quá dài. Không gọi tất cả là “người chơi thiếu động lực”.
6. Nâng cấp không tạo thu nhập: kiểm tra bottleneck query trước khi tăng mọi hệ số kinh tế.
7. Mỗi lần sửa tham số lưu `balanceVersion`, tham số trước/sau và fixture ảnh hưởng. Đo lại cùng kịch bản, không so hai save ở level khác nhau.
8. Một hoặc vài phiên nội bộ chỉ chứng minh luồng hoạt động và nhịp mẫu. Không suy giữ chân ngày1/ngày7 của cộng đồng từ một hồ sơ thử.

### 9.13. Tài liệu kỹ thuật để triển khai UX

Đã đối chiếu tài liệu công khai ngày 29/12/2026. Đây là tài liệu nền cho API và khả năng truy cập, không phải bằng chứng game đã được triển khai hoặc kiểm định đạt chuẩn.

| Nguồn | Dùng cho | Phạm vi áp dụng |
|---|---|---|
| [MDN: Pointer events](https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events) | Chung một luồng chuột/touch/pen, capture và hủy pointer | Triển khai bộ phân loại tap/drag/pinch của chương 8 |
| [MDN: prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion) | Đọc lựa chọn giảm chuyển động từ hệ điều hành | Giá trị mặc định giảm motion; người chơi vẫn có setting rõ |
| [MDN: Web Audio API best practices](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Best_practices) | Khởi động audio, quyền kiểm soát của người dùng | Không giả định nhạc tự phát được trước thao tác đầu |
| [W3C: Target Size Enhanced](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html) | Mốc tham chiếu 44×44 CSS px | Dự án chọn mốc này cho các nút chính; không tự tuyên bố đạt toàn bộ WCAG |


### 9.14. Lịch và mục tiêu định kỳ — các mặc định chốt của WEB_BALANCE_V2

Các hằng số dưới đây bổ sung phần lịch còn khái quát của GDD. Đây là thông số triển khai để đo ở P12–P14, chưa phải cân bằng đã playtest. Chỉ clock simulation quyết định hiệu lực; đổi chất lượng hình ảnh hoặc timezone hiển thị không đổi kỳ.

**A. Ngày đêm và thời tiết**

| Lịch | ID / offset theo UTC | Quy tắc cố định |
|---|---|---|
| Ngày đêm | `visualDayId=floor(utcMs/1200000)` | Chu kỳ 20 phút, chỉ ảnh hưởng ánh sáng |
| Các đoạn ngày đêm | Offset trong kỳ 0–1.200 s | 0–540: ngày; 540–600: hoàng hôn; 600–1.140: đêm; 1.140–1.200: bình minh |
| Thời tiết | `weatherPeriodId=floor(utcMs/720000)` | Một kỳ 12 phút; 9 phút đầu Clear, 3 phút cuối thời tiết đã roll |
| Roll thời tiết | Một lần theo save seed + weatherPeriodId | Dùng stream weather; không dùng RNG sprite/NPC |
| Mưa tutorial | `event.tut.rain`, chỉ một lần | 120 giây thực, không sửa seed hoặc kỳ mưa tự nhiên |

| Profile | Weight bps | Gate của build/tiến độ |
|---|---:|---|
| Rain | 4.000 | Weather system đã enabled |
| Snow | 1.800 | Profile đã enabled |
| Thunder | 1.300 | Profile đã enabled |
| Rainbow | 1.200 | Profile đã enabled |
| Meteor | 800 | Profile đã enabled |
| Aurora | 700 | Profile đã enabled; mutation chưa enabled chuyển weight về None theo 6.4 |
| Galaxy Storm | 200 | P11 và đã mở tuyến 8 tại đầu kỳ weather |
| **Tổng** | **10.000** | |

- Profile roll trúng nhưng chưa đủ gate chuyển thành Clear trong 3 phút cuối; không reroll hoặc phân bổ lại odds. Gate được snapshot tại đầu kỳ, không đổi giữa kỳ khi mở tuyến.
- Rain tăng tốc work của ruộng và Mega đúng ×1,2 trong đoạn có hiệu lực; không tăng tốc chuồng, máy hoặc checkout. Các weather khác không tăng tốc sản xuất trong 1.0.
- Mưa tutorial và mưa tự nhiên trùng nhau chỉ có một modifier ×1,2. Nếu tutorial đang chạy, profile thời tiết hiệu lực là Rain; sau đó trở lại lịch tự nhiên còn hiệu lực.
- Mutation dùng bảng 6.4 và ưu tiên profile đã nêu ở đó; Festival có thể đổi mutation profile trong khi modifier Rain ×1,2 vẫn hoạt động. UI hiển thị riêng hai tác dụng này.
- Không áp odds thời tiết hiện tại cho crop đã Ready hoặc cho tất cả vụ trong đêm. Offline chia khoảng tại offset 9 phút, 12 phút và các biên tutorial rain.

**B. Bốn sự kiện quảng trường luân phiên**

- `calendarPeriodId=floor(utcMs/900000)`. Mỗi kỳ 15 phút; offset `[0,300000)` là Active, 10 phút còn lại là nghỉ. Deadline là đầu kỳ +300.000 ms, không kéo dài theo lúc mở panel.
- `calendarPeriodId % 4`: 0 Black Friday, 1 Night Market, 2 Harvest Festival, 3 Bus Visit. Vì vậy mỗi loại trở lại sau 60 phút thực; Mystery Truck vẫn có lịch 5 phút/90 giây riêng.
- Event ID gồm loại + period ID. Một event không chạy lại vì lùi đồng hồ, đổi timezone, mở tab mới hoặc reload.

| Sự kiện | Tác dụng / giới hạn | Kết thúc kỳ |
|---|---|---|
| Black Friday | Checkout ×2; không nhân giá, demand hoặc sản lượng | Gỡ modifier ở đúng deadline |
| Night Market | Tối đa 3 offer mua sample đang sở hữu, mỗi offer 1 món, voluntary | Offer chưa bán hết hạn, không lấy hàng |
| Harvest Festival | Một mục tiêu raw crop cá nhân; góp từng phần bằng tay | Chưa đủ thì hoàn cargo; đủ trước deadline thì giữ quyền nhận thưởng |
| Bus Visit | Một nút nhận 1 rush_ticket miễn phí cho period này | Chưa bấm thì hết cơ hội kỳ đó; vé đã nhận giữ vô thời hạn |

- Các multiplier **sự kiện** của demand và checkout đều cap ×10 sau khi kết hợp: Rush ×10 cùng Black Friday ×2 vẫn cho checkout ×10. Cap không áp vào tier hoặc upgrade lâu dài.
- Black Friday tự có hiệu lực trong khoảng lịch, kể cả phần offline hợp lệ; Night Market, Festival và Bus Visit không tự mua/bán/góp/claim khi offline.
- Night Market tạo danh sách ở lần mở panel đầu tiên trong Active; chọn tối đa 3 economic key khác nhau đang có ở free inventory hoặc protected archive, theo giá quality giảm dần rồi ID ổn định. Showcase không nằm trong pool.
- Night Market snapshot SKU, size, mutation, Double Money, quantity 1, exact source/item ID và giá. Giá = floor(`basePrice × sizeBps × mutationBps × doubleFactor × 15000 / 10000³`); không nhân Market Demand, Commerce hoặc VIP.
- Offer có protected/locked phải hiển thị xác nhận cụ thể mẫu nào bị bán. `AcceptNightOffer` consume mẫu + trả tiền + đánh dấu offer đã dùng trong một transaction; không cần chuyển qua kho trung gian, không có automation đi đường này.
- Nếu mẫu đã mất/đổi location không còn hợp lệ, offer báo unavailable; không lấy mẫu khác thay thế hoặc roll lại cả bảng. Mua/bán tối đa ba offer đó trong kỳ.
- Festival chọn một raw crop đang có nguồn, ưu tiên crop có tốc độ sản xuất baseline cao nhất; phá hòa bằng crop ID. Không chọn feed, seed, Mega, sample hoặc thành phẩm.
- Khi người chơi nhận Festival, snapshot rate trước event/RNG, quota `max(8,ceil(rawUnitsPerMinute × 3 × 2500/10000))`, base price và deadline hiện tại. Nâng cấp sau đó không tăng quota.
- Festival hiển thị lượng free đang có, thời gian còn và khả năng hoàn thành; rate 0 không tạo quota 0. Người chơi có thể bỏ qua hoặc sửa nguồn, không bắt đóng góp để tiến tutorial/tuyến.
- `ContributeFestival(qty)` lấy đúng raw unlocked free inventory, tối đa quota còn thiếu. Không tự lấy hàng ở kệ, machine reserve, Export cargo hoặc archive.
- Khi đủ trước deadline, consume cargo đúng một lần và tạo entitlement thưởng: `floor(contributedQty × acceptedBasePrice ×11000/10000)` tiền +2 fertilizer_basic, không RP. Toàn bộ tiền này là **grant**, không tăng Farm Rank hoặc thống kê doanh thu bán.
- Festival chưa đủ khi deadline đến: hoàn toàn bộ cargo về kho/pending return, không có thưởng một phần. Nếu đã đủ và tạo entitlement trước deadline, quyền nhận thưởng còn nguyên sau khi event kết thúc.
- Bus Visit claim dùng `grant.bus_visit.<periodId>` một lần khi Active; không cần đang rảnh Rush để nhận vé, nhưng không tự gọi Rush ngay sau claim. Offline bỏ lỡ không tạo vé hoặc hàng đợi claim.

**C. Nhịp VIP**

- Chỉ kiểm tra VIP thường khi tab active và đã mở VIP. Mỗi mốc UTC 60 giây có `vipMinuteId`; odds `min(2000,100+25×marketingLevel)` bps, tối thiểu 100 bps khi đã unlock.
- Mỗi `vipMinuteId` chỉ xét tối đa một lần. Chỉ mốc phút UTC đi qua khi tab hoạt động sau khi tính bù xong mới tạo lượt kiểm tra. Mở lại tab hoặc hoàn tất tính bù không tự sinh lượt. Bỏ qua mọi phút đã lỡ khi ẩn, đóng hoặc đang tính bù.
- Khi có VIP hoặc Rush `Announced`/`Running` (Warning/Active trong P05), giữ tối đa một ID phút hợp lệ đầu tiên chưa xét. Bỏ qua các mốc bận tiếp theo. Khi hết bận, xét ID chờ đúng một lần tại giờ hiện tại. Nếu trùng mốc phút mới, chỉ xử lý ID chờ và bỏ mốc trùng.
- Lúc xét VIP thường, nếu không có nguồn đủ hàng theo §6.11 thì bỏ lượt, không tích lũy. Nếu đủ và roll thành công, chốt SKU, lượng, giá khi phát. Mọi offer VIP có `issuedAt=currentUtc`, `expiresAt=issuedAt+90000`, chỉ nhận khi `now < expiresAt`. Không lùi thời điểm phát về phút đã chờ.
- Nếu tab ẩn/đóng trước lúc xử lý check chờ, bỏ check chờ; offer đã thực sự phát thì giữ deadline thật và có thể hết hạn offline. Không giữ một queue VIP chưa phát để claim về sau.
- VIP hướng dẫn có quyền riêng, không roll và không phải chờ mốc phút. Khi hết bận và đủ điều kiện §6.11, ưu tiên phát hướng dẫn trước VIP thường. Nếu quyền gọi lại đang chờ người chơi thì chỉ phát lại theo yêu cầu. Trong khi đó vẫn áp giới hạn một lượt thường chờ. Từ chối hoặc hết hạn không khóa Export, không thêm thưởng khi đã hoàn thành.

**D. Nhiệm vụ ngày và tuần: đúng ba slot mỗi bảng**

- Journal định kỳ mở sau first sale. Lần đầu active trong một kỳ tạo đúng 3 slot của kỳ đó; thời gian target/reward được snapshot ở lần tạo, không tăng vì người chơi vừa upgrade.
- `dayId=floor(utcMs/86400000)`. `weekId=floor((utcMs−345600000)/604800000)`, tuần bắt đầu thứ Hai 00:00 UTC. Countdown hiển thị theo timezone người chơi chọn, ID vẫn UTC.
- Chỉ event từ lúc instance được tạo đến cuối kỳ mới tăng progress. Không dùng toàn bộ số bán/mastery lịch sử để nhận nhiệm vụ vừa tạo.

| Slot | Mục tiêu chính xác | Reward khi claim |
|---|---|---|
| Daily 1 `daily.harvest` | Thu 12 crop cycles hợp lệ, mỗi cycle tính 1 bất kể yield | 150 tiền +1 fertilizer_basic |
| Daily 2 `daily.retail` | Quầy thanh toán 40 món, gồm Rush; không tính Export/Mega/di chuyển hàng | 200 tiền +10 feed_basic |
| Daily 3 khi Export đã mở lúc tạo | Giao 2 đơn thường Express/Standard/Bulk; không tính tutorial, milestone, Festival | 10 RP |
| Daily 3 fallback trước Export | Bán tại quầy 3 SKU khác nhau trong kỳ; size/mutation không tạo SKU mới | 300 tiền +1 fertilizer_basic |
| Weekly 1 khi Mega đã gieo ít nhất 1 lần lúc tạo | Nhổ và ResolveMega thành công 2 vụ khác nhau trong kỳ, bán hoặc trưng bày đều tính | 1.000 tiền +3 fertilizer_basic |
| Weekly 1 fallback chưa gieo Mega | Thu 40 crop cycles hợp lệ | Cùng reward Weekly 1 |
| Weekly 2 khi Export đã mở lúc tạo | Giao 10 đơn thường hợp lệ theo quy tắc Daily 3 | 50 RP +20 feed_basic |
| Weekly 2 fallback trước Export | Quầy thanh toán 500 món trong kỳ | 1.500 tiền +30 feed_basic |
| Weekly 3 `weekly.variety` | Bán tại quầy `min(5,max(1,unlockedSellableSkuCountAtCreation))` SKU khác nhau | 500 tiền +1 fertilizer_basic |

- Hàng fallback là biến thể của cùng slot, không tạo slot thứ tư. Mở Export/Mega giữa kỳ không reset progress hoặc đổi fallback thành một reward RP mới; kỳ sau chọn nhánh mới.
- Các reward này là grant, không tăng Rank. Không có reward RP trước Export: trường hợp migration khôi phục entitlement RP nhưng unlock chưa hợp lệ thì giữ entitlement khóa tới khi Export mở, không đổi thành cash hoặc xóa quyền.
- Bán 100 món trong một transaction tăng Daily retail đúng 100 nhưng chỉ complete một lần. Harvest nhiều field là nhiều cycle riêng; replay cùng cycle/transaction ID không tăng thêm.
- Offline chỉ cập nhật các instance đã có trước lúc rời, trong khoảng còn hiệu lực. Qua ngày/tuần, không tự tạo các bộ nhiệm vụ đã bỏ lỡ; khi active lại chỉ tạo bộ của kỳ hiện tại chưa có.
- Nhiệm vụ hoàn thành trước rollover chuyển thành earned entitlement giữ nguyên reward snapshot, kể cả chưa claim. Rollover chỉ archive nhiệm vụ chưa hoàn thành; không xóa tiền/RP/vật tư đã kiếm quyền nhận.
- `ClaimGrant` dùng ID kỳ + slot + version, kiểm trạng thái claim và ghi payout trong một transaction. Không claim lại bằng mở tab, đổi giờ hoặc đổi ngôn ngữ.
- Bảng claim cũ gộp các reward chưa nhận thành một lần xác nhận theo danh sách grant ID; không tạo một grant mới không truy vết được. Không xóa earned grant để đáp ứng giới hạn history UI.

**E. Thành tích cosmetic tối thiểu, không cần asset mới**

| Achievement ID | Điều kiện một lần | Cosmetic dùng lại từ bộ hiện có |
|---|---|---|
| `ach.first_week` | Hoàn thành đủ 3 slot Weekly cùng week ID | Khung profile màu đồng bằng CSS + icon Journal có sẵn |
| `ach.mega_tonne` | Một Mega đã nhổ đạt ít nhất 1.000 kg | Badge dùng lại icon Mega, tint vàng, số 1.000 kg |
| `ach.export_100` | 100 Delivered thường trọn đời | Badge dùng icon xe Export và số 100 |

- Cosmetic chỉ mở cờ, không cộng tốc độ, cash, RP hoặc xác suất. Nếu đã có cờ thì không nhận vật phẩm thay thế.
- Manifest tham chiếu icon Journal/Mega/Export đã bắt buộc ở các chương UI; không yêu cầu vẽ ba bộ mới hoặc dùng asset chưa có nguồn. Không giấu điều kiện của ba achievement này.

<a id="mfm-10"></a>

## 10. Lộ trình triển khai chi tiết P00–P14

### 10.0. Cách thực hiện một phase

Mỗi phase có đầu vào, task ID, file/module chịu trách nhiệm, luồng người chơi, rủi ro dữ liệu và điều kiện đóng phase. Một task được đánh dấu hoàn thành khi đã có thay đổi thực tế và bằng chứng phù hợp. Không đánh dấu chỉ vì đã tạo tên file, class trống, UI tĩnh hoặc nút chưa nối vào simulation.

Trình tự làm một tính năng: **content → state/command → simulation → save/migration → selector → view/UI → kiểm tra tình huống lỗi → walkthrough người chơi**. Có thể chia commit nhỏ theo trình tự này, nhưng không gọi phase là hoàn thành nếu chỉ có nửa đường.

Mỗi task có thể tách thành các subtask trong `docs/progress.md`; giữ nguyên ID gốc để tra được yêu cầu. Các đường dẫn dưới đây là cấu trúc mục tiêu. Nếu repo đã có module tương đương, dùng module đó và ghi mapping, không viết hai hệ thống cùng nhiệm vụ.

<a id="phase-p00"></a>

### P00 · Kiểm kê bản đang chạy, dựng project và đường phát hành

**Phụ thuộc:** không. **Đầu ra:** repo có cấu trúc chạy/build/test, demo cũ vẫn truy cập được, bản mới có preview và pipeline có thể kiểm chứng. **Chưa thực hiện gameplay sâu.**

| Task | Công việc cụ thể | File/module chính | Bằng chứng hoàn thành |
|---|---|---|---|
| [ ] P00.01 | Đọc HEAD, branch, diff, nội dung root, hướng dẫn repo, nguồn Pages, workflow và các thay đổi chưa commit | `docs/baseline.md` | Ghi commit gốc, file có sẵn, hành vi demo, trạng thái build/deploy đã biết |
| [ ] P00.02 | Giữ nguyên bản demo làm mốc tham khảo trước khi sửa; tạo commit/tag tham chiếu khi có quyền ghi | Git, `docs/baseline.md` | Có cách xem lại đúng mã gốc; không ghi đè thay đổi ngoài phạm vi |
| [ ] P00.03 | Khởi tạo npm project TypeScript strict, Vite, Pixi v8, công cụ kiểm tra và lockfile | `package.json`, `package-lock.json`, `tsconfig.json` | Cài bằng npm ci trên checkout sạch, build được |
| [ ] P00.04 | Dựng thư mục core/sim/content/platform/view/ui/app theo mục 2 | `src/` | Module mẫu import một chiều; không có gameplay trong renderer |
| [ ] P00.05 | Thêm scripts có ý nghĩa: dev, typecheck, lint, test, test:content, build, preview, test:e 2 e | `package.json`, cấu hình test | Mỗi script chạy đúng việc, lỗi trả exit code khác 0 |
| [ ] P00.06 | Thiết lập base `/My-Farm-Market/`; build hai HTML entry: root demo và `preview/index.html` bản mới | `vite.config.ts`, `preview/index.html` | Cả hai URL hoạt động dưới đường dẫn repo, không giả định origin root |
| [ ] P00.07 | Thêm bootstrap loading/error screen và build metadata | `src/app/bootstrap.ts`, `src/ui/BootScreen.ts` | Thấy build ID, lỗi tải có Retry, không trắng màn hình |
| [ ] P00.08 | Lập config và validator tối thiểu cho ID, số không âm, khóa tham chiếu, asset key | `tools/validate-content.ts` | Fixture content sai làm test thất bại với ID gây lỗi |
| [ ] P00.09 | Tạo CI cho PR: npm ci → typecheck/lint → unit/content → build → smoke đúng base | `.github/workflows/ci.yml` | Một lỗi cố ý trên nhánh thử chặn check; bỏ lỗi sau khi kiểm chứng |
| [ ] P00.10 | Tạo deploy cho main sau check, upload đúng dist, một cơ chế publish duy nhất | `.github/workflows/deploy.yml` | Workflow phát hành có artifact và URL; không lộ khóa hoặc file tạm |
| [ ] P00.11 | Xác định chỗ lưu asset, license manifest, fixture save và progress ledger | `public/assets/`, `docs/`, `tests/fixtures/` | Có quy ước tên và sample dữ liệu tối thiểu, không tạo hàng loạt file rỗng |
| [ ] P00.12 | Ghi cách chạy local, preview, publish, quay lại artifact trước | `README.md`, `docs/release.md` | Người khác làm lại được từ checkout sạch |

**Chi tiết deploy phải chốt trong phase này**

- Chọn Node LTS tương thích với phiên bản Vite thực tế tại lúc code; ghi phiên bản vào repo và CI. Không để môi trường local và CI trôi độc lập.
- Giữ root là demo đến P03. Bản mới ở `/My-Farm-Market/preview/`; không tuyên bố có preview riêng từng PR nếu pipeline chưa tạo nó.
- Nếu Pages đang phục vụ từ branch, chỉ chuyển sang Actions sau khi build artifact đã sẵn và kiểm tra quyền. Thiếu quyền Settings/workflow thì hoàn thành phần code có thể làm, ghi rõ bước bị chặn.
- Asset import qua bundler hoặc base URL; kiểm tra font, atlas JSON/PNG, worker và audio cùng dưới đường dẫn con.
- Không dùng `vite preview` làm máy chủ production. Pages phục vụ artifact tĩnh; không có tiến trình Node cần chạy 24/7.
- Không thêm service worker ở P00. Cache phiên bản sai dễ làm khó chẩn đoán trong giai đoạn đang đổi schema.

**Walkthrough nghiệm thu:** checkout sạch → npm ci → build → preview dưới base repo → mở root → mở preview → thay một dòng chữ có build ID → CI → deploy → kiểm tra build ID tại URL thật.

**Cửa đóng phase:** demo gốc còn truy cập được; preview không 404; không nhầm “push thành công” với “deploy thành công”; P01 có project và hệ test dùng được.

---

<a id="phase-p01"></a>

### P01 · Lõi mô phỏng, số lớn và save có thể phục hồi

**Phụ thuộc:** P00. **Đầu ra:** state độc lập hình ảnh, lệnh có kiểm tra, save/load/import/backup và một tab ghi. Farm có thể được kiểm tra headless trước khi dựng đầy đủ map.

| Task | Công việc cụ thể | File/module chính | Bằng chứng hoàn thành |
|---|---|---|---|
| [ ] P01.01 | Cài kiểu định danh, bigint, basis points, thời gian và codec theo mục 2–4 | `src/core/ids.ts`, `numeric.ts`, `time.ts` | Cộng/trừ 1 ở số dư 10²⁴ không mất chính xác |
| [ ] P01.02 | Viết GameState/NewGame với saveId, versions, revision, seed, 2 ô, wallet 0, lượt gieo đầu | `src/sim/state.ts`, `newGame.ts` | State mới hợp lệ, không kế thừa 1.250 của demo |
| [ ] P01.03 | Dựng clock adapter, fake clock và scheduler tới deadline kế tiếp | `src/core/clock.ts`, `src/sim/scheduler.ts` | Advance theo đoạn nhỏ/lớn cho cùng state xác định |
| [ ] P01.04 | Tách luồng RNG gameplay và RNG mỹ thuật; lưu version/state/index cần thiết | `src/core/rng.ts` | Thêm particle không làm đổi kết quả vụ sau |
| [ ] P01.05 | Cài command envelope, validate, reducer, result/error, revision và dedup | `src/sim/commands.ts` | Lệnh sai không đổi tiền/hàng; lệnh lặp không nhận hai lần |
| [ ] P01.06 | Cài kho theo location và ledger; truy vấn available/reserved/locked | `src/sim/inventory/` | Chuyển kho không sinh sản phẩm hoặc doanh thu |
| [ ] P01.07 | Tạo IndexedDB stores/adapter và commit atomic; chỉ báo lưu thành công khi transaction hoàn tất | `src/platform/save/` | Tải lại nhận toàn bộ trước hoặc toàn bộ sau giao dịch |
| [ ] P01.08 | Current/backup, autosave 10 s khi dirty, lưu ngay sau giao dịch quan trọng | `src/platform/save/saveCoordinator.ts` | Reload sau mua/claim không tạo trạng thái nửa chừng |
| [ ] P01.09 | Writer lease, revision guard và thông báo tab chỉ đọc | `src/platform/ownership.ts` | Hai tab không cùng commit; nhận quyền sau tab cũ đóng có reload state |
| [ ] P01.10 | Export JSON, validate/import preview, backup trước thay, từ chối schema mới hơn | `src/platform/saveTransfer.ts`, `src/ui/SavePanel.ts` | Import sai không chạm save hiện tại |
| [ ] P01.11 | Luồng current hỏng → backup; cả hai hỏng → phục hồi/xuất dữ liệu | `src/app/loadGame.ts` | Không tự reset farm mà người chơi chưa chọn |
| [ ] P01.12 | Settings riêng; xử lý quota/permission/transaction abort, chặn hành động chưa được lưu bền khi cần | Save coordinator/UI | Cảnh báo có hành động khắc phục, không báo Saved giả |
| [ ] P01.13 | Tạo fixture schema đầu và bộ replay nhỏ với command/clock đã biết | `tests/fixtures/`, `tests/sim/` | Test tái lập không dùng thời gian thật hoặc seed ngẫu nhiên |
| [ ] P01.14 | Dựng title screen Tiếp tục/Farm mới/Sao lưu/Nhập tệp | `src/ui/TitleScreen.ts` | Luồng không có save, có save và save lỗi đều dùng được |

**Không bỏ qua:** số 0 là version hợp lệ; tên farm là text, không HTML; không tải hoặc thực thi mã từ JSON import; trạng thái simulation đang giữ trong bộ nhớ và bản durable phải phân biệt rõ.

**Kịch bản nghiệm thu**

1. Tạo farm mới → lưu → reload: đúng 2 ô, 0 tiền, một lượt gieo miễn phí.
2. Dùng fixture ví 10²⁴ → tiêu 1 → xuất → nhập: đúng 10²⁴−1.
3. Import số âm, ID lạ, file quá lớn, schema tương lai: xem lỗi rõ; farm cũ còn nguyên.
4. Mở tab B khi A đang ghi: B không tạo thêm thưởng; chuyển quyền thì tải revision mới.
5. Mô phỏng lỗi lưu trong giao dịch: UI không xác nhận giao dịch đã bền nếu chưa commit.

**Cửa đóng phase:** P03 có thể dùng chung contract cho thu và bán; các phase sau không cần tự sáng tạo cơ chế save.

---

<a id="phase-p02"></a>

### P02 · Thế giới 2D, nhân vật và điều khiển

**Phụ thuộc:** P01. **Đầu ra:** map một farm có tọa độ, đi lại và tương tác chính xác trên PC/mobile; layout có khả năng chứa toàn bộ 36 ô.

| Task | Công việc cụ thể | File/module chính | Bằng chứng hoàn thành |
|---|---|---|---|
| [ ] P02.01 | Cài map data theo tọa độ mục 8; phân terrain, plot, đường, sông, cầu, shop, dock, Mega | `src/content/world.ts` | Tất cả vị trí nằm trong bounds, không trùng footprint cấm |
| [ ] P02.02 | Dựng scene layers nền/nước/đường/đổ bóng/vật thể/tán/FX | `src/view/world/WorldScene.ts` | Y-sort theo chân, cây cao không vẽ đè HUD |
| [ ] P02.03 | Vẽ ô đã mua, ô khóa, viền liền cạnh mua được và footprint | `PlotLayer.ts` | Nhìn phân biệt đất xây được và nền cảnh |
| [ ] P02.04 | Tạo player presentation và input state; tách vị trí nhìn thấy khỏi giao dịch | `src/view/player/` | Đi không cộng tiền hoặc tăng sản xuất |
| [ ] P02.05 | Walkability grid, A*, path endpoint tương tác và hủy đường cũ | `src/view/navigation/` | Không xuyên sông; đi tới cạnh mục tiêu thay vì tâm nhà |
| [ ] P02.06 | PC: WASD, click đi, E, Esc, cuộn zoom; xử lý focus trong textbox | `src/platform/input/keyboard.ts` | Gõ tên farm không điều khiển nhân vật |
| [ ] P02.07 | Mobile: tap/drag/pinch theo ngưỡng mục 8; pointer capture và cancel | `src/platform/input/pointer.ts` | Kéo map không mua đất hoặc thu nhầm |
| [ ] P02.08 | Camera follow/free-pan, clamp, focus farm và giữ vị trí dưới con trỏ khi zoom | `src/view/CameraController.ts` | Screen↔world đúng sau resize/zoom/DPR |
| [ ] P02.09 | Interaction target registry, highlight, prompt và kiểm tra lại khi tới nơi | `InteractionController.ts` | Mục tiêu đổi/đã hết hàng trong lúc đi không giao dịch với dữ liệu cũ |
| [ ] P02.10 | HUD shell: tiền, mục tiêu, kho, xây, thiết lập; panel stack HTML | `src/ui/Hud.ts`, `PanelManager.ts` | Canvas không nhận click phía sau panel |
| [ ] P02.11 | Chế độ che khuất: mờ mái/cây khi player phía sau, hitbox không thay đổi | `OcclusionSystem.ts` | Nhân vật thấy được, không nhấp xuyên sai đối tượng |
| [ ] P02.12 | Render budget/culling/pixel sampling; resize và mất WebGL context có UI | Renderer bootstrap | Scene phục hồi không NewGame |

**Kiểm tra bản đồ:** đi từ farm đến Seed Shop, Equipment Shop, Animal Shop, quảng trường, bến; đi qua cầu ở vị trí hợp lệ; đứng trước mọi ô có tương tác; dời công trình không chặn đường bắt buộc.

**Kiểm tra khung hình:** desktop 1366 × 768, mobile 360 × 800, landscape 800 × 360; text không tràn; vùng chạm quan trọng ít nhất 44 CSS px; menu có cuộn và nút đóng.

**Cửa đóng phase:** một người chưa biết game có thể tìm ruộng/quầy/shop bằng nhãn và đi tới bằng chuột hoặc chạm. Hình tạm được chấp nhận ở phase này nếu đọc được; đường vẽ và footprint cuối phải đúng.

---

<a id="phase-p03"></a>

### P03 · Vòng trồng → thu → bày hàng → khách trả tiền

**Phụ thuộc:** P01–P02. **Đầu ra:** vòng gameplay đầu tiên có inventory thật, retail thật và save thật; thay bản mới vào URL chính sau khi đạt.

| Task | Công việc cụ thể | File/module chính | Bằng chứng hoàn thành |
|---|---|---|---|
| [ ] P03.01 | Tạo config carrot/seed/tier 1 và validator công thức | `src/content/crops.ts`, `stores.ts` | 4 carrot/15 s, 40 mỗi món, gieo lại 10 theo DEFAULT_V2 |
| [ ] P03.02 | Field state Empty/Growing/Ready/Blocked và cycleId | `src/sim/farming/` | Không đổi giống giữa vụ để nhận lãi kép |
| [ ] P03.03 | Plant kiểm tra hạt/quyền gieo, tiêu đúng một lần; first sow miễn phí một lần | `Plant` handler | Spam gieo không tiêu hai lần hoặc tạo hai vụ |
| [ ] P03.04 | Advance growth, preview thời gian, Ready; đi/zoom không thay đồng hồ | Growth scheduler | 15 s theo simulation, không theo số frame |
| [ ] P03.05 | Harvest đưa lô vào luồng inventory, kiểm tra cycleId/capacity | `Harvest` handler | Thu chưa chín bị từ chối; thu lặp không sinh thêm |
| [ ] P03.06 | Kho phổ thông, số lượng available, nút StockShelf toàn lô/nhập số | `InventoryPanel`, `StockShelf` | Kho giảm đúng bằng kệ tăng, không cộng tiền |
| [ ] P03.07 | Retail service rate 1/5 s, cap 10, remainder và giá giao dịch | `src/sim/retail/` | 4 món bán hết trả 160; kệ 0 thì doanh thu 0 |
| [ ] P03.08 | NPC vào/chọn/chờ/rời, giỏ hiển thị theo sự kiện sale đã commit | `src/view/customers/` | Tắt NPC vẫn ra cùng doanh thu; NPC không gọi cộng tiền |
| [ ] P03.09 | Lần bán đầu, lifetime retail stats và mục tiêu mua đất | `src/sim/tutorial/`, selectors | Mốc theo action/event, không đợi timer nếu đã làm xong |
| [ ] P03.10 | Rescue sow theo điều kiện không còn đường kiếm tiền; không cấp hạt nếu còn hàng/cây | Recovery command | Không farm quà bằng giấu hàng trên kệ hoặc hủy mẻ |
| [ ] P03.11 | Thêm animation tối thiểu gieo/lớn/chín/thu, kệ và sale feedback | Sprite state, UI | Chín/trống/dang bán dễ đọc ở mobile |
| [ ] P03.12 | Reload ở từng bước và kiểm tra state tiền/kho/kệ/dấu quà | Save fixtures/E2E | Không nhân hàng còn trên kệ, không nhận sow đầu lần nữa |
| [ ] P03.13 | Đưa game mới ra root; chuyển demo vào đường tham khảo riêng | HTML entries, deploy | Root build mới hoạt động; có tag/artifact quay lại; DB release tách khỏi preview |

**Walkthrough sạch, không dev menu**

1. Farm mới, nhấn gieo; thấy tiến độ 15 s.
2. Thu 4 cà rốt; wallet vẫn 0, kho có 4.
3. Đưa 4 lên quầy; kho 0, kệ 4.
4. Lần thanh toán đầu tăng 40; bán hết tăng tổng 160.
5. Gieo lần 2 tiêu 10; thu/bán tiếp; tiền trước chi khác là 310.
6. Thấy giá 250 cho ô thứ 3 và số dư sau mua 60 trong phase kế tiếp.

**Ngưỡng trải nghiệm:** lần bán đầu mục tiêu khoảng 30 s, không quá 60 s trong đường đi hướng dẫn thuận lợi. Phải đo có cả bước di chuyển và chạm, không chỉ cộng 15 s + 5 s trong lý thuyết.

**Cửa đóng phase:** user có thể chơi, reload và tiếp tục; không còn thu trực tiếp thành tiền; game mới được đưa lên main URL chỉ khi vòng này đạt.

**Chuyển từ preview sang release:** bản release không nhập số dư 1.250 của demo. Người thử đã có farm ở preview được export/import theo lựa chọn qua validator schema; không âm thầm ghi đè hồ sơ production hoặc báo mất save chỉ vì hai bản dùng database khác nhau.

---

<a id="phase-p04"></a>

### P04 · Mở đất, xây dựng, quầy và nguồn giống

**Phụ thuộc:** P03. **Đầu ra:** kinh tế có lựa chọn đầu tư; người chơi tự mở đất, gieo nhiều loại và nâng quầy.

| Task | Công việc cụ thể | File/module chính | Bằng chứng hoàn thành |
|---|---|---|---|
| [ ] P04.01 | Cài bảng giá ô 3–36 theo thứ tự mua, lưới 6 × 6 và adjacency 4 cạnh | `src/sim/building/land.ts` | Ô chéo không mua được, giá không phụ thuộc tọa độ |
| [ ] P04.02 | Preview ô/giá/số dư, command mua atomic | Build panel/`PurchasePlot` | Double-click chỉ mua một lần, không âm tiền |
| [ ] P04.03 | Đặt field/orchard và footprint chung; di chuyển, cất và đặt lại giữ ID/level | `PlaceBuilding`, `MoveBuilding`, `PackBuilding`, `PlaceStoredBuilding` | Mẻ/vụ không reset khi dời; cất chỉ khi nguồn đã trống/ngừng, đặt lại không hoàn tiền hoặc tạo bản sao |
| [ ] P04.04 | Hủy placement không mất tiền; cấm chồng, ngoài đất, chặn điểm đứng | Placement validator | Mọi lỗi có overlay vị trí và lý do |
| [ ] P04.05 | Tier 2–4 đủ giá/prereq/capacity/rate/silhouette | Retail upgrade module | Nâng tier giữ hàng hiện có và cùng ô mặt tiền |
| [ ] P04.06 | Thêm dữ liệu apple/wheat và cây lâu năm với yield/cost chính xác; wheat chỉ mở chơi sau `tut.restaurant` ở P07 | Crop content, Plant handlers | Apple ra lại quả; thay cây có xác nhận mất cây đang trồng; wheat không mở sớm sai điều kiện |
| [ ] P04.07 | Seed Shop: 3 nhóm luôn bán/stock theo kỳ/chưa mở; epoch 5 phút | `src/sim/shops/`, SeedShopPanel | Reload không đổi stock/kỳ hoặc phục hồi lượt mua |
| [ ] P04.08 | Market Demand cùng epoch 5 phút, giá hiện hành và biên lai breakdown | `marketDemand.ts` | Chỉ áp giá khi sale; không cộng vào export tương lai |
| [ ] P04.09 | Kệ ưu tiên SKU, tình trạng trống/ít/vừa/đầy, restock theo available | StorePanel | Đồ khóa/giữ trước không xuất hiện là hàng rảnh |
| [ ] P04.10 | Warehouse capacity 400 và đường nâng; phân actual/used/free/blocked | Inventory selectors | Đầy kho giữ sản phẩm tại nguồn đúng quy tắc |
| [ ] P04.11 | Chỉ báo đất/nâng cấp tiếp theo theo khả năng thật | Objective selector | Không gợi ý mua bằng tiền đang giữ cho giao dịch khác |
| [ ] P04.12 | Save migration nếu schema mở rộng, fixture từ P03 | Migrations | Save cũ giữ đúng hàng/quầy/đất |

**Trường hợp phải xử lý:** mua hết tiền nhưng còn cây chưa chín; muốn đổi apple khi đang lớn; dời ruộng sắp thu; nâng quầy khi đầy; market đổi giữa hai lần thanh toán; shop đổi kỳ khi panel đang mở.

**Cửa đóng phase:** mở ô 3 bằng doanh thu thường, mua tier 2/tier 3 theo đường kinh tế, biết giống nào mình có thể mua; mọi hành động thất bại giữ nguyên tiền/hàng.

---

<a id="phase-p05"></a>

### P05 · Shopping Rush và Mega Crop

**Phụ thuộc:** P04. **Đầu ra:** hai điểm nhấn có vòng lặp và kết quả thật; cả hai lưu được qua reload.

| Task | Công việc cụ thể | File/module chính | Bằng chứng hoàn thành |
|---|---|---|---|
| [ ] P05.01 | Rush state Idle/WaitingForStock/Warning/Active/Summary theo config | `src/sim/events/rush.ts` | Tutorial ticket tồn tại đến lúc thực sự dùng, không mất vì hết hàng |
| [ ] P05.02 | Điều kiện vào lượt: đã có sale và có hàng; báo 30 s, active 60 s | Rush scheduler | Không tự chạy lượt miễn phí khi kho+kệ 0 |
| [ ] P05.03 | Hệ số công suất tối đa ×10, 15 lượt khách theo nhóm; combo không là tiền | Retail modifiers/view | Đếm đúng units sold, không tiền nếu không hàng |
| [ ] P05.04 | Restock nhanh, cảnh báo kệ trống, tách actual và potential demand | RushPanel/selectors | Người chơi bổ sung hàng ngay trong event |
| [ ] P05.05 | Summary units/revenue/emptyShelfTime/gợi ý đầu tư | RushReport | Tổng khớp ledger, không claim thêm tiền từ nút Xong |
| [ ] P05.06 | Mega pedestal ngoài 36 ô, một crop active, cycleId và progress | `src/sim/mega/` | Không chiếm slot đất, không nhầm specimen Giant |
| [ ] P05.07 | Gieo Mega và tăng trưởng đủ cẩu sau 7 phút cơ bản cho lượt đầu | Mega clock/content | Không cần thao tác xã hội hoặc mua đồ bắt buộc |
| [ ] P05.08 | Water/feed/fertilize theo ngân sách và công thức mục 6, preview trước tiêu | MegaPanel/commands | Chỉ lấy hàng rảnh; không lấy shelf/escrow/locked |
| [ ] P05.09 | Mốc 1/10/100/1000/10000 kg; visual scale có trần | MegaRenderer | Tăng số cân lớn không che toàn map |
| [ ] P05.10 | Harvest latch trước cutscene, PendingChoice, Sell/Display | Mega harvest transaction | Crash giữa cẩu và chọn mở lại một lựa chọn |
| [ ] P05.11 | Cutscene cẩu có skip, kỷ lục cũ/mới, bệ dùng lại | CraneScene/RecordPanel | Skip không reroll hoặc bán tự động |
| [ ] P05.12 | Chồng event: xe hàng không giật camera; không hai Rush đồng thời | Event coordinator | Một summary không đè một lựa chọn Mega quan trọng |

**Phạm vi mutation:** P05 phải có trường lưu kết quả Mega và đường kết thúc đầy đủ. Những mutation mở sau nối qua content/RNG P06/P11; không để cây đang chơi mất thuộc tính khi cập nhật.

**Walkthrough:** tích hàng → Warning → bán 60 s → đọc tổng kết → gieo Mega → chăm bằng số hàng xem trước → đủ ngưỡng → nhổ → reload ở PendingChoice → trưng bày hoặc bán → gieo vụ 2.

**Cửa đóng phase:** Rush hấp dẫn bằng kệ vơi và sale thật; Mega có lý do chăm tiếp hoặc nhổ ngay; hai hệ thống không phụ thuộc animation để hoàn thành.

---

<a id="phase-p06"></a>

### P06 · Lucky Harvest, mẫu vật, bộ sưu tập và Mystery Truck

**Phụ thuộc:** P05. **Đầu ra:** chu kỳ thu có bất ngờ đúng xác suất, đồ hiếm được bảo vệ và xe hàng có stock thật.

| Task | Công việc cụ thể | File/module chính | Bằng chứng hoàn thành |
|---|---|---|---|
| [ ] P06.01 | Cài 7 nhánh Lucky theo bảng basis points và intervals nửa mở | `src/content/lucky.ts`, sampler | Tổng 10000; biên mỗi khoảng có fixture |
| [ ] P06.02 | Mỗi field cycle một lượt; tutorial Golden thay lượt thường một lần | Harvest resolution | Manual/harvester/reload không tạo lượt khác |
| [ ] P06.03 | Roll size+mutation cho tối đa một candidate, Lucky forced attribute theo quy tắc | `src/sim/specimens/` | Không cộng hai sample khi Lucky Golden/Giant |
| [ ] P06.04 | Tách 1 sản phẩm khi tạo sample; normal candidate không cần object riêng | Inventory integration | Tổng ordinary+sample bằng yield được phép |
| [ ] P06.05 | Extra 25% min 1, DoubleMoney gắn mẫu một lần, Lucky/SecretSeed riêng seed inventory | Lucky effects | Chia lô không làm tăng bonus; bonus không áp export |
| [ ] P06.06 | Auto-protect Giant+ và mutation policy; Lock/Unlock/Display/Sell confirmation | Collection commands | Tất cả auto consumer loại mẫu khóa |
| [ ] P06.07 | CollectionIndex, filter, mới, weight record, provenance và so sánh | CollectionPanel | Display giữ reference, không clone item |
| [ ] P06.08 | Compaction mẫu theo loại/record đúng mục 3–4; không hàng triệu objects | Specimen storage | Không xóa record hay mẫu explicit lock để giảm size |
| [ ] P06.09 | Mystery Truck mỗi 5 phút/90 s, 3 offers, visible price/stock/purchase counter | `src/sim/shops/truck.ts` | Cùng kỳ reload ra đúng hàng và số đã mua |
| [ ] P06.10 | Gift apple lần đầu và fallback Seed Shop cùng grantId | Tutorial grants | Nhận trên xe rồi shop không nhận lại |
| [ ] P06.11 | Màu/silhouette/icon ba loại xe; xe hàng không cản path | Vehicles/view | Người chơi phân biệt mua đồ, mua hàng và giao hàng đi |
| [ ] P06.12 | Lưu sample/roll trước FX, record feedback có ưu tiên | Feedback queue | Tắt FX không đổi tỷ lệ, báo cáo giữ đồ nổi bật |

**Các test quan trọng:** RNG ép bảy kết quả Lucky; size/weight biên; mẫu 1 món; harvest khi kho gần đầy; mutation bị khóa; sample display rồi auto stock; mở shop đúng lúc kỳ thay; nhận gift ở hai cửa sổ.

**Không chứng minh xác suất bằng một lần playtest:** kiểm tra intervals và tổng trọng số trước; kiểm tra thống kê dùng seed cố định với ngưỡng sai lệch được định nghĩa, tránh test flaky.

**Cửa đóng phase:** collection có nguồn và hành động thực; người chơi chủ động quyết định với đồ hiếm; mystery không là lootbox trả tiền và không tạo quà vô hạn.

---

<a id="phase-p07"></a>

### P07 · Chăn nuôi, chế biến, kho và năm công cụ tự động đầu

**Phụ thuộc:** P06. **Đầu ra:** chuỗi sản xuất nhiều công đoạn có thể tự chạy, có lý do dừng rõ.

| Task | Công việc cụ thể | File/module chính | Bằng chứng hoàn thành |
|---|---|---|---|
| [ ] P07.01 | Đơn nhà hàng 8 carrot riêng tutorial, không yêu cầu mở Export | Tutorial order handler | Hoàn thành nhận chicken kit đúng một lần |
| [ ] P07.02 | Chicken/cow/bee: feed, work, ready buffer, capacity, upgrade | `src/sim/animals/` | Thiếu feed tạm dừng; không chết offline |
| [ ] P07.03 | Animal Shop, starter feed và cách mua lại thức ăn | AnimalShopPanel | Không bị kẹt vĩnh viễn vì hết thức ăn |
| [ ] P07.04 | Juicer/Bakery/CheeseMaker, recipes và batch size | `src/content/recipes.ts`, `src/sim/factory/` | Từng input trừ một lần lúc start; output một lần khi complete |
| [ ] P07.05 | Inventory reservations cho mẻ configured, tồn tối thiểu và competing consumers | Allocation module | Hai máy không dùng cùng 3 táo |
| [ ] P07.06 | Pending output giữ tại máy khi kho đầy; nhận khi có chỗ | Factory completion | Di chuyển/reload không chạy lại hoặc mất mẻ |
| [ ] P07.07 | Sprinkler và watering modifiers đúng domain, không rút duration về 0 | `src/sim/automation/` | Bật/tắt không hồi tố sản lượng |
| [ ] P07.08 | AutoPlanter: lựa giống, seed inventory, auto-buy opt-in, coin reserve/budget | Planter policy | Không trồng giống khác hoặc vượt ngân sách ngầm |
| [ ] P07.09 | Harvester theo cycleId, dừng khi không route được hàng | Harvester policy | Manual và auto cùng thời điểm chỉ thu một lần |
| [ ] P07.10 | AutoStocker theo SKU priority và lượng có thể lấy | Stocker policy | Không lấy input reserved, specimen locked, order escrow |
| [ ] P07.11 | AutoFeeder và feed reserve; nhóm chuồng theo priority | Feeder policy | Không dùng toàn bộ nguyên liệu nếu user đặt giữ tối thiểu |
| [ ] P07.12 | Máy kéo thao tác chủ động nhiều ô, kết quả per-field | BulkHarvest command/UI | Có success/failure từng ô; không cần rollback ô đã hợp lệ vì ô khác chưa chín |
| [ ] P07.13 | Factory/Animal/Automation panels: idle/running/starved/blocked/off | UI + selectors | Nút xử lý mở đúng nguồn hàng hoặc cài đặt |
| [ ] P07.14 | Juice tutorial 3 apple, reserve/grant 1 lần, fallback trồng lại | Tutorial supplies | Bán nguyên liệu rồi reload không nhận vô hạn |
| [ ] P07.15 | Throughput dashboard: production/input/export/retail/net và ETA full | `src/sim/queries/throughput.ts` | Phân biệt rate tiềm năng và rate có hàng thật |
| [ ] P07.16 | Chọn một bottleneck chính có bằng chứng, cooldown gợi ý | `bottleneck.ts` | Không gợi ý nâng output nếu shelf đang giới hạn doanh thu |

**Chuỗi kiểm tra bắt buộc:** apple orchard → available apple → giữ 3 cho juicer → start trừ 3 → hoàn 1 juice → restock → sale → wallet. Sau đó lần lượt tạo thiếu hạt, thiếu feed, thiếu apple, kho đầy, kệ đầy và pause auto.

**Cửa đóng phase:** một farm có carrot, apple, chicken, juicer và store hoạt động trong 5 ô; tools mở theo gameplay; nguyên nhân dừng và cách sửa nhìn thấy trong game.

---

<a id="phase-p08"></a>

### P08 · Xuất khẩu đầu tiên, RP, VIP và trọn hành trình 30 phút

**Phụ thuộc:** P07. **Đầu ra:** một phiên đầu hoàn chỉnh từ save trắng đến nghiên cứu đầu, với khả năng chơi sai thứ tự mà vẫn tiến.

| Task | Công việc cụ thể | File/module chính | Bằng chứng hoàn thành |
|---|---|---|---|
| [ ] P08.01 | Unlock tier ≥ 4 + đã bán 3 SKU; progress card cho từng điều kiện | `src/sim/unlocks/`, Export entry | Cà rốt/trứng/nước ép có đường đạt; chuyển kho không tính là bán |
| [ ] P08.02 | Tạo 3 offer visible và tutorial order khả thi 3–5 phút theo config | `src/sim/export/offers.ts` | Không áp mốc 1000 món tuyến mẫu lên chuyến hướng dẫn |
| [ ] P08.03 | AcceptOrder chốt quota/rewards/type/route/base-price/snapshot | `AcceptOrder` handler | Level tăng sau accept không tăng số phải giao |
| [ ] P08.04 | State Offered→Active→Ready→Delivered, Cancelled/Expired khi hợp lệ | Export state machine | Mỗi order có một terminal outcome |
| [ ] P08.05 | Allocation 0/25/50/75/100%, remainder theo SKU+đơn | `allocation.ts` | Bốn lô 1 món 25% tổng xuất 1 món |
| [ ] P08.06 | Khóa sample, giữ nguyên liệu rồi phân xuất; clamp quota | Inventory/export integration | Ví dụ 120−20 reserve→xuất 10→còn 90 đúng tổng |
| [ ] P08.07 | Manual deposit từ kho với preview và available check | ExportPanel/`DepositOrder` | Không chuyển nhầm recipe input hoặc đồ khóa |
| [ ] P08.08 | Dispatch atomic, reward money/RP, lifetime, route stats | `DispatchOrder` | Spam/reload nhận đúng một lần |
| [ ] P08.09 | Cancel/expire hoàn hàng, overflow vào pending claims | `CancelOrder` | Không mất hàng nếu kho đầy; không RP |
| [ ] P08.10 | ETA đọc supply graph sau chia; không báo thời gian hữu hạn khi rate 0 | Export selectors | Hiện cần trồng/mở máy/mua hạt thay “0 phút” |
| [ ] P08.11 | Research đầu giá 10 RP, preview+apply+nút quay farm | Research module/UI | Chuyến đầu đủ mua; chỉ số hiển thị thay đổi thật |
| [ ] P08.12 | VIP offer giá/lượng/hạn, tự chọn chấp nhận; không lấy display | `src/sim/events/vip.ts` | Từ chối không mất hàng; accept dùng availability mới |
| [ ] P08.13 | Mưa hướng dẫn một lần nếu chưa gặp; nối same weather contract | Tutorial/weather | Không bị chờ lịch 15 phút mới tiến |
| [ ] P08.14 | Nối tutorial graph mục 8 với mọi action/grant/source fallback | Tutorial coordinator | Skip hint không skip quyền mở và quà còn hợp lệ |
| [ ] P08.15 | Chạy phiên 30 phút đầu không Lucky bonus/mutation/demand thuận lợi và ghi cashflow | Balance harness + walkthrough | Có lịch hành động, mua sắm, lượng bán và time từng milestone |
| [ ] P08.16 | Chạy lại biến thể bỏ xe, giữ Mega, mua sai, bán táo, reload từng mốc | Fixture các nhánh của phiên đầu | Không khóa tiến độ; có chỉ dẫn khôi phục |

**Mốc cần đo:** sale đầu; plot 3; tier 3; Rush; chicken; Mega harvest; juice; Harvester; tier 4; export accepted; export delivered; first research. Ghi cả thời gian thực và điều kiện hành động đạt.

**Nếu nhịp lệch:** phân biệt thiếu tiền, thiếu sản lượng, kệ chậm, thao tác di chuyển, UI khó hiểu hoặc chờ lịch. Sửa đúng nguyên nhân trong config/UX, không giải quyết mọi thứ bằng tặng thêm tiền.

**Cửa đóng phase:** chơi từ 0 tới research đầu bằng UI thật; giá trị tiền/hàng đúng ledger; không cần dev menu hoặc may mắn; đây là mốc phiên đầu đầy đủ, chưa phải kết thúc 1.0.

---

<a id="phase-p09"></a>

### P09 · Progression dài hạn và đầy đủ nội dung giữa kỳ

**Phụ thuộc:** P08. **Đầu ra:** người chơi có mục tiêu sau phiên đầu; mốc trung gian đạt 24 ô, 15 giống, 6 tier và 3 tuyến.

| Task | Công việc cụ thể | File/module chính | Bằng chứng hoàn thành |
|---|---|---|---|
| [ ] P09.01 | Đưa 15 giống đầu vào shop, unlock, Collection và bộ hình; hoàn thiện 6 size và 6 mutation đầu | Content registries | Mỗi giống có nguồn, đầu ra, công dụng và sprite hợp lệ |
| [ ] P09.02 | Mở tier 5–6 và đất tới ô 24; kiểm tra điều kiện mở không tạo vòng phụ thuộc | Store, land, unlocks | Không có giống yêu cầu tuyến chỉ mở được bằng chính giống đó |
| [ ] P09.03 | Cài Field Level đúng các điểm neo 1/10/25/50/100/250/500/1000 | Upgrade math | Sản lượng tại từng mốc chính xác và tăng đơn điệu giữa các mốc |
| [ ] P09.04 | Nội suy và tính giá nâng bằng phép tính xác định; sau cấp 1000, nhân đôi sản lượng mỗi 100 cấp | `src/core/progressionMath.ts` | Không dùng số thực dấu phẩy động để tính tiền hoặc sản lượng lớn |
| [ ] P09.05 | Factory Level tăng số mẻ song song và trả đủ nguyên liệu cho từng mẻ | Factory upgrades | Tăng công suất không tạo mẻ miễn phí |
| [ ] P09.06 | Store Level có chỉ số riêng cho nhu cầu, giỏ hàng, thanh toán, sức chứa, giá trị và tiếp thị | Commerce upgrades | Tốc độ bán chịu giới hạn của công đoạn chậm nhất; không cộng sai các tỷ lệ |
| [ ] P09.07 | Mua 1/10/100/Max; xem tổng giá, thay đổi chỉ số và thời gian hoàn vốn | Upgrade Panel, bulk quote | Giá mua nhiều bằng tổng mua lẻ; Max không làm âm ví |
| [ ] P09.08 | Crop Mastery nhận XP từ vụ thu hợp lệ; cài mốc lợi ích và skin | Mastery module | Chuyển hàng không tăng mastery; tiến trình chính không yêu cầu trúng RNG |
| [ ] P09.09 | Farm Rank dùng doanh thu thực, loại quà và hoàn tiền | Rank module | Chi tiêu không giảm rank; hủy đơn không tăng rank |
| [ ] P09.10 | Hoàn thiện tuyến 1–3, Express/Standard/Bulk và năng suất tham chiếu theo tuyến | Export generator | Chỉ tiêu không chạy theo số dư hoặc lập tức triệt tiêu lợi ích nâng cấp |
| [ ] P09.11 | Tính ETA đơn nhiều SKU có chung nguyên liệu; luôn có một offer cơ bản khả thi | Supply graph | Táo và nước táo không cùng sử dụng hai lần toàn bộ sản lượng táo |
| [ ] P09.12 | Mở Auto Dispatch sau 3 chuyến; queue tối đa 3 đơn hoặc lặp một mẫu đã hoàn thành | Export automation | Mỗi vòng có ID mới; không tự đổi tuyến hoặc nhận đơn event |
| [ ] P09.13 | Hoàn thiện 3 nhánh Research với giá, hiệu ứng, trần và preset | Research config, module | Thưởng +5% cùng nhánh cộng dồn; offline tối đa 90%; duration không về 0 |
| [ ] P09.14 | Loại điều kiện mở trùng: Stocker và Dispatch cơ bản không phải mua lại bằng RP | Unlock consistency | Research mở chính sách và cải tiến đúng mục 7 |
| [ ] P09.15 | Bảng kế hoạch trước khi rời game và phân tích điểm nghẽn sản xuất, bán lẻ, xuất khẩu | Management UI | Gợi ý dựa trên số liệu mà người chơi có thể xem lại |
| [ ] P09.16 | Fixture giữa game, số lớn và replay snapshot | Tests, balance harness | Sản xuất 120/phút, xuất 30, bán 60 thì tồn tăng 30/phút; còn 300 chỗ thì đầy sau 10 phút |

**Đo dài hạn:** tại 20 phút, 1 giờ, 4 giờ, 12 giờ và 30 giờ, ghi số ô, tier, công cụ, tuyến, dòng tiền và thời gian tới lần nâng cấp tiếp theo. Đây là các fixture và mục tiêu cân bằng; không trình bày mô phỏng như bằng chứng người chơi thật đã chơi 30 giờ.

**Cửa đóng phase:** các ô và tier giữa kỳ đều có lý do mở; khi đã có 24 ô, người chơi vẫn nâng được sản lượng, công suất và quy mô đơn mà không tăng số sprite theo số hàng.

---

<a id="phase-p10"></a>

### P10 · AFK, offline không giới hạn ngày và báo cáo quay lại

**Phụ thuộc:** P09. **Đầu ra:** rời game có ý nghĩa; khi quay lại, kết quả chính xác và điểm nghẽn dễ hiểu.

| Task | Công việc cụ thể | File/module chính | Bằng chứng hoàn thành |
|---|---|---|---|
| [ ] P10.01 | Xử lý lifecycle hiện, ẩn và đóng tab; chốt mốc đổi mode đúng một lần | `src/platform/lifecycle.ts` | Không tính đoạn ẩn ở 100% rồi cộng thêm 70% |
| [ ] P10.02 | Tách đồng hồ thực và đồng hồ sản xuất; áp hiệu suất 70–90% một lần cho toàn chuỗi | `src/sim/offline/` | Không nhân 70% thêm lần nữa ở mỗi máy |
| [ ] P10.03 | Chia đoạn tại buff, deadline, event và kỳ thị trường; dùng cùng quy tắc với online | Offline engine | Không lấy giá lúc quay lại áp cho cả đêm |
| [ ] P10.04 | Nhảy theo biến cố, giữ phần dư và xử lý batch với thứ tự ổn định | `advanceTo` | Không lặp theo từng giây hoặc từng món |
| [ ] P10.05 | Chỉ dùng đường tính gộp khi đã chứng minh tương đương; còn lại dùng engine chính xác | Batch planner | Trace nhỏ khớp engine tham chiếu |
| [ ] P10.06 | Giữ phân phối và trạng thái RNG; gộp record theo quy tắc giới hạn số object | Harvest, offline integration | Không âm thầm thay lượt roll hiếm bằng xác suất nhân số vụ |
| [ ] P10.07 | Chỉ chạy công cụ đã sở hữu và bật; dừng đúng ở vụ chín hoặc lựa chọn thủ công | Automation planner | Chưa có Harvester thì chỉ có một vụ chín chờ, không tự thu tiếp |
| [ ] P10.08 | Khi kho đầy, consumer tiếp tục lấy hàng; producer hoạt động lại khi có chỗ | Block/unblock scheduling | Kho đầy không làm đóng băng cả quầy bán |
| [ ] P10.09 | Worker có tiến độ, dừng/tiếp tục và checkpoint theo chunk | `src/platform/worker/` | UI không bị treo; đóng giữa chừng không nhận thưởng lặp |
| [ ] P10.10 | Xử lý đồng hồ lùi, nhảy và timestamp không hợp lệ theo mục 4 | Clock reconciliation | Không hạ watermark hoặc reset kỳ đã nhận quà |
| [ ] P10.11 | Báo cáo trước/sau: tiền ròng, chi phí hạt/thức ăn, sản lượng, RP, chuyến và thời gian bị chặn | Offline Report | Tổng khớp state; nút đóng chỉ đánh dấu đã xem |
| [ ] P10.12 | Chọn một mẫu vật và hoạt cảnh giao hàng đại diện; giữ lựa chọn còn chờ | Feedback, report | Không phát 1000 cutscene sau 30 ngày vắng |
| [ ] P10.13 | Commit state, watermark và reportId trong cùng transaction | Save coordinator | Reload ngay sau tính bù không tính lại khoảng vừa xử lý |
| [ ] P10.14 | Fixture 8 giờ, 1 ngày, 7 ngày và 30 ngày; thử đầy, trống, nghẽn và tự lặp đơn | Offline tests | Báo cáo ghi kết quả, thời gian xử lý và bộ nhớ đã đo |
| [ ] P10.15 | Kiểm tra mốc reset ngân sách tự mua theo giờ lịch và hiệu ứng Research | Auto-buy budgets | Không reset budget theo từng chunk hoặc từng lần reload |
| [ ] P10.16 | Giải thích lưu cục bộ trong màn Save và bảng kế hoạch trước khi rời game | Settings, Plan Panel | Người chơi biết cần backup để chuyển máy |

**Đối chiếu chuẩn:** khi không có RNG, buff, thay đổi kỳ hay deadline, 8 giờ ở hiệu suất 70% tương đương 5 giờ 36 phút mô phỏng sản xuất chuẩn. Dữ liệu phải khớp, không chỉ có tổng tiền gần giống.

**Không được làm:** âm thầm giới hạn 8 giờ; bỏ các chuyến còn lại; tính ngày vắng bằng số frame; tự bán Mega; nhận quà lặp; lấy kỳ vọng xác suất rồi gọi đó là kết quả chính xác theo seed.

**Cửa đóng phase:** người chơi có thể chọn đơn, cấu hình farm rồi đóng game; báo cáo quay lại nói đúng farm đã làm gì và vì sao có lúc ngừng.

---

<a id="phase-p11"></a>

### P11 · Toàn bộ nội dung 1.0, 36 ô và progression sau tuyến 10

**Phụ thuộc:** P10. **Đầu ra:** hoàn thiện nội dung sau mốc giữa kỳ; hệ thống tiếp tục tăng trưởng sau khi mở hết đất.

| Task | Công việc cụ thể | File/module chính | Bằng chứng hoàn thành |
|---|---|---|---|
| [ ] P11.01 | Mở ô 25–36 và kiểm tra bố cục, vùng đi khi kín farm | Land, building, view | Nhân vật vẫn di chuyển và tương tác với mọi công trình |
| [ ] P11.02 | Tier 7–9 có ngoại hình nhiều tầng nhưng giữ một ô chức năng | Store content, art | Nâng tier không làm mất hàng, sức chứa hoặc cấu hình thanh toán |
| [ ] P11.03 | Thêm Sunflower King và Galaxy Fruit để đủ 17 giống | Crops, unlocks, Collection | Có đường mở không bắt buộc trúng RNG hiếm |
| [ ] P11.04 | Thêm Angelic, Celestial và Galaxy để đủ 9 mutation; định nghĩa nguồn, trọng số, hiệu ứng và bảo vệ | Mutation config, view | Điều kiện mở kiểm được bằng seed ép kết quả và Collection |
| [ ] P11.05 | Thêm mứt, kem và pizza; khai báo cây công thức và loại trái cây cụ thể cho kem | Recipe config, supply graph | Không dùng lại nguyên liệu đã tiêu; loại trái cây của mẻ kem được chốt |
| [ ] P11.06 | Thêm cừu, vịt, dê cùng sản phẩm; thêm biến thể Golden Hen nếu catalog quy định | Animal content | Không tự thay sữa bò bằng sữa dê khi recipe chưa cho phép |
| [ ] P11.07 | Bộ lọc Drone và preset Farm Manager; revalidate các command khi áp dụng | Automation module, UI | Có preview tác động; không lấy đồ khóa hoặc tăng quota đơn đang chạy |
| [ ] P11.08 | Mở tuyến 4–10 và các phương tiện/cảnh giao dùng chung bến | Export content, view | Mỗi tuyến có yêu cầu 5 chuyến và đơn mốc thật; vẫn quay lại tuyến cũ được |
| [ ] P11.09 | Galaxy I trở đi tăng quota ×1,25; RP và huy hiệu theo công thức | Galaxy progression | Tăng bậc không tràn số; mọi quota được snapshot khi nhận |
| [ ] P11.10 | Mastery có mốc 1000/2500/5000 và phần thưởng sau đó | Mastery config | Skin và quyền tiếp cận không âm thầm biến thành bảo đảm đồ hiếm |
| [ ] P11.11 | Divine Farmer từ 10²⁴; doanh thu tăng ×1000 thì thêm một bậc | Rank math | So sánh 10²⁴ + 1 vẫn chính xác |
| [ ] P11.12 | Hiển thị số lớn ngắn gọn với tooltip đầy đủ; Buy Max dùng tìm kiếm hiệu quả | Format, UI, upgrade math | UI phản hồi nhanh; giao dịch vẫn giữ số nguyên chính xác |
| [ ] P11.13 | Preset farm kín đất cho chuyên canh, chế biến và phối hợp tuyến | Farm Manager Panel | Ít nhất 3 cấu hình có ưu và nhược điểm đọc được |
| [ ] P11.14 | Migration nội dung mới giữ ID và version của bảng; không tự xóa ID chưa nhận diện | Save, content loader | Save P10 lên P11 giữ nguyên đơn, mẫu và mẻ đang xử lý |
| [ ] P11.15 | Fixture level 1000/5000, quantity 10²¹ và 30 ngày offline | Numeric, performance checks | Số object không tăng theo lượng hàng |

**Ba lựa chọn cuối game cần thể hiện trong UI:** tăng thu hoạch để cung cấp hàng cho hợp đồng; tăng công suất chế biến để nâng giá trị sản phẩm; tăng bán lẻ và tiếp thị để giải phóng tồn, lấy tiền nâng cấp. Nếu một hướng luôn thắng mọi hướng khác, ghi lỗi cân bằng rồi chỉnh giá hoặc hiệu ứng.

**Cửa đóng phase:** đủ phạm vi 1.0; người chơi đã mở hết đất vẫn có mục tiêu cụ thể và thấy lợi ích thực của từng lựa chọn nâng cấp.

---

<a id="phase-p12"></a>

### P12 · Thời tiết, sự kiện, ngày/tuần và mục tiêu cá nhân

**Phụ thuộc:** P11. **Đầu ra:** có nhịp chơi ngắn và dài đa dạng; đổi kỳ không làm mất thưởng, bỏ lỡ sự kiện không khóa tiến trình.

| Task | Công việc cụ thể | File/module chính | Bằng chứng hoàn thành |
|---|---|---|---|
| [ ] P12.01 | Lịch UTC có epoch/version; tách weather/event khỏi hiệu ứng hình ảnh | `src/sim/schedules.ts` | Cùng save và thời điểm cho cùng kỳ |
| [ ] P12.02 | Lịch weather 12 phút: 9 phút Clear +3 phút profile Rain/Snow/Thunder/Rainbow/Meteor/Aurora/Galaxy Storm theo 9.14 | Weather content, service | Preset hiệu ứng thấp không đổi tăng trưởng hoặc mutation |
| [ ] P12.03 | Nối timeline weather vào kết quả crop và Mega theo quy tắc đã chốt | Harvest, Mega | Bản release không có nút chỉnh thời tiết thủ công |
| [ ] P12.04 | Scheduler 15 phút, active 5 phút; luân phiên 4 sự kiện và Bus Visit theo 9.14; xử lý ưu tiên và trùng lịch | Event coordinator | Rush, truck và VIP không tranh camera hoặc tiêu trùng vật phẩm |
| [ ] P12.05 | Black Friday checkout ×2, cap multiplier sự kiện ×10 khi trùng Rush; không nhân giá theo 9.14 | Retail modifiers | Có thể truy lại từng hệ số giá và tốc độ |
| [ ] P12.06 | Night Market tối đa 3 offer/kỳ, snapshot giá ×1,5 quality theo 9.14; kiểm nguồn và xác nhận đồ bảo vệ | Night Market Panel | Không tự bán Collection |
| [ ] P12.07 | Harvest Festival snapshot quota 3 phút ×25% baseline, góp tự nguyện; grant 110% base +2 phân, không RP/Rank theo 9.14 | Festival module | Chỉ lấy lượng đã xác nhận; hoàn trả và hết hạn có quy tắc rõ |
| [ ] P12.08 | Đơn event dùng deadline thật; hoàn hàng dư vào chờ nhận; hết hạn ưu tiên khi trùng thời điểm | Export integration | Không giao muộn hoặc mất escrow |
| [ ] P12.09 | Tạo đúng 3 daily +3 weekly với target/reward/fallback tại 9.14; snapshot theo unlock, giữ earned entitlement qua kỳ | Quest module | Không yêu cầu xuất khẩu trước khi mở bến |
| [ ] P12.10 | Kỷ lục Mega/xuất khẩu tuần độc lập trọn đời; 3 achievement cosmetic và điều kiện đúng 9.14 | Records module, UI | Sang tuần không xóa thành tích trọn đời |
| [ ] P12.11 | Claim atomic, watermark kỳ và quy tắc đồng hồ lùi | Quest claims, save | Lùi đồng hồ không nhận lại thưởng |
| [ ] P12.12 | Giới hạn log lịch sử, tổng hợp kỳ cũ và hiển thị ngày theo locale | History, UI | Save không tăng vô hạn theo số notification |
| [ ] P12.13 | Có đường nhận quà tutorial tại shop khi lỡ xe; hạt cốt lõi luôn có nguồn | Unlock, shop review | Nghỉ 7 ngày không khóa một công thức cốt lõi |

**Test biên:** trước và sau 00:00 UTC 1 ms; chuyển tuần; offline qua 3 sự kiện; nhận đơn trước deadline 1 ms; hủy khi Ready; Rush trùng Mystery Truck; đổi chất lượng hình trong mưa; đồng hồ lùi.

**Cửa đóng phase:** ngày và tuần tạo mục tiêu phụ rõ ràng; progression chính vẫn có đường hoàn thành khi người chơi bỏ qua sự kiện.

---

<a id="phase-p13"></a>

### P13 · Hoàn thiện mỹ thuật, âm thanh và mobile

**Phụ thuộc:** P12; asset có thể được làm song song từ phase trước. **Đầu ra:** hình ảnh và tương tác nhất quán, dễ đọc từ farm mới đến cuối game.

| Task | Công việc cụ thể | File/module chính | Bằng chứng hoàn thành |
|---|---|---|---|
| [ ] P13.01 | Rà manifest theo từng contentId và mọi trạng thái | `public/assets/manifest.json` | Không thiếu sprite hoặc còn đường dẫn dành riêng cho máy phát triển |
| [ ] P13.02 | Hoàn thiện tileset đất, đường, bờ, cầu, nước, hàng rào và trang trí | Atlas, source art | Mép ghép không hở; bảng màu nhất quán |
| [ ] P13.03 | 17 giống có đủ giai đoạn và lớp size/mutation; tối đa 49 cây minh họa mỗi ruộng gần | Crop visual system | Nhận biết cây chín, đang lớn và hiếm mà không cần mở panel |
| [ ] P13.04 | Hoàn thiện 9 tier quầy, 6 máy, 6 loài, shop, biểu tượng kho, bến và phương tiện cuối game | Building, animal atlases | Ngoại hình và biểu tượng phân biệt được chức năng |
| [ ] P13.05 | Player có 4 hướng, đi/đứng/tưới/thu/mang; NPC và xe dùng pool | Animation, actor pool | Không rò object sau 100 lượt Rush/giao hàng |
| [ ] P13.06 | Máy phân biệt idle/running/starved/blocked/ready bằng biểu tượng | Machine Renderer | Không truyền trạng thái chỉ bằng màu |
| [ ] P13.07 | Nước, gió, ngày đêm, đèn và bóng có preset thấp | Environment FX | Tắt shader không đổi gameplay; cảnh vẫn đọc được |
| [ ] P13.08 | SFX, ambience và nhạc gốc nếu có; lưu license và nhóm âm lượng | Audio assets, platform | Âm thanh bật sau tương tác, tắt khi ẩn; thông tin có hình/chữ thay thế |
| [ ] P13.09 | Mặc định dùng Sound plugin khi tạo nhạc/âm thanh gốc; không tải nhạc bảo hộ | Asset production log | Mỗi file âm thanh có nguồn và quyền sử dụng rõ |
| [ ] P13.10 | Safe area, vùng chạm 44 CSS px, thao tác một tay phía dưới và panel responsive | UI styles, layout | Nút quan trọng không nằm dưới notch hoặc thanh cử chỉ |
| [ ] P13.11 | Keyboard focus, Esc/Back, giảm chuyển động, mute, format số và text overflow | Accessibility, UI | Hoàn thành vòng chơi cốt lõi không cần âm thanh hoặc chỉ phân biệt màu |
| [ ] P13.12 | Gộp feedback thường, ưu tiên kỷ lục, bảo vệ lựa chọn chờ khỏi toast che | Feedback coordinator | Rush, harvest và VIP đồng thời không làm tràn màn hình |
| [ ] P13.13 | Chụp farm mới/giữa/cuối game, mưa, đêm và Rush ở dọc/ngang | `docs/visual-review/` | Rà sprite, UI và vùng che khuất trên nhiều cảnh |
| [ ] P13.14 | Loại menu debug, chỉnh giờ và nút cấp quà khỏi bản release | Build flags | Bundle release không có đường UI sinh tiền |

**Cửa đóng phase:** hành động có phản hồi vừa đủ; kệ trống, cây chín và máy thiếu hàng dễ nhận biết ở zoom mặc định; mobile không rối vì mọi bảng cùng mở.

---

<a id="phase-p14"></a>

### P14 · Kiểm tra cuối, cân bằng, phát hành 1.0 và khả năng khôi phục

**Phụ thuộc:** P13. **Đầu ra:** release được kiểm chứng, nêu rõ môi trường hỗ trợ, số liệu và lỗi còn lại.

| Task | Công việc cụ thể | File/module chính | Bằng chứng hoàn thành |
|---|---|---|---|
| [ ] P14.01 | Chạy ma trận mục 11; phân loại blocker/major/minor | `docs/release-qa.md` | Mỗi ca có build, môi trường, kết quả và bằng chứng |
| [ ] P14.02 | Chạy 30 phút đầu chuẩn và các biến thể; thử với người mới thật nếu có | Playtest report | Không gọi bot hoặc headless là người chơi mới |
| [ ] P14.03 | Đo các mốc 20 phút–4 giờ, 4–30 giờ và sau 30 giờ với nhiều chiến lược farm | Balance harness, report | Dòng tiền, thời gian hoàn vốn và ETA đủ để giải thích thay đổi |
| [ ] P14.04 | Rà tiền tệ, lạm phát và progression dài hạn; thử Buy Max ở cấp cao | Economic fixtures | Không có vòng lợi nhuận vô hạn từ mua, bán lại hoặc hoàn tiền |
| [ ] P14.05 | Kiểm tra Chromium/Firefox/WebKit và các thiết bị thật có sẵn | Browser, device QA | Môi trường chưa đo được ghi rõ |
| [ ] P14.06 | Mục tiêu frame time p95: desktop 16,7 ms, mobile 33,3 ms; theo dõi bộ nhớ 30 phút | Performance report | Ghi preset, viewport, thiết bị, kịch bản; không ghi FPS ước đoán |
| [ ] P14.07 | Farm kín, Rush, mưa, nhiều máy đồng thời và 30 ngày offline | Performance, offline report | Đo thời gian xử lý, bộ nhớ, độ phản hồi UI và tính đúng đắn |
| [ ] P14.08 | Migration từ mọi schema đã phát hành; thử save mới hơn app và save sai | Save compatibility suite | Save hợp lệ không tự reset; có đường phục hồi |
| [ ] P14.09 | Thử quota, transaction abort, mất WebGL context, lỗi asset, hai tab và đóng giữa commit | Recovery QA | Không mất hàng, nhân RP hoặc kẹt màn trắng không có lối ra |
| [ ] P14.10 | Rà đủ các mốc 17/9/6/7/10 + Galaxy và khả năng mở nội dung | `test:content`, walkthrough | Mỗi mục có cách mở và sử dụng thực tế, không chỉ có tên trong bảng |
| [ ] P14.11 | Rà quyền riêng tư, analytics cục bộ, xuất dữ liệu tự chọn và nội dung Settings | Settings, help | Không gửi save/telemetry ra mạng khi chưa có tính năng được chấp nhận |
| [ ] P14.12 | Tạo release candidate, tag, version, changelog, known issues và hướng dẫn backup | Release files, Git | Version code/content/schema rõ ràng |
| [ ] P14.13 | Build artifact, deploy main và smoke test HTTPS/base/buildId/save | CI, Pages | URL thật chạy đúng build; asset không 404 |
| [ ] P14.14 | Thực tập rollback app tương thích save hoặc hotfix; không âm thầm hạ schema | `docs/release.md` | Có quy trình cụ thể và artifact tham chiếu |
| [ ] P14.15 | Chốt tiến độ phase; tách roadmap sau 1.0 | `docs/progress.md` | Không giấu hạng mục bắt buộc chưa đạt dưới nhãn “hoàn thiện sau” |

**Lỗi chặn phát hành:** save mất/hỏng không phục hồi được; nhân tiền/RP/hàng; số âm; tiến trình bị kẹt; automation tiêu đồ khóa; crash/màn trắng ở môi trường hỗ trợ; thiếu nguồn mở nội dung 1.0; nội dung quan trọng còn là placeholder chưa dùng được.

**Có thể ghi trong known issues:** sai lệch hình ảnh nhỏ, thiết bị chưa đo hoặc chuyển cảnh chưa đẹp, với điều kiện không che giấu lỗi chặn chơi. Không tự hạ tiêu chí gameplay cốt lõi để đạt ngày phát hành.

**Cửa đóng phase:** người thực hiện cung cấp commit/build/URL, phạm vi đã kiểm thử, dữ liệu cân bằng, giới hạn còn lại và hướng dẫn backup. Tài liệu tiến độ phân biệt rõ đã code, đã test và đã lên web.

### 10.1. Ma trận tính năng và phase sở hữu

| Tính năng | Phase tạo | Phase hoàn thiện | Đặc tả |
|---|---|---|---|
| Numeric, RNG, command, inventory ledger | P01 | P09–P11 | Mục 2–4 |
| Save, backup, import, quyền ghi của tab | P01 | P10/P14 | Mục 4 |
| Map, navigation, input, camera | P02 | P13 | Mục 8 |
| Trồng, thu, bán và hướng dẫn đầu | P03 | P08/P14 | Mục 5–6/8 |
| Đất, xây/cất, quầy, shop, nhu cầu | P04 | P09/P11 | Mục 5–6 |
| Rush và Mega Crop | P05 | P08/P12/P13 | Mục 6/9 |
| Lucky, mẫu vật, Collection, Mystery Truck | P06 | P10/P11 | Mục 5–6 |
| Chuồng, máy, dự trữ, công cụ | P07 | P11 | Mục 5–6 |
| Export, RP, nghiên cứu đầu và VIP | P08 | P09/P11/P12 | Mục 7 |
| Level, Mastery, Rank dài hạn | P09 | P11/P14 | Mục 7 |
| Offline, báo cáo và kế hoạch trước khi rời | P10 | P11/P14 | Mục 4/7/8 |
| Toàn bộ catalog, Galaxy, công cụ cuối | P11 | P14 | Mục 5–7 |
| Thời tiết, sự kiện, ngày và tuần | P12 | P14 | Mục 6/9 |
| Hình ảnh, âm thanh, mobile | Mỗi phase có phần dùng được | P13/P14 | Mục 8–9 |
| Cân bằng, tương thích save và release | Kiểm tra theo phase | P14 | Mục 11–12 |

<a id="mfm-11"></a>

## 11. Ma trận nghiệm thu và chất lượng

### 11.1. Cách đọc chương kiểm thử

Chương này là yêu cầu nghiệm thu cho những phase sẽ được code. Chưa có kết quả chơi thử hoặc benchmark nào được suy ra từ việc viết tài liệu. Người triển khai chỉ đánh dấu đạt khi có kết quả thực tế gắn với commit/build cụ thể.

- Unit test tập trung vào bất biến kinh tế, thời gian, số lớn, RNG và migration; không viết một test cho mỗi dòng config chỉ để tăng số lượng.
- Integration test dùng command/scheduler/save adapter thật với đồng hồ giả, rồi so state và ledger. Renderer không nằm trong phép tính kinh tế.
- E2E tập trung đường đi người chơi có nguy cơ hỏng qua nhiều hệ thống: vòng bán đầu, import, giao đơn, tiếp tục offline và input mobile.
- Kiểm tra hình ảnh thủ công dùng cùng seed, camera và viewport để so bố cục/khả năng đọc; không coi hai ảnh khác particle là lỗi kinh tế.
- Kịch bản kinh tế phải chạy được không có may mắn ngoài phần tutorial được thiết kế bảo đảm. Dùng lucky thuận lợi chỉ để kiểm riêng phần thưởng, không để chứng minh progression nền.
- Khi sửa lỗi, thêm regression test tái hiện nguyên nhân nếu lỗi ảnh hưởng dữ liệu/luồng chính. Không mở rộng toàn bộ test suite vì một thay đổi màu nút.
- Test giai đoạn nào áp dụng cho build có hệ thống đó; feature chưa triển khai phải ghi “Chưa tới phase”, không ghi pass do UI chưa xuất hiện.
- Không dùng dev menu trong buổi nghiệm thu 30 phút của người chơi. Fixture và fake clock chỉ dùng để dựng tình huống hồi quy hoặc benchmark đã ghi rõ.

### 11.2. Bộ fixture chuẩn

| Fixture ID | Trạng thái dựng | Dùng cho | Điều không được giấu |
|---|---|---|---|
| `F00_NEW` | Farm mới, ví 0, hai ô, quyền gieo đầu miễn phí | Onboarding và chống kẹt | Không có 1.250 tiền demo |
| `F01_EARLY_STORE` | Cà rốt, quầy tier 1, kho/kệ gần đầy | Bảo toàn hàng, bán lẻ, tiếp kệ | Lucky thuận lợi tắt trừ lần tutorial cố định |
| `F02_RUSH_READY` | Tier 3, lượng hàng đã khai báo, một vé tutorial | Rush và báo cáo | Không bơm hàng mới lúc bắt đầu event |
| `F03_MEGA_PENDING` | Mega đã nhổ, chưa chọn bán/trưng bày | Khôi phục lựa chọn | Không có cây Mega thứ hai |
| `F04_FIRST_EXPORT` | Tier 4, ba SKU đã bán, đủ chuỗi sản xuất | Hợp đồng tutorial và RP đầu | Quota theo source snapshot, không 1.000 cứng |
| `F10_MIDGAME` | 24 ô, tier 6, ba loài, ba máy, ba tuyến, năm công cụ | Bottleneck, research, lặp đơn | Ghi rõ mức level và automation bật |
| `F20_FULL_FARM` | 36 ô, tier 9, sáu máy, đủ nguồn, một đơn + hàng đợi hợp lệ | Hiệu năng view/sim | Đủ lượng hàng cho sự kiện chồng, không chỉ cảnh trống |
| `F21_HUGE_NUMBERS` | Ví≥10²⁴, lô/đơn≥10²¹, level 1.000 và 5.000 | BigInt, upgrade nhiều cấp, UI | Không ép qua Number trong fixture loader |
| `F22_PROTECTED_PILES` | Named specimens + lô hiếm gộp có qty lớn | Khóa, bán một phần, showcase | Ghi rõ record cân nào tồn tại chính xác |
| `F30_OFFLINE_CONTINUOUS` | Nguồn/input đủ, không RNG/buff, toàn chuỗi đã bật | Đối chiếu hiệu suất offline | Không vướng kho đầy ngoài ý định fixture |
| `F31_OFFLINE_BLOCKED` | Hết hạt/thức ăn từng thời điểm, kệ vẫn bán, đơn ready | Chuyển trạng thái nhiều ngày | Ghi lịch input và điểm ngừng kỳ vọng |
| `F32_CALENDAR_BOUNDARY` | Buff/offer/kỳ ngày sắp hết | Lịch thật tách productive time | Timestamp UTC cố định, không dùng giờ máy chạy test |
| `F40_SAVE_VERSIONS` | Mỗi schema thật đã phát hành + bản hỏng có chủ đích | Migration/khôi phục/import | Giữ bản gốc, không tạo schema “cũ” chưa từng có |
| `F41_SAVE_FAULTS` | Adapter fail quota/transaction/ownership | Không mất hoặc nhân dữ liệu | Lỗi xảy ra đúng thời điểm đã ghi |

Mỗi fixture có `fixtureVersion`, `contentVersion`, seed, t 0 UTC, command log, expected invariants và lý do tồn tại. Fixture thông số lớn có thể tạo bằng hàm builder, nhưng kết quả được validate bằng cùng schema import. Không lưu save cá nhân của người chơi trong repository công khai.

### 11.3. Bất biến kinh tế và simulation

| Test ID | Thiết lập và thao tác | Kết quả bắt buộc | Gate |
|---|---|---|---|
| `SIM-01` | Cùng seed/commands, render 30/60/120 FPS | Ví, hàng, đơn, record và RNG giống nhau | P01, mọi lần sửa scheduler |
| `SIM-02` | Advance một lần vs nhiều chunk đến cùng timestamp | State kinh tế giống nhau; không trả thưởng lại ở biên | P01/P10 |
| `SIM-03` | Buff hết, vụ chín, đơn đủ cùng timestamp | Thứ tự sự kiện đúng chương 3; kết quả ổn định | P05/P08/P10 |
| `CMD-01` | Gửi lặp cùng commandId sau receipt | Không thay state lần hai; trả kết quả đã áp dụng | P01 |
| `CMD-02` | Hai command revision cũ cùng tiêu một số dư | Chỉ giao dịch hợp lệ đầu tiên thành công | P01 |
| `NUM-01` | Ví 10²⁴, trừ 1 rồi export/import | Còn đúng 10²⁴−1 | P01/P09 |
| `NUM-02` | Mua 10/100/Max cấp so với mua từng cấp | Tổng giá, level và tiền dư bằng nhau | P09 |
| `NUM-03` | Đi qua mọi mốc yield và sau level 1.000 | Yield tăng đơn điệu, đúng mốc neo, không 0/NaN | P09/P11 |
| `INV-01` | Mua/tạo/chuyển/bán/giao trong một log | Theo SKU: nguồn+số đầu=số cuối+tiêu+hàng ra; recipe có ledger input/output riêng | P03/P07/P08 |
| `INV-02` | Khóa mẫu rồi bật mọi automation | Mẫu vẫn ở vị trí bảo vệ, không bán/ép/giao | P06/P11 |
| `INV-03` | Đầu ra đầy kho rồi giải phóng chỗ | Hàng chờ được nhận đúng một lần; không mất qty | P07 |
| `BUILD-01` | Cất máy đang chạy/ruộng có vụ/pending | Từ chối, giữ nguyên vật phẩm, progress và vị trí | P04/P07 |
| `BUILD-02` | Cất kho phụ khi cap mới nhỏ hơn hoặc bằng used | Nhỏ hơn thì từ chối; bằng thì hợp lệ, không mất hàng khóa | P09 |
| `BUILD-03` | Cất công trình hợp lệ rồi đặt lại | Cùng ID/level, không hoàn hoặc trừ tiền, automation để tắt | P04/P07 |
| `FARM-01` | Manual Harvest và Harvester cùng cycleId | Một lô, một lần Lucky, một lượt mastery | P03/P07 |
| `FARM-02` | Chia stack/chuyển kho nhiều lần sau thu | Không thêm roll hoặc mẫu mới | P06 |
| `FARM-03` | Golden tutorial sau ô 3, reload trước/sau claim | Một mẫu thay một món thường; grant chỉ một lần | P06 |
| `LUCK-01` | RNG ép vào đầu/cuối từng khoảng trọng số | Đúng nhánh, bảng tổng 10.000, không khoảng trống/chồng | P06 |
| `LUCK-02` | Đổi chế độ full/reduced-quality | Distribution và state kinh tế không đổi | P06/P13 |
| `SHOP-01` | Rush có 0 hàng |0 món bán, 0 doanh thu; combo không tự cấp tiền | P05 |
| `SHOP-02` | Kệ có 3 món, reload sau bán 1 | Chỉ 2 món còn; đúng tiền của 1 món đã bán | P03 |
| `SHOP-03` | Cùng hàng và elapsed, 8 hoặc 16 NPC hiển thị | Doanh thu và qty bán bằng nhau | P03/P13 |
| `MACH-01` | Máy ép bắt đầu 3 táo → 1 nước, dời giữa mẻ | Đầu vào chỉ trừ một lần; đầu ra đúng một | P07 |
| `MACH-02` | Đổi recipe khi mẻ đang chạy | Mẻ cũ hoàn tất theo snapshot; chỉ mẻ sau đổi | P07 |
| `MACH-03` | Factory Level tăng batch nhưng đầu vào thiếu | Chỉ chạy lượng mẻ đủ nguyên liệu; không tạo phần thiếu | P09 |
| `MEGA-01` | Reload sau nhổ trước Resolve | Đúng một lựa chọn chờ, không có tiền/mẫu mới | P05 |
| `MEGA-02` | Resolve bán lặp/Resolve trưng bày sau đã bán | Chỉ một kết quả sở hữu cuối | P05/P06 |
| `MEGA-03` | Feed khi kho có hàng khóa/kệ/hàng giữ | Chỉ hàng thường khả dụng bị tiêu | P05 |
| `PROG-01` | Chi tiêu lớn, hoàn tiền, nhận quà | Rank doanh thu không giảm; quà/refund không làm rank tăng | P09 |
| `PROG-02` | Bán/chia lại hàng đã thu | Không tăng mastery vụ | P09 |

### 11.4. Hợp đồng, chia hàng và nghiên cứu

| Test ID | Thiết lập và thao tác | Kết quả bắt buộc | Gate |
|---|---|---|---|
| `EXP-01` | Bốn lô 1 món, export 25% | Đúng 1 món ký gửi nhờ phần dư;3 món còn nơi khác | P08 |
| `ALLOC-BLOCK-01` | 100 món, xuất25%, kho/kệ đầy; nhận dần75pending qua nhiều tick | Xe luôn25, phần thường75; không chia lại pending hoặc toàn kho free | P08/P10 |
| `EXP-02` |120 táo, giữ 20 cho máy, export 25%, đơn thiếu 10 |20 giữ máy+10 đơn+90 quầy/kho=120 | P08 |
| `EXP-03` | Chuyển tỷ lệ 0/25/50/75/100% | Không tạo/mất hàng, phần đã ký gửi không tự rút ngược | P08 |
| `EXP-04` | Hủy và giao cùng lúc lúc Ready | Một trạng thái cuối; hoặc hoàn hàng hoặc thưởng, không cả hai | P08 |
| `EXP-05` | Hủy Active khi kho đầy | Toàn bộ hàng trở lại kho+chờ nhận;0 RP | P08 |
| `EXP-06` | Nhận đơn, nâng năng suất rồi giao | Quota/thưởng giữ nguyên, ETA có thể giảm | P08/P09 |
| `EXP-07` | Đơn táo+nước táo dùng chung nguồn | ETA xét táo bị tiêu làm nước; không dùng cùng một táo hai lần | P09 |
| `EXP-08` | Đơn thường qua 24 h; event hết hạn ở biên | Thường vẫn Active; event hoàn hàng theo luật đúng timestamp | P09/P12 |
| `EXP-09` | Reload sau Dispatch trước hoạt cảnh | Tiền/RP có đúng một lần; không hồi sinh kho hợp đồng | P08 |
| `EXP-10` | Một Express Ready và nguồn mới đủ đơn kế trong 30 giây; bật lặp Express | Mỗi chuyến mới ID, không vượt cooldown 60 giây sản xuất/chuyến | P09 |
| `EXP-11` | Ready khi xe chưa về; bấm giao liên tục | Không giao sớm; UI giữ Ready và countdown; không mất hàng | P09 |
| `EXP-12` | Nhận/fill đơn kế khi xe quay đầu | Được gom hàng; ETA=max(đủ hàng, xe sẵn sàng) | P09 |
| `EXP-13` | Tutorial dùng cooldown 0 rồi lặp | Chỉ lượt tutorial 0; mẫu lặp thường chịu cooldown phù hợp | P08/P09 |
| `EXP-14` | Hoàn 5 chuyến thường, chưa làm đơn mốc | Tuyến kế vẫn khóa; thẻ chỉ rõ đơn mốc còn thiếu | P09/P11 |
| `EXP-15` | Galaxy nâng bậc rồi chọn tuyến cũ | Quota đơn đang chạy không đổi; tuyến cũ vẫn chơi được | P11 |
| `RES-01` | Chuyến đầu xong, mua node 10 RP | Một research có hiệu ứng rõ, RP trừ đúng | P08 |
| `RES-02` | Hiệu suất offline đạt 90%, mua tiếp nhánh | Không vượt trần; lựa chọn công suất đúng content | P09 |
| `RES-03` | Bật Auto Dispatch sau 3 chuyến | Không bị khóa thêm bởi Research chưa mua | P09 |
| `EVENT-CAP-01` | Black Friday trùng Rush | Checkout event multiplier ×10, không ×20; giá không bị BF nhân | P12 |
| `NIGHT-01` | Offer snapshot mẫu đã khóa; đổi nguồn rồi bấm nhận | Yêu cầu xác nhận đúng mẫu; nguồn không còn hợp lệ thì fail, không thay mẫu/reroll | P12 |
| `FEST-01` | Cargo chưa đủ tại deadline hoặc hoàn thành trước deadline | Chưa đủ hoàn cargo; hoàn thành giữ entitlement grant 110% base +2 phân, không RP/Rank | P12 |
| `VIP-OFF-01` | Hai lần thử độc lập với VIP thường. A ẩn 60 phút giữa Rush. B ẩn ngắn rồi quay lại trước khi Rush kết thúc, đi qua mốc phút UTC khi đã active | A Rush cũ kết thúc, không bù 60 lượt. B chờ tối đa một lượt mới, xét một lần khi hết Rush hoặc bỏ nếu ẩn lại. Offer có đủ 90 giây thực từ lúc phát | P12 |
| `QUEST-ROLL-01` | Complete chưa claim rồi rollover ngày/tuần | Reward snapshot còn; fallback không đổi giữa kỳ và chưa Export không cấp RP | P12 |

### 11.5. Offline, lưu và khôi phục

| Test ID | Thiết lập và thao tác | Kết quả bắt buộc | Gate |
|---|---|---|---|
| `OFF-01` | F30, 8 giờ offline 70%, không RNG/buff | Bằng 5 giờ 36 phút sản xuất chuẩn 100%; không nhân 70% từng máy | P10 |
| `OFF-02` |8 giờ, buff chỉ sống 2 giờ thực | Buff không kéo dài thành 2/0.7 giờ; không áp hồi tố cả đêm | P10 |
| `OFF-03` | Không Harvester, vắng 1 ngày | Ruộng chín rồi dừng; không tự có nhiều vụ | P10 |
| `OFF-04` | Máy thiếu input rồi được nguồn khác cung cấp | Chạy tiếp đúng thời điểm có input/chỗ; không đợi cả kỳ offline kết thúc | P10 |
| `OFF-05` | Auto-buy có budget, vắng 7 ngày | Chi không vượt ngân sách đã đặt; dừng đúng khi không đủ | P10 |
| `OFF-06` | Full chain+lặp đơn, 1/7/30 ngày | Không cắt thời gian im lặng; báo blocked times và hàng còn hợp lệ | P10/P14 |
| `OFF-07` | Reload liên tiếp sau báo cáo | Không cộng tiền/RP/sản lượng thêm | P10 |
| `OFF-08` | Đóng tab giữa worker/chunk/commit | Khôi phục từ checkpoint hợp lệ, không tính trùng khoảng | P10 |
| `OFF-09` | Clock lùi rồi tiến lại | Không giảm watermark, không nhận lại grant/kỳ | P10/P12 |
| `OFF-10` | Mutation pile lớn sau nhiều ngày | Tất cả qty được bảo vệ; record exact không bịa cân từng món | P10/P11 |
| `SAVE-01` | Hai tab cùng mở farm | Một writer; tab kia chỉ xem, revision cũ không ghi đè | P01 |
| `SAVE-02` | Tab writer bị đóng khi tab khác chờ | Quyền ghi chuyển theo lease/lock; đọc state mới trước lệnh | P01 |
| `SAVE-03` | Inject fail trước/sau transaction quan trọng | Nhận state trước hoặc sau trọn vẹn; không ví mới+đơn cũ | P01/P08 |
| `SAVE-04` | Import JSON lỗi/số âm/ID lạ/quá lớn | Save cũ giữ nguyên; lỗi nói rõ nhóm vấn đề | P01 |
| `SAVE-05` | Import schema mới hơn app | Từ chối sửa; cho xuất/giữ bản gốc; không reset | P01/P14 |
| `SAVE-06` | Migration mọi schema đã phát hành | Dữ liệu kinh tế/ID giữ đúng, backup trước migration | P14 |
| `SAVE-07` | Current hỏng, backup hợp lệ | Cho preview khôi phục và giữ bản lỗi để xuất | P01/P14 |
| `SAVE-08` | Quota lưu hết hoặc quyền ghi mất | Lỗi nhìn thấy, không báo đã lưu; có đường xuất save | P01 |
| `SAVE-09` | Export/import số 10²⁴+đơn+sample+RNG | Round-trip khớp các trường authoritative | P01/P14 |
| `SAVE-10` | Rollback app khi schema mới đã ghi | Không cho app cũ ghi đè; dùng hotfix tương thích hoặc app đọc schema mới | P14 |

### 11.6. Kiểm tra content trước build

Validator đọc chính content sẽ ship, không đọc một bản bảng rút gọn riêng trong test. Báo lỗi bằng `file/id/field` và dừng build khi sai các điều kiện dưới đây.

- ID duy nhất; mọi tham chiếu crop/product/recipe/tool/research/unlock đều tồn tại.
- Có đủ 17 giống, 9 tier, 6 size, 9 mutation, 6 máy và tuyến đã bật ở milestone tương ứng; bản trung gian chỉ bắt số lượng thuộc phase.
- Mọi recipe có nguồn đầu vào khả dụng theo graph unlock; không có vòng “cần phô mai để mở máy làm phô mai” không có đường gỡ.
- Giá, qty, time, basis point và giới hạn đều thuộc miền hợp lệ; không âm, không chia 0, không có chu kỳ 0. Mỗi nhóm giống tham gia Seed Shop có hạn mức ưu đãi rõ theo §5.4, không dùng mặc định ngầm khi thiếu nhóm.
- Mọi bảng phân phối loại trừ nhau cộng đúng 10.000; các odds có điều kiện không bị cộng thẳng như tỷ lệ độc lập.
- Công suất/yield/giá nâng tăng theo quy tắc dự kiến; mọi mốc neo level giữ đúng.
- Mỗi SKU đã mở có tên, icon, nguồn, giá và chỗ hiển thị; mỗi công trình có footprint/điểm thao tác hợp lệ.
- Mỗi asset ID tồn tại trong manifest; không có đường dẫn tuyệt đối `/assets/...` làm hỏng base path.
- Tutorial grant có ID duy nhất và đường phục hồi; truck/shop cùng quà táo trỏ cùng entitlement.
- Hệ số offline không vượt 90%; VIP/size/mutation không vượt miền xác suất hợp lệ.
- Đơn thường không có deadline ngẫu nhiên; event có deadline và chính sách hoàn hàng rõ.
- Không có tên “test”, “placeholder” hoặc texture tạm trong danh mục được đánh dấu release 1.0, trừ danh sách ngoại lệ đã được công bố.

### 11.7. Buổi chơi 30 phút từ save mới

Chuẩn bị một build production có thông số v 2; mở bằng URL thật hoặc preview đúng base path. Dùng một profile trống, không import fixture giàu tiền. Người quan sát ghi mốc thực tế và chỗ người chơi phải hỏi, không hướng dẫn mỗi click thay cho UI.

| Bước | Thao tác người chơi | Điều nhìn thấy | Bằng chứng cần ghi |
|---|---|---|---|
| 1 | Bắt đầu, chạm ruộng, gieo miễn phí | Cây lớn và quầy trống ngay cạnh | Giờ sẵn điều khiển và giờ gieo |
| 2 | Thu lứa đầu, mở kho/quầy, tiếp hàng | Kho nhận 4 cà rốt; kệ có hàng | Không nhận tiền lúc chỉ thu |
| 3 | Chờ giao dịch đầu | Khách minh họa, tiền tăng theo món | Mục tiêu 30 giây, ngưỡng cần điều tra nếu>60 giây |
| 4 | Gieo lại, bán đủ để mua ô 3 | Ví/chi phí minh bạch; đất mở | Hai vụ thường cho 310 tiền trước mua ô 3 nếu không chi khác |
| 5 | Mua ô 3, thu cà rốt hợp lệ tiếp | Golden tutorial thay 1 món, có khóa | Không cần bán Golden để đi tiếp |
| 6 | Nâng tier 2 rồi 3 khi đủ | Cửa hàng và sức chứa đổi rõ | Chi phí và thời điểm thực tế |
| 7 | Gieo Mega, mở sprinkler/planter theo mục tiêu | Cây ngoài 36 ô, automation có thể bật | Người chơi biết việc nào còn cần tự thu |
| 8 | Nhận táo ở xe hoặc shop | Một grant, biết nguồn táo lâu năm | Có 3 táo cho recipe đầu, không grant lặp |
| 9 | Chuẩn bị hàng và gọi Rush | Kệ vơi, nút tiếp hàng, doanh thu thật | Qty/emptyShelfMs/restockCount |
| 10 | Giao 8 cà rốt cho đơn nhà hàng | Kit chuồng+thức ăn, đặt được chuồng | Không cần Export, không cần tiền may mắn |
| 11 | Gọi cẩu và chọn bán/trưng bày | Kỷ lục và bệ sẵn cho cây sau | Có tự gieo Mega lần 2 không |
| 12 | Đặt máy ép, làm nước táo, đưa lên kệ |3 táo → 1 nước; bán SKU thứ ba khả dụng | Player có hiểu nguyên liệu bị giữ không |
| 13 | Mở Harvester, tier 4 và ba SKU đã bán | Loop sản xuất rõ, bến mở | Ghi thứ tự thực tế, không ép đúng phút |
| 14 | Xem VIP, nhận hợp đồng đầu, chọn 25% | ETA, lượng ký gửi và lượng bán còn lại | Hợp đồng hướng dẫn 3–5 phút theo năng lực |
| 15 | Giao, nhận RP, mua nghiên cứu | Hiệu ứng trước/sau; có mục tiêu tiếp | Mục tiêu xấp xỉ phút 30, ghi chênh lệch |
| 16 | Đặt đơn/preset rồi rời và quay lại | Báo cáo có lý do dừng và bước tiếp theo | Không nhận lại quà/tiền đã xử lý |

Mốc phút trong GDD là mục tiêu thiết kế. Khi không đạt, báo nguyên nhân thực tế và thông số đã chạy; không sửa timestamp hoặc phát tiền trong test để báo đúng 30 phút. Một buổi nhanh của người đã biết game không thay thế ít nhất một buổi của người mới.

### 11.8. Các nhánh người chơi phải thử

1. Bỏ hướng dẫn ngay từ đầu nhưng vẫn mở được quà thiết yếu, máy ép, bến và Research qua điều kiện được giải thích.
2. Mua đất/nâng ruộng trước quầy: loop vẫn có thu nhập, mục tiêu chỉ rõ quầy đang hạn chế; không khóa mềm.
3. Bỏ qua xe Mystery, sau đó nhận táo tại shop; quay lại xe không nhận thêm grant.
4. Bán hết hàng thường trước Rush: lượt hướng dẫn chờ có hàng hoặc báo không đủ điều kiện; không chạy một cutscene trả tiền rỗng.
5. Dùng hết táo ngoài recipe đầu: có đường trồng táo tiếp; không phát nguyên liệu vô hạn.
6. Không phục vụ VIP, không bán Golden, chọn trưng bày Mega: vẫn có đường tiền thường mở tiến độ chính.
7. Đóng tab lúc Mega đang cẩu, lúc đơn vừa Ready và lúc vừa Dispatch: mỗi lần trở về có một kết quả rõ.
8. Tắt Auto Planter/Harvester/Stocker từng cái: bảng điểm nghẽn chỉ đúng bước ngừng; bật lại tiếp tục được.
9. Đặt export 100% rồi hết kệ: UI giải thích hàng đi đâu và đổi tỷ lệ được, không coi là mất hàng.
10. Để kho đầy rồi hủy đơn: hàng chờ nhận tồn tại, có thể lấy dần; không phải reset farm.
11. Dùng lệnh mua Max ở số tiền cực lớn: UI không treo vì render một dòng cho mỗi cấp.
12. Đổi ngày/tuần khi đang mở nhiệm vụ: nhận thưởng đúng kỳ, không mất tiến độ trọn đời.

### 11.9. E2E web và input tối thiểu

| Test ID | Các bước ngoài trình duyệt thật/automation | Tiêu chí đạt |
|---|---|---|
| `WEB-01` | Mở `/My-Farm-Market/`, refresh, mở preview và asset | JS/font/atlas/worker/audio không 404; không dùng base path nhầm |
| `WEB-02` | NewGame → gieo → thu → kệ → sale → reload | Tiếp tục cùng save, đúng qty/tiền và objective |
| `WEB-03` | Xuất save → chơi thêm → import bản trước có preview | Dữ liệu thay sau xác nhận; backup bản mới còn theo policy |
| `WEB-04` | Hai tab mở, bấm mua ở tab chỉ xem | Không ghi; nhận quyền sau đúng quy trình rồi mua được |
| `UI-01` | Mobile tap ruộng, drag camera, pinch rồi tap | Không mua/thu nhầm từ gesture đã thành drag/pinch |
| `UI-02` | Zoom 0.6/1/2/4, pan, resize rồi chọn cùng ô | Hit đúng ID ô; panel hiện đúng đối tượng |
| `UI-03` | Mở input số rồi giữ W/E/Space | Không đi/tương tác world; không gửi nhiều giao dịch do repeat |
| `UI-04` | Tab tới nút, mở modal, đóng Esc | Focus không mất và quay đúng nút; không click xuyên |
| `UI-05` | Mở export ở 360 px, qty 10²¹ và tên dài | Không tràn ngang, đầy đủ CTA, xem được số nguyên đầy đủ |
| `UI-06` | Cuộn kho dài khi world phía sau | Panel cuộn, camera không zoom/pan theo |
| `UI-07` | Tắt âm/giảm chuyển động rồi Rush/Mega/kỷ lục | Mọi thông tin và phần thưởng vẫn đủ; hình không nháy mạnh |
| `UI-08` | Kệ trống/máy thiếu hàng/kho đầy/xe chưa về | Mỗi trạng thái có lý do và một action sửa được |
| `AUDIO-01` | Mở trang chưa chạm, sau đó Play, ẩn/hiện tab | Không lỗi khởi động; tôn trọng setting; không dồn âm offline |
| `VIEW-01` | Mất và khôi phục WebGL context trong fixture | State giữ, có panel xử lý; không sinh farm mới |
| `VIEW-02` | Spawn/destroy NPC/particles liên tục 30 phút | Không tăng đối tượng sống vô hạn; ngân sách render giữ giới hạn |

Ưu tiên automation cho `WEB-01..04` và `UI-01..06` khi có thể thực hiện ổn định; cảm giác nghe, khả năng đọc và thao tác một tay phải kiểm tra thủ công. Không coi emulation viewport là đã kiểm tra điện thoại thật.

### 11.10. Ma trận thiết bị và viewport

| Nhóm | Viewport mục tiêu | Cách kiểm tra | Cần lưu trong biên bản |
|---|---|---|---|
| Desktop nhỏ |1366 × 768| Chuột+keyboard, panel cạnh phải | OS, browser/version, DPR, quality |
| Desktop phổ biến |1920 × 1080| Camera/toàn farm, số lớn, các modal | GPU nếu đo performance |
| Mobile nhỏ |360 × 800| Touch một tay, bottom sheet, keyboard mở | Thiết bị thật hay emulation |
| Mobile phổ biến |390 × 844| Safe area, cuộn, pinch, âm thanh | Browser/version, orientation |
| Mobile ngang |844 × 390| HUD rút gọn, panel full, CTA không mất | Bất kỳ tính năng bị giới hạn |
| Tablet |768 × 1024| Breakpoint trung gian, pointer/touch | Không dùng layout desktop quá chật |
| Browser engines |Chromium, Firefox, WebKit| Smoke và luồng lưu trên phiên bản đã pin | Ghi phiên bản thực, không ghi “mọi browser” |
| Điện thoại thật |Ít nhất 1 Android và 1 iPhone nếu có|15 phút gameplay với nhiệt/render/audio | Thiết bị chưa có phải ghi chưa kiểm |

Thiếu thiết bị không được đánh dấu pass. Nếu không thể kiểm iPhone trước release, ghi giới hạn trong biên bản và chọn phạm vi hỗ trợ tương ứng; không tuyên bố tối ưu mobile toàn bộ chỉ từ laptop mạnh.

### 11.11. Ngân sách và đo hiệu năng

- Kịch bản nặng: F20, 36 ô hoạt động, máy có mẻ, tier 9 đang bán, Rush+mưa, pan farm ↔ bến, mở kho và export. Chạy 60 giây cho profile frame; chạy 30 phút để tìm rò.
- Mục tiêu p95 frame time ≤16,7 ms trên cấu hình desktop tham chiếu và ≤33,3 ms trên mobile tham chiếu ở preset đã ghi. Đây là gate mục tiêu cần đo, không là lời hứa cho mọi phần cứng.
- Ghi riêng thời gian simulation, view, UI layout và GC nếu công cụ đo hỗ trợ; không gộp một số FPS rồi đoán nguyên nhân.
- Khi số lượng hàng tăng từ 1.000 lên 10²¹, số sprite tối đa không tăng; chỉ chi phí BigInt/bản ghi cần được đo.
- Khi mở kho hàng nghìn dòng, dùng virtualization hoặc pagination để số DOM đang hiển thị hữu hạn; thao tác chọn không quét từng món trong qty.
- Test offline 1/7/30 ngày đo tổng thời gian, thời gian chặn UI lâu nhất và số chunk. Nếu cần nhiều hơn 1 giây, có loading/progress; không đóng băng UI không thông báo.
- Không có trần 30 ngày giả để vượt benchmark. Với khoảng vắng lớn hơn, dùng cùng phương pháp/chunk và cho xem tiến trình.
- Sau 30 phút, số NPC/particle/listener/worker sống trở về hoặc dao động quanh mức ổn định khi quay về cảnh nhẹ. Tăng bộ nhớ phải có phân loại cache cố định hay leak.
- Cold load đo riêng byte tải qua mạng, thời gian tải và thời gian sẵn điều khiển. Dùng lazy load asset cho nhạc hoặc tuyến muộn; cốt lõi luống đầu phải đủ asset để chơi.
- Không giảm độ chính xác kinh tế để giấu giật UI. Tối ưu render, scheduling và batching theo profile; thay thuật toán simulation phải qua fixture đối chiếu.

### 11.12. Bằng chứng bàn giao mỗi phase

Mỗi phase hoàn tất có một đoạn bằng chứng ngắn trong `docs/PHASE_STATUS.md`; không cần viết báo cáo dài cho mỗi commit nhỏ. Những trường dưới đây đủ để phiên sau biết phần nào đã làm thật.

| Trường | Nội dung cần ghi |
|---|---|
| Phase/status | Planned / InProgress / Blocked / Verified; không dùng Done khi mới code |
| Commit/build | SHA hoặc ID build cụ thể và ngày theo UTC |
| Scope | Các tính năng người chơi đã dùng được trong phase |
| Smoke steps |3–8 bước thử thực tế từ trạng thái được nêu |
| Automated checks | Lệnh đã chạy, kết quả, test ID liên quan |
| Manual checks | Viewport/thiết bị, tình huống, kết quả/ảnh nếu cần |
| Save impact | Schema đổi hay không, migration, backup/recovery |
| Balance changes | Parameter ID, trước/sau, lý do, fixture ảnh hưởng |
| Known gaps | Chưa test/chưa triển khai/bị quyền chặn, diễn đạt chính xác |
| Next action | Công việc đầu tiên và input cần ở phase kế |

Không coi lệnh build thành công là Pages đã deploy. Bằng chứng deploy cần workflow thành công và build ID tại URL thật; nếu chưa truy cập được thì ghi “Chưa xác minh bản live”. Không sửa checkbox trong tài liệu thành đã xong chỉ vì agent kế tiếp đọc được tên file code.

### 11.13. Điều kiện chặn release 1.0

- Bất kỳ đường nào làm mất save, nhân tiền/RP, âm hàng, tự tiêu đồ khóa, hoặc kẹt tiến độ không thể hồi phục đều chặn release.
- Không có route/template/sản phẩm cốt lõi được hiển thị là khả dụng nhưng thiếu nguồn mở hoặc recipe.
- Đủ đường chơi thường từ F00 tới Research đầu; không cần nạp tiền, may mắn hiếm, file fixture hoặc sửa save.
- Save từ các schema đã phát hành mở được hoặc có cơ chế hỗ trợ được thử; không phát release ghi schema mà bản rollback duy nhất không đọc được.
- Bản build đúng base path, input mobile đủ dùng, lỗi lưu nhìn thấy, export/import hoạt động.
- Có một kịch bản midgame và full farm chứng minh đã kín đất vẫn có nâng cấp/tuyến/mục tiêu tiếp mà không reset thành quả.
- Có báo cáo đo offline 1/7/30 ngày, performance trên cấu hình tham chiếu và danh sách thiết bị chưa kiểm.
- Asset tạm không còn trong nội dung release; nhạc/âm thanh có nguồn sử dụng rõ; setting mute/reduced motion hoạt động.
- Các giới hạn còn chấp nhận được, nếu có, được ghi trong release notes; không giấu dưới trạng thái “đã test hết”.

<a id="mfm-12"></a>

## 12. Quy trình tiếp tục code, bàn giao và quản lý thay đổi

### 12.1. File tiến độ phải được tạo ở P00

`docs/progress.md` ghi trạng thái thực tế của dự án; master plan này ghi yêu cầu. Không dùng master plan như nhật ký dài của mọi lần chạy lệnh.

~~~md
# My Farm Market · Tiến độ

Plan: WEB_2D_MASTER_PLAN v2.0.1
Commit đã kiểm tra:
Build đang chạy:
Content version:
Save schema version:
Phase đang làm:

## Đã hoàn thành và có bằng chứng
| Task ID | Commit | Cách kiểm tra | Kết quả |
|---|---|---|---|

## Đang làm
| Task ID | Đã có gì | Còn thiếu gì để đạt |
|---|---|---|

## Lỗi cần sửa trước
| Mức độ | Mô tả | Bước tái hiện | Ảnh hưởng save/kinh tế |
|---|---|---|---|

## Kiểm tra lần gần nhất
- Typecheck:
- Content validator:
- Test các luật bị thay đổi:
- Build:
- Walkthrough:
- Browser/thiết bị:
- Deploy/build ID:

## Quyết định mới
- ID quyết định:
- Lý do:
- Config/schema bị ảnh hưởng:
- Fixture cần đối chiếu:

## Bước đầu tiên khi tiếp tục
- Task:
- File:
- Input/fixture:
- Kết quả mong muốn:
~~~

Một mục có thể có trạng thái `planned / in_progress / implemented / verified / deployed / blocked`. `implemented` không tương đương `verified`; `verified` local không đồng nghĩa đã `deployed`. Task chỉ đánh dấu xong trong phase khi đạt bằng chứng của task, và phase có ghi riêng trạng thái deploy.

### 12.2. Quy trình mở một phiên làm việc

1. Đọc yêu cầu mới nhất và `AGENTS.md` thực tế trong repo; kiểm tra nhánh, HEAD và diff đang có.
2. Đọc progress, các quyết định còn hiệu lực, schema/content version và lỗi chặn phase.
3. Xác định task tiếp theo từ mục 10; đọc mục đặc tả liên quan trước khi sửa code.
4. Kiểm tra module tương đương đã tồn tại chưa. Nếu đã có, mở rộng đúng chỗ thay vì tạo một implementation thứ hai.
5. Ghi đường thực hiện ngắn: command/state nào đổi, UI nào nối, save có cần migration, fixture nào đủ chứng minh.
6. Triển khai các phần đã được giao. Thông báo tiến độ bằng tính năng/nguyên nhân/rủi ro cụ thể, không liệt kê mọi lệnh terminal.
7. Chạy kiểm tra cần thiết cho thay đổi; sửa lỗi có thể tự xử lý trong phạm vi.
8. Cập nhật progress bằng bằng chứng; chốt commit và deploy khi thuộc phạm vi được cho phép.
9. Bàn giao kết quả và một bước tiếp tục cụ thể nếu công việc chưa kết thúc.

Nếu người dùng đã giao làm toàn bộ hoặc nhiều phase, tiếp tục qua phase kế khi cổng nghiệm thu đã đạt. Không tự dừng sau một skeleton rồi hỏi lại cùng một quyền đã được cho. Nếu người dùng chỉ giao một phase, hoàn thành đầy đủ phase đó.

### 12.3. Prompt master dùng cho phiên code sau

Đoạn dưới đây là prompt vận hành. Điền phase hoặc phạm vi cần làm vào dòng đầu; toàn bộ luật chi tiết vẫn nằm trong tài liệu này.

~~~text
Làm My Farm Market web 2D single-player theo master plan v2.0.1.
Phạm vi phiên này: [Pxx hoặc dải phase được giao].

Đọc trước:
1. AGENTS.md và hướng dẫn thực tế của repository.
2. docs/progress.md và docs/decisions.md nếu có.
3. Mục 0–4 của master plan để hiểu phạm vi, data, command, save.
4. Mục 5–9 liên quan tính năng đang làm.
5. Task của phase ở mục 10 và ca nghiệm thu mục 11.

Kiểm tra HEAD, nhánh, diff, package versions, contentVersion và schemaVersion.
Không giả định trạng thái của repo giống lần trước.

Hãy triển khai, không chỉ viết kế hoạch hoặc tạo class rỗng.
Mỗi tính năng phải nối đủ content → state/command → simulation →
save/migration → selector → view/UI → tình huống lỗi → nghiệm thu.
Người chơi phải làm được qua UI thật.

Giữ nguyên các quyết định:
- Game hoàn chỉnh, một farm 36 ô, không rebirth.
- TypeScript/Vite/Pixi v8, HTML/CSS UI, save cục bộ.
- Mọi thưởng ở simulation, không ở animation/DOM.
- Tiền và số lượng nguyên chính xác; JSON theo codec.
- Đồ khóa không tự bán, ép, cho Mega ăn hoặc ký gửi.
- Đơn nhận rồi giữ nguyên quota; nâng cấp chỉ làm đầy xe nhanh hơn.
- Offline chỉ chạy automation đã mở/bật, không cắt ngày vắng.
- Số sprite không tăng theo số lượng hàng.
- Dữ liệu DEFAULT_V2 là config có thể đo, không tự đổi lung tung.

Khi chưa rõ một điểm:
- Tra định nghĩa gốc trong master/GDD và code hiện tại.
- Quyết định kỹ thuật nhỏ được tự xử lý và ghi quyết định.
- Nếu thay đổi luật sản phẩm, ghi rõ đề xuất và tác động;
  không lặng lẽ bỏ tính năng để dễ code.

Kiểm tra những gì thay đổi và những rủi ro thực tế liên quan.
Không dùng dev grant/fixture để chứng minh first30 của người chơi thường.
Không gọi Playwright mobile emulation là kiểm tra trên điện thoại thật.
Không gọi push thành công là deploy thành công.

Kết thúc:
- Cập nhật docs/progress.md theo task ID.
- Ghi cái đã làm, cách thử, kiểm tra đã chạy, điều chưa xác minh.
- Ghi schema/migration và thay đổi balance nếu có.
- Commit/publish theo phạm vi đã được người dùng cho phép.
- Nêu task và file đầu tiên cần làm tiếp nếu còn công việc.
~~~

### 12.4. Mẫu bàn giao một phase

~~~md
## Pxx · Tên phase

Trạng thái: implemented / verified / deployed
Commit:
Build ID:
URL:

### Người chơi làm được gì
- Hành động cụ thể và kết quả nhìn thấy.

### Cách thử trong 60–120 giây
1. Save/setup cần dùng.
2. Click/di chuyển/lựa chọn cụ thể.
3. Kết quả đúng phải quan sát.

### Bằng chứng kỹ thuật
- Test/fixture quan trọng và kết quả.
- Kiểm tra bảo toàn hàng/tiền nếu luật kinh tế đổi.
- Browser, viewport, thiết bị thực tế.

### Save và balance
- Schema cũ → mới, migration, backup.
- Content/config thay đổi và lý do.
- Kết quả trước/sau; phần chưa được playtest.

### Còn thiếu
- Task ID, mức độ, bước tái hiện.

### Bước tiếp theo
- Task ID, file và kết quả cần đạt.
~~~

### 12.5. Quản lý thay đổi kinh tế và nội dung

Mọi tham số bán/thu/giao nằm trong content version, không rải literal ở UI. Sửa balance tạo diff có tên tham số, giá trị trước/sau và hệ thống chịu tác động. Không thay thời gian, giá và điều kiện mở của cùng một feature trong nhiều file không có nguồn chung.

| Loại thay đổi | Dữ liệu đang chạy phải giữ | Cách áp dụng |
|---|---|---|
| Giá bán lẻ cơ bản | Biên lai đã có không sửa | Giao dịch sau thời điểm cập nhật theo content đang hiệu lực |
| Giá hạt/công trình/upgrade | Lịch sử mua và tiền đã tiêu | Preview tính lại trước confirm; không trừ theo giá cũ UI |
| Yield/duration vụ | Snapshot vụ đã start | Vụ mới dùng config mới, hoặc migration minh bạch nếu có lý do đặc biệt |
| Recipe/cost máy | Input đã tiêu, output đã chốt | Mẻ hiện tại hoàn thành theo snapshot; mẻ sau dùng version mới |
| Order quota/reward | Hợp đồng đã nhận và escrow | Giữ nguyên; offer mới dùng version mới |
| Probability table | Roll đã chốt, RNG version và pending sample | Không reroll đồ cũ; dùng version mới cho cycle mới theo quy tắc |
| Unlock mới | Quyền đã có của người chơi | Không khóa lại đồ đã sở hữu chỉ vì tăng điều kiện |
| Xóa/đổi content ID | Tất cả tham chiếu save | Migration mapping rõ; không tự bỏ item lạ |
| Capacity thấp hơn | Hàng thật đang tồn | Không xóa phần vượt; giữ trạng thái over-cap có kiểm soát đến khi giải phóng |
| Nâng schema | Backup trước chuyển | Validate/migrate/validate/commit; future schema mở read-only/phục hồi |

Nếu lần cập nhật thay rule offline trong khoảng người chơi vắng, chọn một chính sách có version và ghi trong release notes. Mặc định: xử lý khoảng vắng bằng balance/schedule pack tương thích với save cũ theo mục 4.7, commit xong mới chuyển cấu hình cho các tác vụ tương lai. Snapshot vụ, mẻ và đơn đã nhận vẫn giữ kết quả đã chốt. Nếu thiếu pack tương thích, chặn cập nhật và cung cấp bản app/hotfix phù hợp; không đoán lại lịch sử bằng giá mới.

### 12.6. Cách đọc số liệu cân bằng

- Tách thu nhập gộp, tiền ròng và doanh thu trọn đời. Mua hạt/feed là chi phí; chuyển hàng vào đơn chưa phải doanh thu.
- Tách tỷ lệ sản xuất có thể đạt và lượng thực sự đã tạo khi bị nghẽn. Không ghi “120/phút” nếu ruộng dừng vì kho đầy gần cả phút.
- Tách thời gian đổ đầy hợp đồng, chờ phương tiện và khoảng thao tác; ETA phải giải thích được từng phần.
- Phiên 30 phút đầu cần đường không may mắn: Lucky thường, không trúng mutation giá trị cao, không bắt bán Mega/Golden, không cần thị trường × 5.
- Cũng chạy đường chủ động tốt để đo mức cao. Không lấy đường tối ưu biết sẵn mọi click làm đại diện duy nhất của người mới.
- Cập nhật chỉ một nhóm tham số chính mỗi lần đo để xác định nguyên nhân; không thay cả giá, yield và unlock rồi kết luận chung chung.
- Không suy ra retention D 1/D 7 hoặc “game chắc chắn vui” từ mô phỏng. Phần này cần người chơi quay lại thực tế.

### 12.7. Các đầu việc có thể song song và điểm cần đồng bộ

| Có thể tách làm song song | Phải thống nhất trước | Chỗ tích hợp |
|---|---|---|
| Art từng cây/máy | Content ID, sprite state, kích thước/pivot | Manifest và renderer |
| Panel UI và simulation | Command/result/selector contract | App composition |
| Unit simulation và dựng map | State schema, thời gian, location IDs | P03 walkthrough |
| Recipe/crop catalog và export UI | Đơn vị, SKU, quota/reward snapshot | P08/P09 |
| Offline engine và browser lifecycle | Clock semantics, save ownership, commit boundary | P10 |
| QA và cân bằng | Build/version/fixture seed, phạm vi thử | P14 |

Hai người/agent không cùng sửa một file tích hợp nếu chưa phân vùng. Reviewer phải đọc dữ liệu cuối, không chỉ tên commit. Cần ưu tiên phát hiện xung đột luật hơn tăng số task song song.

### 12.8. Checklist chống “làm xong giả”

- [ ] Nút có command thật, lỗi thật và state thật; không chỉ toast “thành công”.
- [ ] Cây chín có hàng; hàng lên kệ phải rời kho; sale làm mất hàng và tăng tiền đúng.
- [ ] Xuất khẩu giao đúng quota và nhận RP một lần; nút Claim không gọi cộng lại.
- [ ] Nghiên cứu/upgrade đổi chỉ số thực, không chỉ chữ trên UI.
- [ ] Mẫu khóa thật sự bị loại khỏi mọi nguồn tự động.
- [ ] Offline có xử lý tiến trình và lưu watermark; báo cáo không là số ngẫu nhiên.
- [ ] Reload khôi phục được trạng thái khó, không chỉ farm trắng.
- [ ] Game dùng được dưới URL Pages thật, không chỉ localhost.
- [ ] Mỗi nội dung trong phạm vi 1.0 có nguồn mở, chức năng, UI và asset.
- [ ] Điều chưa kiểm tra được ghi đúng là chưa kiểm tra.

### 12.9. Nguồn và căn cứ sử dụng

**Nguồn thiết kế của dự án**

1. [GDD v2.1 trong repository](https://github.com/Dreagont/My-Farm-Market/blob/main/MY_FARM_MARKET_GDD.md): core loop, 36 ô, phiên 30 phút đầu, Lucky, size, tier, recipe, progression, export, research và offline.
2. Master plan v1.0 ngày 29/12/2026: quyết định web single-player, stack, P00–P14 và bảng kiểm tra ban đầu. Bản 2.0 thay thế file này.
3. [Mã nguồn demo](https://github.com/Dreagont/My-Farm-Market/blob/main/index.html): tham khảo bố cục/màu/cảm giác của bản hiện tại; không lấy số dư demo làm cân bằng.

**Tài liệu kỹ thuật chính thức đã đối chiếu ngày 29/12/2026**

| Tài liệu | Điểm dùng trong kế hoạch |
|---|---|
| [Vite · Deploying a Static Site](https://vite.dev/guide/static-deploy.html) | Build ra dist, base theo đường dẫn repo, triển khai GitHub Pages bằng artifact |
| [PixiJS v8 · Application](https://pixijs.com/8.x/guides/components/application) | Khởi tạo Application bất đồng bộ, renderer/canvas/resize lifecycle |
| [MDN · Using IndexedDB](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API/Using_IndexedDB) | Transactions, mở/nâng version, lỗi khi đóng browser và phối hợp tab |
| [MDN · Page Visibility API](https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API) | Đọc trạng thái hiển thị để chuyển chế độ runtime |
| [MDN · Web Locks API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Locks_API) | Phối hợp quyền xử lý giữa các context khi API khả dụng |
| [MDN · Using Web Workers](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Using_web_workers) | Tách tính bù dài khỏi luồng giao diện |

Tài liệu chính thức dùng để kiểm tra API và giới hạn nền tảng. Các giá, phần thưởng, tỷ lệ mới, tọa độ map, ngưỡng UI, target hiệu năng và chi phí nâng cấp trong bản này là quyết định thiết kế của My Farm Market, không phải khuyến nghị được trích từ các nguồn trên.

### 12.10. Điểm bắt đầu cụ thể

**Nếu repo vẫn chỉ có demo và tài liệu:** bắt đầu P00.01, ghi baseline, tạo project và preview; sau đó P01. Không bắt đầu bằng viết toàn bộ game trong một file index.html hoặc vẽ mọi panel trước khi có state.

**Nếu repo đã được code sau thời điểm tài liệu này:** đối chiếu HEAD/progress với task IDs, kiểm tra một vertical slice đang chạy và lỗi save hiện có; tiếp tục ở task thiếu đầu tiên. Không xóa code đã làm chỉ để cấu trúc giống hệt tên file gợi ý.

**Điều kiện kết thúc dự án 1.0:** toàn bộ P00–P14 và cổng nghiệm thu tương ứng đã đạt, các giới hạn thực tế được ghi trong release notes, người chơi có thể tạo farm → phát triển → đóng game → quay lại → tiếp tục tiến trình dài hạn.
