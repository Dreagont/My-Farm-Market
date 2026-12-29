# Lighting V3

## Art model and data ownership

The main light comes from the upper left; the cast-shadow direction is `normalize(0.6, 0.8)`. The visual day/night cycle changes color, intensity and shadow length while retaining a coherent direction with authored sprite highlights. It does not rotate a realistic sun through 360 degrees. The proposed visual cycle is twenty minutes; authoritative calendar/weather projections determine any actual gameplay modifiers. Changing shader time cannot change growth or weather outcomes.

Build a separate lightmap with ambient RGB plus bounded local-light contributions. Multiply it into the world color pass. Emission uses a separate mask and is added after world lighting. Artists provide highlight masks where useful for roofs, foliage and metal. V1.0 does not require per-object normal maps or raytraced lights; simple room/canopy masks and controlled material ramps are the intended implementation.

## Effect specification

| Effect | Assets and inputs | Method and pass order | Update and cost target | Preset / desktop fallback behavior | Acceptance |
|---|---|---|---|---|---|
| Directional sunlight | Highlight masks; `uSunColor`, `uSunIntensity`, `uShadowLength` | Tint authored highlights and update the cast-shadow pass before body sprites. | Uniform update at 1 Hz; geometry masks only when dirty; no filter per sprite. | Every preset; Low uses authored highlight ramps. | One coherent upper-left direction; crop colors remain distinct, without a yellow veil over the whole scene. |
| Cool ambient | `uAmbientColor`, occlusion/contact masks | Lightmap base, multiplied into world color. | 1 Hz parameter update; one bounded composite pass. | Every preset; Low uses a controlled palette tint. | Soil, grass, paths and silhouettes remain separable; UI color is unaffected. |
| Day / dusk / night / dawn | Clock projection, `uDayBlend` | Interpolate linear color and intensity in the lightmap. | 10 Hz Medium+, 1 Hz Low, with smooth presentation interpolation. | Low retains four authored lighting states; reduced motion preserves a slow readable transition. | No flicker or abrupt boundary jump; scene time cannot alter the economic timeline. |
| Weather lighting | Weather ID/intensity projection | Reduce direct warmth and cool ambient during rain; use the persisted weather state. | On state change with a 10 Hz transition. | Complete in every preset. | Disabling rain particles does not change actual weather; storms do not make controls unreadable. |
| Lanterns / building lights | Radial pixel light, room blocker mask, position/radius/color/intensity | Add bounded lights to lightmap; draw emitter after bodies. | Culling each view frame; optional flicker at 4 Hz with ≤5% amplitude. | Active light caps 2/6/12/20; Low uses baked glow where appropriate. | No obvious light through opaque room boundaries; radius uses world pixels. |
| Machine lights | Emissive mask and committed running/blocked state | State-driven emission; add a local light only within the preset cap. | On state change; optional pulse ≤2 Hz. | Low uses a static lit-status icon. | Starved machines do not glow as if running; text/shape explains status. |
| Sun shafts | Two to four authored diagonal masks and canopy mask | Low-opacity additive world overlay, below labels. | 10 Hz Medium, 20 Hz High/Ultra; opacity ≤0.08. | Low off; reduced motion uses a static patch. | Shafts do not conceal products, controls or routes; no solid white triangles. |
| Dappled sunlight | Tileable canopy mask and cosmetic wind phase | Modulate the lightmap inside canopy regions. | 10 Hz Medium, 20 Hz High/Ultra; bounded region of interest. | Low uses baked patches. | Patches remain attached to canopy geography; the whole scene does not shimmer. |

## Uniform and color contract

Colors enter the lighting pass as linear RGB in 0..1, converted once from the palette's sRGB values according to the pinned renderer color policy. Do not apply a second gamma conversion. `uDayBlend` and `uSunIntensity` are bounded 0..1; local radius is in world pixels. Camera transforms change sample coordinates, never the actual light's world position. Only visible active-map emitters receive slots.

A starting art calibration is day ambient `(0.82,0.91,0.91)` with warm sun `(1.0,0.91,0.72)` at intensity 0.18; night ambient `(0.38,0.53,0.68)` with direct sun intensity 0.03. These are proposed visual values requiring P16 review, not physical measurements. Maintain a minimum useful interaction-area brightness around 0.35 without washing out saturation. Debug modes expose base color, ambient/lightmap, emitter mask and final output independently.

Presentation time is bounded seconds modulo a visual period. It is not derived by converting a large currency or simulation integer to floating point. Shader uniforms are owned by the active view; release their targets and masks through the resource registry when the view unloads.

## Acceptance and phase gates

P16 must show the same representative scene in day, night and rain, with base/lightmap/final captures. The HTML interface remains visually unchanged when only world light changes, except for intentional clock/weather labels. Verify offscreen emitter culling, missing masks, save/reload and the complete Low fallback. A lamp sprite cannot grant a gameplay buff.

P19 adds full shafts, canopy modulation and reflection lighting. P14 measures final GPU costs. Presets may reduce light count, update frequency and target resolution within the declared limits. A device unable to run a selected backend must receive the documented fallback/status; an empty light pass is not an accepted High/Ultra implementation. See [RENDERING_ARCHITECTURE](RENDERING_ARCHITECTURE.md), [POST_PROCESSING](POST_PROCESSING.md) and [VISUAL_QA](../testing/VISUAL_QA.md).
