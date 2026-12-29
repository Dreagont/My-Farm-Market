# UI Design System V3

## Architecture and visual language

The interface is an accessible HTML/CSS overlay above Pixi. Water, lighting, color grading and bloom never process UI text or controls. Use navy/charcoal surfaces, ivory text, restrained gold currency accents, turquoise focus/selection and original pixel icons. Native browser styling, emoji icons and placeholder rectangles are not the final art direction. New-game HUD density stays modest; reveal systems as they become useful.

Selectors return read-only DTOs from committed state plus revision. `UIStore` owns open panel, tab, filter, selection, quote, pending request and device preferences; it does not duplicate the wallet or inventory. Actions submit stable IDs and intent. Quantities cross the UI boundary as decimal strings; the authoritative command layer validates and applies all debit, credit, reserve and claim operations. See [COMMAND_SYSTEM](../architecture/COMMAND_SYSTEM.md).

## Design tokens

| Group | Token / value | Usage |
|---|---|---|
| Surface | `bg=#111823`, `panel=#1A2535`, `raised=#29374B`, `border=#536079` | Panel opacity 0.96; leave useful world space visible around inspectors. |
| Text | `primary=#FFF5DB`, `secondary=#D6CEBB`, `muted=#A6AFBE` | Disabled state also uses a lock/reason, not reduced alpha alone. |
| Accent | `gold=#E9B843`, `goldLight=#FFE58D`, `focus=#77DFEB` | Currency, selection and keyboard focus retain distinct roles. |
| Semantic state | `success=#91D675`, `warning=#F1BE58`, `error=#EF747A` | Always pair color with a shape, icon or readable label. |
| Font family | Body: `system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`; optional title/numerals: `MFM Pixel UI, system-ui` | MFM Pixel UI is a planned original/licensed font asset requiring production and review. Use the readable system fallback until approved; cover English copy and Unicode player names. |
| Font size | Body 14–16 px desktop; caption 12 px; title 18/22 px; money 20/24 px | A caption cannot carry the only explanation of a transaction. |
| Line height / weight | Body 1.4 / 500; heading 1.2 / 700; tabular numbers | Exact numeric detail supports select/copy. |
| Icons | 24×24 native; 32 CSS px action icon; 16 px status; 48 px item card | Interactive target is at least 44×44 CSS px regardless of icon size. |
| Spacing | 4, 8, 12, 16, 24, 32 CSS px | Panel padding 16; ordinary gap 8; section gap 24; keep focus rings inside the viewport. |
| Border / corner | 2 px border, 1 px inner highlight, 2–4 px corner radius | Small crisp corners and 3 px lower shadow, consistent with pixel art. |
| Button | Height 44 px, padding 8×12 px, 3 px raised shadow | Hover lightens border; pressed moves down 2 px with 1 px shadow; selected has a persistent icon/edge. |
| Focus | 2 px cyan outer ring plus 2 px offset | Never remove keyboard focus; selected color is not a replacement. |
| Disabled | Muted text, reason/lock, no decorative motion | Use semantic disabled or aria-disabled appropriately; explanation is keyboard-accessible. |
| Error / success panel | Semantic border, concise summary and recovery/next action | Save errors remain persistent; success appears only after a committed receipt. |
| Motion | Hover 80 ms, panel 160 ms, toast 180 ms, map transition about 300 ms | `cubic-bezier(.2,.8,.2,1)`; reduced motion uses 0–80 ms opacity changes. |
| Breakpoints | Compact desktop <1280, wide ≥1280 CSS px | Use CSS viewport, not physical screen pixels. |
| Z order | World 0, HUD 10, panel 20, scrim 30, modal 40, toast 50, save error 60 | One modal focus trap; no click-through to the canvas. |

Measure contrast against the actual rendered styles. Targets are at least 4.5:1 for ordinary text, 3:1 for large text and 3:1 for focus/control boundaries. These targets are not a claim of completed accessibility conformance. Verify actual English strings such as “Expand your ranch”, “Saved” and “Processing”. Record the source and rights of any bundled font; do not silently fetch an unreviewed typeface.

## Layout templates

| Template | Wide | Compact desktop window | Accessibility |
|---|---|---|---|
| `HUD` | 48 px top row and 56 px bottom function row; money/objective/save grouped. | At most two top rows, 56 px bottom bar; preserve the main action area. | Reading-order tab sequence; summaries are announced at a bounded cadence, not every simulation tick. |
| `Inspector` | 384 px right panel, at most 45% of usable width. | Right panel up to 40% of the window width with internal scrolling. | Focus title/action, Escape closes, restore focus to the source entity or list row. |
| `Manager` | Modal up to 960×720, sidebar/tabs plus content/detail region. | Full-screen content, 48 px fixed header, 56 px action footer, internal scrolling/virtual list. | One focus trap, clear headings and field labels, keyboard scrolling. |
| `Confirm` | Up to 560 px, before/after/cost plus confirm/cancel. | Scroll long text inside the dialog. Keep actions visible. | Initial focus on summary or Cancel for destructive actions; explicit confirmation. |
| `Report` | Up to 720 px, result table and next action. | Full-screen scroll with sticky action region. | Opening/closing never claims rewards; charts have text equivalents. |

Each screen's layout, query, commands, states and acceptance are in [SCREEN_SPECIFICATIONS](SCREEN_SPECIFICATIONS.md). A template does not waive a screen-specific empty, error or resized window review.

## Common component states

`Loading` retains title/selection and uses a correctly sized skeleton; show a spinner after 150 ms, with Retry for a real failure. Do not display fake zero values. `Empty` explains the specific absence and a useful reachable next step. `Ready` renders the latest committed DTO. `Pending` disables only the submitted action and its duplicate, retaining input and panel context. `Disabled` explains the gate, capacity, ownership or compatibility reason. `Error` attaches to the field or a persistent banner, retaining input and recovery action. `Success` follows a committed receipt and is deduplicated. `ReadOnly` explains the other writer/tab and preserves viewing/export while disabling mutations.

`STALE_STATE` refreshes a quote and explains material changes before a new confirmation. A background sale changing the global revision does not automatically invalidate every still-valid action; the engine checks actual requirements. `NOT_ENOUGH_ITEMS`, `NOT_ENOUGH_MONEY`, `CAPACITY_FULL`, `LOCKED_ITEM`, `MAP_NOT_UNLOCKED`, `MIGRATION_CAPACITY` and `SAVE_FAILED` each have a specific recovery path. Never expose a stack trace as the user's error explanation.

## Input, numeric display and focus

A left click moves at most 8 CSS px. Exceeding that distance cancels the click. Middle-button drag pans the world and the wheel zooms around the pointer. Capture during drag and cancel on blur, lost capture, pointercancel or resize. Require a fresh press before another click. Panel scrolling takes priority over world zoom. Enter/Space does not repeat purchases from key repeat. Map shortcuts 1/2/3 are ignored while typing. Dialogs consume world input; resize cancels the drag while retaining valid selection.

Large values use K/M/B/T and then scientific notation for summaries, with exact integer detail/copy available. Affordability comes from a query result, never lexicographic comparison of formatted strings. Quantity inputs use text with numeric validation and exact parsing, not `parseFloat`. Upgrade 1/10/100/Max previews the actual aggregate cost. ETA text names its assumptions and blocked reasons; projected income is not a guaranteed reward.

Priority is save/ownership error, required recovery/expansion choice, offline report, tutorial, then ordinary notices. Keep one primary modal and a clear Back path for drilldown. Show at most three ordinary desktop toasts or one compact toast, coalesced by entity/event. Notifications never teleport the camera automatically. A cross-map notice carries a stable entity ID; clicking resolves its current location, or opens its depot record if stored.

## Verification

`VIS-V3-12..16` covers desktop resizing, presets, readability and zoom. Every management flow must remain usable with mute, reduced motion and renderer recovery. Once the appropriate remote-management gate is unlocked, a panel can manage a stable entity from any active map. Rendering another map is not an economic command or a requirement to make its production progress.

<a id="english"></a>

## English copy and desktop acceptance · WEB 3.1.0

The game ships in English only. Set the game document to `lang="en"` and format dates, quantities and money with explicit `en-US`, independent of browser preferences. Keep UTC deadlines, exact integers and command payloads intact. Use English for page titles, loading and fallback text, menus, controls, tooltips, tutorials, quests, dialogue, item and crop labels, notifications, errors, save recovery, accessible names and live announcements. Keep translatable text separate from stable IDs. Resolve nested reasons, plural forms and names in English. Never show raw keys, system exception text, missing placeholders or untranslated defaults. Preserve player-entered names in Unicode. Vietnamese design descriptions are for developers.

| Owner | Required work and evidence |
|---|---|
| P15.10 | Inventory existing strings in `preview/index.html`, boot/title/save UI, app bootstrap, profile, load and save transfer. Translate these surfaces and replace implicit or vi-VN formatting. In the **same change** update [browser profile tests](../../tests/e2e/profile.spec.ts) and [live profile smoke](../../tools/qa/smoke-profile.mjs). Replace selectors for “Farm mới”, “Xác nhận tạo”, “Gieo cà rốt” and “Tiếp tục” with reviewed English names such as “New Farm”, “Confirm”, “Plant carrots” and “Continue”. Assert lang=en and English create, continue and recovery labels. Exercise recovery using isolated browser fixtures. Keep live build-ID, root, create and reload checks, plus a Unicode farm-name save/reload round trip. Preserve schema, IndexedDB namespaces, canonical IDs and existing saves. |
| P02, P03 and P16 | Use English for HUD, hints, first crops, item names, purchase feedback and the first-sale tutorial. Check full create → play → save → reload and failure paths in preview. Verify the promoted entry at P16.12. Do not rewrite historical demo evidence. |
| Each feature owner through P12 | Add and review matching English labels, dialogue, tutorial and refusal paths as content opens. P08.14 checks the tutorial graph. Map catalog IDs to display strings without changing economic data. |
| P13.11 and P14.01/05 | Run COPY-EN-01/02 over all reachable screens and the release candidate. Attach the key and literal inventory, locale pair, inspected captures, accessible names and failures resolved. Missing or mixed copy blocks acceptance. |

Use the same clean fixture under en-US and vi-VN browser preferences. Compare rendered text and accessibility names against reviewed English expectations, including text without accents and text drawn into the scene. Check catalog coverage and placeholders automatically, then read the actual screen for meaning and clipping. A character filter alone cannot verify English. At 1366×768 and 1920×1080 resize to 1024×768 and back, checking keyboard order, focus return, long labels, scroll, hit testing and persistent errors. Record browser, build, viewport, DPR and inspected results. See [test cases](../testing/V3_TEST_CASES.md) and [visual QA](../testing/VISUAL_QA.md).
