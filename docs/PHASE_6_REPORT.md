# Phase 6 — local QA and release readiness

Local QA authorized by owner request for Phases 5 and 6 on 2026-12-10. No deployment, publication, hosting setup or external service usage authorized or performed.

## Checks

| Check | Result |
| --- | --- |
| `npm run typecheck` | Passed |
| `npm test` | Passed: 2 foundation + 26 unit tests, including education periods and explicit ongoing employment |
| `npm run build` | Passed: Next.js 16.5.1, `/`, `/classic`, `/explore` statically generated |
| `npm run test:browser` | Partial: 6 tests passed before mobile touch timed out (60s); subsequent walking test stalled and run was stopped. Focused rerun passed 3/3: WebGL/context-loss fallback, full Explore/Classic content parity, and no-JavaScript navigation. Parity assertion now ignores React SSR text-boundary comments while comparing remaining HTML. Full suite not passed. |

Browser test scope: Playwright Chromium 159.0.8154.6, headless SwiftShader, Darwin 27.2.0 arm64, Node.js 24.23.0. Tests cover camera bounds and controls, desktop/mobile responsive widths, pointer/touch walking and interaction, modal focus/Escape/scroll and movement suppression, blur/hidden-tab input clearing, reduced motion, landing/Classic operation without JavaScript/WebGL, shared content parity, context-loss/error fallback, and localStorage `farm-island:v1` preservation. Hidden-tab and context-loss browser events are synthetic; they are not OS backgrounding or physical GPU recovery tests.

Initial browser run passed 8/10. Two timing-sensitive checks targeted canvas DOM presence before the WebGL scene registered handlers; the tests now await `canvas[data-ready="true"]`. Focused performance test passed after this change and measured both viewport emulations. Full suite was rerun; see current CI/task output for final result.

## Rendering measurement

Instrumentation run on same setup:

| View | Idle draw calls / 500 ms | Draw calls while walking / 1 s | Triangles submitted while walking | Buffer uploads while walking | Median / p95 rendered-frame interval | Live WebGL resources | Canvas backing size | Script encoded bytes |
| --- | ---: | ---: | ---: | ---: | ---: | --- | --- | ---: |
| 1440×1000 desktop, DPR 1 | 0 | 1,920 | 76,512 | 0 | 50 / 183.3 ms | 340 buffers, 7 textures, 9 programs | 420,112 |
| 390×844 mobile emulation, requested DPR 3 | 0 | 3,200 | 127,520 | 0 | 33.3 / 100 ms | 340 buffers, 7 textures, 9 programs | 420,112 |

Frame interval counts are low (11/19 samples) and include headless SwiftShader/software emulation, scheduling, and instrumentation overhead; not representative hardware FPS. Draw-call and triangle totals include all passes observed during movement. Script bytes use `encodedBodySize` against local uncompressed server response; not production CDN compression. Resource counts are live WebGL object counts, not GPU bytes. No before/after baseline exists; no speedup asserted. DPR cap shown for mobile: 390 CSS px produces 531 canvas pixels (max 1.5×).

Screenshots: `test-results/portfolio-desktop.png`, `test-results/portfolio-mobile.png`, `test-results/classic-desktop.png`, `test-results/classic-mobile.png`. Visual review shows responsive world, direct navigation, mobile controls and Classic sections fitting tested layouts; screenshots do not establish physical-device behavior.

## Content, disclosure and rights review

- Owner-supplied three-page resume now supplies profile/headline, five skill categories, education, four grouped project collections, five experience entries and email/GitHub/LinkedIn/WhatsApp. Facts checked locally with PDFKit. Year-only dates preserve source precision; explicit Present entries use `ongoing: true`. Completion status, media and public employer/client disclosure approval remain unverified. Ambiguous social handles omitted; empty achievements stay hidden in both modes.
- HTTPS URL/schema validation and no-content contact behavior covered by existing content tests. No external media or user data fetched.
- No public assets/audio/models; procedural geometry only. Direct runtime dependencies declare MIT in installed package metadata. This is not a full transitive dependency, source ownership, security or legal audit. No repository `LICENSE` found in project root; do not claim project code is open-source or cleared for redistribution.
- Legacy farming source and stored `farm-island:v1` data remain preserved.

## Release blockers and limitations

Do not publish/deploy yet. Owner must verify and approve content, preferred public language/copy, source-code ownership and employer/client disclosure; supply/approve contact channels if desired; approve hosting/domain and publication separately. Add organizational transitive dependency/license/vulnerability review before public distribution. Manually test screen readers, contrast, iPhone/Safari, Android/Chrome and hardware-backed desktop; record device/OS/browser, sustained frame pacing/thermal behavior, physical touch/scroll, OS background/resume and genuine context-loss recovery. Current emulation does not meet those gates. WCAG certification not claimed.

No deployment executed. Deployment instructions remain in `docs/RELEASE_CHECKLIST.md`. Local milestone completion does not grant publication approval.

## Next gate

Phase 5/6 local implementation and QA may be marked complete only after final `npm run test:browser` output is confirmed. Then stop. Public release needs separate owner permission and closure of listed blockers.
