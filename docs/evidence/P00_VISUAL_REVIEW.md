# P00 visual review — preview loading shell

- Reviewed build: `0.1.0-e61820297646` (the same ID is visible in all eight opened captures).
- Review date: 2026-12-29, 08:29 UTC.
- Reviewer: B · Visual & UI (`/root/visual_ui`), the implementer; this is **self-review**, supplementary to C's independent QA.
- Scope: P00.06/P00.07 preview entry, loading/error/retry presentation, responsive layout and the SVG arrow correction. This report does not certify world art, gameplay, P16 or release quality.
- Sources: [P00 tasks](../phases/P00/TASKS.md), [UI design system](../design/UI_DESIGN_SYSTEM.md), [visual QA](../testing/VISUAL_QA.md), and the complete `game-ui-designer`, `pixijs-rendering`, `visual-quality-review` skills.
- Setup: real headless Chromium execution on Linux with software WebGL; desktop 1440×900 and mobile-sized viewport 390×844, full-page captures. The mobile viewport is emulated, not a physical phone. [Capture metadata](p00/capture-metadata.json) records the exact browser, DPR and build. No active game map, seed, camera, world zoom, weather, tier or graphics preset exists in this P00 shell, so those fields are not applicable.

## Actual files opened and observations

| Opened evidence | Observed result |
| --- | --- |
| [Desktop Ready](p00/desktop-ready.png) | Navy shell, ivory/gold title, body text, build ID and status are readable. Status card, sprout emblem and caption do not overlap. The corrected SVG arrow is visible as an arrow, with no missing glyph box. |
| [Mobile Ready](p00/mobile-ready.png) | The complete 224 px emblem fits the 232 px canvas host. Vietnamese titles and paragraphs wrap inside the viewport; no horizontal clipping is visible. The demo link's SVG arrow is clear. Footer/build ID remains available by vertical scrolling and is visible in the full-page capture. |
| [Desktop error](p00/desktop-error.png) | Failed load produces a readable error card, an enabled gold Retry button and a visible cyan keyboard-focus ring. There is no renderer emblem or misleading Ready message. The shell remains present. |
| [Mobile error](p00/mobile-error.png) | The full recovery explanation and Retry label fit. Focus ring is not clipped by the card. Error uses text and color together; the build ID remains visible. The empty illustration area reserves layout while the real asset is unavailable. |
| [Desktop Loading](p00/desktop-loading.png) and [frame 2](p00/desktop-loading-frame2.png) | Loading text persists while the manifest is held by the test. The second frame shows the gold progress segment at a different position; title, status card and other layout remain stable. The absent game emblem does not falsely indicate that renderer initialization has completed. |
| [Mobile Loading](p00/mobile-loading.png) and [frame 2](p00/mobile-loading-frame2.png) | Text remains inside the card. The short gold segment has moved into the progress track in the second frame. No Retry button or Ready label is prematurely shown. |

## Defects found and retested

1. **Mobile emblem clipping, corrected before final captures.** The original 180 px host was shorter than the 224 px emblem. The host now measures 232 px in the compact layout. The final Mobile Ready image shows all emblem edges.
2. **Missing arrow glyph, corrected and retested.** The former `↗` font character appeared as a yellow missing-glyph box in the actual Chromium captures. `BootScreen.ts` now uses an inline SVG path and `boot.css` styles the SVG. Both final Ready images show the intended arrow.

No additional blocking visual defect was observed in the eight opened captures. No application source was changed during this final review.

## Motion, accessibility and limits

The two loading-frame pairs were opened as actual pixels and show progress movement. Their test also waits for a changed computed transform. This establishes that the loading indicator moves; it does not measure frame pacing, input latency or animation smoothness. The screenshot sequences are from the final build, not generated reference art.

The visible Retry keyboard-focus state, Vietnamese glyphs, icon shape and layout were reviewed. Automated behavior checks are owned by C and recorded separately; this report does not replace a screen-reader audit, physical touch test, contrast measurement, reduced-motion browser capture or the later responsive viewport matrix.

The previously opened approved `ART_STYLE_MASTER.png` and `FARM_ENDGAME_REFERENCE.png` establish the later world's original pixel-art direction: small top-down characters, layered green vegetation, turquoise water, warm directional light and compact navy HUD. They are style references only. The current shell's sprout emblem is a decorative brand mark, not final gameplay art; these captures do not approve any of the 248 planned world assets.

**Result: PASS for the inspected P00 boot-shell visual scope on build `0.1.0-e61820297646`.** Functional phase acceptance, native CI, live verification and the full project's subsequent visual gates remain separate evidence requirements.
