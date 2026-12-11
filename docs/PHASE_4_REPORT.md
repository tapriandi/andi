# Phase 4 — Classic portfolio

## Status

Implemented and verified 2026-12-09. `/classic` provides semantic reading without JavaScript or WebGL. Phase 4 gate passed; Phase 5 was later authorized separately.

## Delivered

- Landing route `/` presents Explore and Classic as server-rendered links; it does not render canvas.
- `/classic` is a Server Component route. Section navigation uses native anchors; browser hash navigation and keyboard access work without client JavaScript.
- Classic and Explore use same typed `portfolio` source, destination availability rules, and `PortfolioSection` renderer. Empty achievements remain hidden in both modes.
- Classic uses responsive content sections, visible keyboard focus and navigation to Explore/Home.
- Explore loading placeholder, WebGL failure and context-loss fallback link Classic. `/explore` includes no-script Classic link.
- No dependencies added; farming source and `farm-island:v1` storage untouched.

## Verification

- `npm run typecheck` — passed.
- `npm test` — passed: 25 tests plus 2 foundation tests.
- `npm run build` — passed; `/`, `/classic` and `/explore` prerender statically.
- `npm run test:browser` — passed: 7 Chromium tests. Coverage includes no-JavaScript landing and Classic navigation, section parity against Explore-rendered content, hidden achievements, direct fallback access, keyboard navigation, responsive overflow at 390/768/1280/1920 px, existing Explore flows and unchanged legacy saves.
- Screenshots: `test-results/classic-desktop.png`, `test-results/classic-mobile.png`. Classic inspected desktop 1920 px and mobile 390 px.

## Limits

Browser testing uses Chromium and software WebGL, not physical-device certification. Owner-provided biography, skills, projects, experience, achievements, contacts and approved media remain pending; no claims or contact links invented. `next build` reports pre-existing `/Users/andi/package-lock.json` tracing-root warning; no parent lockfile or config changed. No deployment or publication performed.

## Files

- `src/app/page.tsx`
- `src/app/classic/page.tsx`
- `src/app/explore/page.tsx`
- `src/app/globals.css`
- `src/components/Portfolio.tsx`
- `src/components/world/PortfolioCanvas.tsx`
- `tests/foundation.test.mjs`
- `tests/browser/portfolio.spec.ts`
- `docs/ROADMAP.md`
- `docs/CONTENT_SCHEMA.md`
- `docs/TECHNICAL_ARCHITECTURE.md`
- `CLAUDE.md`
- `README.md`
- `docs/PHASE_4_REPORT.md`

No dependencies changed.

ponytail: Native anchors serve section navigation; add client-side state only if a demonstrated interaction need cannot use browser navigation.

ponytail: Static typography and existing color tokens serve Classic; add new visual assets only after owner supplies verified, licensed media.

ponytail: Keep Classic server-rendered unless future approved interaction requires hydration.

Phase 5 is tracked in [roadmap](docs/ROADMAP.md). Do not implement later phases without approval.

## Phase 4 screenshots

- Desktop 1920 px: [classic-desktop.png](../test-results/classic-desktop.png)
- Mobile 390 px: [classic-mobile.png](../test-results/classic-mobile.png)

Started from existing app architecture. Implemented no-script Classic, shared rendering and direct fallbacks.