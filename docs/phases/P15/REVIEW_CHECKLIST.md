# P15 · Independent review

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

[Overview](OVERVIEW.md) · [Tasks](TASKS.md) · [Acceptance](ACCEPTANCE.md) · [Tests](TEST_PLAN.md) · [Review](REVIEW_CHECKLIST.md) · [Progress](../../PHASE_STATUS.md)

[WEB 3.1.0](../../design/UI_DESIGN_SYSTEM.md#english) · English only (en-US) · Desktop PC browser only · Keyboard, mouse and window resizing. Verify affected copy, focus, menu readability, saves and desktop budgets.

Đọc yêu cầu gốc, source contract, diff và artifacts thật; không dựa riêng vào tóm tắt người viết. Theo [review workflow](../../rules/REVIEW_WORKFLOW.md).

## Scope and evidence

- [ ] Dependency và trạng thái tiến độ khớp implementation.
- [ ] Không bỏ features, không sửa giá/odds/expected để qua gate.
- [ ] Save/ledger/production IDs được bảo vệ và có ca từ chối.
- [ ] Ảnh bắt buộc đã mở, có viewport/build/observations; animation và performance được đo thật.
- [ ] Người review được ghi đúng; độc lập chỉ khi người khác thực sự đọc bản cuối.

## Try to disprove

- [ ] [P15.01](TASKS.md#task-p15-01) — Change the concept layout while preserving pixel grammar: style can remain valid. Remove a reference: report the missing source rather than fabricating approval.
- [ ] [P15.02](TASKS.md#task-p15-02) — Insert one sprite with twice the intended pixel density: review and dimension checks identify its asset ID.
- [ ] [P15.03](TASKS.md#task-p15-03) — Remove a required ready frame or change native dimensions: validation fails before packing.
- [ ] [P15.04](TASKS.md#task-p15-04) — Replace runtime sprites with one concept backdrop: the manifest and visual review reject the substitution.
- [ ] [P15.05](TASKS.md#task-p15-05) — Repack to different UV positions: all IDs still resolve, with no neighbor colors bleeding through edges.
- [ ] [P15.06](TASKS.md#task-p15-06) — Disable a required capability: select the documented fallback with a reason, rather than silently omitting an effect.
- [ ] [P15.07](TASKS.md#task-p15-07) — Disable world post-processing: UI bounds and text stay identical while canopy occlusion remains correct.
- [ ] [P15.08](TASKS.md#task-p15-08) — Change sunlight direction: shadows move consistently while collision, hit tests and economic state stay unchanged.
- [ ] [P15.09](TASKS.md#task-p15-09) — Change zoom, camera and quality: shore masks remain aligned and fallback behavior matches the preset contract.
- [ ] [P15.10](TASKS.md#task-p15-10) — Open a panel and type W or E: the player remains still; a disabled command explains its actual reason. Switch browser preferences to vi-VN. All game copy stays English and a Unicode farm name survives reload.
- [ ] [P15.11](TASKS.md#task-p15-11) — Acquire a shared atlas twice and release once: it remains valid. Release the final lease: eviction follows the documented policy.
- [ ] [P15.12](TASKS.md#task-p15-12) — Switch sampling from nearest to linear in an isolated fixture: visible blur must fail the visual gate.

## Close

Sửa vấn đề chặn, chạy lại ca lỗi và regression. Cập nhật progress.json, sync, check. Chưa có bằng chứng thì giữ IN_REVIEW/BLOCKED đúng phạm vi.
