# Full-screen HUD and farm vertical slice

Implemented locally 2026-12-14 from `prompt/master-visual.md`, `prompt/master-additional.md`, and goal UI images 3–5.

## Delivered
- Explore is locked to the full dynamic viewport; canvas fills every tested viewport with zero page overflow.
- Edge HUD: player/level/XP top-left, coins/pause top-right, movement bottom-left, icon hotbar bottom-center, farm/sprint/context actions bottom-right.
- Removed permanent prose, camera grid, page footer and permanent farm box from gameplay.
- Farming controls are hidden until explicitly opened or a plot/building is selected.
- Icon hotbar uses real seed selection/counts and real harvest inventory. Disabled hoe/watering icons are labeled unavailable rather than pretending to work.
- Pause overlay stays centered and scrolls internally if needed.
- Classic routes remain independently scrollable.
- Farm vertical slice gains perimeter fencing, greenhouse, flower clusters, barrel and crate around existing raised beds/scarecrow/trees.

## Browser visual gate
Production build inspected at:
- 1920×1080
- 1440×900
- 1366×768
- 1280×720
- 768×1024 tablet
- 390×844 mobile

At all sizes: canvas exactly matched viewport, document overflow was 0×0, profile/wallet/hotbar/movement/prompt were visible, Pause fit within viewport, and no page errors occurred.

Screenshots: `test-results/visual-1920x1080.png`, `visual-1440x900.png`, `visual-1366x768.png`, `visual-1280x720.png`, `visual-tablet.png`, `visual-mobile.png`.

## Checks
- Typecheck passed.
- 2 foundation + 37 unit/asset tests passed.
- Production build passed.

## Remaining visual limits
- Procedural building/greenhouse/fence materials remain simple; not production-final art.
- No terrain elevation, water feature, dense grass system, wind animation or animal shelter yet.
- Hotbar hoe/watering slots remain disabled until true world-tool interactions exist.
- Camera collision remains incomplete.
- Current slice is intentionally one farm area; no world expansion until visual approval.
