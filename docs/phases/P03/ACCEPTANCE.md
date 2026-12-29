# P03 · Acceptance

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.1](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

## Phase outcomes

- Tự gieo, thu, bày hàng và nhìn khách thanh toán từ sản phẩm có thật.
- Kiểm tra quyền gieo, kho và target. Plant → cycle → Harvest → storage → StockShelf → sale → wallet → receipt → NPC.
- Giữ cycleId, quyền gieo, kệ và remainder qua reload. Thử crash sau sale. Tách DB preview và release.
- Nhìn rõ chín, kho, kệ vơi và 40 tiền sau món đầu. Dùng phím và click thật từ F00 tới sale.
- So 30/60/120 FPS, NPC 0/8/16 và không FX. Đo sale đầu bằng thời gian thực. Không hạ duration để bù UI.
- All required task evidence is current and inspected; a successful documentation validator does not verify runtime gameplay.

## Task acceptance

| Task | Kết quả cần quan sát |
|---|---|
| [P03.01](TASKS.md#task-p03-01) | 4 carrot/15s, giá cơ sở 40 và gieo lại miễn phí theo 3.1.1; mọi con số giữ version và kiểm được bằng ledger. No raw IDs or missing English names in the first catalog. Preserve the free starter and 3.0.0 imports. Replant at zero, snapshot work and keep mastery independent. |
| [P03.02](TASKS.md#task-p03-02) | Không đổi giống giữa vụ để nhận lãi kép Preserve the free starter and 3.0.0 imports. Replant at zero, snapshot work and keep mastery independent. |
| [P03.03](TASKS.md#task-p03-03) | Replant at zero, never debit, never create two cycles. Preserve the free starter and 3.0.0 imports. Replant at zero, snapshot work and keep mastery independent. |
| [P03.04](TASKS.md#task-p03-04) | 15 s theo simulation, không theo số frame |
| [P03.05](TASKS.md#task-p03-05) | Thu chưa chín bị từ chối; thu lặp không sinh thêm |
| [P03.06](TASKS.md#task-p03-06) | Kho giảm đúng bằng kệ tăng, không cộng tiền |
| [P03.07](TASKS.md#task-p03-07) | 4 món bán hết trả 160; kệ 0 thì doanh thu 0 |
| [P03.08](TASKS.md#task-p03-08) | Tắt NPC vẫn ra cùng doanh thu; NPC không gọi cộng tiền |
| [P03.09](TASKS.md#task-p03-09) | Plot mới có giá theo V3; không giữ plot 3 như lần mua đất đầu. English prompts track the real sale receipt. Preserve the free starter and 3.0.0 imports. Replant at zero, snapshot work and keep mastery independent. |
| [P03.10](TASKS.md#task-p03-10) | Empty wallets can restart without farming rewards or bypassing storage. Preserve the free starter and 3.0.0 imports. Replant at zero, snapshot work and keep mastery independent. |
| [P03.11](TASKS.md#task-p03-11) | Chín/trống/dang bán dễ đọc khi thu gọn cửa sổ PC |
| [P03.12](TASKS.md#task-p03-12) | Không nhân hàng còn trên kệ, không mở lại starter chest Preserve the free starter and 3.0.0 imports. Replant at zero, snapshot work and keep mastery independent. |
| [P03.13](TASKS.md#task-p03-13) | The promotion artifact and rollback path are ready, preview is verified and no root cutover bypasses P16.12. |

## Required evidence

Tất cả task phải VERIFIED/DEPLOYED theo [DoD](../../rules/DEFINITION_OF_DONE.md), cùng build hoặc có phân tích tương thích rõ. Phase cần smoke 3–8 bước, automated/manual/save/balance/gaps/next và review thật. Không đánh dấu gameplay, hình ảnh, hiệu năng hay live đạt chỉ vì tài liệu hoặc validator pass.
