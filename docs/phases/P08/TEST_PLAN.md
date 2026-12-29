# P08 · Kiểm thử

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

Chạy ca tương ứng với diff, thử lại từ dữ liệu sạch và kiểm cổng gốc trước khi đóng. Mã §11 chỉ phép kiểm trong bảng gốc. Khi thiếu hệ thống ở phase sau, ghi rõ phần chưa chạy và phase phải chạy lại. P14 đối chiếu toàn ma trận.

## Thiết lập

Kiểm tra ba SKU đã bán và tier. Nguồn sau reserve → escrow → dispatch → receipt/RP → Research. Đối chiếu tutorial theo action.

Snapshot khi Accept, giữ remainder và terminal outcome. Thử cancel khi đầy, crash trước hoạt cảnh.

Dựng theo [ALLOC_01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L989) · [ALLOC_02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L990) · [ORDER_01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L992) · [F00_NEW](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3257) · [F04_FIRST_EXPORT](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3261) · [F41_SAVE_FAULTS](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3270). Với fixture giai đoạn sau chỉ dùng tiền điều kiện có thể tạo hợp lệ. Tra [fixture kỹ thuật và trạng thái](../../testing/FIXTURES.md).

## Ma trận nguồn

| ID | Thao tác | Kết quả yêu cầu | Cổng gốc |
|---|---|---|---|
| [INV-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3286) | Mua/tạo/chuyển/bán/giao trong một log | Theo SKU: nguồn+số đầu=số cuối+tiêu+hàng ra; recipe có ledger input/output riêng | P03/P07/P08 |
| [EXP-13](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3326) | Tutorial dùng cooldown 0 rồi lặp | Chỉ lượt tutorial 0; mẫu lặp thường chịu cooldown phù hợp | P08/P09 |
| [EXP-06](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3319) | Nhận đơn, nâng năng suất rồi giao | Quota/thưởng giữ nguyên, ETA có thể giảm | P08/P09 |
| [EXP-04](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3317) | Hủy và giao cùng lúc lúc Ready | Một trạng thái cuối; hoặc hoàn hàng hoặc thưởng, không cả hai | P08 |
| [EXP-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3313) | Bốn lô 1 món, export 25% | Đúng 1 món ký gửi nhờ phần dư;3 món còn nơi khác | P08 |
| [EXP-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3316) | Chuyển tỷ lệ 0/25/50/75/100% | Không tạo/mất hàng, phần đã ký gửi không tự rút ngược | P08 |
| [EXP-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3315) | 120 táo, giữ 20 cho máy, export 25%, đơn thiếu 10 | 20 giữ máy+10 đơn+90 quầy/kho=120 | P08 |
| [ALLOC-BLOCK-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3314) | 100 món, xuất25%, kho/kệ đầy; nhận dần75pending qua nhiều tick | Xe luôn25, phần thường75; không chia lại pending hoặc toàn kho free | P08/P10 |
| [INV-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3287) | Khóa mẫu rồi bật mọi automation | Mẫu vẫn ở vị trí bảo vệ, không bán/ép/giao | P06/P11 |
| [EXP-09](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3322) | Reload sau Dispatch trước hoạt cảnh | Tiền/RP có đúng một lần; không hồi sinh kho hợp đồng | P08 |
| [SAVE-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3354) | Inject fail trước/sau transaction quan trọng | Nhận state trước hoặc sau trọn vẹn; không ví mới+đơn cũ | P01/P08 |
| [EXP-05](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3318) | Hủy Active khi kho đầy | Toàn bộ hàng trở lại kho+chờ nhận;0 RP | P08 |
| [RES-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3329) | Chuyến đầu xong, mua node 10 RP | Một research có hiệu ứng rõ, RP trừ đúng | P08 |
| [CMD-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3282) | Hai command revision cũ cùng tiêu một số dư | Chỉ giao dịch hợp lệ đầu tiên thành công | P01 |
| [SIM-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3280) | Buff hết, vụ chín, đơn đủ cùng timestamp | Thứ tự sự kiện đúng chương 3; kết quả ổn định | P05/P08/P10 |

## Thử phản chứng

| Task | Thay điều kiện và kiểm kết quả |
|---|---|
| [P08.01](TASKS.md#task-p08-01) | Có tier 4 và ba SKU chỉ chuyển kho → bến chưa mở cho tới khi đủ SKU thực bán. |
| [P08.02](TASKS.md#task-p08-02) | Đổi năng lực nguồn trước khi tạo thẻ → chuyến đầu theo snapshot riêng, không áp 1.000 cứng. |
| [P08.03](TASKS.md#task-p08-03) | Nâng năng suất ngay sau Accept → quota, tuyến và thưởng vẫn cố định. |
| [P08.04](TASKS.md#task-p08-04) | Hủy và giao tại cùng Ready → chỉ một trạng thái cuối. |
| [P08.05](TASKS.md#task-p08-05) | Chia lô 4 thành 1+1+1+1 ở 25% → cùng xuất 1 với remainder đúng. |
| [P08.06](TASKS.md#task-p08-06) | Giải phóng dần kho sau khi chia 100 → escrow vẫn 25, không chia lại 75. |
| [P08.07](TASKS.md#task-p08-07) | Đặt reserve sau preview → deposit từ chối lượng đã bị giữ. |
| [P08.08](TASKS.md#task-p08-08) | Ngắt sau commit trước hiệu ứng rồi Dispatch lại → không thêm RP hoặc tiền. |
| [P08.09](TASKS.md#task-p08-09) | Hủy khi kho đầy → nhận dần đủ lượng cũ, không RP. |
| [P08.10](TASKS.md#task-p08-10) | Tắt nguồn SKU cuối → không còn ETA hữu hạn, có lý do. |
| [P08.11](TASKS.md#task-p08-11) | Bấm mua hai lần với đúng 10 RP → một hiệu ứng đo được, ví RP về 0. |
| [P08.12](TASKS.md#task-p08-12) | Một món ở kho và một trên kệ → giữ quyền, chưa tính giờ. Đủ 2 cùng SKU tại một nguồn thì phát 90 giây khi hết bận. Khóa hàng sau preview không được bán hoặc tự đổi nguồn. |
| [P08.13](TASKS.md#task-p08-13) | Đã có mưa tự nhiên trước mốc → không buộc đợi hoặc tặng trùng mưa hướng dẫn. |
| [P08.14](TASKS.md#task-p08-14) | Bỏ hint và hoàn thành sớm một nhánh → quyền mở theo hành động, không softlock. |
| [P08.15](TASKS.md#task-p08-15) | Không có bonus ngoài lượt bắt buộc → ghi giờ thật và cashflow đến Research, giữ quà tutorial, cấm dev grant. |
| [P08.16](TASKS.md#task-p08-16) | Lỡ xe, bán táo và trưng bày Mega → vẫn mở đường tới Research khi tải lại. |

## Walkthrough và hồi quy

Thấy quota, ETA, lý do rate 0, hướng phục hồi và thay đổi sau mua node. Chơi lại bỏ xe/giữ Mega.

Đo mốc first30 với thao tác thật. Không đổi giá để đạt giờ, không dùng grant ngoài thiết kế hoặc Lucky thuận lợi.

Theo [Visual QA](../../testing/VISUAL_QA.md) khi có hình ảnh. Chạy [hồi quy](../../testing/REGRESSION_TESTS.md), ghi build, setup, seed, lệnh, kết quả thực, ảnh đã đọc và giới hạn. Rà [nghiệm thu](ACCEPTANCE.md) trước khi đóng.
