# Visual master audit

Sources: `prompt/master-visual.md` and `prompt/master-additional.md`. Audit date: 2026-12-13.

## Direction
`master-visual` changes priority to visual quality first: character, coherent vertical slice, environment, then gameplay. `master-additional` makes full-screen responsive layout mandatory before visual expansion.

## Current strengths
- One active canvas/world lifecycle.
- Rigged 1.75-unit humanoid with CC0 skin and verified Idle/Walk/Run/action clips.
- Perspective orbit/zoom/follow camera implemented locally.
- Raised farming beds, working farming domain, persistence and accessible fallback.
- Procedural portfolio landmarks can be retained as future world expansion.

## Visual gaps
- World is broad and sparse, not one dense polished vertical slice.
- Buildings remain simple procedural geometry; materials lack texture/detail consistency.
- Farmer outfit is adventurer-style, not bespoke farming clothing.
- Trees, grass, water, clouds, flowers and ambient life are mostly static or absent.
- Ground is flat; no terrain variation or contact-detail pass.
- Fences, tools, barrels, signs and farm decoration are insufficient.
- Lighting is functional but flat; shadow volume covers only part of expanded world.
- Farming actions use generic fallback clip; no visible tools.
- Full-screen HUD still contains legacy prose, camera button grid and compact dock rather than icon-only hotbar.

## Full-screen/layout gaps
- Explore root is not explicitly locked to `100dvh`/`100dvw`; page can extend vertically.
- Canvas height and farm dock rules differ across breakpoints.
- Mobile compact dock, movement controls and prompts compete for lower viewport.
- Desktop prose blocks cover world space.
- Camera grid duplicates mouse/touch camera controls.
- No safe-area-based unified HUD grid.
- Viewports 1920×1080, 1440×900, 1366×768, 1280×720, tablet and mobile have not all been visually captured after perspective-camera changes.

## Recommended vertical slice
Constrain first quality pass to farmer house + farm area + connecting paths:
1. Full-screen perspective scene.
2. Character close-up and locomotion.
3. One corrected farmhouse with 2-unit door.
4. Raised farm beds, wooden fence, scarecrow, tools/barrels/sign.
5. Dense intentional trees, bushes, grass and flowers.
6. Warm directional lighting, contact shadows and atmospheric sky/water.
7. Minimal icon HUD: profile/level top-left, coins/pause top-right, joystick bottom-left, hotbar bottom-center, contextual action bottom-right.
8. World interaction first; expanded panels only when requested.

## Priority roadmap
1. Full-screen HUD/layout foundation.
2. Visual foundation tokens and asset policy.
3. Farmhouse/farm vertical slice polish.
4. Character material/outfit and animation quality.
5. Environment motion and atmosphere.
6. World-based farming interaction/tools.
7. Only then expand island locations.

## Goal UI image analysis

### `prompt/goals-ui/game-3.jpeg`
- Strongest lesson: intentional zoning. Farm, patio, campsite, flower border and storage each read as separate rooms.
- Dense perimeter planting frames open playable paths.
- Repeated fences, lamps and flower beds create cohesion without random clutter.
- Current world lacks this room-based composition and density.

### `prompt/goals-ui/game-4.jpeg`
- Strongest lesson: minimal edge HUD and unobstructed center.
- Top-left time/status, top-right circular map, bottom-center icon hotbar, bottom corners for secondary controls.
- Environment uses layered paths, water, pots, grass clusters and elevation to avoid flatness.
- Current prose, camera grid and farm panel should be removed from active gameplay in favor of this edge layout.

### `prompt/goals-ui/game-5.jpeg`
- Strongest lesson: crop scale and character intimacy.
- Farmer stands inside dense crop rows; plants are waist/chest high and visually rewarding.
- Fences, greenhouse, shelter and animals make farm feel operational.
- Current four empty beds are too isolated and crops too sparse; vertical slice needs fuller rows, trellises, fence boundaries and service buildings.

## Consolidated target
- Full-screen central world with no page cut.
- Third-person farmer remains close and readable.
- Compact icon hotbar bottom-center.
- Profile/level top-left; coins/pause top-right.
- Interaction icon bottom-right; joystick bottom-left on mobile.
- No permanent prose, camera button grid or large farm box.
- Dense farm “rooms”: house yard, crop beds, greenhouse/storage, social patio and water/flower detail.
- Keep references as composition/UI guidance only; do not copy proprietary assets or exact designs.

## Quality gate
Before expansion: screenshots at six required desktop/tablet/mobile classes, all four edges checked, zero overflow, centered pause menu, visible full farmer, coherent farmhouse/farm composition, no major console errors, typecheck/tests/build, and measured render budget on named browser/device.
