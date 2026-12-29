---
name: economy-simulation
description: "Model, audit or rebalance costs, production, retail, exports, progression milestones and long-term scaling. Skip personal financial advice and purely cosmetic work."
---

# economy-simulation

## Purpose

Use explicit production and cashflow assumptions to evaluate player investment choices without mislabeling simulations as playtests.

## When to use

Model, audit or rebalance costs, production, retail, exports, progression milestones and long-term scaling. Skip personal financial advice and purely cosmetic work. Read only the task-relevant project contracts; do not duplicate the master plan inside the skill.

## Required inputs

- Current task ID, authorized scope, dependencies and exact defect or design decision.
- Current source contracts, implementation/caller diff and build/schema/content versions.
- Reproducible legal fixtures, approved references or actual artifacts as appropriate.
- Existing evidence, environment capabilities and clearly identified missing inputs.

## Professional method

- Capacity, actual production, sale throughput, gross revenue and net profit are distinct quantities.
- A production graph must account for shared inputs, reservations, storage blocking, feed/seed costs and export allocation.
- Payback and opportunity cost compare alternatives under the same assumptions; a universal cost multiplier is not a balance explanation.
- Long-term scaling must preserve exact integer accounting, fixed accepted-contract snapshots and meaningful bottlenecks.

## Workflow

1. Read WEB_BALANCE_V3 and the versioned machine-readable balance source; identify which assumptions are fixed and which are proposals.
2. Construct a reproducible scenario with legal starting resources, action policy, seed assumptions and active/idle mode.
3. Track inputs/outputs, purchases, inventory, costs, receipts and milestone conditions over time.
4. Compare manual, automation, crop, animal, processing, retail and export strategies at matching horizons.
5. Report sensitivity, bottlenecks and limits, then change parameters only with explicit rationale and update all affected sources/tests.

## Common mistakes

- Calling a theoretical simulation actual player retention or a human playtest.
- Adding money, lowering prices or favorable RNG just to hit a timeline.
- Counting the same apples as both raw export and juice input.
- Applying offline efficiency repeatedly at each production stage.

## Quality and verification

- Run node tools/economy/run.mjs check and the economy tests when the balance source changes.
- Compare first1/5/10/15/30/60 minutes, Grand Opening, Great Ranch and later scaling using documented assumptions.
- Use withheld-stock, shared-input, insufficient-funds and purchase-boundary cases; verify exact conservation.
- Separate specification, structural tool checks, actual runtime execution, inspected visuals and measured performance. State limitations without inventing evidence.

## Outputs

- Versioned parameter changes with before/after, ROI, cashflow and bottleneck explanation.
- Reproducible scenario outputs and the limitations of the simplified model.
- Updated progression targets, regression cases and an explicit distinction from human playtesting.
- Update the checkpoint and canonical documents, regenerate derived pages and run relevant validators. Do not upgrade task status without the required evidence.

## Project references

- [WEB_BALANCE_V3](../../../docs/economy/WEB_BALANCE_V3.md)
- [ECONOMY_FORMULAS](../../../docs/economy/ECONOMY_FORMULAS.md)
- [FIRST_30_MINUTES](../../../docs/economy/FIRST_30_MINUTES.md)
- [SUPERMARKET_DESIGN](../../../docs/gameplay/SUPERMARKET_DESIGN.md)
- [Validation and evidence workflow](../../../tools/validation/README.md)

## Forward checks

| Routing | Example request | Expected method |
|---|---|---|
| USE | Choose the cost of Grand Opening using expected farm income. | Model net cashflow, prerequisites, payback and alternate strategies. |
| USE | Retail overwhelms processing after72 plots unlock. | Compare stage-specific production and consumption bottlenecks. |
| SKIP | Recommend a bank product for the developer. | This project economy skill does not cover personal finance. |

These are routing/authoring checks, not a claim that automatic discovery or a model benchmark ran. For critical workflows, follow these instructions on an isolated fixture and record the observed result.
