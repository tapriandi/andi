# master-update-2 Phase 1 — rigged humanoid farmer

Implemented locally 2026-12-11 after Phase 0 audit and explicit approval.

## Asset decision
- Approved Quaternius source remained blocked by official Google Drive quota for all tested files.
- Used verified official fallback: Kenney Animated Characters Protagonists, CC0 1.0.
- Downloaded from Kenney's signed official endpoint; no mirror used.
- Selected `character-large.glb` with `adventurer.png` skin.
- Local license retained at `public/assets/models/characters/LICENSE.txt`.

## Verification
- Model: one skinned mesh, one skin, 47 nodes, JOINTS_0 and WEIGHTS_0 attributes.
- Source bounds: approximately 3.07 units high; runtime normalized to 1.75 units.
- Clips: `Idle`, `Walk`, `Run` verified from separate official GLBs.
- Material texture: local 54 KB adventurer PNG.
- Runtime currently plays Idle. Locomotion state/blending belongs to approved Phase 2 controller work.
- Primitive avatar replaced; Suspense fallback remains while model loads.

## Files
- `src/components/world/FarmerModel.tsx`
- `src/components/world/FarmAvatar.tsx`
- `public/assets/models/characters/farmer.glb`
- `public/assets/models/characters/farmer-idle.glb`
- `public/assets/models/characters/farmer-walk.glb`
- `public/assets/models/characters/farmer-run.glb`
- `public/assets/models/characters/LICENSE.txt`
- `public/assets/skins/farmer-adventurer.png`
- `tests/character.test.ts`
- `docs/ASSET_GUIDELINES.md`
- `package.json`

## Checks
- `npm run typecheck`: passed.
- `npm test`: passed, 2 foundation + 37 Vitest tests including GLB/skin/clip/license checks.
- `npm run build`: passed.
- Desktop 1440×1000 and mobile 390×844 production-build screenshots verified one canvas, visible full humanoid, no page errors and no horizontal overflow.
- Screenshots: `test-results/rigged-farmer-desktop.png`, `test-results/rigged-farmer-mobile.png`.

## Limits
- Farmer outfit is adventurer-style, not a bespoke overall/hat farming outfit. Future customization can replace skin/model while retaining controller root.
- Idle works; Walk/Run clips are loaded but not selected from movement state until Phase 2.
- No smooth rotation, sprint, acceleration or farming animations yet.
- Environment doors remain undersized relative to 1.75-unit farmer; Phase 4 world proportion scope.
- No publication performed.

## Phase 1 acceptance correction — 2026-12-14
- Removed model-local 180° Y rotation that opposed controller root direction. Visual forward now follows movement.
- Disabled imported vertex-color multiplication and forced neutral white material base color. Adventurer texture now renders consistently from front, rear, left and right views.
- Added source-level regression checks for both integration rules.
- Production Chromium checked four movement directions at 1440×900 with no page errors or overflow.
- Farming tool visuals, world proportions and farm layout remain later-phase scope.
