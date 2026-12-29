---
name: visual-quality-review
description: "Independently inspect actual screenshots and motion against approved references and visual acceptance. Skip changes with no visible result; missing required captures keep a visual review incomplete."
---

# visual-quality-review

## Purpose

Find visible defects from real evidence and prevent uninspected or self-referential visual approvals.

## When to use

Independently inspect actual screenshots and motion against approved references and visual acceptance. Skip changes with no visible result; missing required captures keep a visual review incomplete. Read only the task-relevant project contracts; do not duplicate the master plan inside the skill.

## Required inputs

- Current task ID, authorized scope, dependencies and exact defect or design decision.
- Current source contracts, implementation/caller diff and build/schema/content versions.
- Reproducible legal fixtures, approved references or actual artifacts as appropriate.
- Existing evidence, environment capabilities and clearly identified missing inputs.

## Professional method

- An inspected capture must be tied to build, viewport, DPR, map, camera, zoom, preset and fixture.
- Pixel density, silhouette, value separation and interaction hierarchy are evaluated at playing scale, not only enlarged crops.
- A static screenshot cannot prove animation, input latency or frame pacing.
- The reference establishes style; the current design determines layout, object count and functional requirements.

## Workflow

1. Read the original requirement, current visual target and affected UI/map/effect contract.
2. Open the actual evidence files and confirm build/scene metadata, rather than trusting a summary.
3. Inspect normal and overview scales, native pixel consistency, lighting, material separation, clipping, text and interactions.
4. Write findings with region, severity, reproduction, player impact and a concrete requested correction.
5. Inspect the corrected capture or motion again at the same setup, then report remaining limits honestly.

## Common mistakes

- Declaring visual PASS from build logs, filenames or image existence.
- Using a concept or generated reference as proof of runtime gameplay.
- Comparing different camera/lighting setups and attributing all differences to a code change.
- Signing as an independent reviewer without reading the final implementation/evidence.

## Quality and verification

- Require the affected desktop/mobile states and relevant Low/Ultra, night/rain and zoom cases.
- Check accessibility alternatives for color, sound and reduced motion.
- Reject verified status with missing or uninspected required captures; tool shape validation is not visual inspection.
- Separate specification, structural tool checks, actual runtime execution, inspected visuals and measured performance. State limitations without inventing evidence.

## Outputs

- An explicit observed pass/fail/incomplete result with reviewer and scope.
- Region-specific findings and before/after evidence tied to the reviewed build.
- A list of states, devices or motion/performance aspects not inspected.
- Update the checkpoint and canonical documents, regenerate derived pages and run relevant validators. Do not upgrade task status without the required evidence.

## Project references

- [VISUAL_QA](../../../docs/testing/VISUAL_QA.md)
- [VISUAL_TARGET](../../../docs/design/VISUAL_TARGET.md)
- [REVIEW_WORKFLOW](../../../docs/rules/REVIEW_WORKFLOW.md)
- [DEFINITION_OF_DONE](../../../docs/rules/DEFINITION_OF_DONE.md)
- [Validation and evidence workflow](../../../tools/validation/README.md)

## Forward checks

| Routing | Example request | Expected method |
|---|---|---|
| USE | Review the playable Family Farm vertical slice before mass asset production. | Open both approved references and real desktop/mobile captures. |
| USE | A task says VERIFIED but only links a build log. | Keep visual verification incomplete and request the required real artifacts. |
| SKIP | No screen changed in an exact-number codec fix. | Use functional tests; record a specific visual-not-applicable reason. |

These are routing/authoring checks, not a claim that automatic discovery or a model benchmark ran. For critical workflows, follow these instructions on an isolated fixture and record the observed result.
