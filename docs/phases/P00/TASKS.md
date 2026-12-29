# P00 · Công việc theo §10

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

Mỗi thẻ kế thừa mục tiêu, luồng vào → ra, quy tắc save và UI trong [tổng quan](OVERVIEW.md). Đọc điều kiện đạt cùng [nghiệm thu](ACCEPTANCE.md), [chống làm tắt](../../rules/NO_SHORTCUTS.md) và [chuẩn bằng chứng](../../rules/DEFINITION_OF_DONE.md).

Làm theo thứ tự dưới đây. “Đầu vào” ghi phụ thuộc bổ sung trong phase, luôn cần cổng phase trước. Xác định trường state thay đổi từ hành động và kết quả cần đạt. Với UI, tài liệu hoặc công cụ, chứng minh không tự thay state kinh tế. Lưu cả kết quả chuẩn lẫn phép thử CF. ID §11 là ca liên quan, áp dụng theo phạm vi đã có trong [kế hoạch test](TEST_PLAN.md).

<a id="task-p00-01"></a>

### P00.01 · `docs/baseline.md`

Đọc HEAD, branch, diff, nội dung root, hướng dẫn repo, nguồn Pages, workflow và các thay đổi chưa commit

**Đạt khi** Ghi commit gốc, file có sẵn, hành vi demo, trạng thái build/deploy đã biết

**Đầu vào** cổng đầu phase · [§0.4](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L69-L78) · [CONTEXT_MANAGEMENT](../../rules/CONTEXT_MANAGEMENT.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2755)

**CF-P00.01** Đổi HEAD trong checkout thử → biên bản lấy SHA mới và phát hiện diff cũ.

**Đối chiếu** [§12.2](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3555-L3568)

<a id="task-p00-02"></a>

### P00.02 · Git, `docs/baseline.md`

Giữ nguyên bản demo làm mốc tham khảo trước khi sửa; tạo commit/tag tham chiếu khi có quyền ghi

**Đạt khi** Có cách xem lại đúng mã gốc; không ghi đè thay đổi ngoài phạm vi

**Đầu vào** P00.01 · [§0.4](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L69-L78) · [CONTEXT_MANAGEMENT](../../rules/CONTEXT_MANAGEMENT.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2756)

**CF-P00.02** Mở lại snapshot trước scaffold → khớp byte demo và hai nguồn.

**Đối chiếu** [§12.4](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3622-L3656)

<a id="task-p00-03"></a>

### P00.03 · `package.json`, `package-lock.json`, `tsconfig.json`

Khởi tạo npm project TypeScript strict, Vite, Pixi v8, công cụ kiểm tra và lockfile

**Đạt khi** Cài bằng npm ci trên checkout sạch, build được

**Đầu vào** P00.01 · [§2.1](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L194-L215) · [SYSTEM_ARCHITECTURE](../../architecture/SYSTEM_ARCHITECTURE.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2757)

**CF-P00.03** Xoá node_modules ở checkout thử → npm ci và build bằng lockfile.

**Đối chiếu** [§11.6](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3363-L3379)

<a id="task-p00-04"></a>

### P00.04 · `src/`

Dựng thư mục core/sim/content/platform/view/ui/app theo mục 2

**Đạt khi** Module mẫu import một chiều; không có gameplay trong renderer

**Đầu vào** P00.03 · [§2.2](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L216-L256) · [MODULE_BOUNDARIES](../../architecture/MODULE_BOUNDARIES.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2758)

**CF-P00.04** Import sim trong tiến trình thiếu window → không nạp Pixi hoặc DOM.

**Đối chiếu** [SIM-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3278)

<a id="task-p00-05"></a>

### P00.05 · `package.json`, cấu hình test

Thêm scripts có ý nghĩa: dev, typecheck, lint, test, test:content, build, preview, test:e 2 e

**Đạt khi** Mỗi script chạy đúng việc, lỗi trả exit code khác 0

**Đầu vào** P00.03 · [§2.1](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L194-L215) · [SYSTEM_ARCHITECTURE](../../architecture/SYSTEM_ARCHITECTURE.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2759)

**CF-P00.05** Cài lỗi kiểu trên nhánh thử → typecheck phải trả mã lỗi.

**Đối chiếu** [§11.6](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3363-L3379)

<a id="task-p00-06"></a>

### P00.06 · `vite.config.ts`, `preview/index.html`

Thiết lập base `/My-Farm-Market/`; build hai HTML entry: root demo và `preview/index.html` bản mới

**Đạt khi** Cả hai URL hoạt động dưới đường dẫn repo, không giả định origin root

**Đầu vào** P00.02, P00.03 · [§2.3](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L257-L281) · [SYSTEM_ARCHITECTURE](../../architecture/SYSTEM_ARCHITECTURE.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2760)

**CF-P00.06** Serve dưới thư mục con → hai entry tải asset không quay về origin root.

**Đối chiếu** [WEB-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3424)

<a id="task-p00-07"></a>

### P00.07 · `src/app/bootstrap.ts`, `src/ui/BootScreen.ts`

Thêm bootstrap loading/error screen và build metadata

**Đạt khi** Thấy build ID, lỗi tải có Retry, không trắng màn hình

**Đầu vào** P00.06 · [§2.3](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L257-L281) · [SYSTEM_ARCHITECTURE](../../architecture/SYSTEM_ARCHITECTURE.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2761)

**CF-P00.07** Ngắt một asset lúc boot rồi Retry → đúng build ID, chỉ một app sống.

**Đối chiếu** [WEB-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3424)

<a id="task-p00-08"></a>

### P00.08 · `tools/validate-content.ts`

Lập config và validator tối thiểu cho ID, số không âm, khóa tham chiếu, asset key

**Đạt khi** Fixture content sai làm test thất bại với ID gây lỗi

**Đầu vào** P00.04, P00.05 · [§11.6](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3363-L3379) · [TEST_STRATEGY](../../testing/TEST_STRATEGY.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2762)

**CF-P00.08** Thay một asset key bằng ID lạ → chỉ rõ file, ID và field.

**Đối chiếu** [§11.6](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3363-L3379)

<a id="task-p00-09"></a>

### P00.09 · `.github/workflows/ci.yml`

Tạo CI cho PR: npm ci → typecheck/lint → unit/content → build → smoke đúng base

**Đạt khi** Một lỗi cố ý trên nhánh thử chặn check; bỏ lỗi sau khi kiểm chứng

**Đầu vào** P00.05, P00.06, P00.08 · [§2.1](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L194-L215) · [SYSTEM_ARCHITECTURE](../../architecture/SYSTEM_ARCHITECTURE.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2763)

**CF-P00.09** Làm hỏng một import trong PR thử → check đỏ, sửa xong mới xanh.

**Đối chiếu** [WEB-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3424)

<a id="task-p00-10"></a>

### P00.10 · `.github/workflows/deploy.yml`

Tạo deploy cho main sau check, upload đúng dist, một cơ chế publish duy nhất

**Đạt khi** Workflow phát hành có artifact và URL; không lộ khóa hoặc file tạm

**Đầu vào** P00.09 · [§2.1](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L194-L215) · [SYSTEM_ARCHITECTURE](../../architecture/SYSTEM_ARCHITECTURE.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2764)

**CF-P00.10** Check thất bại → không publish artifact lỗi, kiểm build ID bản đang chạy.

**Đối chiếu** [WEB-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3424)

<a id="task-p00-11"></a>

### P00.11 · `public/assets/`, `docs/`, `tests/fixtures/`

Xác định chỗ lưu asset, license manifest, fixture save và progress ledger

**Đạt khi** Có quy ước tên và sample dữ liệu tối thiểu, không tạo hàng loạt file rỗng

**Đầu vào** P00.01 · [§9.2](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2439-L2467) · [ASSET_PIPELINE](../../design/ASSET_PIPELINE.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2765)

**CF-P00.11** Bỏ quyền dùng một sprite khỏi manifest thử → rà soát chặn đưa vào release.

**Đối chiếu** [§11.2](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3253-L3273)

<a id="task-p00-12"></a>

### P00.12 · `README.md`, `docs/release.md`

Ghi cách chạy local, preview, publish, quay lại artifact trước

**Đạt khi** Người khác làm lại được từ checkout sạch

**Đầu vào** P00.06, P00.10 · [§12.4](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3622-L3656) · [REVIEW_WORKFLOW](../../rules/REVIEW_WORKFLOW.md) · [dòng gốc](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2766)

**CF-P00.12** Mở hướng dẫn từ checkout sạch và phục hồi artifact cũ ở môi trường thử → xem đúng build.

**Đối chiếu** [WEB-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3424)
