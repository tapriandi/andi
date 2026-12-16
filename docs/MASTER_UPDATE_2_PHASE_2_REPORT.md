# master-update-2 Phase 2 — third-person controller

Implemented locally 2026-12-12 after Phase 1 publication and user approval to continue remaining work.

## Delivered
- Camera-relative WASD/arrow movement retained.
- Frame-rate-independent acceleration and deceleration.
- Walk speed 3 units/second; sprint target 5.2 units/second.
- Shift sprint on desktop and dedicated touch Sprint button.
- Smooth shortest-arc character facing interpolation.
- Idle, Walk and Run locomotion states drive verified rigged clips with 180 ms fades.
- Pause/blur/hidden-tab clears keys, sprint and locomotion state.
- Existing collision, normalized diagonals, substeps, save data and farming rules retained.

## Checks
- Typecheck passed.
- 2 foundation tests plus 37 Vitest tests passed.
- Production build passed.
- Production-build Chromium interaction verified walking, Shift sprint, visible mobile Sprint control and no page errors.

## Limits
- No jump; optional in brief and unnecessary for flat terrain.
- Camera remains fixed-offset follow, not 360° orbit; Phase 3.
- Camera collision/pointer lock/sensitivity settings remain Phase 3.
- Farming action clips and tools remain Phase 5.
- No publication of Phase 2 yet.
