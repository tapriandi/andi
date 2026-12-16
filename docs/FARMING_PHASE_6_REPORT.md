# Farming Phase 6 — polish and performance

Implemented 2026-12-11 after explicit approval.

## Delivered
- Procedural plant/water/harvest particles and existing harvest burst, disabled under reduced motion.
- Floating action/reward notifications backed by real successful domain actions.
- Optional synthesized sound feedback, muted by default and enabled only by user gesture. No audio assets or licensing claims.
- Native disclosure transition for progression UI and responsive notification/sound controls.
- Canvas readiness marker, capped DPR 1.5, static shadow map, demand rendering and existing instanced vegetation retained.
- Mobile movement controls, loading fallback, WebGL fallback and keyboard alternatives retained.

## Verification
- `npm run typecheck` passed.
- `npm test` passed: 2 foundation and 36 Vitest tests.
- `npm run build` passed with Next.js 16.5.1.
- Focused Playwright passed 4/4: routes/no-JavaScript Classic, keyboard movement, mobile layout/malformed-save preservation, WebGL fallback.
- Production-build Chromium smoke check at 1440×1000 DPR 1 and 390×844 mobile emulation DPR 3 verified canvas readiness, planting feedback and mute control.

## Measurements
Headless Chromium 159 with software SwiftShader on Darwin arm64; not real-device FPS or physical GPU evidence.

| View | Canvas backing pixels | Script encoded bytes |
| --- | --- | ---: |
| 1440×1000 desktop, DPR 1 | 1440×770 | 433,165 |
| 390×844 mobile emulation, requested DPR 3 | 585×720 (1.5× cap) | 433,165 |

No clean pre-Phase-6 baseline exists, so no speedup claim. Existing earlier report measured 420,112 script bytes; current 433,165 bytes includes progression, save/reset and polish work across Phases 4–6, so comparison cannot isolate Phase 6.

## Limits
- Full browser suite still contains pre-existing route/portfolio expectation and timing failures; focused implemented-scope tests pass.
- No licensed sound files, GLB models, textures or external assets added.
- No physical iPhone/Android, screen reader, hardware GPU, thermal, sustained FPS, texture-memory byte or mobile battery measurement.
- Procedural crop meshes remain individual meshes; vegetation and rocks remain instanced. Further geometry/material consolidation needs measured real-device bottleneck.

Stop before farming Phase 7. Publication needs explicit permission.
