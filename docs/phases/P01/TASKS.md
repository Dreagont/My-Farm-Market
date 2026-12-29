# P01 · Công việc theo §10

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

Mỗi thẻ kế thừa mục tiêu, luồng vào → ra, quy tắc save và UI trong [tổng quan](OVERVIEW.md). Đọc điều kiện đạt cùng [nghiệm thu](ACCEPTANCE.md), [chống làm tắt](../../rules/NO_SHORTCUTS.md) và [chuẩn bằng chứng](../../rules/DEFINITION_OF_DONE.md).

Làm theo thứ tự dưới đây. “Đầu vào” ghi phụ thuộc bổ sung trong phase, luôn cần cổng phase trước. Xác định trường state thay đổi từ hành động và kết quả cần đạt. Với UI, tài liệu hoặc công cụ, chứng minh không tự thay state kinh tế. Lưu cả kết quả chuẩn lẫn phép thử CF. ID §11 là ca liên quan, áp dụng theo phạm vi đã có trong [kế hoạch test](TEST_PLAN.md).

<a id="task-p01-01"></a>

### P01.01 · `src/core/ids.ts`, `numeric.ts`, `time.ts`

Cài kiểu định danh, bigint, basis points, thời gian và codec theo mục 2–4

**Đạt khi** Cộng/trừ 1 ở số dư 10²⁴ không mất chính xác

**Đầu vào** cổng đầu phase · [§2.4](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L282-L372) · [DATA_CONTRACTS](../../architecture/DATA_CONTRACTS.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2791)

**CF-P01.01** Đổi ví thành 10²⁴+1 → codec giữ đúng chữ số cuối sau trừ 1.

**Đối chiếu** [NUM-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3283)

<a id="task-p01-02"></a>

### P01.02 · `src/sim/state.ts`, `newGame.ts`

Viết GameState/NewGame với saveId, versions, revision, seed, 2 ô, wallet 0, lượt gieo đầu

**Đạt khi** State mới hợp lệ, không kế thừa 1.250 của demo

**Đầu vào** P01.01 · [§2.5](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L373-L394) · [DATA_CONTRACTS](../../architecture/DATA_CONTRACTS.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2792)

**CF-P01.02** Khởi tạo hai farm liên tiếp → mỗi saveId chỉ có quyền gieo của chính nó, không có tiền demo.

**Đối chiếu** [WEB-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3425)

<a id="task-p01-03"></a>

### P01.03 · `src/core/clock.ts`, `src/sim/scheduler.ts`

Dựng clock adapter, fake clock và scheduler tới deadline kế tiếp

**Đạt khi** Advance theo đoạn nhỏ/lớn cho cùng state xác định

**Đầu vào** P01.01 · [§3.2](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L513-L534) · [SIMULATION](../../architecture/SIMULATION.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2793)

**CF-P01.03** Chia đôi đoạn tại deadline → không lặp event đúng biên.

**Đối chiếu** [SIM-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3279)

<a id="task-p01-04"></a>

### P01.04 · `src/core/rng.ts`

Tách luồng RNG gameplay và RNG mỹ thuật; lưu version/state/index cần thiết

**Đạt khi** Thêm particle không làm đổi kết quả vụ sau

**Đầu vào** P01.01 · [§3.9](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L662-L713) · [SIMULATION](../../architecture/SIMULATION.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2794)

**CF-P01.04** Tăng 100 particle → cursor RNG gameplay không đổi.

**Đối chiếu** [SIM-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3278)

<a id="task-p01-05"></a>

### P01.05 · `src/sim/commands.ts`

Cài command envelope, validate, reducer, result/error, revision và dedup

**Đạt khi** Lệnh sai không đổi tiền/hàng; lệnh lặp không nhận hai lần

**Đầu vào** P01.02, P01.03, P01.04 · [§3.1](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L497-L512) · [COMMAND_SYSTEM](../../architecture/COMMAND_SYSTEM.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2795)

**CF-P01.05** Gửi lại cùng commandId rồi hai lệnh khác cùng revision → không tiêu hai lần.

**Đối chiếu** [CMD-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3281) · [CMD-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3282)

<a id="task-p01-06"></a>

### P01.06 · `src/sim/inventory/`

Cài kho theo location và ledger; truy vấn available/reserved/locked

**Đạt khi** Chuyển kho không sinh sản phẩm hoặc doanh thu

**Đầu vào** P01.05 · [§3.5](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L583-L610) · [INVENTORY](../../gameplay/INVENTORY.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2796)

**CF-P01.06** Đổi hàng từ free sang reserved → available giảm, tổng sở hữu và tiền giữ.

**Đối chiếu** [INV-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3286)

<a id="task-p01-07"></a>

### P01.07 · `src/platform/save/`

Tạo IndexedDB stores/adapter và commit atomic; chỉ báo lưu thành công khi transaction hoàn tất

**Đạt khi** Tải lại nhận toàn bộ trước hoặc toàn bộ sau giao dịch

**Đầu vào** P01.02 · [§4.2](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L768-L782) · [SAVE_SYSTEM](../../architecture/SAVE_SYSTEM.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2797)

**CF-P01.07** Abort sau write trước complete → reload không thấy nửa giao dịch.

**Đối chiếu** [SAVE-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3354)

<a id="task-p01-08"></a>

### P01.08 · `src/platform/save/saveCoordinator.ts`

Current/backup, autosave 10 s khi dirty, lưu ngay sau giao dịch quan trọng

**Đạt khi** Reload sau mua/claim không tạo trạng thái nửa chừng

**Đầu vào** P01.05, P01.07 · [§4.3](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L783-L796) · [SAVE_SYSTEM](../../architecture/SAVE_SYSTEM.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2798)

**CF-P01.08** Cắt nguồn sau lệnh critical trước mốc 10 s → current hoặc backup nguyên vẹn.

**Đối chiếu** [SAVE-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3354)

<a id="task-p01-09"></a>

### P01.09 · `src/platform/ownership.ts`

Writer lease, revision guard và thông báo tab chỉ đọc

**Đạt khi** Hai tab không cùng commit; nhận quyền sau tab cũ đóng có reload state

**Đầu vào** P01.07 · [§4.4](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L797-L811) · [SAVE_SYSTEM](../../architecture/SAVE_SYSTEM.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2799)

**CF-P01.09** Đánh thức writer cũ sau đổi epoch → CAS cũ bị từ chối.

**Đối chiếu** [SAVE-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3352) · [SAVE-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3353)

<a id="task-p01-10"></a>

### P01.10 · `src/platform/saveTransfer.ts`, `src/ui/SavePanel.ts`

Export JSON, validate/import preview, backup trước thay, từ chối schema mới hơn

**Đạt khi** Import sai không chạm save hiện tại

**Đầu vào** P01.08, P01.09 · [§4.6](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L830-L861) · [SAVE_SYSTEM](../../architecture/SAVE_SYSTEM.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2800)

**CF-P01.10** Nhập schema tương lai sau preview → main và backup giữ nguyên.

**Đối chiếu** [SAVE-04](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3355) · [SAVE-05](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3356) · [WEB-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3426)

<a id="task-p01-11"></a>

### P01.11 · `src/app/loadGame.ts`

Luồng current hỏng → backup; cả hai hỏng → phục hồi/xuất dữ liệu

**Đạt khi** Không tự reset farm mà người chơi chưa chọn

**Đầu vào** P01.08 · [§4.5](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L812-L829) · [SAVE_SYSTEM](../../architecture/SAVE_SYSTEM.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2801)

**CF-P01.11** Làm hỏng cả hai bản → cho xuất bản lỗi, không tự NewGame.

**Đối chiếu** [SAVE-07](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3358)

<a id="task-p01-12"></a>

### P01.12 · Save coordinator/UI

Settings riêng; xử lý quota/permission/transaction abort, chặn hành động chưa được lưu bền khi cần

**Đạt khi** Cảnh báo có hành động khắc phục, không báo Saved giả

**Đầu vào** P01.08, P01.09 · [§4.2](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L768-L782) · [SAVE_SYSTEM](../../architecture/SAVE_SYSTEM.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2802)

**CF-P01.12** Rút quota lúc lưu → không báo Saved, vẫn có hành động phục hồi.

**Đối chiếu** [SAVE-08](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3359)

<a id="task-p01-13"></a>

### P01.13 · `tests/fixtures/`, `tests/sim/`

Tạo fixture schema đầu và bộ replay nhỏ với command/clock đã biết

**Đạt khi** Test tái lập không dùng thời gian thật hoặc seed ngẫu nhiên

**Đầu vào** P01.05, P01.06 · [§4.14](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L980-L1001) · [FIXTURES](../../testing/FIXTURES.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2803)

**CF-P01.13** Replay lại seed với bước đồng hồ khác → state và RNG khớp.

**Đối chiếu** [SIM-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3279) · [SAVE-09](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3360)

<a id="task-p01-14"></a>

### P01.14 · `src/ui/TitleScreen.ts`

Dựng title screen Tiếp tục/Farm mới/Sao lưu/Nhập tệp

**Đạt khi** Luồng không có save, có save và save lỗi đều dùng được

**Đầu vào** P01.10, P01.11, P01.12 · [§8.18](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2336-L2351) · [SCREEN_SPECIFICATIONS](../../design/SCREEN_SPECIFICATIONS.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2804)

**CF-P01.14** Mở title từ tab chỉ đọc → không có đường ghi đè save.

**Đối chiếu** [WEB-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3426) · [WEB-04](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3427)
