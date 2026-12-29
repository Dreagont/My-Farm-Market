---
name: gameplay-design-review
description: "Review mechanics, progression, unlocks, player decisions and implementation fidelity. Skip asset-only export or shader engineering."
---

# gameplay-design-review

## Purpose

Protect the causal relationship between player actions, real simulation and the experience promised by the design.

## When to use

Review mechanics, progression, unlocks, player decisions and implementation fidelity. Skip asset-only export or shader engineering. Read only the task-relevant project contracts; do not duplicate the master plan inside the skill.

## Required inputs

- Current task ID, authorized scope, dependencies and exact defect or design decision.
- Current source contracts, implementation/caller diff and build/schema/content versions.
- Reproducible legal fixtures, approved references or actual artifacts as appropriate.
- Existing evidence, environment capabilities and clearly identified missing inputs.

## Professional method

- A plausible final number does not prove the intended mechanism; identify the input whose absence should prevent that outcome.
- Unlocks should express earned progress and meaningful choices, not arbitrary timers or a single mandatory layout.
- Aggregate simulation is acceptable when it conserves resources and reflects the same rules as detailed presentation.
- Optional systems must add decisions rather than unnecessary micromanagement or scope creep.

## Workflow

1. Read the relevant GDD, current source contract, task intent and actual implementation.
2. Describe action, preconditions, command, authoritative change, consequence and visible feedback.
3. List at least one tempting shortcut that could pass a weak happy-path check.
4. Construct counterfactual, rejection, competing-consumer and altered-order scenarios from legal states.
5. Compare outcomes, record design tradeoffs and ensure any changed rule has mapping, tests and balance evidence.

## Common mistakes

- Money from customer appearance, workers who only animate or tractors without production effects.
- Timer-only expansion or forced filler construction.
- Silently deleting difficult features or editing acceptance to fit existing code.
- Expanding optional animal systems into breeding/genetics without accepted scope.

## Quality and verification

- Compare same timeline across active maps, FPS and presentation settings.
- Test no-stock, no-input, locked/reserved goods and mistaken player ordering.
- Verify stage gates and source graphs remain reachable without favorable random rewards.
- Separate specification, structural tool checks, actual runtime execution, inspected visuals and measured performance. State limitations without inventing evidence.

## Outputs

- A causal gameplay review with specific contract/implementation references.
- Counterfactual scenarios, actual results and resulting defects/fixes.
- A decision record for any authorized rule change with economy and save implications.
- Update the checkpoint and canonical documents, regenerate derived pages and run relevant validators. Do not upgrade task status without the required evidence.

## Project references

- [DESIGN_INTENT](../../../docs/rules/DESIGN_INTENT.md)
- [NO_SHORTCUTS](../../../docs/rules/NO_SHORTCUTS.md)
- [WORLD_PROGRESSION](../../../docs/gameplay/WORLD_PROGRESSION.md)
- [BUSINESS_EXPANSION](../../../docs/gameplay/BUSINESS_EXPANSION.md)
- [SUPERMARKET_DESIGN](../../../docs/gameplay/SUPERMARKET_DESIGN.md)
- [Validation and evidence workflow](../../../tools/validation/README.md)

## Forward checks

| Routing | Example request | Expected method |
|---|---|---|
| USE | Check whether supermarket staff actually create the promised gameplay. | Trace their work through capacity, stock and transactions rather than animation. |
| USE | A migration gate forces everyone to buy36 useless pens. | Review meaningful conditions and alternate legal layouts. |
| SKIP | Correct a transparent border in a sprite export. | Use pixel-art-production. |

These are routing/authoring checks, not a claim that automatic discovery or a model benchmark ran. For critical workflows, follow these instructions on an isolated fixture and record the observed result.
