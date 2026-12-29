# Water Shader V3

## Visual target and implementation status

High/Ultra water has turquoise shallow/deep regions, subtle flow, reflections, refraction, caustics, glints, shoreline foam and bridge occlusion. V1.0 uses a masked 2D shader, not fluid simulation or raytracing. Low has complete original animated pixel tiles. A fallback preset does not silently replace a selected unsupported High/Ultra effect.

This is a shader specification, not a compiled or benchmarked implementation. P15 pins the API/backend and capability checks, P16 builds the representative water pass, and P19 completes the advanced effects. The official [PixiJS v8 Filter API](https://pixijs.download/v8.24.0/docs/filters.Filter.html) distinguishes `glProgram` for WebGL and `gpuProgram` for WebGPU. A GLSL-only release must explicitly select WebGL and verify that the required program exists before mounting a filter; see [RENDERING_ARCHITECTURE](RENDERING_ARCHITECTURE.md).

## Texture and uniform contract

| Name | Type / units | Content and ownership |
|---|---|---|
| `uWaterMask` | R8/RGBA8 data texture, nearest | Zero outside and one inside water; authored shoreline band from geometry. |
| `uDepth` | Data texture, normalized 0..1, nearest | Zero shallow to one deep; authored depth, never inferred from displayed RGB brightness. |
| `uRiverbed` | RGBA8 color texture | Sand and stones below water, clipped to the water region. |
| `uFlowNoise` | Seamless 32×32 or 64×64 data texture | Bounded flow/noise; isolated cosmetic seed. |
| `uReflection` | RGBA8 render texture | Eligible trees/buildings/sky region only; no HUD and no recursive capture of water itself. |
| `uTime` | f32 presentation seconds modulo 120 | View phase; reload/reset cannot alter simulation. |
| `uFlow` | vec2 world pixels/second | Proposed 0–6 px/s, predominantly positive Y for the vertical river. |
| `uDistortionPx` | f32 world pixels | Low 0; Medium ≤0.5; High ≤1; Ultra ≤1.5, with controlled sampling quantization. |
| `uShallowColor`, `uDeepColor` | vec3 linear RGB | Approved water ramps; do not recolor the entire scene. |
| `uSunColor`, `uSunStrength` | vec3 / f32 | Read-only lighting projection. |
| `uRainIntensity` | f32 0..1 | Visual weather projection, never a weather generator. |
| `uCameraOrigin`, `uInvTextureSize` | vec2 | World-coherent UVs and texel size; camera panning cannot drag the river surface along the screen. |

Keep vector/data textures free of color-alpha premultiplication that would corrupt their values. Color textures follow the renderer's consistent alpha/color policy. Clamp UV samples inside the allocated region. Attenuate displacement near the shoreline or use the original value when the displaced sample would leave the mask. Never read and write the same reflection target in one pass.

## Required effects

| Effect | Method / inputs | Order and frequency | Cost / preset | Desktop GPU fallback and acceptance |
|---|---|---|---|---|
| Depth gradient | Mix two or three approved color bands using `uDepth`, retaining pixel structure. | Base water, every active draw. | One depth sample; every preset. | Low uses shallow/deep tiles; bank and channel remain distinct. |
| Surface flow | Two-phase flow noise with bounded, quantized UV offset. | After depth gradient; 30 Hz Medium, 60 Hz High/Ultra. | One bounded water material pass. | Low four-frame tiles at 8 fps; shoreline position stays fixed. |
| Refraction | Sample riverbed with offset attenuated at the shore. | Before reflection composition. | High/Ultra, ≤1/1.5 px amplitude and local target. | Medium uses authored riverbed plus ripples; never warp bridge, ground or UI. |
| Reflection | Capture eligible silhouettes with a consistent authored water-plane projection; add slight shimmer. | Capture before water; 10 Hz High, 15 Hz Ultra. | One region pass; half resolution High, native resolution Ultra. | Medium uses authored strips, Low omits reflection; no roof duplicates or reflection over bridge. |
| Caustics | Two phase-shifted tileable masks modulate riverbed at depth 0.1–0.6. | Inside water fragment, 10–20 Hz. | High/Ultra; at most two extra samples. | Medium has authored light patches; Low omits; subtle patches do not whiten the entire floor. |
| Shore foam | Shore-band metadata/mask with a short noise/frame cycle. | After reflection, 8 Hz. | All presets with 2–4 authored frames where needed. | Remains inside the bank mask; no bright outside halo. |
| Ripples | Pooled ring sprites for sampled rain or presentation contacts, clipped to water. | Above water, below bridge, 12 fps. | Caps 4/8/16/24. | Low uses two-frame rings; do not spawn one ripple per rain drop. |
| Sun glints | Sparse four-point pixel sprites or thresholded mask. | Final water accent below bridge. | Caps 8/16/24/32; pulse ≤2 Hz. | Reduced motion uses static glints; no full-screen flashing. |
| Bridge shadow | Projected deck silhouette multiplied into water. | Before bridge body. | Every preset, geometry dirty only. | Correct deck shape without darkening the whole river. |
| Waterfall | No waterfall exists in the V1.0 canonical layout. | No pass or emitter is enabled. | No allocation. | Adding one later requires an original asset, geometry and acceptance case; shader capability does not add a feature. |

Reflection is a consistent art model rather than perfect optical simulation. Medium may use authored reflections. High/Ultra must visibly update the reflection of eligible changed/moving objects at the specified cadence; a static bright patch does not demonstrate a reflection pass.

## Geometry and ordering

The home river occupies x58..61 and the ranch river x60..63. Rasterize masks from terrain data, not from the full concept image. Bridge/crossing collision is independent of the water pass. Allocate targets only for visible water chunks plus a small two-pixel effect margin; split long river regions when a single bounding box wastes excessive space. A later decorative market fountain would need its own bounded region and approved asset.

Draw base ground → riverbed/reflection capture → water material → bridge shadow → bridge body → actors → world labels. Clear or release reflection targets when changing maps or leaving water visibility. Never show a previous map's cached reflection. Color grading and selective bloom preserve the shoreline's visible pixel shapes.

## Required evidence

- Inspect bank, deep channel, bridge, tree reflection and rain crops. Capture mask, depth, flow/distortion and reflection debug views separately to demonstrate that each pass exists.
- Pan/zoom at 0.5, 1, 2, 3 and 4, with DPR 1 and 2. World UVs/ripples must remain attached to geography; alpha edges have no dark or white fringe.
- Disable refraction and change a reflection source's state. The bridge stays correct and the appropriate reflection changes while ledger state stays identical.
- Exercise cold/warm loads, 100 map switches and context loss/restoration. Stale targets and missing programs fail visibly; resource pools plateau.
- Replay identical state with Low, Ultra and no water renderer. The economy and weather result match. Unsupported selected shader capability triggers the declared fallback/status, never a silent skipped filter.
- Measure region/pass GPU cost where supported and record draw submissions, target bytes and limitations. Do not infer 30/60 FPS from shader sample counts alone; use [PERFORMANCE](../testing/PERFORMANCE.md).
