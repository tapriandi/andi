# master-update-2 Phase 3 — 360° third-person camera

Implemented locally 2026-12-12.

## Delivered
- Active gameplay canvas now uses PerspectiveCamera (`fov: 52`) instead of orthographic projection.
- Full horizontal orbit and clamped vertical orbit around farmer.
- Mouse drag and one-finger touch rotate camera.
- Wheel/pinch zoom with 5–24 unit gameplay distance.
- Smooth follow translates the current orbit with player instead of resetting its angle.
- Home keeps its overview camera command; Play returns to close third-person framing.
- UI camera commands remain functional.
- Visible hints now describe orbit, zoom, Shift run and interaction.

## Checks
- Typecheck passed.
- 2 foundation tests and 37 Vitest tests passed.
- Production build passed.
- Production-build Chromium verified orbit image changes, wheel zoom changes, camera-relative movement/follow changes and zero page errors.

## Limits
- No pointer lock; drag orbit chosen because it keeps UI and farming controls accessible. Pointer lock can be added only with a clear enter/exit UX.
- No camera collision raycast yet; this remains the incomplete part of Phase 3.
- No persisted sensitivity, inversion or distance settings yet; Phase 6/settings scope.
- No publication of Phase 2/3 yet.
