# master-update-1 Phase 1 — unified portfolio world

Implemented locally 2026-12-11 after explicit approval.

## Architecture change
- `GameCanvas` is now the only active Home/Explore renderer and imports `UnifiedIsland`.
- `UnifiedIsland` composes the portfolio terrain/destinations from `PortfolioIsland` plus existing farming plots as a secondary activity layer.
- Existing `PortfolioCanvas` remains source-only during migration; no route mounts it, so no second runtime canvas or game loop exists.
- `FarmAvatar` remains the single active character controller for Home/Explore. Portfolio `Avatar` remains source-only until later removal after Phase 2 verification.
- `Camera` remains the single active camera controller in `GameCanvas`.
- Farming save key and data remain unchanged.

## World rules
- Active portfolio destination footprints and portfolio vegetation now participate in the active avatar collision boundary.
- World bounds use portfolio island radius.
- Farming plots remain selectable and functional inside the unified scene.
- Home and Explore continue sharing one mounted canvas through `WorldShell`.

## Checks
- `npm run typecheck`: passed.
- `npm test`: passed, 2 foundation + 36 unit/domain tests.
- `npm run build`: passed.
- Focused Playwright: 7/7 passed. Covered shared Home/Explore canvas and state, routes/no-JavaScript Classic, keyboard movement in expanded world, Pause navigation, crop economy/save refresh/camera controls, mobile corrupt-save preservation and WebGL fallback.

## Visual inspection
- Desktop Home 1440×1000: unified portfolio landmarks, farm plots and lighthouse visible in one coherent island; hero stays readable.
- Desktop Explore 1440×1000: one canvas, landmarks and farming plots render together; no console errors.
- Mobile Home 390×844: world and CTA remain readable; no horizontal overflow.
- Mobile Explore 390×844: one canvas and farming controls remain usable with no horizontal overflow. The farming dock still dominates vertical space; intentionally deferred to immersive UI Phase 6/7.
- Screenshots: `test-results/unified-home-desktop.png`, `unified-explore-desktop.png`, `unified-home-mobile.png`, `unified-explore-mobile.png`.

## Remaining limitations
- Destination interaction still lives in inactive `Portfolio.tsx`; Phase 4 will move shared destination proximity/panels into active `WorldShell` without a second canvas.
- Active character still uses farming navigation/controller naming; Phase 2 will make it authoritative for all destinations and add animation.
- Camera still snaps and does not follow player; Phase 3 scope.
- Farming UI still dominates Explore; Phase 6/7 scope.
- Source duplicates (`PortfolioCanvas`, portfolio `Avatar`, old `Island`) are retained until replacement behavior is verified; no destructive deletion in this phase.
