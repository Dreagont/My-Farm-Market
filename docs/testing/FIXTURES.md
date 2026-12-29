# Hai bộ fixture và cách dựng lại

Mở [§4.14](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-4.14) để lấy input và kết quả phải bằng tuyệt đối. Mở [§11.2](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.2) khi cần dựng farm. Đây là danh mục yêu cầu cho P00.11 và P01.13 trở đi. Không có save thật hoặc fixture thực thi nào được suy ra từ danh mục.

## 15 ca kỹ thuật

| ID theo §4.14 | Đối chứng cần chạy |
|---|---|
| [NUM_BIGINT_01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-4.14) | P01, P09. Trừ đúng 1 tại 10²⁴, xuất/nhập và kiểm đủ chữ số |
| [TIME_OFFLINE_01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-4.14) · [TIME_OFFLINE_02](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-4.14) · [TIME_BUFF_01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-4.14) | P10. Cùng 8 giờ cho ra lần lượt 5 giờ 36 và 7 giờ 12 work trong điều kiện nguồn. Buff 120 giây thực ở 70% chỉ phủ 84 giây work trong 600 giây thực |
| [RNG_REPLAY_01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-4.14) | P01 trở đi. Đối chiếu stream cursor, không chỉ tổng tiền |
| [ALLOC_01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-4.14) · [ALLOC_02](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-4.14) | P08. So bốn lần giao lẻ với một lô. Kiểm riêng reserve và giới hạn theo phần thiếu |
| [MACHINE_01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-4.14) | P07. Dời máy, làm đầy kho, kiểm mẻ bị chặn không start lại |
| [ORDER_01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-4.14) · [ORDER_COOLDOWN_01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-4.14) | P08–P10. Một kết quả cuối. Express đủ hàng sau 30 giây work vẫn phải đợi xe đến 60 giây work |
| [SAVE_EPOCH_01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-4.14) · [SAVE_IMPORT_01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-4.14) | P01 và P14. Kiểm tab cũ bị từ chối, dữ liệu invalid không đụng main và backup |
| [OFF_LONG_01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-4.14) · [OFF_COMPARE_01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-4.14) · [CLOCK_01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-4.14) | P10–P12. Kiểm nguồn dừng, phần dư, RNG, ledger, resume và kỳ đã claim |

## 14 trạng thái chuẩn

| Tình huống | Fixture cần xem | Biến cần ghi rõ |
|---|---|---|
| Mở farm và bán | [F00_NEW](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.2) · [F01_EARLY_STORE](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.2) | Quyền gieo đầu, ví 0, tồn kho và sức chứa kệ, không có thưởng thuận lợi ngoài tutorial |
| Rush và Mega | [F02_RUSH_READY](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.2) · [F03_MEGA_PENDING](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.2) | Vé đã có, lượng hàng đã biết, một lựa chọn Mega đang chờ |
| Mở bến và phát triển | [F04_FIRST_EXPORT](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.2) · [F10_MIDGAME](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.2) · [F20_FULL_FARM](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.2) | SKU đã bán, tier, level, tỷ lệ phân, automation, vật tư đủ cho tải thật |
| Số cực lớn và mẫu | [F21_HUGE_NUMBERS](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.2) · [F22_PROTECTED_PILES](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.2) | Lượng nguyên theo codec, tên mẫu/ID, record có thật và pile gộp |
| Vắng và đổi kỳ | [F30_OFFLINE_CONTINUOUS](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.2) · [F31_OFFLINE_BLOCKED](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.2) · [F32_CALENDAR_BOUNDARY](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.2) | UTC cố định, hạn buff, thời điểm tắc, trạng thái nguồn, quyền công cụ |
| Khôi phục | [F40_SAVE_VERSIONS](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.2) · [F41_SAVE_FAULTS](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.2) | Schema đã phát hành, lỗi cố ý và điểm inject. Không bịa phiên bản lịch sử |

## Cách lưu fixture để dùng lại

Ghi fixtureVersion, contentVersion, seed, t 0 UTC, command log, bất biến mong đợi và lý do. Gắn thêm build, schema và balance đang thử vào biên bản. Tạo bằng builder khi lượng lớn, xác thực qua cùng schema nhập, clone riêng trước mỗi nhánh. Ca lỗi cố ý phải ghi chính xác điều gì sai và bảo toàn bản tốt. Lưu bộ nhỏ nhất còn tái hiện, không đưa save cá nhân vào repo công khai. Khi đổi schema thật giữ fixture cũ để kiểm migration.

## V3 · Sáu fixture bổ sung và cách giữ baseline

Mở bảng fixture tại [V3_TEST_CASES](V3_TEST_CASES.md#fixtures-v3-cần-dựng): F50_STAGE1_READY, F51_STAGE2_MIXED, F52_STAGE2_ALL_ANIMALS, F53_STAGE3_EMPIRE, F54_MIGRATION_FAULTS, F55_MAP_SWITCH_RACE. Setup và oracle ở đó được dùng chung cho unit/integration/E2E; không viết bản riêng với giá dễ hơn.

F00_NEW V3 có một owned production plot, sạp ở service lot riêng và 12 ô eligible Stage 1. Giữ ID F00 nhưng version builder/balance rõ. F20_FULL_FARM vẫn kiểm home 36 ô ở Stage 2; F53 mới kiểm Stage 3 đủ 36 crop+36 animal. Không đổi mọi chuỗi 36 thành 72 vì loại capacity khác nhau.

F52 phải có 36 deployed pens, animal IDs/variants và pending thật theo schema, không 36 sprite. F54 lưu exact pre/post snapshots và hook có tên; F55 kiểm các promise load về sai thứ tự. Prefix grant ranch là max(6, N), nên thêm N=0, 1, 6, 7, 34, 36 và depot pens. Fixture test không cấp tiền vào đường new-game playtest.

Giữ bằng chứng serialized size, source versions, seed, economic projection và danh sách entity/production IDs. Khi chưa có runtime, đánh fixture là SPECIFIED; chỉ kiểm cấu trúc docs không được nâng lên VERIFIED.
