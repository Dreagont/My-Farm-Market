# V3 document index

<!-- Sinh từ nguồn và tools/validation. Chỉnh dữ liệu rồi chạy node tools/validation/run.mjs sync. -->

Đọc [AGENTS](../AGENTS.md), [START_HERE](../START_HERE.md), [progress](progress.md), [decisions](decisions.md) và [known issues](KNOWN_ISSUES.md). Dùng CLI status/context thay vì chọn task theo số phase.

## Source ownership

- [v3-model.json](../tools/validation/v3-model.json) owns all task/phase contracts, dependencies, mappings, required fields and V3 invariants.
- Root GDD/Master Plan and hand-authored design guides own gameplay/design requirements. Their test tables retain original IDs.
- V3_TEST_CASES, VISUAL_QA and PERFORMANCE own new test tables; generated phase pages and consolidated matrix read them directly.
- progress.json owns runtime task status and evidence. The generator never marks an implementation done.

## Task routes

| Phase | Task source | Primary context |
|---|---|---|
| [P00](phases/P00/OVERVIEW.md) | [TASKS](phases/P00/TASKS.md) | [CONTEXT_MANAGEMENT](rules/CONTEXT_MANAGEMENT.md) · [SYSTEM_ARCHITECTURE](architecture/SYSTEM_ARCHITECTURE.md) · [MODULE_BOUNDARIES](architecture/MODULE_BOUNDARIES.md) · [TEST_STRATEGY](testing/TEST_STRATEGY.md) · [ASSET_PIPELINE](design/ASSET_PIPELINE.md) · [REVIEW_WORKFLOW](rules/REVIEW_WORKFLOW.md) |
| [P01](phases/P01/OVERVIEW.md) | [TASKS](phases/P01/TASKS.md) | [DATA_CONTRACTS](architecture/DATA_CONTRACTS.md) · [SIMULATION](architecture/SIMULATION.md) · [COMMAND_SYSTEM](architecture/COMMAND_SYSTEM.md) · [INVENTORY](gameplay/INVENTORY.md) · [SAVE_SYSTEM](architecture/SAVE_SYSTEM.md) · [FIXTURES](testing/FIXTURES.md) · [SCREEN_SPECIFICATIONS](design/SCREEN_SPECIFICATIONS.md) · [SHARED_ECONOMY](architecture/SHARED_ECONOMY.md) |
| [P15](phases/P15/OVERVIEW.md) | [TASKS](phases/P15/TASKS.md) | [VISUAL_TARGET](design/VISUAL_TARGET.md) · [PIXEL_ART_RULES](design/PIXEL_ART_RULES.md) · [ASSET_MANIFEST](design/ASSET_MANIFEST.md) · [ASSET_PIPELINE](design/ASSET_PIPELINE.md) · [RENDERING_ARCHITECTURE](design/RENDERING_ARCHITECTURE.md) · [LIGHTING](design/LIGHTING.md) · [WATER_SHADER](design/WATER_SHADER.md) · [UI_DESIGN_SYSTEM](design/UI_DESIGN_SYSTEM.md) · [MULTI_MAP_ARCHITECTURE](architecture/MULTI_MAP_ARCHITECTURE.md) |
| [P02](phases/P02/OVERVIEW.md) | [TASKS](phases/P02/TASKS.md) | [WORLD_DESIGN](design/WORLD_DESIGN.md) · [UI_DESIGN_SYSTEM](design/UI_DESIGN_SYSTEM.md) · [VFX](design/VFX.md) · [RENDERING_ARCHITECTURE](design/RENDERING_ARCHITECTURE.md) · [MULTI_MAP_ARCHITECTURE](architecture/MULTI_MAP_ARCHITECTURE.md) |
| [P03](phases/P03/OVERVIEW.md) | [TASKS](phases/P03/TASKS.md) | [CONTENT_CATALOG](economy/CONTENT_CATALOG.md) · [FARMING](gameplay/FARMING.md) · [SIMULATION](architecture/SIMULATION.md) · [INVENTORY](gameplay/INVENTORY.md) · [CUSTOMERS](gameplay/CUSTOMERS.md) · [RETAIL](gameplay/RETAIL.md) · [ONBOARDING](gameplay/ONBOARDING.md) · [ANIMATION](design/ANIMATION.md) · [SAVE_SYSTEM](architecture/SAVE_SYSTEM.md) · [SEED_CHESTS](gameplay/SEED_CHESTS.md) · [WEB_BALANCE_V3](economy/WEB_BALANCE_V3.md) · [WORLD_PROGRESSION](gameplay/WORLD_PROGRESSION.md) |
| [P16](phases/P16/OVERVIEW.md) | [TASKS](phases/P16/TASKS.md) | [SEED_CHESTS](gameplay/SEED_CHESTS.md) · [WORLD_DESIGN](design/WORLD_DESIGN.md) · [VISUAL_VERTICAL_SLICE](design/VISUAL_VERTICAL_SLICE.md) · [ANIMATION](design/ANIMATION.md) · [CUSTOMERS](gameplay/CUSTOMERS.md) · [ASSET_MANIFEST](design/ASSET_MANIFEST.md) · [PROCESSING](gameplay/PROCESSING.md) · [SCREEN_SPECIFICATIONS](design/SCREEN_SPECIFICATIONS.md) · [GAME_FEEL](design/GAME_FEEL.md) · [RENDERING_ARCHITECTURE](design/RENDERING_ARCHITECTURE.md) · [SAVE_SYSTEM](architecture/SAVE_SYSTEM.md) · [REVIEW_WORKFLOW](rules/REVIEW_WORKFLOW.md) |
| [P04](phases/P04/OVERVIEW.md) | [TASKS](phases/P04/TASKS.md) | [BUILDING](gameplay/BUILDING.md) · [SCREEN_SPECIFICATIONS](design/SCREEN_SPECIFICATIONS.md) · [WORLD_DESIGN](design/WORLD_DESIGN.md) · [RETAIL](gameplay/RETAIL.md) · [CONTENT_CATALOG](economy/CONTENT_CATALOG.md) · [INVENTORY](gameplay/INVENTORY.md) · [SAVE_SYSTEM](architecture/SAVE_SYSTEM.md) · [SEED_CHESTS](gameplay/SEED_CHESTS.md) · [WEB_BALANCE_V3](economy/WEB_BALANCE_V3.md) · [SUPERMARKET_DESIGN](gameplay/SUPERMARKET_DESIGN.md) |
| [P05](phases/P05/OVERVIEW.md) | [TASKS](phases/P05/TASKS.md) | [RETAIL](gameplay/RETAIL.md) · [SCREEN_SPECIFICATIONS](design/SCREEN_SPECIFICATIONS.md) · [MEGA_CROP](gameplay/MEGA_CROP.md) · [ANIMATION](design/ANIMATION.md) · [GAME_FEEL](design/GAME_FEEL.md) |
| [P06](phases/P06/OVERVIEW.md) | [TASKS](phases/P06/TASKS.md) | [LUCKY_HARVEST](gameplay/LUCKY_HARVEST.md) · [SIMULATION](architecture/SIMULATION.md) · [MUTATIONS](gameplay/MUTATIONS.md) · [COLLECTION](gameplay/COLLECTION.md) · [EVENTS](gameplay/EVENTS.md) · [GAME_FEEL](design/GAME_FEEL.md) · [ANIMATION](design/ANIMATION.md) · [SEED_CHESTS](gameplay/SEED_CHESTS.md) |
| [P07](phases/P07/OVERVIEW.md) | [TASKS](phases/P07/TASKS.md) | [CUSTOMERS](gameplay/CUSTOMERS.md) · [ANIMALS](gameplay/ANIMALS.md) · [PROCESSING](gameplay/PROCESSING.md) · [INVENTORY](gameplay/INVENTORY.md) · [AUTOMATION](gameplay/AUTOMATION.md) · [FARMING](gameplay/FARMING.md) · [COMMAND_SYSTEM](architecture/COMMAND_SYSTEM.md) · [SCREEN_SPECIFICATIONS](design/SCREEN_SPECIFICATIONS.md) · [ONBOARDING](gameplay/ONBOARDING.md) · [ECONOMY_FORMULAS](economy/ECONOMY_FORMULAS.md) · [SEED_CHESTS](gameplay/SEED_CHESTS.md) · [ANIMAL_FARM_DESIGN](gameplay/ANIMAL_FARM_DESIGN.md) |
| [P17](phases/P17/OVERVIEW.md) | [TASKS](phases/P17/TASKS.md) | [SEED_CHESTS](gameplay/SEED_CHESTS.md) · [WORLD_DESIGN](design/WORLD_DESIGN.md) · [BUSINESS_EXPANSION](gameplay/BUSINESS_EXPANSION.md) · [MAP_MIGRATION](architecture/MAP_MIGRATION.md) · [MULTI_MAP_ARCHITECTURE](architecture/MULTI_MAP_ARCHITECTURE.md) · [SUPERMARKET_DESIGN](gameplay/SUPERMARKET_DESIGN.md) · [SCREEN_SPECIFICATIONS](design/SCREEN_SPECIFICATIONS.md) · [V3_TEST_CASES](testing/V3_TEST_CASES.md) |
| [P08](phases/P08/OVERVIEW.md) | [TASKS](phases/P08/TASKS.md) | [EXPORT](gameplay/EXPORT.md) · [INVENTORY](gameplay/INVENTORY.md) · [RESEARCH](gameplay/RESEARCH.md) · [CUSTOMERS](gameplay/CUSTOMERS.md) · [EVENTS](gameplay/EVENTS.md) · [ONBOARDING](gameplay/ONBOARDING.md) · [FIRST_30_MINUTES](economy/FIRST_30_MINUTES.md) · [SEED_CHESTS](gameplay/SEED_CHESTS.md) · [WORLD_PROGRESSION](gameplay/WORLD_PROGRESSION.md) · [WEB_BALANCE_V3](economy/WEB_BALANCE_V3.md) |
| [P09](phases/P09/OVERVIEW.md) | [TASKS](phases/P09/TASKS.md) | [CONTENT_CATALOG](economy/CONTENT_CATALOG.md) · [RETAIL](gameplay/RETAIL.md) · [ECONOMY_FORMULAS](economy/ECONOMY_FORMULAS.md) · [PROGRESSION](gameplay/PROGRESSION.md) · [EXPORT](gameplay/EXPORT.md) · [RESEARCH](gameplay/RESEARCH.md) · [SCREEN_SPECIFICATIONS](design/SCREEN_SPECIFICATIONS.md) · [SEED_CHESTS](gameplay/SEED_CHESTS.md) · [WORLD_PROGRESSION](gameplay/WORLD_PROGRESSION.md) |
| [P18](phases/P18/OVERVIEW.md) | [TASKS](phases/P18/TASKS.md) | [SEED_CHESTS](gameplay/SEED_CHESTS.md) · [WORLD_DESIGN](design/WORLD_DESIGN.md) · [BUSINESS_EXPANSION](gameplay/BUSINESS_EXPANSION.md) · [MAP_MIGRATION](architecture/MAP_MIGRATION.md) · [ANIMAL_FARM_DESIGN](gameplay/ANIMAL_FARM_DESIGN.md) · [CROP_FARM_DESIGN](gameplay/CROP_FARM_DESIGN.md) · [SUPERMARKET_DESIGN](gameplay/SUPERMARKET_DESIGN.md) · [SHARED_ECONOMY](architecture/SHARED_ECONOMY.md) · [MULTI_MAP_ARCHITECTURE](architecture/MULTI_MAP_ARCHITECTURE.md) · [V3_TEST_CASES](testing/V3_TEST_CASES.md) |
| [P10](phases/P10/OVERVIEW.md) | [TASKS](phases/P10/TASKS.md) | [OFFLINE_SYSTEM](architecture/OFFLINE_SYSTEM.md) · [SIMULATION](architecture/SIMULATION.md) · [SAVE_SYSTEM](architecture/SAVE_SYSTEM.md) · [FIXTURES](testing/FIXTURES.md) · [AUTOMATION](gameplay/AUTOMATION.md) · [SCREEN_SPECIFICATIONS](design/SCREEN_SPECIFICATIONS.md) · [SEED_CHESTS](gameplay/SEED_CHESTS.md) |
| [P11](phases/P11/OVERVIEW.md) | [TASKS](phases/P11/TASKS.md) | [WORLD_DESIGN](design/WORLD_DESIGN.md) · [RETAIL](gameplay/RETAIL.md) · [CONTENT_CATALOG](economy/CONTENT_CATALOG.md) · [MUTATIONS](gameplay/MUTATIONS.md) · [PROCESSING](gameplay/PROCESSING.md) · [ANIMALS](gameplay/ANIMALS.md) · [AUTOMATION](gameplay/AUTOMATION.md) · [EXPORT](gameplay/EXPORT.md) · [PROGRESSION](gameplay/PROGRESSION.md) · [UI_DESIGN_SYSTEM](design/UI_DESIGN_SYSTEM.md) · [SCREEN_SPECIFICATIONS](design/SCREEN_SPECIFICATIONS.md) · [SAVE_SYSTEM](architecture/SAVE_SYSTEM.md) · [VFX](design/VFX.md) · [SEED_CHESTS](gameplay/SEED_CHESTS.md) · [CROP_FARM_DESIGN](gameplay/CROP_FARM_DESIGN.md) · [SUPERMARKET_DESIGN](gameplay/SUPERMARKET_DESIGN.md) · [ANIMAL_FARM_DESIGN](gameplay/ANIMAL_FARM_DESIGN.md) |
| [P12](phases/P12/OVERVIEW.md) | [TASKS](phases/P12/TASKS.md) | [EVENTS](gameplay/EVENTS.md) · [MUTATIONS](gameplay/MUTATIONS.md) · [EXPORT](gameplay/EXPORT.md) · [SAVE_SYSTEM](architecture/SAVE_SYSTEM.md) · [ONBOARDING](gameplay/ONBOARDING.md) · [SEED_CHESTS](gameplay/SEED_CHESTS.md) |
| [P19](phases/P19/OVERVIEW.md) | [TASKS](phases/P19/TASKS.md) | [GRAPHICS_PRESETS](design/GRAPHICS_PRESETS.md) · [LIGHTING](design/LIGHTING.md) · [SHADOWS](design/SHADOWS.md) · [WATER_SHADER](design/WATER_SHADER.md) · [VFX](design/VFX.md) · [POST_PROCESSING](design/POST_PROCESSING.md) · [MULTI_MAP_ARCHITECTURE](architecture/MULTI_MAP_ARCHITECTURE.md) · [ANIMATION](design/ANIMATION.md) · [PERFORMANCE](testing/PERFORMANCE.md) · [SUPERMARKET_DESIGN](gameplay/SUPERMARKET_DESIGN.md) · [PERFORMANCE_BUDGET](design/PERFORMANCE_BUDGET.md) · [VISUAL_QA](testing/VISUAL_QA.md) |
| [P13](phases/P13/OVERVIEW.md) | [TASKS](phases/P13/TASKS.md) | [ASSET_PIPELINE](design/ASSET_PIPELINE.md) · [ART_DIRECTION](design/ART_DIRECTION.md) · [ANIMATION](design/ANIMATION.md) · [SCREEN_SPECIFICATIONS](design/SCREEN_SPECIFICATIONS.md) · [VFX](design/VFX.md) · [AUDIO](design/AUDIO.md) · [UI_DESIGN_SYSTEM](design/UI_DESIGN_SYSTEM.md) · [VISUAL_QA](testing/VISUAL_QA.md) · [PERFORMANCE](testing/PERFORMANCE.md) · [SEED_CHESTS](gameplay/SEED_CHESTS.md) · [WORLD_DESIGN](design/WORLD_DESIGN.md) · [ASSET_MANIFEST](design/ASSET_MANIFEST.md) |
| [P14](phases/P14/OVERVIEW.md) | [TASKS](phases/P14/TASKS.md) | [QUALITY_STANDARDS](rules/QUALITY_STANDARDS.md) · [FIRST_30_MINUTES](economy/FIRST_30_MINUTES.md) · [BALANCE](economy/BALANCE.md) · [ECONOMY_FORMULAS](economy/ECONOMY_FORMULAS.md) · [VISUAL_QA](testing/VISUAL_QA.md) · [PERFORMANCE](testing/PERFORMANCE.md) · [SAVE_SYSTEM](architecture/SAVE_SYSTEM.md) · [TEST_STRATEGY](testing/TEST_STRATEGY.md) · [RELEASE_CHECKLIST](testing/RELEASE_CHECKLIST.md) · [SYSTEM_ARCHITECTURE](architecture/SYSTEM_ARCHITECTURE.md) · [DEFINITION_OF_DONE](rules/DEFINITION_OF_DONE.md) · [SEED_CHESTS](gameplay/SEED_CHESTS.md) · [WORLD_DESIGN](design/WORLD_DESIGN.md) |

## Documents

| Path | Role |
|---|---|
| [MASTER_EXECUTION_PROMPT.md](../MASTER_EXECUTION_PROMPT.md) | Hand-authored contract, evidence or operating guide |
| [MY_FARM_MARKET_GDD.md](../MY_FARM_MARKET_GDD.md) | Hand-authored contract, evidence or operating guide |
| [MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md](../MY_FARM_MARKET_WEB_2D_MASTER_PLAN.md) | Hand-authored contract, evidence or operating guide |
| [RESUME_PROMPT.md](../RESUME_PROMPT.md) | Hand-authored contract, evidence or operating guide |
| [START_HERE.md](../START_HERE.md) | Hand-authored contract, evidence or operating guide |
| [docs/DOCUMENT_INDEX.md](DOCUMENT_INDEX.md) | Hand-authored contract, evidence or operating guide |
| [docs/KNOWN_ISSUES.md](KNOWN_ISSUES.md) | Hand-authored contract, evidence or operating guide |
| [docs/PHASE_STATUS.md](PHASE_STATUS.md) | Generated; edit its source and sync |
| [docs/PROJECT_SKILLS.md](PROJECT_SKILLS.md) | Hand-authored contract, evidence or operating guide |
| [docs/REQUIREMENTS_TRACEABILITY.md](REQUIREMENTS_TRACEABILITY.md) | Generated; edit its source and sync |
| [docs/V2_TO_V3_MAPPING.md](V2_TO_V3_MAPPING.md) | Generated; edit its source and sync |
| [docs/V3_REVISION_REPORT.md](V3_REVISION_REPORT.md) | Hand-authored contract, evidence or operating guide |
| [docs/architecture/COMMAND_SYSTEM.md](architecture/COMMAND_SYSTEM.md) | Hand-authored contract, evidence or operating guide |
| [docs/architecture/DATA_CONTRACTS.md](architecture/DATA_CONTRACTS.md) | Hand-authored contract, evidence or operating guide |
| [docs/architecture/MAP_MIGRATION.md](architecture/MAP_MIGRATION.md) | Hand-authored contract, evidence or operating guide |
| [docs/architecture/MODULE_BOUNDARIES.md](architecture/MODULE_BOUNDARIES.md) | Hand-authored contract, evidence or operating guide |
| [docs/architecture/MULTI_MAP_ARCHITECTURE.md](architecture/MULTI_MAP_ARCHITECTURE.md) | Hand-authored contract, evidence or operating guide |
| [docs/architecture/OFFLINE_SYSTEM.md](architecture/OFFLINE_SYSTEM.md) | Hand-authored contract, evidence or operating guide |
| [docs/architecture/SAVE_SYSTEM.md](architecture/SAVE_SYSTEM.md) | Hand-authored contract, evidence or operating guide |
| [docs/architecture/SHARED_ECONOMY.md](architecture/SHARED_ECONOMY.md) | Hand-authored contract, evidence or operating guide |
| [docs/architecture/SIMULATION.md](architecture/SIMULATION.md) | Hand-authored contract, evidence or operating guide |
| [docs/architecture/SYSTEM_ARCHITECTURE.md](architecture/SYSTEM_ARCHITECTURE.md) | Hand-authored contract, evidence or operating guide |
| [docs/baseline.md](baseline.md) | Hand-authored contract, evidence or operating guide |
| [docs/decisions.md](decisions.md) | Hand-authored contract, evidence or operating guide |
| [docs/design/ANIMATION.md](design/ANIMATION.md) | Hand-authored contract, evidence or operating guide |
| [docs/design/ART_DIRECTION.md](design/ART_DIRECTION.md) | Hand-authored contract, evidence or operating guide |
| [docs/design/ASSET_MANIFEST.md](design/ASSET_MANIFEST.md) | Hand-authored contract, evidence or operating guide |
| [docs/design/ASSET_PIPELINE.md](design/ASSET_PIPELINE.md) | Hand-authored contract, evidence or operating guide |
| [docs/design/AUDIO.md](design/AUDIO.md) | Hand-authored contract, evidence or operating guide |
| [docs/design/GAME_FEEL.md](design/GAME_FEEL.md) | Hand-authored contract, evidence or operating guide |
| [docs/design/GRAPHICS_PRESETS.md](design/GRAPHICS_PRESETS.md) | Hand-authored contract, evidence or operating guide |
| [docs/design/LIGHTING.md](design/LIGHTING.md) | Hand-authored contract, evidence or operating guide |
| [docs/design/PERFORMANCE_BUDGET.md](design/PERFORMANCE_BUDGET.md) | Hand-authored contract, evidence or operating guide |
| [docs/design/PIXEL_ART_RULES.md](design/PIXEL_ART_RULES.md) | Hand-authored contract, evidence or operating guide |
| [docs/design/POST_PROCESSING.md](design/POST_PROCESSING.md) | Hand-authored contract, evidence or operating guide |
| [docs/design/REFERENCE_GENERATION_PROMPTS.md](design/REFERENCE_GENERATION_PROMPTS.md) | Hand-authored contract, evidence or operating guide |
| [docs/design/RENDERING_ARCHITECTURE.md](design/RENDERING_ARCHITECTURE.md) | Hand-authored contract, evidence or operating guide |
| [docs/design/SCREEN_SPECIFICATIONS.md](design/SCREEN_SPECIFICATIONS.md) | Hand-authored contract, evidence or operating guide |
| [docs/design/SHADOWS.md](design/SHADOWS.md) | Hand-authored contract, evidence or operating guide |
| [docs/design/UI_DESIGN_SYSTEM.md](design/UI_DESIGN_SYSTEM.md) | Hand-authored contract, evidence or operating guide |
| [docs/design/VFX.md](design/VFX.md) | Hand-authored contract, evidence or operating guide |
| [docs/design/VISUAL_TARGET.md](design/VISUAL_TARGET.md) | Hand-authored contract, evidence or operating guide |
| [docs/design/VISUAL_VERTICAL_SLICE.md](design/VISUAL_VERTICAL_SLICE.md) | Hand-authored contract, evidence or operating guide |
| [docs/design/WATER_SHADER.md](design/WATER_SHADER.md) | Hand-authored contract, evidence or operating guide |
| [docs/design/WORLD_DESIGN.md](design/WORLD_DESIGN.md) | Hand-authored contract, evidence or operating guide |
| [docs/economy/BALANCE.md](economy/BALANCE.md) | Hand-authored contract, evidence or operating guide |
| [docs/economy/CONTENT_CATALOG.md](economy/CONTENT_CATALOG.md) | Hand-authored contract, evidence or operating guide |
| [docs/economy/ECONOMY_FORMULAS.md](economy/ECONOMY_FORMULAS.md) | Hand-authored contract, evidence or operating guide |
| [docs/economy/ECONOMY_MODEL_REPORT.md](economy/ECONOMY_MODEL_REPORT.md) | Hand-authored contract, evidence or operating guide |
| [docs/economy/FIRST_30_MINUTES.md](economy/FIRST_30_MINUTES.md) | Hand-authored contract, evidence or operating guide |
| [docs/economy/WEB_BALANCE_V3.md](economy/WEB_BALANCE_V3.md) | Hand-authored contract, evidence or operating guide |
| [docs/evidence/OWNER_311.md](evidence/OWNER_311.md) | Hand-authored contract, evidence or operating guide |
| [docs/evidence/P00_GAMEPLAY.md](evidence/P00_GAMEPLAY.md) | Hand-authored contract, evidence or operating guide |
| [docs/evidence/P00_IMPLEMENTATION.md](evidence/P00_IMPLEMENTATION.md) | Hand-authored contract, evidence or operating guide |
| [docs/evidence/P00_QA.md](evidence/P00_QA.md) | Hand-authored contract, evidence or operating guide |
| [docs/evidence/P00_TOOLING_REVIEW.md](evidence/P00_TOOLING_REVIEW.md) | Hand-authored contract, evidence or operating guide |
| [docs/evidence/P00_VISUAL_REVIEW.md](evidence/P00_VISUAL_REVIEW.md) | Hand-authored contract, evidence or operating guide |
| [docs/evidence/P01_01_WIP.md](evidence/P01_01_WIP.md) | Hand-authored contract, evidence or operating guide |
| [docs/evidence/P01_FOUNDATION.md](evidence/P01_FOUNDATION.md) | Hand-authored contract, evidence or operating guide |
| [docs/evidence/P02_WORLD.md](evidence/P02_WORLD.md) | Hand-authored contract, evidence or operating guide |
| [docs/evidence/P03_LOOP.md](evidence/P03_LOOP.md) | Hand-authored contract, evidence or operating guide |
| [docs/evidence/P15_FOUNDATION.md](evidence/P15_FOUNDATION.md) | Hand-authored contract, evidence or operating guide |
| [docs/evidence/P16/ACCEPTED.md](evidence/P16/ACCEPTED.md) | Hand-authored contract, evidence or operating guide |
| [docs/evidence/P16/CUTOVER.md](evidence/P16/CUTOVER.md) | Hand-authored contract, evidence or operating guide |
| [docs/evidence/P16/LIVE.md](evidence/P16/LIVE.md) | Hand-authored contract, evidence or operating guide |
| [docs/evidence/P16/REVIEW.md](evidence/P16/REVIEW.md) | Hand-authored contract, evidence or operating guide |
| [docs/evidence/P16/REVISION.md](evidence/P16/REVISION.md) | Hand-authored contract, evidence or operating guide |
| [docs/evidence/P16/art.md](evidence/P16/art.md) | Hand-authored contract, evidence or operating guide |
| [docs/evidence/V3_REVISION_VALIDATION.md](evidence/V3_REVISION_VALIDATION.md) | Hand-authored contract, evidence or operating guide |
| [docs/evidence/p04/LIVE.md](evidence/p04/LIVE.md) | Hand-authored contract, evidence or operating guide |
| [docs/evidence/p04/REVIEW.md](evidence/p04/REVIEW.md) | Hand-authored contract, evidence or operating guide |
| [docs/evidence/p04/visual/art.md](evidence/p04/visual/art.md) | Hand-authored contract, evidence or operating guide |
| [docs/evidence/p05/LIVE.md](evidence/p05/LIVE.md) | Hand-authored contract, evidence or operating guide |
| [docs/evidence/p05/REVIEW.md](evidence/p05/REVIEW.md) | Hand-authored contract, evidence or operating guide |
| [docs/evidence/p06/LIVE.md](evidence/p06/LIVE.md) | Hand-authored contract, evidence or operating guide |
| [docs/evidence/p06/REVIEW.md](evidence/p06/REVIEW.md) | Hand-authored contract, evidence or operating guide |
| [docs/evidence/p07/LIVE.md](evidence/p07/LIVE.md) | Hand-authored contract, evidence or operating guide |
| [docs/evidence/p07/REVIEW.md](evidence/p07/REVIEW.md) | Hand-authored contract, evidence or operating guide |
| [docs/evidence/p07/art.md](evidence/p07/art.md) | Hand-authored contract, evidence or operating guide |
| [docs/evidence/p15/art.md](evidence/p15/art.md) | Hand-authored contract, evidence or operating guide |
| [docs/evidence/p17/REVIEW.md](evidence/p17/REVIEW.md) | Hand-authored contract, evidence or operating guide |
| [docs/gameplay/ANIMALS.md](gameplay/ANIMALS.md) | Hand-authored contract, evidence or operating guide |
| [docs/gameplay/ANIMAL_FARM_DESIGN.md](gameplay/ANIMAL_FARM_DESIGN.md) | Hand-authored contract, evidence or operating guide |
| [docs/gameplay/AUTOMATION.md](gameplay/AUTOMATION.md) | Hand-authored contract, evidence or operating guide |
| [docs/gameplay/BUILDING.md](gameplay/BUILDING.md) | Hand-authored contract, evidence or operating guide |
| [docs/gameplay/BUSINESS_EXPANSION.md](gameplay/BUSINESS_EXPANSION.md) | Hand-authored contract, evidence or operating guide |
| [docs/gameplay/COLLECTION.md](gameplay/COLLECTION.md) | Hand-authored contract, evidence or operating guide |
| [docs/gameplay/CORE_LOOP.md](gameplay/CORE_LOOP.md) | Hand-authored contract, evidence or operating guide |
| [docs/gameplay/CROP_FARM_DESIGN.md](gameplay/CROP_FARM_DESIGN.md) | Hand-authored contract, evidence or operating guide |
| [docs/gameplay/CUSTOMERS.md](gameplay/CUSTOMERS.md) | Hand-authored contract, evidence or operating guide |
| [docs/gameplay/EVENTS.md](gameplay/EVENTS.md) | Hand-authored contract, evidence or operating guide |
| [docs/gameplay/EXPORT.md](gameplay/EXPORT.md) | Hand-authored contract, evidence or operating guide |
| [docs/gameplay/FARMING.md](gameplay/FARMING.md) | Hand-authored contract, evidence or operating guide |
| [docs/gameplay/INVENTORY.md](gameplay/INVENTORY.md) | Hand-authored contract, evidence or operating guide |
| [docs/gameplay/LUCKY_HARVEST.md](gameplay/LUCKY_HARVEST.md) | Hand-authored contract, evidence or operating guide |
| [docs/gameplay/MEGA_CROP.md](gameplay/MEGA_CROP.md) | Hand-authored contract, evidence or operating guide |
| [docs/gameplay/MUTATIONS.md](gameplay/MUTATIONS.md) | Hand-authored contract, evidence or operating guide |
| [docs/gameplay/ONBOARDING.md](gameplay/ONBOARDING.md) | Hand-authored contract, evidence or operating guide |
| [docs/gameplay/PROCESSING.md](gameplay/PROCESSING.md) | Hand-authored contract, evidence or operating guide |
| [docs/gameplay/PROGRESSION.md](gameplay/PROGRESSION.md) | Hand-authored contract, evidence or operating guide |
| [docs/gameplay/RESEARCH.md](gameplay/RESEARCH.md) | Hand-authored contract, evidence or operating guide |
| [docs/gameplay/RETAIL.md](gameplay/RETAIL.md) | Hand-authored contract, evidence or operating guide |
| [docs/gameplay/SEED_CHESTS.md](gameplay/SEED_CHESTS.md) | Hand-authored contract, evidence or operating guide |
| [docs/gameplay/SUPERMARKET_DESIGN.md](gameplay/SUPERMARKET_DESIGN.md) | Hand-authored contract, evidence or operating guide |
| [docs/gameplay/WORLD_PROGRESSION.md](gameplay/WORLD_PROGRESSION.md) | Hand-authored contract, evidence or operating guide |
| [docs/phases/P00/ACCEPTANCE.md](phases/P00/ACCEPTANCE.md) | Generated; edit its source and sync |
| [docs/phases/P00/OVERVIEW.md](phases/P00/OVERVIEW.md) | Generated; edit its source and sync |
| [docs/phases/P00/REVIEW_CHECKLIST.md](phases/P00/REVIEW_CHECKLIST.md) | Generated; edit its source and sync |
| [docs/phases/P00/TASKS.md](phases/P00/TASKS.md) | Generated; edit its source and sync |
| [docs/phases/P00/TEST_PLAN.md](phases/P00/TEST_PLAN.md) | Generated; edit its source and sync |
| [docs/phases/P01/ACCEPTANCE.md](phases/P01/ACCEPTANCE.md) | Generated; edit its source and sync |
| [docs/phases/P01/OVERVIEW.md](phases/P01/OVERVIEW.md) | Generated; edit its source and sync |
| [docs/phases/P01/REVIEW_CHECKLIST.md](phases/P01/REVIEW_CHECKLIST.md) | Generated; edit its source and sync |
| [docs/phases/P01/TASKS.md](phases/P01/TASKS.md) | Generated; edit its source and sync |
| [docs/phases/P01/TEST_PLAN.md](phases/P01/TEST_PLAN.md) | Generated; edit its source and sync |
| [docs/phases/P02/ACCEPTANCE.md](phases/P02/ACCEPTANCE.md) | Generated; edit its source and sync |
| [docs/phases/P02/OVERVIEW.md](phases/P02/OVERVIEW.md) | Generated; edit its source and sync |
| [docs/phases/P02/REVIEW_CHECKLIST.md](phases/P02/REVIEW_CHECKLIST.md) | Generated; edit its source and sync |
| [docs/phases/P02/TASKS.md](phases/P02/TASKS.md) | Generated; edit its source and sync |
| [docs/phases/P02/TEST_PLAN.md](phases/P02/TEST_PLAN.md) | Generated; edit its source and sync |
| [docs/phases/P03/ACCEPTANCE.md](phases/P03/ACCEPTANCE.md) | Generated; edit its source and sync |
| [docs/phases/P03/OVERVIEW.md](phases/P03/OVERVIEW.md) | Generated; edit its source and sync |
| [docs/phases/P03/REVIEW_CHECKLIST.md](phases/P03/REVIEW_CHECKLIST.md) | Generated; edit its source and sync |
| [docs/phases/P03/TASKS.md](phases/P03/TASKS.md) | Generated; edit its source and sync |
| [docs/phases/P03/TEST_PLAN.md](phases/P03/TEST_PLAN.md) | Generated; edit its source and sync |
| [docs/phases/P04/ACCEPTANCE.md](phases/P04/ACCEPTANCE.md) | Generated; edit its source and sync |
| [docs/phases/P04/OVERVIEW.md](phases/P04/OVERVIEW.md) | Generated; edit its source and sync |
| [docs/phases/P04/REVIEW_CHECKLIST.md](phases/P04/REVIEW_CHECKLIST.md) | Generated; edit its source and sync |
| [docs/phases/P04/TASKS.md](phases/P04/TASKS.md) | Generated; edit its source and sync |
| [docs/phases/P04/TEST_PLAN.md](phases/P04/TEST_PLAN.md) | Generated; edit its source and sync |
| [docs/phases/P05/ACCEPTANCE.md](phases/P05/ACCEPTANCE.md) | Generated; edit its source and sync |
| [docs/phases/P05/OVERVIEW.md](phases/P05/OVERVIEW.md) | Generated; edit its source and sync |
| [docs/phases/P05/REVIEW_CHECKLIST.md](phases/P05/REVIEW_CHECKLIST.md) | Generated; edit its source and sync |
| [docs/phases/P05/TASKS.md](phases/P05/TASKS.md) | Generated; edit its source and sync |
| [docs/phases/P05/TEST_PLAN.md](phases/P05/TEST_PLAN.md) | Generated; edit its source and sync |
| [docs/phases/P06/ACCEPTANCE.md](phases/P06/ACCEPTANCE.md) | Generated; edit its source and sync |
| [docs/phases/P06/OVERVIEW.md](phases/P06/OVERVIEW.md) | Generated; edit its source and sync |
| [docs/phases/P06/REVIEW_CHECKLIST.md](phases/P06/REVIEW_CHECKLIST.md) | Generated; edit its source and sync |
| [docs/phases/P06/TASKS.md](phases/P06/TASKS.md) | Generated; edit its source and sync |
| [docs/phases/P06/TEST_PLAN.md](phases/P06/TEST_PLAN.md) | Generated; edit its source and sync |
| [docs/phases/P07/ACCEPTANCE.md](phases/P07/ACCEPTANCE.md) | Generated; edit its source and sync |
| [docs/phases/P07/OVERVIEW.md](phases/P07/OVERVIEW.md) | Generated; edit its source and sync |
| [docs/phases/P07/REVIEW_CHECKLIST.md](phases/P07/REVIEW_CHECKLIST.md) | Generated; edit its source and sync |
| [docs/phases/P07/TASKS.md](phases/P07/TASKS.md) | Generated; edit its source and sync |
| [docs/phases/P07/TEST_PLAN.md](phases/P07/TEST_PLAN.md) | Generated; edit its source and sync |
| [docs/phases/P08/ACCEPTANCE.md](phases/P08/ACCEPTANCE.md) | Generated; edit its source and sync |
| [docs/phases/P08/OVERVIEW.md](phases/P08/OVERVIEW.md) | Generated; edit its source and sync |
| [docs/phases/P08/REVIEW_CHECKLIST.md](phases/P08/REVIEW_CHECKLIST.md) | Generated; edit its source and sync |
| [docs/phases/P08/TASKS.md](phases/P08/TASKS.md) | Generated; edit its source and sync |
| [docs/phases/P08/TEST_PLAN.md](phases/P08/TEST_PLAN.md) | Generated; edit its source and sync |
| [docs/phases/P09/ACCEPTANCE.md](phases/P09/ACCEPTANCE.md) | Generated; edit its source and sync |
| [docs/phases/P09/OVERVIEW.md](phases/P09/OVERVIEW.md) | Generated; edit its source and sync |
| [docs/phases/P09/REVIEW_CHECKLIST.md](phases/P09/REVIEW_CHECKLIST.md) | Generated; edit its source and sync |
| [docs/phases/P09/TASKS.md](phases/P09/TASKS.md) | Generated; edit its source and sync |
| [docs/phases/P09/TEST_PLAN.md](phases/P09/TEST_PLAN.md) | Generated; edit its source and sync |
| [docs/phases/P10/ACCEPTANCE.md](phases/P10/ACCEPTANCE.md) | Generated; edit its source and sync |
| [docs/phases/P10/OVERVIEW.md](phases/P10/OVERVIEW.md) | Generated; edit its source and sync |
| [docs/phases/P10/REVIEW_CHECKLIST.md](phases/P10/REVIEW_CHECKLIST.md) | Generated; edit its source and sync |
| [docs/phases/P10/TASKS.md](phases/P10/TASKS.md) | Generated; edit its source and sync |
| [docs/phases/P10/TEST_PLAN.md](phases/P10/TEST_PLAN.md) | Generated; edit its source and sync |
| [docs/phases/P11/ACCEPTANCE.md](phases/P11/ACCEPTANCE.md) | Generated; edit its source and sync |
| [docs/phases/P11/OVERVIEW.md](phases/P11/OVERVIEW.md) | Generated; edit its source and sync |
| [docs/phases/P11/REVIEW_CHECKLIST.md](phases/P11/REVIEW_CHECKLIST.md) | Generated; edit its source and sync |
| [docs/phases/P11/TASKS.md](phases/P11/TASKS.md) | Generated; edit its source and sync |
| [docs/phases/P11/TEST_PLAN.md](phases/P11/TEST_PLAN.md) | Generated; edit its source and sync |
| [docs/phases/P12/ACCEPTANCE.md](phases/P12/ACCEPTANCE.md) | Generated; edit its source and sync |
| [docs/phases/P12/OVERVIEW.md](phases/P12/OVERVIEW.md) | Generated; edit its source and sync |
| [docs/phases/P12/REVIEW_CHECKLIST.md](phases/P12/REVIEW_CHECKLIST.md) | Generated; edit its source and sync |
| [docs/phases/P12/TASKS.md](phases/P12/TASKS.md) | Generated; edit its source and sync |
| [docs/phases/P12/TEST_PLAN.md](phases/P12/TEST_PLAN.md) | Generated; edit its source and sync |
| [docs/phases/P13/ACCEPTANCE.md](phases/P13/ACCEPTANCE.md) | Generated; edit its source and sync |
| [docs/phases/P13/OVERVIEW.md](phases/P13/OVERVIEW.md) | Generated; edit its source and sync |
| [docs/phases/P13/REVIEW_CHECKLIST.md](phases/P13/REVIEW_CHECKLIST.md) | Generated; edit its source and sync |
| [docs/phases/P13/TASKS.md](phases/P13/TASKS.md) | Generated; edit its source and sync |
| [docs/phases/P13/TEST_PLAN.md](phases/P13/TEST_PLAN.md) | Generated; edit its source and sync |
| [docs/phases/P14/ACCEPTANCE.md](phases/P14/ACCEPTANCE.md) | Generated; edit its source and sync |
| [docs/phases/P14/OVERVIEW.md](phases/P14/OVERVIEW.md) | Generated; edit its source and sync |
| [docs/phases/P14/REVIEW_CHECKLIST.md](phases/P14/REVIEW_CHECKLIST.md) | Generated; edit its source and sync |
| [docs/phases/P14/TASKS.md](phases/P14/TASKS.md) | Generated; edit its source and sync |
| [docs/phases/P14/TEST_PLAN.md](phases/P14/TEST_PLAN.md) | Generated; edit its source and sync |
| [docs/phases/P15/ACCEPTANCE.md](phases/P15/ACCEPTANCE.md) | Generated; edit its source and sync |
| [docs/phases/P15/OVERVIEW.md](phases/P15/OVERVIEW.md) | Generated; edit its source and sync |
| [docs/phases/P15/REVIEW_CHECKLIST.md](phases/P15/REVIEW_CHECKLIST.md) | Generated; edit its source and sync |
| [docs/phases/P15/TASKS.md](phases/P15/TASKS.md) | Generated; edit its source and sync |
| [docs/phases/P15/TEST_PLAN.md](phases/P15/TEST_PLAN.md) | Generated; edit its source and sync |
| [docs/phases/P16/ACCEPTANCE.md](phases/P16/ACCEPTANCE.md) | Generated; edit its source and sync |
| [docs/phases/P16/OVERVIEW.md](phases/P16/OVERVIEW.md) | Generated; edit its source and sync |
| [docs/phases/P16/REVIEW_CHECKLIST.md](phases/P16/REVIEW_CHECKLIST.md) | Generated; edit its source and sync |
| [docs/phases/P16/TASKS.md](phases/P16/TASKS.md) | Generated; edit its source and sync |
| [docs/phases/P16/TEST_PLAN.md](phases/P16/TEST_PLAN.md) | Generated; edit its source and sync |
| [docs/phases/P17/ACCEPTANCE.md](phases/P17/ACCEPTANCE.md) | Generated; edit its source and sync |
| [docs/phases/P17/OVERVIEW.md](phases/P17/OVERVIEW.md) | Generated; edit its source and sync |
| [docs/phases/P17/REVIEW_CHECKLIST.md](phases/P17/REVIEW_CHECKLIST.md) | Generated; edit its source and sync |
| [docs/phases/P17/TASKS.md](phases/P17/TASKS.md) | Generated; edit its source and sync |
| [docs/phases/P17/TEST_PLAN.md](phases/P17/TEST_PLAN.md) | Generated; edit its source and sync |
| [docs/phases/P18/ACCEPTANCE.md](phases/P18/ACCEPTANCE.md) | Generated; edit its source and sync |
| [docs/phases/P18/OVERVIEW.md](phases/P18/OVERVIEW.md) | Generated; edit its source and sync |
| [docs/phases/P18/REVIEW_CHECKLIST.md](phases/P18/REVIEW_CHECKLIST.md) | Generated; edit its source and sync |
| [docs/phases/P18/TASKS.md](phases/P18/TASKS.md) | Generated; edit its source and sync |
| [docs/phases/P18/TEST_PLAN.md](phases/P18/TEST_PLAN.md) | Generated; edit its source and sync |
| [docs/phases/P19/ACCEPTANCE.md](phases/P19/ACCEPTANCE.md) | Generated; edit its source and sync |
| [docs/phases/P19/OVERVIEW.md](phases/P19/OVERVIEW.md) | Generated; edit its source and sync |
| [docs/phases/P19/REVIEW_CHECKLIST.md](phases/P19/REVIEW_CHECKLIST.md) | Generated; edit its source and sync |
| [docs/phases/P19/TASKS.md](phases/P19/TASKS.md) | Generated; edit its source and sync |
| [docs/phases/P19/TEST_PLAN.md](phases/P19/TEST_PLAN.md) | Generated; edit its source and sync |
| [docs/phases/PHASE_INDEX.md](phases/PHASE_INDEX.md) | Generated; edit its source and sync |
| [docs/progress.md](progress.md) | Generated; edit its source and sync |
| [docs/release.md](release.md) | Hand-authored contract, evidence or operating guide |
| [docs/rules/AUTONOMOUS_EXECUTION.md](rules/AUTONOMOUS_EXECUTION.md) | Hand-authored contract, evidence or operating guide |
| [docs/rules/CONTEXT_MANAGEMENT.md](rules/CONTEXT_MANAGEMENT.md) | Hand-authored contract, evidence or operating guide |
| [docs/rules/DEFINITION_OF_DONE.md](rules/DEFINITION_OF_DONE.md) | Hand-authored contract, evidence or operating guide |
| [docs/rules/DESIGN_INTENT.md](rules/DESIGN_INTENT.md) | Hand-authored contract, evidence or operating guide |
| [docs/rules/HARD_CONSTRAINTS.md](rules/HARD_CONSTRAINTS.md) | Hand-authored contract, evidence or operating guide |
| [docs/rules/NO_SHORTCUTS.md](rules/NO_SHORTCUTS.md) | Hand-authored contract, evidence or operating guide |
| [docs/rules/QUALITY_STANDARDS.md](rules/QUALITY_STANDARDS.md) | Hand-authored contract, evidence or operating guide |
| [docs/rules/REVIEW_WORKFLOW.md](rules/REVIEW_WORKFLOW.md) | Hand-authored contract, evidence or operating guide |
| [docs/testing/E2E_TESTS.md](testing/E2E_TESTS.md) | Hand-authored contract, evidence or operating guide |
| [docs/testing/FIXTURES.md](testing/FIXTURES.md) | Hand-authored contract, evidence or operating guide |
| [docs/testing/GAMEPLAY_QA.md](testing/GAMEPLAY_QA.md) | Hand-authored contract, evidence or operating guide |
| [docs/testing/INTEGRATION_TESTS.md](testing/INTEGRATION_TESTS.md) | Hand-authored contract, evidence or operating guide |
| [docs/testing/PERFORMANCE.md](testing/PERFORMANCE.md) | Hand-authored contract, evidence or operating guide |
| [docs/testing/REGRESSION_TESTS.md](testing/REGRESSION_TESTS.md) | Hand-authored contract, evidence or operating guide |
| [docs/testing/RELEASE_CHECKLIST.md](testing/RELEASE_CHECKLIST.md) | Hand-authored contract, evidence or operating guide |
| [docs/testing/TEST_STRATEGY.md](testing/TEST_STRATEGY.md) | Hand-authored contract, evidence or operating guide |
| [docs/testing/UNIT_TESTS.md](testing/UNIT_TESTS.md) | Hand-authored contract, evidence or operating guide |
| [docs/testing/V3_TEST_CASES.md](testing/V3_TEST_CASES.md) | Hand-authored contract, evidence or operating guide |
| [docs/testing/V3_TEST_MATRIX.md](testing/V3_TEST_MATRIX.md) | Generated; edit its source and sync |
| [docs/testing/VALIDATOR_TESTS.md](testing/VALIDATOR_TESTS.md) | Hand-authored contract, evidence or operating guide |
| [docs/testing/VISUAL_QA.md](testing/VISUAL_QA.md) | Hand-authored contract, evidence or operating guide |
| [tools/validation/README.md](../tools/validation/README.md) | Hand-authored contract, evidence or operating guide |

## References and skills

[Approved art](../references/approved/ART_STYLE_MASTER.png) · [Endgame style](../references/approved/FARM_ENDGAME_REFERENCE.png) · [Project skills](PROJECT_SKILLS.md) · [Start prompt](../MASTER_EXECUTION_PROMPT.md) · [Resume prompt](../RESUME_PROMPT.md)
