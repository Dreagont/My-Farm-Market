# P14 · Acceptance

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.1](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

## Phase outcomes

- Bản phát hành có bằng chứng gameplay, hình ảnh, hiệu năng và phục hồi tương ứng đúng build.
- Kiểm tra lịch sử schema, artifact và phạm vi 1.0. Candidate → ma trận → sửa → chạy lại → HTTPS/buildId → diễn tập phục hồi.
- Chạy từng schema đã phát hành, tương lai và hỏng. Rollback chỉ khi tương thích, nếu không thử hotfix.
- Chạy các nhánh người mới và endgame trên ma trận. Ghi tách emulation, người thật, môi trường chưa có.
- Đo p95 desktop 16.7 ms, rò 30 phút, cold load và catch-up. Không suy FPS từ build.
- All required task evidence is current and inspected; a successful documentation validator does not verify runtime gameplay.

## Task acceptance

| Task | Kết quả cần quan sát |
|---|---|
| [P14.01](TASKS.md#task-p14-01) | Mỗi ca có build, môi trường, kết quả và bằng chứng. All reachable English flows pass on desktop. |
| [P14.02](TASKS.md#task-p14-02) | Record first-30 automation and expansion preview separately from the 45–90 minute Grand Opening target and post-expansion research. Distinguish actual new players, agent-driven UI sessions and model/headless runs. Include a complete Family Farm → Growing Business → Agricultural Empire sequence and later-tier/route progression using legitimate commands; separate real UI/campaign evidence from model or fixture-only results. |
| [P14.03](TASKS.md#task-p14-03) | Cashflow, throughput, ROI, opportunity cost and ETA explain each result. Report assumptions, blockers and deviations without retuning expected values simply to claim the target is met. Include a complete Family Farm → Growing Business → Agricultural Empire sequence and later-tier/route progression using legitimate commands; separate real UI/campaign evidence from model or fixture-only results. Fence the writer, replay a batch and compare ordered IDs, costs, level crossings, RNG cursor and pending reveals after faults. Reconcile retail-only variety after duplicates against the current stage. No grant counts as a paid SKU. |
| [P14.04](TASKS.md#task-p14-04) | Không có vòng lợi nhuận vô hạn từ mua, bán lại hoặc hoàn tiền |
| [P14.05](TASKS.md#task-p14-05) | Môi trường chưa đo được ghi rõ. No locale-dependent copy, save, formatting or input regression. Inspect rare reveal and ordered result text. Skip, mute, turn on reduced motion and compare receipt identity. Verify smooth anchored wheel zoom, Fit Map, pan and the same hit ID at min/max and after resize. Profile culling under desktop budgets. |
| [P14.06](TASKS.md#task-p14-06) | Ghi preset, viewport, thiết bị, kịch bản; không ghi FPS ước đoán |
| [P14.07](TASKS.md#task-p14-07) | Báo runtime/memory riêng từng map và simulation; không bỏ features để đạt budget. |
| [P14.08](TASKS.md#task-p14-08) | Save hợp lệ không tự reset; có đường phục hồi |
| [P14.09](TASKS.md#task-p14-09) | Không mất hàng, nhân RP hoặc kẹt màn trắng không có lối ra |
| [P14.10](TASKS.md#task-p14-10) | Mỗi mục mở và dùng được thực tế; số lượng ID không đủ để chứng minh hoàn thành. |
| [P14.11](TASKS.md#task-p14-11) | Không gửi save/telemetry ra mạng khi chưa có tính năng được chấp nhận |
| [P14.12](TASKS.md#task-p14-12) | Version code/content/schema rõ ràng |
| [P14.13](TASKS.md#task-p14-13) | URL thật chạy đúng build; asset không 404 |
| [P14.14](TASKS.md#task-p14-14) | Có quy trình cụ thể và artifact tham chiếu |
| [P14.15](TASKS.md#task-p14-15) | Không giấu hạng mục bắt buộc chưa đạt dưới nhãn “hoàn thiện sau” |

## Required evidence

Tất cả task phải VERIFIED/DEPLOYED theo [DoD](../../rules/DEFINITION_OF_DONE.md), cùng build hoặc có phân tích tương thích rõ. Phase cần smoke 3–8 bước, automated/manual/save/balance/gaps/next và review thật. Không đánh dấu gameplay, hình ảnh, hiệu năng hay live đạt chỉ vì tài liệu hoặc validator pass.
