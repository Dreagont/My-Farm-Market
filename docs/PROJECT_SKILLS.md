# Project-local skills for My Farm Market V3

The repository contains 12 focused skills under `.agents/skills/<name>/SKILL.md`. They describe professional methods and verification workflows; the game requirements remain in project documents and the canonical task graph.

## Discovery and compatibility

OpenAI's official [Build skills documentation](https://developers.openai.com/codex/skills), checked on 2026-12-29 and redirected to [ChatGPT Learn](https://learn.chatgpt.com/docs/build-skills), documents repository-local discovery from `.agents/skills` between the current directory and repository root. A skill directory requires `SKILL.md` with `name` and `description`; scripts/references/assets and `agents/openai.yaml` are optional. Local standalone discovery is described for Codex CLI/IDE and supported desktop environments; web availability must not be inferred from files merely existing.

This revision creates repository-local files only. It does not install personal skills, change user configuration or claim automatic discovery was tested in the current ChatGPT web session. In an environment without automatic discovery, read the appropriate `SKILL.md` manually. In supported Codex environments, explicit `$skill-name` invocation is available; if an update is absent, inspect the actual skill list and runtime guidance before claiming activation. Optional plugin packaging is not needed for this repository-scoped deliverable.

## Routing

| Skill | Use for | Minimum output |
|---|---|---|
| [game-art-director](../.agents/skills/game-art-director/SKILL.md) | Style, palette, hierarchy and map/tier identity | Reference-grounded decisions and inspected visual findings |
| [pixel-art-production](../.agents/skills/pixel-art-production/SKILL.md) | Tiles, sprites, frames, source/export/atlas metadata | Original editable assets, complete manifest and dimension checks |
| [pixijs-rendering](../.agents/skills/pixijs-rendering/SKILL.md) | Scenes, camera, bundles, switching and context recovery | Resource ownership, lifecycle/parity traces and measurements |
| [pixijs-shader-engineering](../.agents/skills/pixijs-shader-engineering/SKILL.md) | Lighting, shadows, water and post-processing | Verified backend/API contract, inspected effects and preset costs |
| [game-ui-designer](../.agents/skills/game-ui-designer/SKILL.md) | HUD, panels, navigation and responsive interactions | Command/query/state flows plus desktop resize and English copy evidence |
| [environment-design](../.agents/skills/environment-design/SKILL.md) | Map coordinates, footprints, routes and composition | Concrete layout, occupancy/access checks and ownership implications |
| [game-feel](../.agents/skills/game-feel/SKILL.md) | Feedback timing, animation, sound and reduced motion | Event/receipt-linked choreography, stacking and budgets |
| [visual-quality-review](../.agents/skills/visual-quality-review/SKILL.md) | Independent capture and motion review | Observed findings, corrections and explicit uninspected scope |
| [gameplay-design-review](../.agents/skills/gameplay-design-review/SKILL.md) | Mechanics, player choices, gates and shortcut detection | Causal contract review with counterfactual evidence |
| [economy-simulation](../.agents/skills/economy-simulation/SKILL.md) | Production, costs, ROI, progression and scaling | Reproducible model assumptions/results distinct from playtests |
| [performance-optimization](../.agents/skills/performance-optimization/SKILL.md) | Measured loading, rendering, memory and scheduling cost | Comparable traces, feature coverage and economic/visual parity |
| [save-and-migration-validation](../.agents/skills/save-and-migration-validation/SKILL.md) | Atomic save/expansion, identity, ownership and recovery | Field-by-field conservation and real failure-boundary evidence |

## Using the skills

1. Read `AGENTS.md`, task context and the relevant source contracts.
2. Select the method that matches the work; combine complementary skills when necessary, such as rendering plus migration review for map switching.
3. Read the full selected skill and provide its required inputs. A skill does not authorize unrelated actions or bypass task dependencies.
4. Follow its workflow, inspect actual artifacts and preserve uncertainty about missing evidence.
5. Record outputs and actual checks in the task/evidence ledger. Regenerate derived pages after source edits.

Every skill includes USE/SKIP forward examples. Structural checks verify metadata, substantive sections, links and examples. The workflow test suite additionally follows the save/migration and visual-review methods on isolated adverse fixtures. Those tests verify the tool-supported steps; they are not claims of automatic skill activation or runtime gameplay validation.
