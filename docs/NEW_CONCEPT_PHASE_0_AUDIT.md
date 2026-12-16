# New Concept Phase 0 — Repository Audit

Audited 2026-12-14 against `prompt_assets/new concept/farms new.md`. Source audit only; no gameplay code changed and no completion claim based on compilation alone.

## Executive decision

Current project should be evolved, not rebuilt. Reuse persistent canvas, rigged farmer, controller, camera, farming domain, Zustand store, strict save validation, fullscreen HUD, and accessibility fallback. Replace flat portfolio-led world layout incrementally with one connected farming island. Vegetable Garden remains only production-level region.

Phase 1 must not begin before save migration tests exist. Current parser couples valid saves to exact plot count, order, IDs, coordinates, and zones.

## Active runtime

```text
(world)/layout.tsx
└── WorldShell
    ├── GameCanvas
    │   ├── UnifiedIsland
    │   │   ├── PortfolioIsland
    │   │   └── FarmPlot[]
    │   ├── FarmAvatar
    │   │   └── FarmerModel
    │   └── Camera
    └── HomeExperience or Game
```

`PortfolioCanvas`, `Avatar`, and default `Island` are not active renderers. `Island.tsx` remains partly active because `UnifiedIsland` imports `FarmPlot` from it.

## Reusable foundation

- Next.js 16, React 19, Three.js/R3F/Drei, Zustand, Zod.
- One persistent WebGL canvas between Home and Explore.
- Fullscreen shell, pause state, keyboard/touch controls, reduced motion, focus handling, WebGL fallback.
- Licensed rigged farmer normalized to 1.75 units.
- Idle, Walk, Run, and generic action clips.
- Camera-relative movement, sprint, acceleration, smooth rotation, collision substeps.
- Perspective orbit camera with horizontal orbit, vertical clamp, zoom, and smooth follow.
- Pure collision and proximity helpers.
- Buy, plant, water, timestamp growth, harvest, sell, inventory, coins, XP, quests, achievements, zone unlocks, and building upgrades.
- Strict save parsing that preserves malformed source data rather than overwriting it.

## Main gaps

### Connected world

Current terrain is a flat scaled cylinder about 64.8 units across. It has portfolio destinations and a central farm slice, not five farming regions. Missing:

- Region data and bounds.
- Recognizable coastline and elevation.
- Vegetable Garden, Fruit Orchard, Animal Ranch, Forest/Fishing, Village/Harbor geography.
- Road, bridge, gate, and trail connection entities.
- Visible locked-region landmarks.
- Water collision and terrain-aware player height.
- Detail strategy for distant locked regions.

### Stage 1 environment

Current Stage 1 has four beds, fence, gate, greenhouse, scarecrow, flowers, barrel, and crate. Missing production-quality farmhouse composition, storage shed, water well, market stall, expansion land, natural paths, dense intentional vegetation, and crop-grid scale matching expectation images.

### Physical farming

Farming remains panel-authoritative. `E` selects a plot, then HTML buttons mutate state. Missing:

- Prepared/tilled soil state.
- Hoe and watering-can tools.
- Working position and face-plot alignment.
- Movement lock during action.
- Separate dig, plant, water, and harvest animations.
- Tool attachment and water feedback.
- Proximity requirement at action commit.
- Physical market-stall selling.

### Character and camera

Character locomotion is reusable, but generic `Attack` drives every farming action. Camera lacks terrain/building collision, terrain-aware target height, persisted sensitivity/inversion/distance, and explicit farming mode.

### Crop conflict

Source crops: Carrot, Wheat, Tomato, Corn, Pumpkin.

New brief: Carrot, Tomato, Corn, Strawberry, Pumpkin.

Recommended policy: add Strawberry and preserve Wheat. Never map Wheat inventory or planted crops to Strawberry. Existing saves may contain Wheat.

## Save migration requirement

Current key is `farm-island:v1`; envelope version is 1. Current validation requires exact plot layout. Moving plots or changing zones without migration makes valid saves fail.

Required sequence:

1. Freeze valid v1 fixtures, including every crop and unlocked-zone combination.
2. Keep raw v1 data untouched until parse and migration both succeed.
3. Migrate plots by stable ID, not old coordinates.
4. Preserve crops, timestamps, water state, coins, seeds, harvest, XP, quests, achievements, zones, and upgrades.
5. Add defaults for prepared soil, harvest statistics, objectives, construction, connections, and region access.
6. Add Strawberry with zero inventory; retain Wheat values.
7. Validate full migrated state before any write.
8. Keep original bytes if parsing, migration, validation, or writing fails.
9. Test migration idempotency and duplicate-reward prevention.
10. Do not repurpose or clear `farm-island:v1`.

## Performance risks

- Repeated `Box` calls create many geometries/materials.
- Crop meshes are not instanced.
- React clock updates every 500 ms.
- Shadow map is frozen after initial creation, risking stale moving shadows.
- No distant-region detail policy or LOD strategy.
- Generic action timeout is created inside `useFrame` and not cleaned up.
- No physical-device performance evidence.

Phase implementation should measure draw calls, triangles, resources, loading bytes, and frame pacing before adding optimization dependencies.

## Planned implementation stages

### Phase 1 — World foundation

- Add typed five-region configuration and bounds.
- Add road/bridge/gate connection entities.
- Establish coastline, elevation bands, landmarks, and locked silhouettes.
- Keep only Vegetable Garden high detail.
- Derive navigation from shared world data.

Gate: one scene, five recognizable regions, Stage 2–5 blocked, coastline contains player, and legacy saves migrate safely.

### Phase 2 — Player readiness

- Keep current licensed farmer.
- Add tool attachment points and distinct farming action support.
- Add terrain-aware grounding and action cancellation.

Gate: stable locomotion, correct scale, distinct actions, no action overlap or timer leak.

### Phase 3 — Vegetable Garden

- Build farmhouse, grid field, storage shed, well, market, expansion land, paths, fences, and vegetation.
- Extract active `FarmPlot` from legacy `Island.tsx`.
- Add Strawberry while preserving Wheat.

Gate: intentional composition, consistent plot spacing, clear paths, correct proportions, no collision traps or empty playable zones.

### Phase 4 — Physical farming

- Add soil preparation, tools, proximity sequence, working position, facing, action lock, growth-stage visuals, harvest feedback, inventory update, and market selling.

Gate: no remote farming through arbitrary list selection; every reward commits once; keyboard and touch remain equivalent.

### Phase 5 — Progression foundation

- Add configurable crop objectives, harvest statistics, construction resources, gate/bridge state, and region access state.
- Persist unlock state and update world without reload.

Gate: progression data is source of truth; objective and construction requirements survive reload; later-region gameplay remains absent.

### Phase 6 — QA and performance

- Verify movement, camera collision, terrain grounding, farming, crop growth, save migration, unlocks, fullscreen UI, accessibility, and real-device performance.

## Expected core files

- `src/game/farming.ts`
- `src/game/navigation.ts`
- `src/game/farm-layout.ts`
- `src/store/game.ts`
- `src/components/WorldShell.tsx`
- `src/components/Game.tsx`
- `src/components/world/GameCanvas.tsx`
- `src/components/world/UnifiedIsland.tsx`
- `src/components/world/FarmAvatar.tsx`
- `src/components/world/FarmerModel.tsx`
- `src/components/world/Camera.tsx`
- `src/components/world/Island.tsx`
- `src/app/globals.css`
- farming, navigation, character, migration, and browser tests

Create new modules only when used: region data, connection data, connected terrain, Vegetable Garden renderer, crop visuals, and physical interaction controller.

## Blockers and decisions

1. Adopt recommended crop policy: add Strawberry, preserve Wheat.
2. Approve explicit v1 migration before coordinate/schema changes.
3. Decide how portfolio landmarks remain naturally integrated without controlling island geography.
4. Obtain licensed farming animation/tool assets or approve a procedural tool fallback.
5. Use custom terrain geometry with height sampling first; no physics engine unless measured need appears.
6. Promote `prompt_assets/new concept/farms new.md` to current authority before implementation.

## Phase 0 result

Foundation is viable. No rewrite or new dependency is justified. Critical path is save migration contract, then connected-world data and blockout, then production-quality Vegetable Garden. Other region gameplay remains out of scope.
