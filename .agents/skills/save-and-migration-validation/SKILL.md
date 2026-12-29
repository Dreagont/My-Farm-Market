---
name: save-and-migration-validation
description: "Design, implement or independently validate saves, atomic expansion, ownership, idempotency, recovery and asset conservation. Skip cosmetic-only changes without persistence effects."
---

# save-and-migration-validation

## Purpose

Prove that every supported transaction and failure boundary preserves one complete authoritative state without lost or duplicated assets.

## When to use

Design, implement or independently validate saves, atomic expansion, ownership, idempotency, recovery and asset conservation. Skip cosmetic-only changes without persistence effects. Read only the task-relevant project contracts; do not duplicate the master plan inside the skill.

## Required inputs

- Current task ID, authorized scope, dependencies and exact defect or design decision.
- Current source contracts, implementation/caller diff and build/schema/content versions.
- Reproducible legal fixtures, approved references or actual artifacts as appropriate.
- Existing evidence, environment capabilities and clearly identified missing inputs.

## Professional method

- Persistent identity, production identity, map location and presentation object identity are separate concerns.
- An IndexedDB request succeeding is not the same as its transaction completing; publication follows atomic completion.
- Preview is non-mutating and revision-bound; confirmation revalidates writer ownership, capacity and current state.
- Conservation must cover every asset class, progress remainder, protected item, contract and entitlement, not just wallet totals.

## Workflow

1. Read data, command, save, migration and shared-economy contracts plus the actual caller and storage code.
2. Enumerate before-state assets and invariants; construct a deterministic candidate with stable IDs and validated capacities.
3. Trace command ID, revision, writer epoch, backup/current writes, commit completion and presentation publication.
4. Inject failure immediately before, during and after each durable boundary; retry identical and stale commands in multiple tabs.
5. Compare exact before/after inventories, IDs, ownership, production and entitlements, then independently review recovery and evidence.

## Common mistakes

- Deleting/recreating animals or requiring the player to sell, demolish or harvest everything first.
- Applying a fixed six-cell ranch grant when 36 pen cells must move.
- Saving stage, fee and entity moves in separate transactions or announcing success before complete.
- Resetting unknown/corrupt saves, replaying rewards on reload or trusting a stale preview.

## Quality and verification

- Test both expansions with full inventory, pending products, active contracts, rare/locked items and active production.
- Test zero and 36 animal pen cells: home ownership remains, ranch grant equals max(6, occupiedPenCells), bounded by 36.
- Exercise double-click, stale quote, writer epoch, abort, quota, close/reload and backup recovery; require one valid before/after result.
- Run documentation negative tests for missing migration invariants, ownership rules and false VERIFIED evidence; they do not replace actual IndexedDB/gameplay tests.
- Separate specification, structural tool checks, actual runtime execution, inspected visuals and measured performance. State limitations without inventing evidence.

## Outputs

- A field-by-field conservation and ownership comparison tied to command/revision/build.
- Failure-injection traces and exact recovery outcomes, with untested boundaries explicit.
- Regression fixtures, corrected transaction code and independent review findings.
- Update the checkpoint and canonical documents, regenerate derived pages and run relevant validators. Do not upgrade task status without the required evidence.

## Project references

- [DATA_CONTRACTS](../../../docs/architecture/DATA_CONTRACTS.md)
- [COMMAND_SYSTEM](../../../docs/architecture/COMMAND_SYSTEM.md)
- [SAVE_SYSTEM](../../../docs/architecture/SAVE_SYSTEM.md)
- [MAP_MIGRATION](../../../docs/architecture/MAP_MIGRATION.md)
- [SHARED_ECONOMY](../../../docs/architecture/SHARED_ECONOMY.md)
- [V3_TEST_CASES](../../../docs/testing/V3_TEST_CASES.md)
- [Validation and evidence workflow](../../../tools/validation/README.md)

## Forward checks

| Routing | Example request | Expected method |
|---|---|---|
| USE | Split a Mixed Farm containing 36 pens and pending cheese output. | Dry-run capacity, preserve IDs/ownership and inject commit failures. |
| USE | A task is VERIFIED although migration evidence is missing. | Keep the gate unverified; run structural negative checks and inspect actual artifacts. |
| SKIP | Change a water glint color with no saved setting. | Use shader or art review unless persistence is affected. |

These are routing/authoring checks, not a claim that automatic discovery or a model benchmark ran. For critical workflows, follow these instructions on an isolated fixture and record the observed result.
