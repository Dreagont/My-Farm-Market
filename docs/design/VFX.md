# Environmental VFX V3

## Shared rules

Environment effects use an isolated cosmetic seed and bounded presentation clock. Weather intensity and scheduled day/night state arrive through read-only projections; a shader cannot roll weather, improve mutation odds or advance a growth timer. Effects attach to the active map view and are culled against expanded visual bounds. Switching maps disposes its emitters, pending callbacks and audio ownership.

Layer order is terrain, water/underwater effects, ground shadows, Y-sorted bodies, split canopy, local feedback/emission, environmental overlay and light composite, world labels, then HTML UI. Effects cannot cover controls, tooltips, exact quantity text or persistent errors. Reuse atlas sprites and pools; no per-particle filter or DOM node.

## Effect specifications

| Effect / asset inputs | Method, render order and update | Budget / preset / desktop GPU fallback | Acceptance |
|---|---|---|---|
| Grass sway — original grass clusters, root pivot, wind phase | Quantized 0–1 px top displacement or 3 authored frames; roots fixed; terrain detail layer at 8–12 Hz. | Low static; Medium visible near clusters only; High/Ultra visible chunks with one phase field. | Grass roots do not slide; no whole-ground rubber distortion or shimmering outline. |
| Crop leaf motion — crop upper mask and visual wind | Rotate or offset upper leaf cluster up to 1 px Medium or 2 px High/Ultra around base; 8–12 Hz, before attached mutation effects. | Low static; 9/16/25/36 crop sprites per nearby visible plot by preset; far plots use authored static clusters. | Crop identity, readiness and selected outline stay clear; disabled motion leaves growth unchanged. |
| Tree foliage / branch movement — split trunk/crown sheets | Trunk stays fixed; crown cycles 3–4 frames and optional 1 px branch displacement at 8 Hz. | Low static, Medium nearest 8 crowns, High 16, Ultra 24; shared scheduler. | Contact/cast shadow agrees with base; no independent wobbling of every leaf pixel. |
| Drifting leaves — 4 leaf silhouettes and palette ramp | Pooled world particles, curved drift, 3–6 s lifetime; foreground only when close, below labels. | Maximum 4/8/12/16; spawn only from visible canopy edges. | Leaves stop at map unload and never resemble collectable crop rewards. |
| Pollen / dust motes — 1–2 px original sprites | Slow 1–3 px/s drift, 2–5 s lifetime, sparse world overlay. | Low off; Medium 8, High 16, Ultra 24; included in weather/environment cap. | Subtle density; no white noise covering crop products or low-contrast UI. |
| Butterflies — 4-frame 8×8 sheet | Short authored looping path around flowers, 6 fps, view-only. | 0/2/4/6; no pathfinding per insect. | No gameplay icon confusion, stable scale and bounded paths. |
| Ambient bees — species sheet | Two to four representative flight arcs near an active bee pen; no actors per output unit. | Counts inside animal preset cap; Low static readiness symbol. | Cosmetic count does not change honey output or feeding consumption. |
| Light rain — original diagonal drops and splash frames | World-coherent spawn region, velocity with wind; weather overlay below labels; update 30 Hz. | Weather total caps 80/160/240/360; light rain uses at most half; Low short authored streaks. | Direction consistent; no rain indoors under roof mask; UI stays dry and legible. |
| Heavy rain — same assets plus intensity projection | Increase spawn rate and a bounded cool overlay; do not lengthen every drop beyond pixel scale. | Same absolute cap; lower spawn when frame budget tight, never modify actual weather state. | Weather is visibly stronger; no opaque screen or flashing lightning. |
| Rain splash — 3-frame 8×8 sprite and surface mask | Sample a few eligible ground/water contacts; 200–350 ms; water splashes remain below bridge. | At most 2/4/8/12; selected samples, not one per rain drop. | No splash on roof-hidden interior floor; correct dry/wet surface palette. |
| Wet ground / puddles — authored wet material mask | Tint/specular accents on path/stone; shallow puddle sprites only at defined terrain positions; update on weather transitions. | Low wet tile variant; Medium+ mask blend; no full-scene reflection pass. | Puddles do not create collision or new water inventory; no glossy grass coating. |
| Fog / soft atmospheric separation — sparse low-opacity patch texture | Bounded foreground/far-border masks at ≤0.06 opacity, 5–10 Hz. | Low off; optional Medium static; High/Ultra up to 2 patches. | Keeps tiny objects and interaction paths legible; no general blur. |
| Sun shafts / dapple — canopy and authored shaft masks | Follow [LIGHTING](LIGHTING.md), inside world light composition, below labels. | Low baked/off; Medium bounded static shafts; High/Ultra 2–4 shafts, opacity ≤0.08. | Correct top-left direction; no white wedges masking the farm. |
| Day/night transition — lighting projection | Color/intensity interpolation defined in Lighting, 10 Hz Medium+; scene tint only. | Every preset has a complete authored alternative; reduced motion keeps a slow transition. | No abrupt jump at schedule boundaries; UI does not inherit night darkness. |
| Season decoration — approved seasonal props | Swap a small set of border/market-banner assets on persisted calendar state. | Geometry stays fixed; load only the current approved event bundle. | No new blocked aisle, price change or item unlocked solely from a decorative sprite. |
| Machine steam / dust — original puff sheets | Machine running projection enables a local emitter; ground dust for vehicle/departure receipts only. | 3 visible steam sources in Low/Medium, 6 High/Ultra; 4 particles/source, within feedback cap. | Starved/blocked machine does not falsely look productive; no plume over management text. |
| Mutation atmosphere — nine original motif overlays | Motif follows crop bounds; shaped rim/accessories, optional pooled particles after bodies. | One prominent reveal; routine overlays static at distance; reduced motion static badge. | Mutation can be recognized without color; no gameplay reroll from effect creation. |
| Wind gust transition — isolated cosmetic phase plus weather wind | Increase existing sway/drift amplitude within each effect's clamp for 1–3 s; shared phase. | No new burst pool; reduced motion disables it. | Whole canopy has coherent direction; stem/foot anchors remain fixed. |

Water depth, flow, refraction, reflections, caustics, foam, glints and bridge shadows are specified in [WATER_SHADER](WATER_SHADER.md). Contact, building and canopy shadows are in [SHADOWS](SHADOWS.md). Their budgets are not duplicated as unlimited “free” VFX: allocation accounting includes all active passes and textures.

## Density, reduced motion and lifecycle

Weather/environment particles and transactional feedback use separate bounded pools so rain cannot consume every harvest indicator. Ordinary decorative particles may be dropped or replaced by static art under pressure. Critical state indicators and receipts cannot be dropped. Avoid per-frame object allocation; emitters update batches from preallocated arrays.

Reduced motion disables drift, sway, flight arcs, camera shake, shafts movement and continuous highlight pulses. It keeps weather names, static wetness, day/night readability, crop/animal readiness and transaction results. A separate reduced-flash preference suppresses glints and sparkle pulses; no effect relies on flashing to communicate a required action.

P16 includes representative wind, simple rain and complete fallback water/light. P19 completes the advanced stack. `VIS-V3-08/09/11/14/16` verifies inspected images and motion; `PERF-V3-05/07/10` measures costs and cleanup. Compare identical authoritative state with FX on/off and with no renderer. Do not mark a row implemented because a Boolean setting or empty shader file exists.
