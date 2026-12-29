# Chọn kiểm tra theo rủi ro

[§11.1](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3240-L3251) phân lớp bằng chứng. [§11.3–11.5](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3274-L3361) và [§11.9](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3420-L3440) giữ nguyên từng ID, thiết lập, kỳ vọng và gate. Tài liệu này mô tả kiểm thử **cần xây trong các phase tương ứng**. Validator tài liệu không chạy game hay cấp kết quả cho test game.

| Khi sửa | Bắt đầu ở | Đối chiếu trước khi kết luận |
|---|---|---|
| Quy tắc số, odds, lịch, chia lô | [Unit](UNIT_TESTS.md) | [Fixture kỹ thuật](FIXTURES.md), đối chứng biên và phần dư |
| Command, ledger, save, worker, scheduler | [Integration](INTEGRATION_TESTS.md) | Trạng thái trước/sau commit, replay cùng seed, reload, lỗi lưu và nhánh nghịch |
| Màn, input, deploy, asset | [E2E](E2E_TESTS.md) | [Visual QA](VISUAL_QA.md), thao tác thật và cách khôi phục |
| Onboarding, unlock, giá, tỷ lệ | [Gameplay QA](GAMEPLAY_QA.md) | Cashflow, hành động sai thứ tự, [hồi quy](REGRESSION_TESTS.md) tài sản đang chạy |
| Tải lớn, pooling, offline dài | [Performance](PERFORMANCE.md) | State và ledger giống engine tham chiếu, số đo trên thiết bị có tên |
| Mốc phát hành | [Release checklist](RELEASE_CHECKLIST.md) | Build, URL, migration, thiết bị chưa thử, artifact dự phòng |

## Validator gameplay cần xây, chưa có trong bộ công cụ tài liệu

- **P00.04–P00.09** tạo kiểm tra ranh giới import theo [§2.2](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L255), typecheck, lint, test, build và smoke dưới base thật. P00.05 ghi tên E2E có khoảng trắng. Khi tạo dự án, dùng cùng một tên script chạy được trong package, README và CI. CI cài sạch từ lockfile. Chứng minh CI chặn lỗi cố ý trên nhánh thử rồi bỏ lỗi.
- **P00.08** tạo `tools/validate-content.ts` cho `npm run test:content`. Đọc chính catalog phát hành, trả lỗi khác 0 và nêu file, ID, field, giá trị, quan hệ bị vi phạm. Thử fixture trùng ID, tham chiếu thiếu, giá âm và asset key sai. Tách dữ liệu cố ý sai khỏi build. Không tự vá để chạy tiếp.
- **P01.13 và P03–P08** thêm kiểm codec và replay, công thức, miền số, chu kỳ dương, bảng loại trừ 10.000 bps, grant duy nhất và fallback, recipe có nguồn, cap, giao/hủy và deadline. Chứng minh lỗi bằng một bản test bỏ nguồn táo hoặc trỏ quà shop sang grant khác. Giữ xác suất có điều kiện tách khỏi tổng loại trừ.
- **P09–P12** kiểm lộ trình mở khóa từ farm mới, phát hiện chu trình không có nguồn vào, những mốc yield và giá nâng, hiệu suất offline tối đa 90%, số lượng catalog theo phase. Kiểm đủ nguồn cho máy và tuyến, quyền qua rollover và hoàn hàng khi hết hạn. So engine gộp với engine chính xác ở P10.
- **P13.01 và P14.10** chạy đủ [12 quy tắc §11.6](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3363-L3378), [phạm vi 1.0](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L79-L95) và [asset pipeline](../design/ASSET_PIPELINE.md). Thử thiếu một frame chín, đường dẫn tuyệt đối và tên tạm. Kiểm nội dung mở được qua UI ngoài kiểm tra tĩnh.

Ghi rõ test nào chạy, kết quả thực, lý do nếu chưa đến phase, bị chặn hay chưa kiểm. Mỗi gate tái dùng ID gốc. Kết quả một phần khi hệ thống sau chưa có chỉ chứng minh phạm vi đã thử. Lưu bằng chứng theo [§11.12](../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L3470-L3487).
