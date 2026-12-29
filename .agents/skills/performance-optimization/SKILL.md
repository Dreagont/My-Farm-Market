---
name: performance-optimization
description: "Profile and optimize map rendering, resource lifetime, loading, simulation scheduling and responsiveness. Skip unmeasured claims or changes that alter gameplay to improve FPS."
---

# performance-optimization

## Purpose

Improve measured cost while preserving exact simulation and every required feature in the tested preset.

## When to use

Profile and optimize map rendering, resource lifetime, loading, simulation scheduling and responsiveness. Skip unmeasured claims or changes that alter gameplay to improve FPS. Read only the task-relevant project contracts; do not duplicate the master plan inside the skill.

## Required inputs

- Current task ID, authorized scope, dependencies and exact defect or design decision.
- Current source contracts, implementation/caller diff and build/schema/content versions.
- Reproducible legal fixtures, approved references or actual artifacts as appropriate.
- Existing evidence, environment capabilities and clearly identified missing inputs.

## Professional method

- Frame time is composed of simulation, rendering, UI, scheduling and garbage collection; average FPS can hide bad tails.
- GPU memory, JavaScript heap, listeners, DOM, workers and pooled actors require separate lifetime checks.
- A cache plateau differs from a leak; repeated identical workloads and a return to a light scene reveal the difference.
- Offline work scales with events and proven aggregation, never with an arbitrary day cap or loss of RNG correctness.

## Workflow

1. Read the budget/preset contract and choose the exact heavy fixture, device, viewport and duration.
2. Measure a baseline with required effects and content present; record per-layer costs where available.
3. Locate the bottleneck before changing batching, pooling, culling, chunking, virtualization or update frequency.
4. Repeat the same workload after optimization, including100 map switches, resource unload and context recovery.
5. Compare authoritative state and inspected visual output to the baseline, then document residual risks and untested hardware.

## Common mistakes

- Removing shadows, water, actors or required features without changing the declared preset contract.
- Changing economic rates, rare odds or offline duration to reduce load.
- Benchmarking a light farm and reporting an endgame target as achieved.
- Checking only total heap while leaking textures or listeners.

## Quality and verification

- Measure desktop/mobile p95 targets only on identified actual environments; distinguish emulation from devices.
- Run maximum global production with one active map, then maximum retail, animals, automation and effects.
- Check long sessions,100→200 switches, cache stabilization, unload and context recovery; preserve parity.
- Separate specification, structural tool checks, actual runtime execution, inspected visuals and measured performance. State limitations without inventing evidence.

## Outputs

- Before/after traces with matching setup, feature coverage and exact measured values.
- An explanation of the bottleneck and the lifetime/scheduling change.
- Visual/economic parity evidence, remaining targets and untested devices.
- Update the checkpoint and canonical documents, regenerate derived pages and run relevant validators. Do not upgrade task status without the required evidence.

## Project references

- [PERFORMANCE_BUDGET](../../../docs/design/PERFORMANCE_BUDGET.md)
- [GRAPHICS_PRESETS](../../../docs/design/GRAPHICS_PRESETS.md)
- [PERFORMANCE](../../../docs/testing/PERFORMANCE.md)
- [MULTI_MAP_ARCHITECTURE](../../../docs/architecture/MULTI_MAP_ARCHITECTURE.md)
- [OFFLINE_SYSTEM](../../../docs/architecture/OFFLINE_SYSTEM.md)
- [Validation and evidence workflow](../../../tools/validation/README.md)

## Forward checks

| Routing | Example request | Expected method |
|---|---|---|
| USE | GPU memory rises after every farm-to-market switch. | Track shared leases, render textures and repeated-workload plateaus. |
| USE | Offline processing freezes the UI after a long absence. | Profile event chunks and exact aggregation without capping days. |
| SKIP | Guess whether a future laptop will reach 60 FPS. | No benchmark exists; provide targets and a measurement plan only. |

These are routing/authoring checks, not a claim that automatic discovery or a model benchmark ran. For critical workflows, follow these instructions on an isolated fixture and record the observed result.
