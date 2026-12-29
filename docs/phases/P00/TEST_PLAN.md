# P00 · Kiểm thử

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Tổng quan](OVERVIEW.md) · [Task](TASKS.md) · [Nghiệm thu](ACCEPTANCE.md) · [Ca thử](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Tiến độ](../../PHASE_STATUS.md)

Chạy ca tương ứng với diff, thử lại từ dữ liệu sạch và kiểm cổng gốc trước khi đóng. Mã §11 chỉ phép kiểm trong bảng gốc. Khi thiếu hệ thống ở phase sau, ghi rõ phần chưa chạy và phase phải chạy lại. P14 đối chiếu toàn ma trận.

## Thiết lập

Đối chiếu git status, log, branch, tree và Pages thực. HTML demo + entry preview → Vite base → dist → CI → URL và buildId.

Chưa có save thật. Ghi hiện trạng, khả năng rollback và đường tách DB trước P03. Không nhập 1.250.

Dùng checkout sạch, bản demo đã lưu, base /My-Farm-Market/ và artifact thử. Chưa dùng save game.

## Ma trận nguồn

| ID | Thao tác | Kết quả yêu cầu | Cổng gốc |
|---|---|---|---|
| [SIM-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3278) | Cùng seed/commands, render 30/60/120 FPS | Ví, hàng, đơn, record và RNG giống nhau | P01, mọi lần sửa scheduler |
| [WEB-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3424) | Mở `/My-Farm-Market/`, refresh, mở preview và asset | JS/font/atlas/worker/audio không 404; không dùng base path nhầm | web |

## Thử phản chứng

| Task | Thay điều kiện và kiểm kết quả |
|---|---|
| [P00.01](TASKS.md#task-p00-01) | Đổi HEAD trong checkout thử → biên bản lấy SHA mới và phát hiện diff cũ. |
| [P00.02](TASKS.md#task-p00-02) | Mở lại snapshot trước scaffold → khớp byte demo và hai nguồn. |
| [P00.03](TASKS.md#task-p00-03) | Xoá node_modules ở checkout thử → npm ci và build bằng lockfile. |
| [P00.04](TASKS.md#task-p00-04) | Import sim trong tiến trình thiếu window → không nạp Pixi hoặc DOM. |
| [P00.05](TASKS.md#task-p00-05) | Cài lỗi kiểu trên nhánh thử → typecheck phải trả mã lỗi. |
| [P00.06](TASKS.md#task-p00-06) | Serve dưới thư mục con → hai entry tải asset không quay về origin root. |
| [P00.07](TASKS.md#task-p00-07) | Ngắt một asset lúc boot rồi Retry → đúng build ID, chỉ một app sống. |
| [P00.08](TASKS.md#task-p00-08) | Thay một asset key bằng ID lạ → chỉ rõ file, ID và field. |
| [P00.09](TASKS.md#task-p00-09) | Làm hỏng một import trong PR thử → check đỏ, sửa xong mới xanh. |
| [P00.10](TASKS.md#task-p00-10) | Check thất bại → không publish artifact lỗi, kiểm build ID bản đang chạy. |
| [P00.11](TASKS.md#task-p00-11) | Bỏ quyền dùng một sprite khỏi manifest thử → rà soát chặn đưa vào release. |
| [P00.12](TASKS.md#task-p00-12) | Mở hướng dẫn từ checkout sạch và phục hồi artifact cũ ở môi trường thử → xem đúng build. |

## Walkthrough và hồi quy

Mở hai URL dưới base. Cố tình lỗi một asset, đọc Loading, Retry và nhận diện build.

Đo cold load riêng với thời gian sẵn điều khiển. Không thêm service worker, không dùng script exit 0 rỗng.

Theo [Visual QA](../../testing/VISUAL_QA.md) khi có hình ảnh. Chạy [hồi quy](../../testing/REGRESSION_TESTS.md), ghi build, setup, seed, lệnh, kết quả thực, ảnh đã đọc và giới hạn. Rà [nghiệm thu](ACCEPTANCE.md) trước khi đóng.
