---
name: game-art-director
description: "Define or review My Farm Market visual direction, palette, hierarchy and style consistency. Skip gameplay-only arithmetic or persistence changes."
---

# game-art-director

## Purpose

Preserve one coherent visual language while making the business grow visibly across stages.

## When to use

Define or review My Farm Market visual direction, palette, hierarchy and style consistency. Skip gameplay-only arithmetic or persistence changes. Read only the task-relevant project contracts; do not import the entire master plan into this skill.

## Required inputs

- The current task ID, accepted scope and dependency status.
- The affected source contracts, implementation diff and actual build/schema/content versions.
- Relevant approved references or reproducible fixtures, with unavailable material identified explicitly.
- Existing evidence and the specific decision or defect to resolve.

## Professional method

- A small pixel image is a hierarchy of silhouettes, material ramps and intentional clusters; detail is subordinate to recognition.
- Separate reference evidence from inference: record native-looking pixels, approximate scale and uncertain lighting observations independently.
- Use value contrast to separate terrain, interactable objects, actors and UI; hue differences alone do not guarantee readability.
- Evaluate each map as part of one art family while giving commerce, crops and animals distinct material and composition cues.

## Workflow

1. Read the current visual target, approved originals and the specific map/tier contract.
2. List the visible player decisions and rank their visual importance before judging decorative detail.
3. Check native density, silhouette, palette ramps, lighting direction and composition at normal and overview zoom.
4. Compare early and late stages: expansion must be visible through architecture, departments, activity and land use.
5. Record blocking deviations with image regions and concrete fixes; inspect a new capture after corrections.

## Common mistakes

- Treating a concept layout, price or crop count as gameplay authority.
- Calling more detail automatically better while key silhouettes disappear.
- Approving your own generated image as a replacement for an existing approved reference.
- Mixing isometric geometry, painterly surfaces or inconsistent pixel densities.

## Quality and verification

- Inspect both approved originals and current-build captures; report any unavailable material.
- Check desktop/mobile, normal/overview zoom and representative night/rain conditions when affected.
- State measured facts, approximate interpretations and unverified conclusions separately.
- Keep implementation, inspected visual evidence, measured performance and design targets distinct. A documentation check cannot certify gameplay.

## Outputs

- A visual decision record with rationale and material/palette consequences.
- Annotated observations tied to real files, build, camera and viewport.
- A prioritized correction list and the result of inspecting corrected captures.
- Update the task checkpoint and source documents; regenerate derived pages with `node tools/validation/run.mjs sync`, then run the relevant validators.

## Project references

- [ART_DIRECTION](../../../docs/design/ART_DIRECTION.md)
- [VISUAL_TARGET](../../../docs/design/VISUAL_TARGET.md)
- [PIXEL_ART_RULES](../../../docs/design/PIXEL_ART_RULES.md)
- [WORLD_DESIGN](../../../docs/design/WORLD_DESIGN.md)
- [Task graph and evidence](../../../tools/validation/README.md)

## Forward checks

| Routing | Example request | Expected method |
|---|---|---|
| USE | Review whether the Tier 9 market still matches the approved pixel style. | Compare silhouettes, scale, material ramps, lighting and busy-scene readability. |
| USE | Define a ranch palette using the existing style. | Make an explicit material-ramp proposal and verify separation from the crop map. |
| SKIP | Fix a BigInt division remainder without visual changes. | Use gameplay or simulation review instead. |

These are authoring and routing checks. Follow the workflow on real inputs and record actual outcomes; the table does not prove automatic skill discovery or a model evaluation was performed.
