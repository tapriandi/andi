# master-update-2 Phase 0 — third-person game audit

Completed 2026-12-11. No Phase 1 character asset integrated.

## Active architecture
- `(world)/layout.tsx` keeps one persistent `WorldShell` around Home and Explore.
- `WorldShell` owns route mode, input, clock, pause, nearby farming object and camera commands.
- One active `GameCanvas` renders `UnifiedIsland`, `FarmAvatar` and `Camera`.
- `UnifiedIsland` renders portfolio terrain/destinations plus working farm plots.
- Classic routes are server-rendered HTML and do not mount WebGL.
- Retained `PortfolioCanvas`/`Avatar` and default legacy `Island` are not active renderers/controllers.

## Player
- Active farmer is procedural primitives: capsule torso, sphere head, hat and two box feet.
- No full anatomy, skin, skeleton, rig, animation clips, tools or animation mixer.
- Camera-relative normalized movement, collision substeps and pause/blur cleanup exist.
- No acceleration, sprint, smooth facing or locomotion/action animations.

## Camera
- Orthographic shared camera with close fixed-offset follow in Explore and overview in Home.
- Follow interpolates position/target but fixed offset does not rotate behind player.
- Orbit controls are disabled while following, so current Explore lacks true 360° mouse/touch camera and wheel zoom.
- No camera collision, pointer lock, sensitivity, inversion or terrain adaptation.

## World scale
- Portfolio terrain radius 32.4, roughly 64.8 units across.
- Current farmer is about 1.1 units tall; target humanoid should be around 1.7–1.8 units.
- Existing house door is around 1.2 units tall, so Phase 4 must correct environment proportions rather than shrinking the character.
- Raised plots are 2.6×2.6 units and paths 2.2 units wide.

## Farming
- Working buy, plant, water, timestamp growth, harvest, sell, inventory, coins, XP, quests, zones, upgrades, achievements and validated local save.
- Actions remain panel-driven; no tilling, character facing/work position, tools or farming animation.
- Save key `farm-island:v1` must remain compatible. Plot coordinate changes require explicit migration.

## Assets and animation
- No GLB/GLTF/FBX/OBJ assets or public asset directory existed in project.
- No skeleton, rig or animation clips currently ship.
- Existing procedural world and instanced vegetation are reusable.
- Drei already supplies `useGLTF` and `useAnimations`; no new runtime dependency needed.

## Controls and limits
- Desktop: WASD/arrows, E, Escape; no Shift sprint or Space jump.
- Mobile: directional buttons and interaction; no joystick, sprint or camera drag replacement.
- Numeric debug teleport can desynchronize follow position and should be removed in Phase 2.
- Current full browser suite contains stale portfolio/fixed-camera expectations.

## Phase 1 plan
Approved source: Quaternius Ultimate Animated Character Pack, official CC0 page. Candidate: `Worker_Male` or `Worker_Female` from official glTF folder.

Expected work:
1. Download from official source only.
2. Verify GLTF dependencies, rig, skins, skeleton hierarchy, materials, animation clips, forward axis, pivot and dimensions.
3. Convert/package as local GLB only if needed.
4. Add `FarmerModel.tsx` while retaining `FarmAvatar` controller root.
5. Normalize visual height to about 1.75 units without changing world coordinates or save schema.
6. Add loading/error fallback and asset validation test.
7. Record source, CC0 license, files, dimensions, clips and modifications in `ASSET_GUIDELINES.md`.
8. Run typecheck, unit tests, build and desktop/mobile browser visual checks.

## Blocker
Official Google Drive returned “Quota exceeded” for `Worker_Male.gltf` on 2026-12-11. No unverified mirror used. Phase 1 cannot honestly pass rig/clip/material acceptance until official asset becomes available or owner supplies the selected pack/model.
