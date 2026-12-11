# Phase 5 — polish and performance

Local continuation authorized by owner request for Phases 5 and 6 on 2026-12-10. No deployment authorized.

## Implemented scope

Existing polish includes a 160 ms HTML panel entrance, disabled by `prefers-reduced-motion`, immediate camera controls without tweening, demand-driven canvas rendering, DPR capped at 1.5, one 1024×1024 shadow map, and static vegetation/rock instances configured with `frames={1}`. No audio, new assets or dependencies added. Continuous environmental animation intentionally omitted to preserve zero idle draws; add only when its visual value warrants ongoing rendering.

`tests/browser/portfolio-performance.spec.ts` measures WebGL draw calls, submitted triangles (including instancing/shadow passes), static buffer uploads, rendered-frame intervals, live buffer/texture/program counts, script response bytes and canvas backing dimensions. These are browser counters, not GPU memory bytes or GPU render duration. Frame intervals include software rendering, scheduling and test instrumentation. Script bytes are encoded response sizes on the local uncompressed production server, not a hosted compressed bundle budget.

Readiness assertions now wait for `canvas[data-ready="true"]`, set when the scene context-loss listener mounts, instead of canvas DOM visibility alone. Initial browser run passed 8/10; walking/proximity and synthetic context-loss tests failed before this readiness correction. See Phase 6 report for final verification.

## Measurement environment and limits

Darwin 27.2.0 arm64, Node.js 24.23.0, npm 11.21.3; Playwright Chromium 159.0.8154.6 headless with `--enable-unsafe-swiftshader`. Views: desktop 1440×1000 DPR 1; touch/mobile emulation 390×844 requested DPR 3 (canvas DPR capped). Not physical mobile or hardware-backed FPS evidence. No external profiling service contacted.

Initial run: idle draws 0 over 500 ms, static buffer uploads 0 while walking; active resources 340 buffers, 7 textures and 9 programs in both views. Desktop rendered-frame interval median/p95 50/133.3 ms; mobile emulation 16.7/33.4 ms. These are single-run instrumented intervals, not FPS claims or targets met. Synthetic context-loss teardown and two fresh-document remounts passed in that run. No measured pre-optimization baseline exists; do not claim before/after speedup. Final expanded counters and results recorded in Phase 6 report.

## Remaining gates

Physical mobile/desktop sustained performance and thermal checks, real GPU context loss, OS background/resume and memory profiling remain unverified. Desktop 50–60/mobile 30–45 FPS remain targets only. Licensed audio absent; no mute control needed. Legacy farming source and saves preserved.
