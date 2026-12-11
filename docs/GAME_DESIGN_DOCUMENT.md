# Game design document

## Product and scope
Farm Island: cozy single-player low-poly browser farming simulation for desktop/mobile. No backend or authentication for MVP. Versioned localStorage persistence planned for Phase 5. Phase 0 provides shell only; everything below is planned unless marked otherwise.

## Core loop
Buy seeds, select empty plot, plant, wait, optionally water, harvest into inventory. Selling, experience and land/building unlocks remain planned. Every farming action validates prerequisites and provides clear feedback. Current starting balances and watering rule appear below; inventory capacity, leveling curve, energy and quest rules remain undecided.

| Crop | Growth seconds | Seed cost | Sell price |
| --- | ---: | ---: | ---: |
| Carrot | 30 | 5 | 12 |
| Wheat | 45 | 8 | 18 |
| Tomato | 60 | 12 | 28 |
| Corn | 90 | 18 | 42 |
| Pumpkin | 120 | 25 | 60 |

Phase 2 farming baseline is implemented: 100 starting coins, no starting seeds, one seed consumed per planting, one harvested item per crop. Watering is optional, once per crop, and reduces total growth duration by 20%; watering after 80% elapsed matures the crop immediately. Harvest clears crop/timestamp/watering state. These existing rules are retained, not newly balanced. Market trading, progression and expansion remain out of scope.

Initial balancing values, not guarantees. Growth uses timestamps, never frame counts. Plot lifecycle: empty, planted, growing, mature. Harvest validates maturity/capacity, transfers items once, resets plot. Invalid purchases/sales never mutate state.

## World
One floating island; approximately 32×32 world grid, 20×20 usable island. Farmhouse, storage, four empty plots, vegetation, rocks. Market added with economy. XZ ground, Y up, one unit/tile; center origin. Warm wood, rich soil, green grass, soft light, consistent low-poly silhouettes. Deliberate procedural models allowed before verified GLBs.

## Interaction
Orthographic isometric camera. Desktop: click select, right drag rotate, middle drag pan, wheel zoom, Escape dismiss. Mobile: tap select, one-finger pan, pinch zoom, supported two-finger rotation. Distinguish dragging from selection; bound camera pan/zoom/polar angle. Provide HTML object list and camera controls for keyboard access.

## Presentation
World remains focus. Contextual panels, inventory, market, settings and notifications arrive with working systems. No fake balances, disabled pretend play buttons, or admin dashboard. Responsive readable interface with visible focus, clear errors, empty/loading states, and reduced motion.

## Acceptance
Phase 1: coherent island, buildings, four plots, bounded camera, hover/selection, responsive canvas and unsupported-WebGL fallback. No crop growth, inventory, economy or progression until respective milestone.

Performance goals: desktop 50–60 FPS, mobile 30–45 FPS, measured on named devices. Not currently verified.
