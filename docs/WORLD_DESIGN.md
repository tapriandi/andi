# World design

## Approved expansion — 2026-12-09
Owner requested 5–10× more explorable land and mouse zoom/rotation. Implemented 3× XZ terrain scale (9× area), radius 32.4 instead of 10.8. Buildings/avatar retain their original sizes; destination centers and peripheral decoration move outward, paths connect actual interaction approaches. Tree clusters increase from 11 to 33 trees. Spawn is near the main-house approach. Walking speed stays 3 units/second; collision polygon uses the shared radius.

Portfolio camera starts closer than full overview, supports wheel zoom, left/right mouse drag rotation and middle drag pan. Pan bounds expand to ±15; zoom-out reveals whole island. Legacy camera defaults remain unchanged. No follow camera, terrain elevation or new dependencies. Phase 4 remains unstarted.

Historical proposal below records original layout; runtime coordinates now come from `src/components/world/portfolio-world.ts` and approach offsets from `src/lib/navigation.ts`.


## Coordinates and layout
XZ ground, Y up, origin at island center. One world unit = one tile; approximately 20×20 usable island inside 32×32 world bounds. Existing island cylinder radius ~10.8 is reusable; actual walkable boundary must be derived from terrain polygon, not merely square bounds.

Six reserved destination footprints; coordinates are proposed design values, not existing placements. Width/depth exclude interaction apron. Phase 1 must check camera visibility and path clearance before freezing layout.

| Stable ID | Destination | Center X,Z | Footprint W×D | Approach X,Z |
| --- | --- | --- | --- | --- |
| about | Main house | -4,-4 | 3×3 | -4,-1.5 |
| skills | Workshop | 3,-4 | 3×3 | 3,-1.5 |
| projects | Exhibition | -4,1 | 3×2.5 | -1.5,1 |
| experience | Office | 4,1 | 3×2.5 | 1.5,1 |
| achievements | Gallery (optional) | -4,5 | 2.5×2 | -1.5,5 |
| contact | Lighthouse | 4,5 | 2×2 | 1.5,5 |

Spawn at 0,0. Central spine near X=0, branch paths to approaches; paths at least 1.5 units wide. Vegetation stays peripheral and never blocks aprons or labels. Existing farm plots are not portfolio destinations; do not render crops/seed controls in approved portfolio prototype. Achievements slot remains reserved but inactive when no verified content.

## Navigation decision
Recommend stylized walking avatar. Easier predictable mobile controls, small collision footprint and no vehicle physics/turning model. Vehicle adds acceleration/steering complexity with no content benefit. Point-and-click is useful future option but requires obstacle routing; do not introduce pathfinding before need.

Phase 2: kinematic circle radius ~0.3, speed initially ~3 units/second (tune in browser). Normalize diagonals; clamp unusually large frame deltas and pause/clear keys on blur/hidden/panel open. Slide along expanded building AABBs using small substeps to avoid tunneling; constrain avatar inside actual island polygon with radius margin. Keep helpers pure/testable. No physics engine.

Interaction distance initially ~1.8 units from approach point, nearest eligible stable destination ID wins. E/Enter opens that destination once per key press; HTML list remains equivalent non-spatial access. Raycast hover/selection uses explicit IDs, not mesh names. Click-vs-drag threshold required. Do not bind global Enter while focused HTML control already handles it.

## Camera and input
Phase 1 overview: existing orthographic isometric camera, bounded orbit/pan/zoom, responsive scale. Phase 2 keep overview initially; optional restrained follow only if mobile inspection shows need. Camera transitions respect reduced motion. Camera gestures must not fight avatar controls: desktop right drag orbit/middle drag pan/wheel zoom; mobile directional pad separate from canvas gestures. Interaction buttons remain accessible outside WebGL.

## Art direction and acceptance
Warm neutral buildings, controlled green vegetation, distinct destination silhouettes: home porch, workshop tool/sign, exhibition plinths, office facade, optional monument, lighthouse lantern. No logos or invented content on screens. Lighting/shadow cohesion over object count; preserve soft low-poly feel without random primitive clutter.

Phase 1: inspect complete island and all active destination silhouettes at desktop/mobile sizes; no clipping, path overlap, fake information or broken buttons. Phase 2: test simultaneous/diagonal keys, bounds/collisions, approach range, drag/tap, mobile controls, resize, panels blocking movement, focus and hidden-tab resume. No FPS claims before real-device measurement.
