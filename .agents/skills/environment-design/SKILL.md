---
name: environment-design
description: "Design or validate tile coordinates, map composition, footprints, navigation and expansion geography. Skip purely numerical balance changes."
---

# environment-design

## Purpose

Produce readable, functional maps with stable geography and implementable coordinates.

## When to use

Design or validate tile coordinates, map composition, footprints, navigation and expansion geography. Skip purely numerical balance changes. Read only the task-relevant project contracts; do not import the entire master plan into this skill.

## Required inputs

- The current task ID, accepted scope and dependency status.
- The affected source contracts, implementation diff and actual build/schema/content versions.
- Relevant approved references or reproducible fixtures, with unavailable material identified explicitly.
- Existing evidence and the specific decision or defect to resolve.

## Professional method

- World coordinates, terrain tiles, production plots and building footprints use separate scales and must map explicitly.
- A visually open path can still fail interaction endpoints; access must be checked at maximum legal occupancy.
- Land ownership and decoration are distinct; freeing a former retail/animal location does not automatically erase ownership.
- Each map needs landmarks and material identity without violating the shared pixel grammar.

## Workflow

1. Read WORLD_DESIGN, stage capacities, entity footprints and migration ownership rules.
2. Lay out bounds, production cells, buildings, paths, river crossings, spawns and decoration zones with coordinates.
3. Check current and future expansion boundaries while preserving the identity of farm_home.
4. Validate collision, route connectivity, reachable interaction points and camera limits for full layouts.
5. Inspect new/full map compositions at desktop/mobile overview and normal zoom.

## Common mistakes

- A beautiful but non-navigable concept without coordinate data.
- Counting retail floor as production plots or giving72 plots to one farm.
- Forcing identical layouts to satisfy a progression gate.
- Changing collision solely to match a decorative screenshot.

## Quality and verification

- Test12 Family shared cells,36 Mixed cells and separate36 crop/36 animal grids.
- Fill every legal slot and verify each interaction target is reachable.
- Dry-run migration placement for zero, one and36 animal pen cells, including large footprints.
- Keep implementation, inspected visual evidence, measured performance and design targets distinct. A documentation check cannot certify gameplay.

## Outputs

- Map coordinate and footprint tables with navigation/collision rules.
- Maximum-occupancy checks and inspected map captures.
- Expansion before/after layouts and explicit ownership consequences.
- Update the task checkpoint and source documents; regenerate derived pages with `node tools/validation/run.mjs sync`, then run the relevant validators.

## Project references

- [WORLD_DESIGN](../../../docs/design/WORLD_DESIGN.md)
- [WORLD_PROGRESSION](../../../docs/gameplay/WORLD_PROGRESSION.md)
- [MAP_MIGRATION](../../../docs/architecture/MAP_MIGRATION.md)
- [Task graph and evidence](../../../tools/validation/README.md)

## Forward checks

| Routing | Example request | Expected method |
|---|---|---|
| USE | Define the market parking and delivery layout atTier 9. | Specify bounds, footprints, lanes, landmarks and camera composition. |
| USE | All36 pens cannot fit after splitting the farm. | Check placement and ownership rules without deleting animals. |
| SKIP | Add a sorting icon to an existing inventory panel. | Use game-ui-designer. |

These are authoring and routing checks. Follow the workflow on real inputs and record actual outcomes; the table does not prove automatic skill discovery or a model evaluation was performed.
