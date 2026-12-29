# Hai bộ fixture và cách dựng lại

Mở [§4.14](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L980-L1000) để lấy input và kết quả phải bằng tuyệt đối. Mở [§11.2](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3253-L3272) khi cần dựng farm. Đây là danh mục yêu cầu cho P00.11 và P01.13 trở đi. Không có save thật hoặc fixture thực thi nào được suy ra từ danh mục.

## 15 ca kỹ thuật

| ID theo §4.14 | Đối chứng cần chạy |
|---|---|
| [NUM_BIGINT_01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L984) | P01, P09. Trừ đúng 1 tại 10²⁴, xuất/nhập và kiểm đủ chữ số |
| [TIME_OFFLINE_01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L985) · [TIME_OFFLINE_02](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L986) · [TIME_BUFF_01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L987) | P10. Cùng 8 giờ cho ra lần lượt 5 giờ 36 và 7 giờ 12 work trong điều kiện nguồn. Buff 120 giây thực ở 70% chỉ phủ 84 giây work trong 600 giây thực |
| [RNG_REPLAY_01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L988) | P01 trở đi. Đối chiếu stream cursor, không chỉ tổng tiền |
| [ALLOC_01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L989) · [ALLOC_02](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L990) | P08. So bốn lần giao lẻ với một lô. Kiểm riêng reserve và giới hạn theo phần thiếu |
| [MACHINE_01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L991) | P07. Dời máy, làm đầy kho, kiểm mẻ bị chặn không start lại |
| [ORDER_01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L992) · [ORDER_COOLDOWN_01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L993) | P08–P10. Một kết quả cuối. Express đủ hàng sau 30 giây work vẫn phải đợi xe đến 60 giây work |
| [SAVE_EPOCH_01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L994) · [SAVE_IMPORT_01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L995) | P01 và P14. Kiểm tab cũ bị từ chối, dữ liệu invalid không đụng main và backup |
| [OFF_LONG_01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L996) · [OFF_COMPARE_01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L997) · [CLOCK_01](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L998) | P10–P12. Kiểm nguồn dừng, phần dư, RNG, ledger, resume và kỳ đã claim |

## 14 trạng thái chuẩn

| Tình huống | Fixture cần xem | Biến cần ghi rõ |
|---|---|---|
| Mở farm và bán | [F00_NEW](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3257) · [F01_EARLY_STORE](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3258) | Quyền gieo đầu, ví 0, tồn kho và sức chứa kệ, không có thưởng thuận lợi ngoài tutorial |
| Rush và Mega | [F02_RUSH_READY](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3259) · [F03_MEGA_PENDING](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3260) | Vé đã có, lượng hàng đã biết, một lựa chọn Mega đang chờ |
| Mở bến và phát triển | [F04_FIRST_EXPORT](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3261) · [F10_MIDGAME](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3262) · [F20_FULL_FARM](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3263) | SKU đã bán, tier, level, tỷ lệ phân, automation, vật tư đủ cho tải thật |
| Số cực lớn và mẫu | [F21_HUGE_NUMBERS](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3264) · [F22_PROTECTED_PILES](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3265) | Lượng nguyên theo codec, tên mẫu/ID, record có thật và pile gộp |
| Vắng và đổi kỳ | [F30_OFFLINE_CONTINUOUS](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3266) · [F31_OFFLINE_BLOCKED](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3267) · [F32_CALENDAR_BOUNDARY](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3268) | UTC cố định, hạn buff, thời điểm tắc, trạng thái nguồn, quyền công cụ |
| Khôi phục | [F40_SAVE_VERSIONS](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3269) · [F41_SAVE_FAULTS](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3270) | Schema đã phát hành, lỗi cố ý và điểm inject. Không bịa phiên bản lịch sử |

## Cách lưu fixture để dùng lại

Ghi fixtureVersion, contentVersion, seed, t0 UTC, command log, bất biến mong đợi và lý do. Gắn thêm build, schema và balance đang thử vào biên bản. Tạo bằng builder khi lượng lớn, xác thực qua cùng schema nhập, clone riêng trước mỗi nhánh. Ca lỗi cố ý phải ghi chính xác điều gì sai và bảo toàn bản tốt. Lưu bộ nhỏ nhất còn tái hiện, không đưa save cá nhân vào repo công khai. Khi đổi schema thật giữ fixture cũ để kiểm migration.
