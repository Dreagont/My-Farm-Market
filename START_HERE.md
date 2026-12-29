# Bắt đầu My Farm Market V3.1.1

**WEB V3.1.1 sau P15** áp dụng [hợp đồng giao diện](docs/design/UI_DESIGN_SYSTEM.md#english) cho mọi task còn lại. Game chỉ dùng tiếng Anh (en-US), kể cả hướng dẫn, nhãn cây/vật phẩm, hội thoại, trợ năng và lỗi. Chỉ hỗ trợ trình duyệt desktop PC, bàn phím và chuột. Kiểm resize, menu, focus, save và hiệu năng desktop. Tài liệu có thể dùng tiếng Việt. P00/P01/P15 deployed at the amendment baseline, 38/268. Recheck status. Read [3.1.1 decisions](docs/decisions.md#scope-311), [Seed Chests](docs/gameplay/SEED_CHESTS.md) and [World Design](docs/design/WORLD_DESIGN.md) before P02.

Mở đúng checkout của repo trong Codex và dùng nguyên [MASTER_EXECUTION_PROMPT.md](MASTER_EXECUTION_PROMPT.md) để giao quá trình triển khai toàn game. Khi phiên bị ngắt, dùng [RESUME_PROMPT.md](RESUME_PROMPT.md). File trong repo không tự chạy agent hoặc tự tiếp tục một phiên đã hết quota.

## Hiện trạng cần hiểu trước

Root vẫn là demo cũ. Preview P01 đã có profile và lưu dữ liệu. [Quyết định V3.1.0](docs/decisions.md#scope-310) chỉ sửa kế hoạch sau P01. P15 chuyển preview sang tiếng Anh và bổ sung cảnh thử nghiệm đồ họa.

## Tìm việc kế

Công cụ dùng Node.js có ESM và `node:test`, không cần npm package cho phần tài liệu. Chạy `npm ci` trước `check` để kiểm tra cả PNG. Runtime đã dùng cho revision được ghi trong [báo cáo](docs/V3_REVISION_REPORT.md). Xem .nvmrc và package.json cho runtime/dependency đã chốt.

```sh
node tools/validation/run.mjs check
node tools/validation/run.mjs status
node tools/validation/run.mjs context P02.01
```

Thay ID bằng task hiện tại do status trả về. Nếu output là phase gate, đọc phần đóng cổng còn thiếu. Đọc [AGENTS.md](AGENTS.md), [Document Index](docs/DOCUMENT_INDEX.md), [Phase Index](docs/phases/PHASE_INDEX.md) và [progress](docs/progress.md). [CLI README](tools/validation/README.md) giải thích source, sync và evidence.

## Đường triển khai

20 phase, 268 task. Thứ tự dependency: P00 → P01 → P15 → P02 → P03 → P16 → P04 → P05 → P06 → P07 → P17 → P08 → P09 → P18 → P10 → P11 → P12 → P19 → P13 → P14.

P15 dựng nền asset/render, P16 phải cho thấy một Visual Vertical Slice thật trước sản xuất hàng loạt. P17 mở supermarket và Mixed Farm. P18 tách ranch an toàn, giữ store T6. P19 hoàn thiện graphics. Các phase gốc tiếp tục giữ save, farming, collection, export, research, offline và release. [Mapping](docs/V2_TO_V3_MAPPING.md) giữ đường truy vết cho 208 task cũ.

## Đọc theo vấn đề

| Cần giải quyết | Nguồn đọc |
|---|---|
| Hiểu sản phẩm và thay đổi V3 | [GDD](MY_FARM_MARKET_GDD.md), [Revision Report](docs/V3_REVISION_REPORT.md) |
| Map, đất và mở rộng | [World Progression](docs/gameplay/WORLD_PROGRESSION.md), [Business Expansion](docs/gameplay/BUSINESS_EXPANSION.md) |
| State, simulation và migration | [Multi-map Architecture](docs/architecture/MULTI_MAP_ARCHITECTURE.md), [Map Migration](docs/architecture/MAP_MIGRATION.md) |
| Giá và progression | [WEB_BALANCE_V3](docs/economy/WEB_BALANCE_V3.md), [Economy Model Report](docs/economy/ECONOMY_MODEL_REPORT.md) |
| Art/render/UI | [Visual Target](docs/design/VISUAL_TARGET.md), [Visual Vertical Slice](docs/design/VISUAL_VERTICAL_SLICE.md) |
| Phương pháp chuyên môn | [Project Skills](docs/PROJECT_SKILLS.md) |
| Kiểm thử và bằng chứng | [Test Strategy](docs/testing/TEST_STRATEGY.md), [V3 Test Matrix](docs/testing/V3_TEST_MATRIX.md) |

Ví dụ tiếp tục trước mở map: chạy `context P17.03`, đọc preview/transaction/migration và test kho đầy, double-click, crash. Sau đổi map: đối chiếu business stage, stable IDs, camera/map ID và revision thực trong save; không đoán trạng thái từ screenshot. Nếu ảnh chưa được xem hoặc build chưa chạy, ghi đúng giới hạn rồi làm phần độc lập đủ dependency.
