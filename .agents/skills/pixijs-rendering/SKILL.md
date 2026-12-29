---
name: pixijs-rendering
description: "Implement or review PixiJS v8 scene graphs, camera, sorting, bundles, lifecycle and context recovery. Skip shader-specific math unless integrating its pass."
---

# pixijs-rendering

## Purpose

Build one active world presentation whose lifecycle never owns authoritative simulation.

## When to use

Implement or review PixiJS v8 scene graphs, camera, sorting, bundles, lifecycle and context recovery. Skip shader-specific math unless integrating its pass. Read only the task-relevant project contracts; do not import the entire master plan into this skill.

## Required inputs

- The current task ID, accepted scope and dependency status.
- The affected source contracts, implementation diff and actual build/schema/content versions.
- Relevant approved references or reproducible fixtures, with unavailable material identified explicitly.
- Existing evidence and the specific decision or defect to resolve.

## Professional method

- Scene mounting, asset acquisition and simulation registration are different lifetimes; only one active world renders.
- Asynchronous map requests need generation tokens so a late load cannot replace the newest requested map.
- Shared textures require ownership/reference counts; destroying a scene must not destroy resources still used elsewhere.
- Camera transforms, pixel snapping and Y-sort must remain consistent with interaction and collision coordinates.

## Workflow

1. Read the map lifecycle, renderer version/backend contract and affected state/query interfaces.
2. Verify relevant APIs against the installed version and official PixiJS documentation before coding.
3. Trace acquire, load, mount, activate, deactivate, unmount and release including failed/cancelled transitions.
4. Keep DOM UI and all economic commands outside render passes; wire presentation to committed snapshots/events.
5. Measure counters during repeated switching, resize and context loss, then compare authoritative state against headless runs.

## Common mistakes

- Registering production timers when a scene mounts.
- Leaving listeners, workers, audio or cosmetic pathfinding running after unload.
- Destroying shared atlases or retaining all map resources without a budget.
- Reporting target switch latency or FPS as an achieved measurement.

## Quality and verification

- Run the same command/timeline with each active map and rendering disabled.
- Switch100 times and check live scene, sprite, listener, DOM, worker and texture counters.
- Exercise a slow stale load, failed bundle, Retry and WebGL context recovery without resetting save state.
- Keep implementation, inspected visual evidence, measured performance and design targets distinct. A documentation check cannot certify gameplay.

## Outputs

- Scene/lifecycle implementation with explicit resource ownership.
- Counter traces, parity comparison, captures and actual latency/memory measurements.
- Documented capability fallback and remaining device/backend limitations.
- Update the task checkpoint and source documents; regenerate derived pages with `node tools/validation/run.mjs sync`, then run the relevant validators.

## Project references

- [MULTI_MAP_ARCHITECTURE](../../../docs/architecture/MULTI_MAP_ARCHITECTURE.md)
- [RENDERING_ARCHITECTURE](../../../docs/design/RENDERING_ARCHITECTURE.md)
- [PERFORMANCE_BUDGET](../../../docs/design/PERFORMANCE_BUDGET.md)
- [Task graph and evidence](../../../tools/validation/README.md)

## Forward checks

| Routing | Example request | Expected method |
|---|---|---|
| USE | A late ranch load replaces the market after rapid switching. | Review generation tokens and cancel/release ownership. |
| USE | Memory grows every time the user changes maps. | Inspect all live-resource counters and shared leases. |
| SKIP | Change the sale price of carrot. | Use economy and gameplay design review. |

These are authoring and routing checks. Follow the workflow on real inputs and record actual outcomes; the table does not prove automatic skill discovery or a model evaluation was performed.
