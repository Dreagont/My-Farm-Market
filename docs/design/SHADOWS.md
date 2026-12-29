# Shadows V3

## Architecture

Use contact sprites, authored shadow silhouettes and height metadata rather than a farm-wide 3D shadow map. Each asset declares `shadowBehavior` (`none`, `contact`, `cast`, `canopy`, `emissive`) and the produced shadow material records its height. The ground-foot anchor is the shadow origin, independent of the texture's top-left corner. Directional projection follows [LIGHTING](LIGHTING.md), with offsets quantized to one native pixel.

| Shadow type | Assets and inputs | Method / layer | Update and cost | Preset / fallback | Acceptance |
|---|---|---|---|---|---|
| Ground contact | Small ellipse/irregular pixel mask, opacity, foot anchor | Alpha-multiplied sprite below the object body. | One quad; transform follows the owner. | Every preset. | Feet and objects feel grounded without a floating gap. |
| Character / animal | Species contact mask, foot position, pose | Pooled contact sprite, no full-body blur filter. | Active actor cadence, within actor cap. | Low may use one fixed contact frame. | Culled/removed actors leave no shadow and gain no collider. |
| Building cast | Authored silhouette, height, sun length | Skew/offset mask into the local shadow region, clipped to appropriate terrain/water. | Rebuild on placement/tier change; day-length adjustment at 1 Hz. | Low baked; Medium static cast; High/Ultra dynamic length. | Shadow begins at the base; larger tiers update bounds; roof silhouette remains plausible. |
| Tree canopy | Crown mask, trunk anchor, cosmetic wind | Separate canopy shadow below props; do not enlarge the trunk silhouette to fake a crown. | Low baked; Medium 10 Hz; High/Ultra 20 Hz. | Motion reduces by preset; contact remains. | Gentle crown motion with a stable root; no shadow across the UI. |
| Bridge | Deck mask, water geometry, height | Multiply into the water pass before bridge deck. | Geometry changes only. | Every preset. | Flow stays underneath; reflection does not draw over the deck. |
| Approximate ambient occlusion | Authored corners/base/intersection masks | Baked tile and building-base accents. | On layout change; no full-screen sample pass. | Every preset. | Depth at corners without thick black outlines around every object. |
| Interior fixtures | Shelf/counter base masks and floor plane | Pixel contact shadow below each fixture. | On layout change. | Every preset. | Queues and aisles remain readable; no claim of a physically reconstructed 3D room. |

## Compositing rules

Initial contact opacity is 0.18–0.28, cast opacity 0.16–0.30 and canopy opacity around 0.20, subject to visual review. Combine overlapping shadow coverage using maximum or a bounded clamp so multiple masks do not turn a crop cell black. At most two meaningful shadow layers should dominate the same interaction area. Labels and selection outlines remain above the shadow composite.

Shadow alpha is independent of collision geometry. Changing an opacity never changes reachability. High/Ultra use actual silhouette projection where specified; they do not require a blur. If a one-pixel soften is useful, apply it only to the shadow mask, never the base world texture. Approximate AO is an authored art signal; do not label it SSAO.

A missing required cast silhouette is an asset failure. Generic ellipses are acceptable for small ground contact, not as a universal replacement for large building and canopy shadows. Low retains consistent authored direction and contact shadows.

## Bounds, pooling and recovery

Shadow bounds are the body bounds plus the maximum cast length. Keep a visible cast shadow even if its body is just outside the viewport. Silhouettes share texture ownership through leases; removing an actor must not destroy an atlas used elsewhere. Pool offscreen targets by bounded region/size and trim on map unload. After context restoration, rebuild from asset metadata and geometry rather than relying on a previous framebuffer.

## Verification

Use fixed-camera scenes at spawn, bridge, canopy, supermarket front and ranch pens. Capture shadow-only, base and final output in day/night. Move an object one pixel to inspect its anchor, change store tier to inspect bounds, and repeat map switching to inspect pool ownership. With shadows disabled, ledger state and receipts must match exactly. Screenshots establish visual quality; `PERF-V3-05/06/09` establishes measured cost.

P16 includes contact and directional cast shadows; P19 completes masked building/canopy behavior; P14 reruns regressions. The current document specifies implementation and does not claim that these passes have been built.
