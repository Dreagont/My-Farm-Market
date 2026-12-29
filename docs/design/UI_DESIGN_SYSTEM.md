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
| Font family | Body: `system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`; optional title/numerals: `MFM Pixel UI, system-ui` | MFM Pixel UI is a planned original/licensed font asset requiring production and review. Use the readable system fallback until approved; Vietnamese glyph coverage is mandatory. |
| Font size | Body 14 px desktop / 16 px mobile; caption 12 px; title 18/22 px; money 20/24 px | A caption cannot carry the only explanation of a transaction. |
| Line height / weight | Body 1.4 / 500; heading 1.2 / 700; tabular numbers | Exact numeric detail supports select/copy. |
| Icons | 24×24 native; 32 CSS px action icon; 16 px status; 48 px item card | Interactive target is at least 44×44 CSS px regardless of icon size. |
| Spacing | 4, 8, 12, 16, 24, 32 CSS px | Panel padding 16; ordinary gap 8; section gap 24; add device safe areas. |
| Border / corner | 2 px border, 1 px inner highlight, 2–4 px corner radius | Small crisp corners and 3 px lower shadow, consistent with pixel art. |
| Button | Height 44 px, padding 8×12 px, 3 px raised shadow | Hover lightens border; pressed moves down 2 px with 1 px shadow; selected has a persistent icon/edge. |
| Focus | 2 px cyan outer ring plus 2 px offset | Never remove keyboard focus; selected color is not a replacement. |
| Disabled | Muted text, reason/lock, no decorative motion | Use semantic disabled or aria-disabled appropriately; explanation is keyboard-accessible. |
| Error / success panel | Semantic border, concise summary and recovery/next action | Save errors remain persistent; success appears only after a committed receipt. |
| Motion | Hover 80 ms, panel 160 ms, toast 180 ms, map transition about 300 ms | `cubic-bezier(.2,.8,.2,1)`; reduced motion uses 0–80 ms opacity changes. |
| Breakpoints | Compact <768, middle 768–1023, wide ≥1024 CSS px | Use CSS viewport, not physical screen pixels. |
| Z order | World 0, HUD 10, panel 20, scrim 30, modal 40, toast 50, save error 60 | One modal focus trap; no click-through to the canvas. |

Measure contrast against the actual rendered styles. Targets are at least 4.5:1 for ordinary text, 3:1 for large text and 3:1 for focus/control boundaries. These targets are not a claim of completed accessibility conformance. Verify actual Vietnamese strings such as “Mở rộng chăn nuôi”, “Đã lưu” and “Đang chế biến”. Record the source and rights of any bundled font; do not silently fetch an unreviewed typeface.

## Layout templates

| Template | Wide | Compact / landscape | Accessibility |
|---|---|---|---|
| `HUD` | 48 px top row and 56 px bottom function row; money/objective/save grouped. | At most two top rows, safe-area-aware 56 px bottom bar; preserve the main action area. | Reading-order tab sequence; summaries are announced at a bounded cadence, not every simulation tick. |
| `Inspector` | 384 px right panel, at most 45% of usable width. | Bottom sheet at most 78% usable height; narrow full-height drawer in short landscape. | Focus title/action, Escape closes, restore focus to the source entity or list row. |
| `Manager` | Modal up to 960×720, sidebar/tabs plus content/detail region. | Full-screen content, 48 px fixed header, 56 px action footer, internal scrolling/virtual list. | One focus trap, clear headings and field labels, keyboard scrolling. |
| `Confirm` | Up to 560 px, before/after/cost plus confirm/cancel. | Sheet or full screen for long text; keyboard cannot hide the action footer. | Initial focus on summary or Cancel for destructive actions; explicit confirmation. |
| `Report` | Up to 720 px, result table and next action. | Full-screen scroll with sticky action region. | Opening/closing never claims rewards; charts have text equivalents. |

Each screen's layout, query, commands, states and acceptance are in [SCREEN_SPECIFICATIONS](SCREEN_SPECIFICATIONS.md). A template does not waive a screen-specific empty, error or mobile layout review.

## Common component states

`Loading` retains title/selection and uses a correctly sized skeleton; show a spinner after 150 ms, with Retry for a real failure. Do not display fake zero values. `Empty` explains the specific absence and a useful reachable next step. `Ready` renders the latest committed DTO. `Pending` disables only the submitted action and its duplicate, retaining input and panel context. `Disabled` explains the gate, capacity, ownership or compatibility reason. `Error` attaches to the field or a persistent banner, retaining input and recovery action. `Success` follows a committed receipt and is deduplicated. `ReadOnly` explains the other writer/tab and preserves viewing/export while disabling mutations.

`STALE_STATE` refreshes a quote and explains material changes before a new confirmation. A background sale changing the global revision does not automatically invalidate every still-valid action; the engine checks actual requirements. `NOT_ENOUGH_ITEMS`, `NOT_ENOUGH_MONEY`, `CAPACITY_FULL`, `LOCKED_ITEM`, `MAP_NOT_UNLOCKED`, `MIGRATION_CAPACITY` and `SAVE_FAILED` each have a specific recovery path. Never expose a stack trace as the user's error explanation.

## Input, numeric display and focus

A tap travels at most 8 CSS px and lasts at most 350 ms. Movement beyond 8 px becomes a drag and cancels tap. Holding 450 ms opens detail, never purchases. Pinch cancels pending taps until all pointers release. Panel scrolling takes priority over world zoom. Enter/Space does not repeat purchases from key repeat. Map shortcuts 1/2/3 are ignored while typing. Dialogs consume world input; resize cancels the gesture while retaining valid selection.

Large values use K/M/B/T and then scientific notation for summaries, with exact integer detail/copy available. Affordability comes from a query result, never lexicographic comparison of formatted strings. Quantity inputs use text with a numeric keyboard and exact parsing, not `parseFloat`. Upgrade 1/10/100/Max previews the actual aggregate cost. ETA text names its assumptions and blocked reasons; projected income is not a guaranteed reward.

Priority is save/ownership error, required recovery/expansion choice, offline report, tutorial, then ordinary notices. Keep one primary modal and a clear Back path for drilldown. Show at most three ordinary desktop toasts or one compact toast, coalesced by entity/event. Notifications never teleport the camera automatically. A cross-map notice carries a stable entity ID; clicking resolves its current location, or opens its depot record if stored.

## Verification

`VIS-V3-12..16` covers mobile, desktop, presets, readability and zoom. Every management flow must remain usable with mute, reduced motion and renderer recovery. Once the appropriate remote-management gate is unlocked, a panel can manage a stable entity from any active map. Rendering another map is not an economic command or a requirement to make its production progress.
