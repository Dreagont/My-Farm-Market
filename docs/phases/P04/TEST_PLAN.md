# P04 · Test plan

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.1](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

## Setup

Family Farm 1→12 ô dùng chung; placement và adjacency theo WORLD_DESIGN; retail có footprint riêng. Quote → revalidate → commit → observable production. OpenSeedChest debits once and commits ordered rewards before skippable presentation. Discovery uses further paid retail units.

Giữ identity và vụ khi dời. Thử cất đang chạy, hủy placement, reload khi shop đổi kỳ và nâng quầy đầy.

Dùng [F01_EARLY_STORE](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2771) · [F40_SAVE_VERSIONS](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2782) · [F56_SEED_BOOK](../../testing/V3_TEST_CASES.md#L106) · [F57_DISTRICTS](../../testing/V3_TEST_CASES.md#L107); nếu chưa có fixture thực thi thì dựng qua builder hợp lệ và ghi rõ. Fixture trong đặc tả chưa phải test đã chạy.

## Required cases

| ID | Hợp đồng nguồn | Cổng nguồn |
|---|---|---|
| [CMD-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2797) |  Hai command revision cũ cùng tiêu một số dư  /  Chỉ giao dịch hợp lệ đầu tiên thành công  /  P01  | P01 |
| [BUILD-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2804) |  Cất máy đang chạy/ruộng có vụ/pending  /  Từ chối, giữ nguyên vật phẩm, progress và vị trí  /  P04/P07  | P04 · P07 |
| [BUILD-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2806) |  Cất công trình hợp lệ rồi đặt lại  /  Cùng ID/level, không hoàn hoặc trừ tiền, automation để tắt  /  P04/P07  | P04 · P07 |
| [INV-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2801) |  Mua/tạo/chuyển/bán/giao trong một log  /  Theo SKU: nguồn+số đầu=số cuối+tiêu+hàng ra; recipe có ledger input/output riêng  /  P03/P07/P08  | P03 · P07 · P08 |
| [FARM-01](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2807) |  Manual Harvest và Harvester cùng cycleId  /  Một lô, một lần Lucky, một lượt mastery  /  P03/P07  | P03 · P07 |
| [SHOP-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2813) |  Kệ có 3 món, reload sau bán 1  /  Chỉ 2 món còn; đúng tiền của 1 món đã bán  /  P03  | P03 |
| [INV-02](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2802) |  Khóa mẫu rồi bật mọi automation  /  Mẫu vẫn ở vị trí bảo vệ, không bán/ép/giao  /  P06/P11  | P06 · P11 |
| [INV-03](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2803) |  Đầu ra đầy kho rồi giải phóng chỗ  /  Hàng chờ được nhận đúng một lần; không mất qty  /  P07  | P07 |
| [UI-08](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2956) |  Kệ trống/máy thiếu hàng/kho đầy/xe chưa về  /  Mỗi trạng thái có lý do và một action sửa được  | — |
| [SAVE-06](../../../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md#L2876) |  Migration mọi schema đã phát hành  /  Dữ liệu kinh tế/ID giữ đúng, backup trước migration  /  P14  | P14 |
| [MAP-BEDS-01](../../testing/V3_TEST_CASES.md#L116) |  F57, expand/reload, remove graph edge, obstruct bridge, collide with service, isolate last pen  /  Reject invalid layouts. Preserve 12→36 eligible home positions and independent ranch. Show walkable purchase frontier and quiet glades  /  P02/P04/P16/P17/P18  | P02 · P04 · P16 · P17 · P18 |
| [CHEST-03](../../testing/V3_TEST_CASES.md#L113) |  Exhaust each interval, empty pool, gated Galaxy, missed Truck, expiration, Lucky, event, Planter at zero  /  One genuine copy per valid opening, no reroll or direct sale, feed budget intact, no mastery windfall  /  P04/P06/P07/P08/P09/P11/P12  | P04 · P06 · P07 · P08 · P09 · P11 · P12 |
| [CHEST-02](../../testing/V3_TEST_CASES.md#L112) |  F56, ten mixed and ten identical results, abort before complete, lost acknowledgement, stale epoch, conflicting ID, reload, two tabs, replay after 512 other commands  /  Either full old state or one debit and ten ordered results, including all levels and exact cursor. No reveal before commit  /  P04/P10/P17/P18  | P04 · P10 · P17 · P18 |
| [CHEST-04](../../testing/V3_TEST_CASES.md#L114) |  Rare in row 10, keyboard only, mute, reduce motion, Skip twice, reload mid-flight  /  One readable list, no duplicate feedback grants, visible focus and same end state  /  P04/P13/P14  | P04 · P13 · P14 |
| [CHEST-01](../../testing/V3_TEST_CASES.md#L111) |  F56, reload starter, skip tutorial, plant twice at zero across harvest, import both revisions  /  One permanent Carrot, no second award, no cash before sale, old paid work unaffected  /  P03/P16/P04  | P03 · P16 · P04 |

## Counterfactuals

| Task | Thay điều kiện và so kết quả |
|---|---|
| [P04.01](TASKS.md#task-p04-01) | Ở Stage 1 mua plot 13 → từ chối; ở Stage 2 mua cùng ordinal ở tọa độ hợp lệ khác → cùng giá. |
| [P04.02](TASKS.md#task-p04-02) | Giảm ví sau preview và double-click → không mua theo ví cũ. |
| [P04.03](TASKS.md#task-p04-03) | Dời ruộng đang lớn rồi thử cất → giữ vụ khi dời, chặn cất. |
| [P04.04](TASKS.md#task-p04-04) | Chắn điểm tiếp cận cuối rồi Cancel → không mất phí hay kẹt nhân vật. |
| [P04.05](TASKS.md#task-p04-05) | Đủ tiền nhưng chưa Grand Opening → không nâng riêng tier 4; nâng tier 3 đầy kệ vẫn bảo toàn hàng. |
| [P04.06](TASKS.md#task-p04-06) | Chưa có tut.restaurant → wheat chưa mở, apple tái vụ không clone cây. |
| [P04.07](TASKS.md#task-p04-07) | Race two tabs, reload after commit before reveal, retry and skip twice. Recover exactly one order. Reject stale supply quotes and prevent quota refill across rollback. |
| [P04.08](TASKS.md#task-p04-08) | Đổi kỳ giữa hai sale → receipt cũ giữ giá, món sau theo kỳ mới. |
| [P04.09](TASKS.md#task-p04-09) | Chỉ còn hàng reserved → restock không rút nguyên liệu. |
| [P04.10](TASKS.md#task-p04-10) | Kho 400/400 rồi giải phóng chỗ → giữ và nhận output đúng một lần. |
| [P04.11](TASKS.md#task-p04-11) | Trừ tiền khả dụng bằng giao dịch khác → gợi ý mua cập nhật ngay. |
| [P04.12](TASKS.md#task-p04-12) | Mở lại fixture P03 với kệ dở → giữ ownership, tier và đất. |

## Regression and recording

Hiện giá, số dư sau mua, ô hợp lệ, nguyên nhân từ chối. Test hẹp với kho đầy và bảng stock.

Profile kéo/preview12 ô Family Farm và validator 36 ô Mixed Farm; không quét từng đơn vị inventory.

Giữ build/schema/content/seed/timeline; so toàn bộ authoritative state, không chỉ số ví. Lưu lỗi, ảnh đã mở, kết quả đã chạy và phần chưa kiểm; xem [V3 matrix](../../testing/V3_TEST_MATRIX.md).
