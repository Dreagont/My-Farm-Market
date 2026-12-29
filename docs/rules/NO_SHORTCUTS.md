# Cách phát hiện kết quả giả

Khi lập kế hoạch và khi review, chọn dòng có thể làm sai task, đọc yêu cầu gốc rồi cố làm lộ lỗi bằng cách đổi một đầu vào. Nếu phương án sai vẫn vượt kiểm tra, bổ sung đối chứng trước khi kết luận. [Năm câu hỏi và ví dụ P03.07](DESIGN_INTENT.md) mô tả cách lập ca. [Checklist gốc §12.8](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-12.8) vẫn áp dụng.

## Dấu hiệu và phép thử

| Phương án phải loại | Cách bác bỏ hoặc chứng minh cách làm đúng |
|---|---|
| Giảm giá nâng cấp, tăng thu nhập hoặc đổi tốc độ để kịp phút 30 | So diff config với `WEB_BALANCE_V3`. Chạy [buổi chơi chuẩn](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.7) từ hồ sơ trống, ghi thời điểm từng hành động, chi phí và bước chậm. Điều tra lệch nhịp theo dữ liệu |
| Tự cộng tiền khi khách xuất hiện hoặc timer hết | Cho kệ trống dù kho còn hàng và có khách. Ví, doanh thu, số món bán không tăng. Bày một món rồi kiểm đúng một lần bán như [P03.07](DESIGN_INTENT.md) |
| Chỉ chạy hoạt cảnh thu | Tắt hiệu ứng, thu một vụ rồi reload. Đối chiếu `cycleId`, lượng tạo trong kho/kênh nhận/pending, mẫu và mastery. Thu lại bị chặn theo [FARM-01..03](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.3) |
| Thả NPC trang trí trong khi giao dịch giả | Lần từ giỏ thanh toán tới receipt, kiểm giá, SKU, lượng bị trừ và số tiền. Thử [SHOP-01..03](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.3). Số NPC minh họa độc lập công suất, mỗi phản hồi mua thành công vẫn có giao dịch nguồn |
| Mở progression chỉ vì qua một mốc phút | Chờ mà không làm hành động mở khóa rồi kiểm quyền. Thực hiện sớm khi đủ điều kiện thì phải mở. Giữ các timer có thật như thời gian chín, cooldown và kỳ rõ ràng |
| Hardcode tutorial theo số click hoặc thứ tự lý tưởng | Bỏ hướng dẫn, mua đất trước, bỏ lỡ Truck, nhận táo ở shop rồi quay lại xe. Thử [các nhánh §11.8](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.8). Golden đã thiết kế phải gắn entitlement sau mốc đất được WEB_BALANCE_V3 chỉ định và lượt thu carrot hợp lệ tiếp theo theo [§6.2](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-6.2) |
| Nút hoạt động bằng toast hoặc chỉ đổi chữ | Bấm qua UI thật, kiểm command, trạng thái mới và đường lỗi. Gửi lại với kho thiếu, quote đổi hoặc tab chỉ đọc. Điều kiện mở hiển thị đúng, không mời dùng chức năng chưa nối |
| Dùng mock, seed thuận lợi hay dev grant trong bản hoàn chỉnh | Kiểm build release, khởi tạo `F00_NEW` cho regression và mở hồ sơ trắng riêng cho first30. Kiểm đường không có Lucky thuận lợi, không bán Golden/Mega. Tách fixture khỏi UI release theo [§11.1](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.1) |
| Tính offline bằng một khoản thưởng tùy ý | Tắt Harvester, bỏ trống kệ, cắt nguồn feed giữa đoạn và đi qua hạn buff. Đối chiếu [OFF-01..10](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.5). So cả hàng, phần dư, RNG và nguyên nhân dừng |
| Sửa xác suất cho test dễ qua | Giữ catalog thật. Dùng seed hoặc adapter test tại đầu và cuối từng miền bps cho `LUCK-01`. Ghi seed, version và cursor. Mở Collection hoặc tắt particle không được roll lại |
| Bỏ tính năng khó, giấu màn hình hoặc đánh dấu hoàn thành khi chưa làm | Đối chiếu [ma trận tính năng](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-10) với task, cách mở, command và trạng thái người chơi truy cập được. Thiếu đường làm thật thì ghi phần còn thiếu và tiếp tục việc khả thi |
| Đổi pipeline, nhúng asset tùy tiện hoặc bỏ metadata | Lần từ content ID đến [manifest và trạng thái bắt buộc](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-9.2), atlas, quyền sử dụng, đường dẫn trong build và frame tại màn hình. Thiếu nguồn thì xử lý đúng pipeline |
| Xóa hiệu ứng hay giảm nội dung gameplay để đạt FPS | Dùng cùng [cảnh F20, thời lượng và thiết bị](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.11). Đo từng tầng, tối ưu pool, culling, cập nhật UI và preset đã quy định. So lại tín hiệu tương tác cùng ledger |
| Sửa acceptance, giảm phạm vi test hoặc đổi expected để hợp thức hóa lỗi | So yêu cầu và fixture với bản gốc. Chạy lại ca cũ có thể bắt lỗi, lưu bằng chứng trước/sau. Khi nguồn thực sự mâu thuẫn, ghi quyết định và tác động, không tự hạ điều kiện |

## Đối chứng cho các lỗi dễ lọt qua nhiều phase

Chạy từ cùng phiên bản, seed, state và chuỗi thời điểm. Đổi duy nhất điều kiện đang kiểm. So phần trạng thái theo thiết kế phải đổi và phần phải giữ. Gắn ca vào test plan của phase, dùng nguyên ID gốc và mô tả riêng cho biến thể bổ sung.

| Điều kiện đổi | Kết quả cần giữ để bác cách làm sai |
|---|---|
| Tắt renderer, tắt riêng animation rồi đổi 30/60/120 FPS, giữ cùng mode | `SIM-01`, `LUCK-02` và `RNG_REPLAY_01` giữ nguyên tiền, vật phẩm, đơn, kết quả vụ và cursor. Ẩn tab thay mode nên thử riêng |
| Kho/kệ đầy, sau đó giải phóng từng phần | `INV-03` và `ALLOC-BLOCK-01` giữ hàng ở nguồn, không bắt đầu lứa mới khi còn pending. Với 100 món đã chia 25 cho xe, nhận dần 75 không tăng escrow |
| Nạp lại trước/sau commit, tranh chấp hai tab hoặc hủy sát lúc giao | `SAVE-03`, `SAVE_EPOCH_01` và `EXP-04` cho một trạng thái trọn vẹn, không có cả hoàn hàng lẫn tiền/RP |
| Nhận đơn rồi tăng sản xuất khi nguồn đó là nút thắt duy nhất | `EXP-06` giữ quota và thưởng. ETA đầy hàng giảm khi mức mới có hiệu lực. `EXP-12` vẫn chờ xe nếu xe là giới hạn |
| Chỉ còn đồ khóa cho máy, Mega hoặc đơn | Test `INV-02` và `MEGA-03` giữ nguyên mẫu. Máy báo thiếu đúng nguồn, không rút từ showcase, kệ hoặc escrow |
| So một lần 24 giờ và nhiều đoạn offline cùng khoảng | `SIM-02` và `OFF_COMPARE_01` phải khớp kinh tế, dư, grant, budget, RNG và mức thời gian cuối. Không xen hành động hay phát sinh lượt VIP online ở ranh giới |
| Không trúng Lucky thuận lợi ngoài quà hướng dẫn hợp lệ, chủ động đổi thứ tự | Vẫn có đường thu thường tới Research đầu tiên. Ghi riêng fixture điều khiển và buổi chơi thực. Dùng [§12.6](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-12.6) để đọc số liệu, không kết luận retention từ giả lập |

Gặp khác biệt, giữ input nhỏ nhất tái hiện được, timestamp hoặc thao tác đầu tiên sai, vị trí code, expected và actual. Sửa nguyên nhân, chạy lại ca đối chứng và luồng thực liên quan. Không dùng kết quả dự kiến của tài liệu làm số đo.


## Counterfactuals specific to V3

| Forbidden shortcut | Required counterfactual |
|---|---|
| Three backgrounds without persistent map state | Disable the renderer and inspect all map entities, stable IDs and the shared ledger. Switch during production; results still exist and match. |
| Pause the inactive map | Run one command/timeline log while viewing each map and with rendering disabled. Compare complete economic state, RNG, remainders and receipts. |
| Destroy/recreate animals during expansion | Migrate an all36-pen farm with rare variants, feed, levels and pending goods. Match each entity and production ID before/after, including crashes. |
| Staff or tractors animate but do no work | Disable their policy while keeping visuals; measure the correct production/restocking bottleneck and match activity to real work. |
| One concept image used as the entire playable scene | Inspect manifest asset IDs, independent sprites, layers, collision and per-entity state; moving one entity changes its own representation. |
| Flat water or removed mandatory effects presented as optimization | Repeat the same preset, fixture and required feature coverage before/after. Keep effect acceptance and economic parity. |
| Claim visual approval from build output | Open current-build wide and resized desktop captures, record concrete observations and inspect motion; missing evidence keeps the task unverified. |
| Duplicate inventory for a truck animation | Track one batch across source, storage, reservations, processing, shelves and escrow. Presentation creates no additional location balance. |

Task cards contain explicit design intent, experience, implementation, constraints, forbidden shortcuts, acceptance, counterfactuals, regressions and evidence. Check the source contract, not just whether the final number looks plausible.
