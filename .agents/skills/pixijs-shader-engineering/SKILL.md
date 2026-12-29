---
name: pixijs-shader-engineering
description: "Implement, integrate or review world lighting, shadow, water and post-processing shaders for PixiJS v8. Skip economy logic and ordinary DOM styling."
---

# pixijs-shader-engineering

## Purpose

Deliver documented pixel-preserving effects with known backend compatibility and measurable costs.

## When to use

Implement, integrate or review world lighting, shadow, water and post-processing shaders for PixiJS v8. Skip economy logic and ordinary DOM styling. Read only the task-relevant project contracts; do not import the entire master plan into this skill.

## Required inputs

- The current task ID, accepted scope and dependency status.
- The affected source contracts, implementation diff and actual build/schema/content versions.
- Relevant approved references or reproducible fixtures, with unavailable material identified explicitly.
- Existing evidence and the specific decision or defect to resolve.

## Professional method

- GLSL and WGSL pipelines are not interchangeable; renderer preference and shader implementation must match.
- Mask coordinates, framebuffer size, device pixel ratio and world-space UVs must be explicit to avoid swimming effects.
- Selective emissive bloom is a separate contribution; full-screen blur can destroy the visual grammar.
- Sprite/prebaked alternatives may be superior to a shader when they meet the same quality contract at lower cost.

## Workflow

1. Read the exact effect contract and inspect the current visual target and chosen quality preset.
2. Verify official PixiJS v8 shader/filter/resource APIs and the installed version.
3. Write the inputs, uniforms, coordinate spaces, masks, pass order, update rate and resource lifetime before integration.
4. Implement the highest required path and the documented desktop Low fallbacks without silently dropping features.
5. Inspect the effect during camera motion, zoom, resize, night/rain transitions and context restoration; profile it in the full scene.

## Common mistakes

- Claiming untested WebGPU support for a WebGL-only shader.
- Applying world bloom/blur to UI or smearing native pixels.
- Using gameplay RNG for ripples, pollen or glints.
- Calling flat blue water a complete replacement where full water is required.

## Quality and verification

- Check uniform changes and mask alignment with known camera/UV fixtures.
- Compare each preset against its required feature matrix and reduced-motion behavior.
- Measure pass cost and texture memory on identified devices; compare economic state with effects disabled.
- Keep implementation, inspected visual evidence, measured performance and design targets distinct. A documentation check cannot certify gameplay.

## Outputs

- Shader or equivalent effect code plus explicit backend/capability notes.
- A uniform/pass/resource contract and inspected before/after captures.
- Per-preset cost measurements, fallback evidence and unresolved limitations.
- Update the task checkpoint and source documents; regenerate derived pages with `node tools/validation/run.mjs sync`, then run the relevant validators.

## Project references

- [RENDERING_ARCHITECTURE](../../../docs/design/RENDERING_ARCHITECTURE.md)
- [LIGHTING](../../../docs/design/LIGHTING.md)
- [SHADOWS](../../../docs/design/SHADOWS.md)
- [WATER_SHADER](../../../docs/design/WATER_SHADER.md)
- [POST_PROCESSING](../../../docs/design/POST_PROCESSING.md)
- [GRAPHICS_PRESETS](../../../docs/design/GRAPHICS_PRESETS.md)
- [Task graph and evidence](../../../tools/validation/README.md)

## Forward checks

| Routing | Example request | Expected method |
|---|---|---|
| USE | Implement water refraction and bridge-shadow compositing. | Check spaces, masks, pass order, backend and preset coverage. |
| USE | Bloom makes UI text and crop pixels blurry. | Separate UI and selective emissive targets, then inspect captures. |
| SKIP | Restore an animal production ID after migration. | Use save-and-migration-validation. |

These are authoring and routing checks. Follow the workflow on real inputs and record actual outcomes; the table does not prove automatic skill discovery or a model evaluation was performed.
