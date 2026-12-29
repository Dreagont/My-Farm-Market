---
name: pixel-art-production
description: "Create, export, pack or validate original pixel sprites, tiles, frames and atlas metadata. Skip large concept-only illustrations or unrelated code."
---

# pixel-art-production

## Purpose

Turn a concrete asset contract into editable original pixel assets with reproducible exports.

## When to use

Create, export, pack or validate original pixel sprites, tiles, frames and atlas metadata. Skip large concept-only illustrations or unrelated code. Read only the task-relevant project contracts; do not import the entire master plan into this skill.

## Required inputs

- The current task ID, accepted scope and dependency status.
- The affected source contracts, implementation diff and actual build/schema/content versions.
- Relevant approved references or reproducible fixtures, with unavailable material identified explicitly.
- Existing evidence and the specific decision or defect to resolve.

## Professional method

- A native-resolution sprite uses deliberate clusters and a consistent material ramp; scaled preview pixels are not source pixels.
- Visual bounds, collision footprint, pivot and sorting anchor describe different things and must not be conflated.
- Transparent edges, frame padding and atlas extrusion prevent bleeding; sampling policy must agree with the pixel grid.
- Animation state coverage is an asset requirement, not merely a file-count check.

## Workflow

1. Read the asset ID, usages, native dimensions, palette and required states from the current manifest.
2. Work in editable source at native scale; use original shapes and preserve transparent backgrounds.
3. Export each required frame/state and inspect at native and intended integer scale.
4. Record pivot, collision, visual bounds, anchor, palette, shadow behavior, atlas group, origin and approval.
5. Run the manifest/dimension validator, pack the appropriate bundle and inspect edges after runtime loading.

## Common mistakes

- Using a full concept image as the game scene.
- Replacing required final sprites with emoji, text or simple geometry.
- Inventing source/license evidence or marking an absent asset produced.
- Smoothing, mismatched frame sizes or uncaptured ready/blocked states.

## Quality and verification

- Run node tools/assets/validate-manifest.mjs for actual produced records.
- Inject a missing frame or incorrect native dimension into an isolated manifest fixture and confirm rejection.
- Inspect packing at all supported zooms and verify transparent edges and sorting in the real scene.
- Keep implementation, inspected visual evidence, measured performance and design targets distinct. A documentation check cannot certify gameplay.

## Outputs

- Editable source, transparent exported frames and complete manifest records.
- Validation output and native/runtime captures with inspected observations.
- Honest planned/produced/approved status for every changed asset.
- Update the task checkpoint and source documents; regenerate derived pages with `node tools/validation/run.mjs sync`, then run the relevant validators.

## Project references

- [PIXEL_ART_RULES](../../../docs/design/PIXEL_ART_RULES.md)
- [ASSET_PIPELINE](../../../docs/design/ASSET_PIPELINE.md)
- [ASSET_MANIFEST](../../../docs/design/ASSET_MANIFEST.md)
- [Task graph and evidence](../../../tools/validation/README.md)

## Forward checks

| Routing | Example request | Expected method |
|---|---|---|
| USE | Produce carrot ready and harvest frames for the visual slice. | Use the manifest contract, validate dimensions and inspect the frames. |
| USE | Investigate an atlas edge bleeding turquoise into a fence. | Check padding, extrusion, UVs and nearest sampling. |
| SKIP | Choose an expansion cost from production cashflow. | Use economy-simulation. |

These are authoring and routing checks. Follow the workflow on real inputs and record actual outcomes; the table does not prove automatic skill discovery or a model evaluation was performed.
