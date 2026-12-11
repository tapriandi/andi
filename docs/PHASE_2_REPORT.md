# Phase 2 — navigation and interaction

Approved and implemented 2026-12-08. Stop before Phase 3.

## Delivered
- Procedural walking avatar, camera-relative WASD/arrows, E/Enter within approach range; touch/keyboard hold buttons and Interact.
- Pure `src/lib/navigation.ts`: normalized movement, 3 units/second, delta capped at 0.05 seconds, substeps, axis sliding, building/garden footprint obstacles, tree trunks and radius-aware 11-sided island boundary.
- Stable approach IDs, nearest active destination within 1.8 units. Achievements inactive.
- Canvas click selects only within proximity; distant click gives approach hint. Drag threshold 5 pixels. Pointer cursor on destination meshes. HTML destination buttons provide direct equivalent preview access without spatial requirement.
- Native modal dialog contains factual destination label and explicit Phase 3 pending content. Close/Escape/focus return; movement cleared/paused while open. Input clears on blur, visibility changes, movement-area blur and touch cancel/capture loss. Browser arrows handled only while island focused; HTML controls retain native behavior.
- Demand renderer wakes on input and runs while moving; positions remain refs/Three transforms, not React/store frame updates. No physics/pathfinding/animation packages, new dependencies or storage operations.

## Verification
`npm run typecheck`, `npm test`, `npm run build`, `npm run test:browser` passed. 2 foundation tests, 15 legacy farming tests, 3 navigation tests, 4 Chromium browser tests. Checks include diagonal normalization, delta cap, sliding/building/boundary constraints, active approach reachability, camera limits/resize, walking to proximity, E dialog, movement suppression, Escape/focus return, blur stopping, held touch input via Chromium touch protocol, reduced-motion mobile, save preservation, fallback and synthetic context loss. Initial E focus check and mobile test coordinate visibility failed; corrected containment guard and scrolled touch target into viewport, then full suite passed.

Screenshots inspected: `test-results/portfolio-desktop.png`, `portfolio-mobile.png`. Desktop 1440×1000; mobile 390×844; resize widths 390/768/1280/1920. Existing parent-lockfile build warning remains.

## Limits
Browser tests use software WebGL/emulation, not physical devices; no FPS claims. Pointer hover/drag selection and multi-touch simultaneous directions not exhaustively browser-tested. Hidden-tab clearing is implemented but browser test directly exercises blur, not real OS tab suspension. Decorative rocks have no collision; buildings/garden and tree trunks do. No camera follow, pathfinding, walk animation, full content or Classic mode. Classic remains Phase 4; no fake link. Legacy source/save key untouched; legacy game browser suite retained but inactive against portfolio route. Separate Phase 3 approval and verified owner content required next. No deployment.
