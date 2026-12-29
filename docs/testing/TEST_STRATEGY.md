# Chọn kiểm tra theo rủi ro

[§11.1](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.1) phân lớp bằng chứng. [§11.3–11.5](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.3) và [§11.9](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.9) giữ nguyên từng ID, thiết lập, kỳ vọng và gate. Tài liệu này mô tả kiểm thử **cần xây trong các phase tương ứng**. Validator tài liệu không chạy game hay cấp kết quả cho test game.

| Khi sửa | Bắt đầu ở | Đối chiếu trước khi kết luận |
|---|---|---|
| Quy tắc số, odds, lịch, chia lô | [Unit](UNIT_TESTS.md) | [Fixture kỹ thuật](FIXTURES.md), đối chứng biên và phần dư |
| Command, ledger, save, worker, scheduler | [Integration](INTEGRATION_TESTS.md) | Trạng thái trước/sau commit, replay cùng seed, reload, lỗi lưu và nhánh nghịch |
| Màn, input, deploy, asset | [E2E](E2E_TESTS.md) | [Visual QA](VISUAL_QA.md), thao tác thật và cách khôi phục |
| Onboarding, unlock, giá, tỷ lệ | [Gameplay QA](GAMEPLAY_QA.md) | Cashflow, hành động sai thứ tự, [hồi quy](REGRESSION_TESTS.md) tài sản đang chạy |
| Tải lớn, pooling, offline dài | [Performance](PERFORMANCE.md) | State và ledger giống engine tham chiếu, số đo trên thiết bị có tên |
| Mốc phát hành | [Release checklist](RELEASE_CHECKLIST.md) | Build, URL, migration, thiết bị chưa thử, artifact dự phòng |

## Validator gameplay cần xây, chưa có trong bộ công cụ tài liệu

- **P00.04–P00.09** tạo kiểm tra ranh giới import theo [§2.2](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-2.2), typecheck, lint, test, build và smoke dưới base thật. P00.05 ghi tên E2E có khoảng trắng. Khi tạo dự án, dùng cùng một tên script chạy được trong package, README và CI. CI cài sạch từ lockfile. Chứng minh CI chặn lỗi cố ý trên nhánh thử rồi bỏ lỗi.
- **P00.08** tạo `tools/validate-content.ts` cho `npm run test:content`. Đọc chính catalog phát hành, trả lỗi khác 0 và nêu file, ID, field, giá trị, quan hệ bị vi phạm. Thử fixture trùng ID, tham chiếu thiếu, giá âm và asset key sai. Tách dữ liệu cố ý sai khỏi build. Không tự vá để chạy tiếp.
- **P01.13 và P03–P08** thêm kiểm codec và replay, công thức, miền số, chu kỳ dương, bảng loại trừ 10.000 bps, grant duy nhất và fallback, recipe có nguồn, cap, giao/hủy và deadline. Chứng minh lỗi bằng một bản test bỏ nguồn táo hoặc trỏ quà shop sang grant khác. Giữ xác suất có điều kiện tách khỏi tổng loại trừ.
- **P09–P12** kiểm lộ trình mở khóa từ farm mới, phát hiện chu trình không có nguồn vào, những mốc yield và giá nâng, hiệu suất offline tối đa 90%, số lượng catalog theo phase. Kiểm đủ nguồn cho máy và tuyến, quyền qua rollover và hoàn hàng khi hết hạn. So engine gộp với engine chính xác ở P10.
- **P13.01 và P14.10** chạy đủ [12 quy tắc §11.6](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.6), [phạm vi 1.0](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-0.5) và [asset pipeline](../design/ASSET_PIPELINE.md). Thử thiếu một frame chín, đường dẫn tuyệt đối và tên tạm. Kiểm nội dung mở được qua UI ngoài kiểm tra tĩnh.

Ghi rõ test nào chạy, kết quả thực, lý do nếu chưa đến phase, bị chặn hay chưa kiểm. Mỗi gate tái dùng ID gốc. Kết quả một phần khi hệ thống sau chưa có chỉ chứng minh phạm vi đã thử. Lưu bằng chứng theo [§11.12](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.12).

## V3 · Các cổng thêm

[V3_TEST_CASES](V3_TEST_CASES.md) là nguồn chuẩn cho 41 ca MAP/MIG/SIM-MAP/LOG và 6 fixtures mới. [Visual QA](VISUAL_QA.md) cùng [Performance](PERFORMANCE.md) sở hữu VIS-V3/PERF-V3. Các bảng được đưa vào traceability/generator, không phải checklist tách khỏi tiến độ.

| Gate | Việc cần chứng minh | Bằng chứng khác với kết quả tài liệu |
|---|---|---|
| P01/P15 | State tương thích map, purity, asset/lifecycle foundation | Replay headless, schema/content checks và API spike khi có runtime |
| P16 | Visual Vertical Slice có vòng thật | Screenshot đã xem, thao tác/save/load thật, chất lượng art và đo thiết bị |
| P17 | Grand Opening + market/Mixed Farm | MIG-01,03..14,17..18; MAP; global inventory; atomic readback |
| P18 | Great Ranch + crop/ranch | MIG-02..18, gồm 36 pen và 0 pen; đầy đủ map parity |
| P10/P19/P14 | Offline toàn doanh nghiệp, graphics, release | Cùng mode exact/batched; scene resources ổn định; fault/reload/compatibility thực |

Validator tài liệu phải bị thử bằng negative fixtures cho stale source, mất requirement migration, capacity conflict, task cycle, verified thiếu evidence và shortcut. Gameplay test cần fault injection trong runtime riêng; không gọi việc validator nhận chữ MIG-15 là đã bảo toàn 36 động vật.

## WEB 3.1.0

Kể từ P15 kiểm trên trình duyệt PC, dùng bàn phím, chuột và cửa sổ desktop thay đổi kích thước. Chạy [COPY-EN-01/02](V3_TEST_CASES.md) theo phạm vi và [ma trận desktop](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#spec-11.10). Giữ regression và bằng chứng lịch sử riêng. Đối chiếu UI, accessibility, command và save cùng build.
