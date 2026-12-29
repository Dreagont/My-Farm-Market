# P07 · Kiểm thử

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

Chạy ca tương ứng với diff, thử lại từ dữ liệu sạch và kiểm cổng gốc trước khi đóng. Mã §11 chỉ phép kiểm trong bảng gốc. Khi thiếu hệ thống ở phase sau, ghi rõ phần chưa chạy và phase phải chạy lại. P14 đối chiếu toàn ma trận.

## Thiết lập

Dựng chuỗi 5 ô §10/P07, chạy lại F10 ở P09. Kiểm tra reserve, pending, order tutorial. Apple → giữ 3 → start trừ 3 → 1 juice → kệ → sale. Tranh nguồn với máy thứ hai.

Lưu recipe snapshot, feed, ngân sách và output chờ. Ngắt lúc kho đầy, dời máy và reload hai lần.

Dựng theo [MACHINE_01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L991) · [F01_EARLY_STORE](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3258) · [F22_PROTECTED_PILES](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3265). Với fixture giai đoạn sau chỉ dùng tiền điều kiện có thể tạo hợp lệ. Tra [fixture kỹ thuật và trạng thái](../../testing/FIXTURES.md).

## Ma trận nguồn

| ID | Thao tác | Kết quả yêu cầu | Cổng gốc |
|---|---|---|---|
| [INV-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3286) | Mua/tạo/chuyển/bán/giao trong một log | Theo SKU: nguồn+số đầu=số cuối+tiêu+hàng ra; recipe có ledger input/output riêng | P03/P07/P08 |
| [SIM-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3279) | Advance một lần vs nhiều chunk đến cùng timestamp | State kinh tế giống nhau; không trả thưởng lại ở biên | P01/P10 |
| [UI-08](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3435) | Kệ trống/máy thiếu hàng/kho đầy/xe chưa về | Mỗi trạng thái có lý do và một action sửa được | web |
| [MACH-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3300) | Máy ép bắt đầu 3 táo → 1 nước, dời giữa mẻ | Đầu vào chỉ trừ một lần; đầu ra đúng một | P07 |
| [MACH-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3301) | Đổi recipe khi mẻ đang chạy | Mẻ cũ hoàn tất theo snapshot; chỉ mẻ sau đổi | P07 |
| [INV-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3288) | Đầu ra đầy kho rồi giải phóng chỗ | Hàng chờ được nhận đúng một lần; không mất qty | P07 |
| [OFF-05](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3346) | Auto-buy có budget, vắng 7 ngày | Chi không vượt ngân sách đã đặt; dừng đúng khi không đủ | P10 |
| [FARM-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3292) | Manual Harvest và Harvester cùng cycleId | Một lô, một lần Lucky, một lượt mastery | P03/P07 |
| [INV-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3287) | Khóa mẫu rồi bật mọi automation | Mẫu vẫn ở vị trí bảo vệ, không bán/ép/giao | P06/P11 |
| [BUILD-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3289) | Cất máy đang chạy/ruộng có vụ/pending | Từ chối, giữ nguyên vật phẩm, progress và vị trí | P04/P07 |
| [BUILD-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3291) | Cất công trình hợp lệ rồi đặt lại | Cùng ID/level, không hoàn hoặc trừ tiền, automation để tắt | P04/P07 |

## Thử phản chứng

| Task | Thay điều kiện và kiểm kết quả |
|---|---|
| [P07.01](TASKS.md#task-p07-01) | Giao 7 rồi đủ 8 carrot trước khi có Export → chỉ đủ 8 mới nhận kit một lần. |
| [P07.02](TASKS.md#task-p07-02) | Cắt feed giữa hai chu kỳ rồi thêm lại → không chết hoặc sản xuất miễn phí. |
| [P07.03](TASKS.md#task-p07-03) | Dùng hết starter feed → còn đường mua lại, không tự cấp bộ mới. |
| [P07.04](TASKS.md#task-p07-04) | Đổi recipe giữa mẻ và dời máy → 3 táo đã trừ chỉ ra 1 juice. |
| [P07.05](TASKS.md#task-p07-05) | Hai máy cùng đòi 3 táo cuối → chỉ một máy nhận đủ nguyên liệu. |
| [P07.06](TASKS.md#task-p07-06) | Kho đầy lúc máy xong, reload rồi giải phóng 1 chỗ → nhận đúng một juice. |
| [P07.07](TASKS.md#task-p07-07) | Tắt giữa vụ rồi bật lại → không hồi tố hoặc tạo duration 0. |
| [P07.08](TASKS.md#task-p07-08) | Thiếu hạt và còn tiền đúng bằng reserve → không mua hoặc đổi giống ngầm. |
| [P07.09](TASKS.md#task-p07-09) | Thu tay trùng deadline auto → một cycleId chỉ ra một lần hàng. |
| [P07.10](TASKS.md#task-p07-10) | Chỉ còn 3 táo giữ cho máy và mẫu khóa → kệ trống, máy vẫn có quyền dùng phần giữ. |
| [P07.11](TASKS.md#task-p07-11) | Hai chuồng tranh feed sát mức giữ → đúng ưu tiên, không ăn vào dự trữ. |
| [P07.12](TASKS.md#task-p07-12) | Chọn ô chín và chưa chín → chỉ ô hợp lệ thay đổi, có kết quả riêng. |
| [P07.13](TASKS.md#task-p07-13) | Tắt công cụ rồi làm đầy kho → UI phân biệt Off và Blocked, mở đúng nơi sửa. |
| [P07.14](TASKS.md#task-p07-14) | Bán táo trước hướng dẫn rồi reload → còn đường trồng lại, không nhận grant lặp. |
| [P07.15](TASKS.md#task-p07-15) | Khóa toàn bộ input → actual giảm dù capacity lý thuyết giữ nguyên. |
| [P07.16](TASKS.md#task-p07-16) | Cùng output nhưng kệ là nút thắt → gợi ý đổi theo bottleneck, không spam tăng yield. |

## Walkthrough và hồi quy

Phân biệt máy thiếu input, bị chặn và tắt. Từ cảnh báo phải tới được nơi sửa. Chơi chuỗi 5 ô.

Đo throughput thực và tiềm năng tách biệt. Không polling từng món, không cấp đầu vào dự phòng giả.

Theo [Visual QA](../../testing/VISUAL_QA.md) khi có hình ảnh. Chạy [hồi quy](../../testing/REGRESSION_TESTS.md), ghi build, setup, seed, lệnh, kết quả thực, ảnh đã đọc và giới hạn. Rà [nghiệm thu](ACCEPTANCE.md) trước khi đóng.
