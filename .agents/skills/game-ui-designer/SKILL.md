---
name: game-ui-designer
description: "Design, implement or review game HUD, panels, map navigation and responsive interactions. Skip core simulation changes with no visible interaction."
---

# game-ui-designer

## Purpose

Make the next meaningful action clear while keeping the world visible and all transactions honest.

## When to use

Design, implement or review game HUD, panels, map navigation and responsive interactions. Skip core simulation changes with no visible interaction. Read only the task-relevant project contracts; do not import the entire master plan into this skill.

## Required inputs

- The current task ID, accepted scope and dependency status.
- The affected source contracts, implementation diff and actual build/schema/content versions.
- Relevant approved references or reproducible fixtures, with unavailable material identified explicitly.
- Existing evidence and the specific decision or defect to resolve.

## Professional method

- A panel is a command/query interface: each button needs a data source, eligibility, command, outcome and recovery path.
- Visual and hit-target dimensions differ; pixel icons can stay small within accessible mouse targets.
- Loading, empty, error, disabled and selected states are part of the interaction contract.
- Modal focus, pointer capture and keyboard routing must prevent input leaking into the world.

## Workflow

1. Read the screen contract, design tokens and exact command/selector interfaces.
2. List the player decision, critical information and the smallest layout that supports it.
3. Design desktop flows for wide and resized windows, including long English labels, huge numbers and keyboard focus.
4. Implement all states and contextual error/recovery paths using real command outcomes.
5. Play the flow with keyboard and mouse; inspect captures and verify state/ledger effects separately.

## Common mistakes

- Generic dashboard layout that obscures most of the farm.
- Emoji or default browser buttons as final game controls.
- A toast that claims a purchase while no command committed.
- Clipped prices, hidden disabled reasons or click-through modals.

## Quality and verification

- Test desktop resizing to 1024×768, English copy, exact-value tooltips and critical click targets.
- Try keyboard focus, Esc/Back, typing W/E, drag cancellation and scrolling over the canvas.
- Compare UI affordances with command rejection for stale quotes, insufficient funds and read-only tabs.
- Keep implementation, inspected visual evidence, measured performance and design targets distinct. A documentation check cannot certify gameplay.

## Outputs

- Screen layout/state/interaction specification or implementation tied to commands and selectors.
- Wide and compact desktop inspected captures and an interaction walkthrough.
- Accessibility defects, fixes and the corresponding state/ledger evidence.
- Update the task checkpoint and source documents; regenerate derived pages with `node tools/validation/run.mjs sync`, then run the relevant validators.

## Project references

- [UI_DESIGN_SYSTEM](../../../docs/design/UI_DESIGN_SYSTEM.md)
- [SCREEN_SPECIFICATIONS](../../../docs/design/SCREEN_SPECIFICATIONS.md)
- [COMMAND_SYSTEM](../../../docs/architecture/COMMAND_SYSTEM.md)
- [Task graph and evidence](../../../tools/validation/README.md)

## Forward checks

| Routing | Example request | Expected method |
|---|---|---|
| USE | Design the expansion preview and stale-quote error. | Expose cost, requirements, before/after and revalidation clearly. |
| USE | A long inventory panel blocks mouse wheel zoom. | Check panel capture, focus and responsive layout. |
| SKIP | Prove offline RNG chunk equivalence. | Use simulation and save validation. |

These are authoring and routing checks. Follow the workflow on real inputs and record actual outcomes; the table does not prove automatic skill discovery or a model evaluation was performed.
