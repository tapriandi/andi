# Phase 1 — visual prototype report

Approved and implemented 2026-12-08. Stop before Phase 2; no deployment.

## Changes
- Home/metadata now ANDI portfolio. `src/components/Portfolio.tsx` contains prototype identity, semantic destination guide and keyboard/touch camera buttons.
- `src/components/world/PortfolioCanvas.tsx`: independent demand-rendered canvas, capped DPR, lighting, WebGL probe, error boundary and cleaned-up context-loss listener. Fallback retains identity/guide; explicitly states Classic and content are not implemented.
- `PortfolioIsland.tsx` and `portfolio-world.ts`: procedural floating terrain, connected paths, house, workshop, exhibition, office, lighthouse, inactive garden, deterministic instanced vegetation/rocks. Stable IDs and explicit footprints. No imported assets, packages or invented biography.
- Existing `Camera.tsx` gains opt-in viewport-height/width overview fit. Legacy default behavior unchanged. Pan/zoom remain bounded; no timed motion.
- Portfolio CSS added; mobile camera controls moved below canvas after screenshot inspection showed overlay obscuring island.
- Foundation entry assertions updated. Playwright selects new portfolio suite; legacy browser source/snapshots retained, not run against new route.

## Preserved
`Game.tsx`, `GameCanvas.tsx`, `Island.tsx`, `src/game/world.ts`, `src/game/farming.ts`, `src/store/game.ts`, `tests/farming.test.ts`, `tests/browser/game.spec.ts`, legacy snapshots and historical docs remain. Legacy CSS retained. Farming no longer exposed on home route. Portfolio never hydrates legacy store or reads/writes `farm-island:v1`. Browser fixtures verify existing opaque and malformed values unchanged, including reload; actual player storage was not opened or modified.

## Verification
- `npm run typecheck`: passed.
- `npm test`: 2 foundation + 15 legacy farming tests passed. Initial added assertion mistakenly looked for SAVE_KEY literal in store rather than domain module; corrected, rerun passed.
- `npm run build`: passed. Existing warning about parent `/Users/andi/package-lock.json` remains; parent file untouched.
- `npm run test:browser`: 3 portfolio tests passed on Chromium with software WebGL. Camera pan/zoom saturation, rotate/reset, resize widths 390/768/1280/1920, storage preservation, mobile touch buttons/reduced motion, WebGL unavailable, synthetic context-loss event and accessible fallback checked.
- Inspected full-page desktop 1440×1000, rotated desktop and mobile 390×844 screenshots. Mobile overlay fixed and suite/screenshots rerun. Evidence: `test-results/portfolio-desktop.png`, `portfolio-rotated.png`, `portfolio-mobile.png`.

## Limits / next gate
No physical mobile hardware, real GPU context-loss recovery or FPS/memory profiling. Context-loss fallback reloads page, not automatic renderer recovery. Canvas touch gestures rely on existing OrbitControls; multi-finger physical-device testing remains pending. No avatar, collision/navigation, destination selection, content panels, verified projects/contact, Classic route, imported assets or audio. Exhibition objects are abstract procedural decoration, not claimed projects. Gallery inactive without achievements.

Next: separate approval for Phase 2 — navigation and interaction. Content panels Phase 3; Classic Phase 4. Publication requires separate permission.
