# Farming Phase 7 — final QA and release preparation

Run 2026-12-11 after explicit approval. Phase 6 was published before this QA pass at https://farms-island.vercel.app. Phase 7 fixes below are local and not yet published.

## Checks
- `npm run typecheck`: passed.
- `npm test`: passed, 2 foundation + 36 unit/domain tests.
- `npm run build`: passed, all six app routes prerendered.
- Focused farming Playwright: 7/7 passed after fixes. Covered Home/Explore session state, routes and no-JavaScript Classic, keyboard movement, pause focus/navigation, full crop economy/save refresh, mobile malformed-save preservation and WebGL fallback.
- Runtime dependency audit: `npm audit --omit=dev --audit-level=high` found 0 vulnerabilities.
- Full browser suite: not passed. Farming visual snapshot test fails because Phase 4/6 world visuals intentionally changed; baseline needs reviewed update. Portfolio performance test fails because suite targets old portfolio Explore semantics while `/explore` now runs farming. Remaining portfolio files were not allowed to block farming-scope QA, but production readiness is not claimed.

## Critical/high fixes
- Escape now clears selected plot and restores focus before opening Pause.
- Pause focus order remains deterministic after New Game control addition.
- Return Home resumes session state; re-entering Explore no longer remains paused.
- Floating reward notification no longer creates a duplicate `role=status`, preserving unambiguous assistive announcements and tests.
- Browser navigation tests now use visible Pause navigation instead of removed direct Home link.

## Mechanics and persistence
Unit coverage verifies farming timestamps, water bonus, atomic economy, duplicate reward prevention, XP thresholds, daily quest reset/rewards, zone unlocks, building upgrades, achievements, save round trip, legacy migration, malformed/future saves and overflow guards. Mobile browser coverage verifies corrupt save remains untouched while session remains playable.

## Assets and licenses
No `public/` assets exist. No GLB, image, texture, HDRI or audio files ship. All world geometry and synthesized audio are local procedural code. Direct runtime package metadata previously reviewed as MIT; no project root `LICENSE` establishes redistribution rights for project source. This is not legal advice or a full transitive license audit.

## Performance and compatibility
Phase 6 measurement: headless Chromium 159 software SwiftShader on Darwin arm64; desktop 1440×1000 and mobile emulation 390×844, canvas DPR capped to 1.5, 433,165 script encoded bytes. No physical-device FPS, hardware GPU, sustained thermal, Safari, Firefox or Android evidence. HTTP/build success does not prove WebGL compatibility.

## Setup and deployment
Use Node.js 24 and npm:

```sh
npm ci
npm run typecheck
npm test
npm run build
npm run test:browser
npm run start -- --hostname 127.0.0.1 --port 3002
```

Production host needs Node.js, `npm ci`, `npm run build`, then `npm run start -- --hostname 0.0.0.0 --port "$PORT"`. Never upload `.env.local`. Verify `/`, `/explore`, `/classic`, save reload, reset confirmation and WebGL fallback after deployment.

## Known limitations / release verdict
Not production-ready by Phase 7 definition because full browser suite does not pass and physical browser/device compatibility remains untested. Farming core checks pass. Review/update intentional visual baselines, separate obsolete portfolio Explore tests from farming route tests, then run full suite before production-ready claim.
