# Technical architecture — portfolio Phase 0

## Audit: 2026-12-08
Existing standalone Next.js application, no Git repository detected. Package manager npm 11.21.3, lockfile `package-lock.json`, runtime Node 24.23.0. App currently implements legacy farming, not portfolio. No source/dependency migrations made in this phase.

Installed versions verified using `npm ls --depth=0` and installed package metadata:
| Package | Installed |
| --- | --- |
| Next.js | 16.5.1 |
| React / React DOM | 19.2.9 / 19.2.9 |
| TypeScript | 5.9.3 |
| Tailwind / PostCSS plugin | 4.3.5 / 4.3.5 |
| Three.js / types | 0.187.0 / 0.187.0 |
| Fiber / Drei | 9.8.2 / 10.7.9 |
| Zustand / Zod | 5.1.0 / 4.6.7 |
| Vitest / Playwright | 5.1.2 / 1.65.2 |

Fiber peers React >=19 <19.4 and Three >=0.156; Drei peers Fiber ^9, React ^19, Three >=0.159. Installed versions satisfy these ranges; `npm ls` reports no invalid top-level dependencies. Next accepts React ^19. Node 24 satisfies Next >=20.9 and Vitest ^22.12 || ^24 || >=26. Framer Motion absent and unnecessary for preparation; prefer CSS until meaningful transition need exists. No packages installed or upgraded.

## Existing code and reuse
| File | Reuse / coupling |
| --- | --- |
| `src/app/layout.tsx`, `page.tsx` | App Router foundation; metadata/title still farming; page renders Game |
| `src/app/globals.css` | Focus/reduced-motion patterns reusable; farming layout must be redesigned |
| `src/components/Game.tsx` | Client dynamic canvas boundary, camera buttons and Escape pattern; tightly coupled to farming HUD/store/timers |
| `src/components/world/GameCanvas.tsx` | WebGL probe, error boundary, context-loss fallback, lighting, capped DPR, demand loop; fallback text/store still farming |
| `src/components/world/Camera.tsx` | Orthographic orbit, bounded pan/zoom and responsive base zoom; needs navigation-aware focus and modal input rules |
| `src/components/world/Island.tsx` | Procedural island, trees, rocks, bushes, buildings, instances; mixed with crops, harvesting, farming store. Extract environment when Phase 1 approved |
| `src/game/world.ts` | Deterministic decoration positions; building IDs/layout need portfolio destinations |
| `src/game/farming.ts`, `src/store/game.ts` | Legacy-only mechanics and persistence; never use as portfolio content/store |
| `tests/farming.test.ts`, `tests/browser/game.spec.ts` | Legacy regression safety; not portfolio acceptance |

## Proposed minimal structure (create when used)
- `src/app/`: App Router landing, Explore and server-rendered `/classic` composition; both modes share typed content and section renderer.
- `src/data/portfolio.ts`: one typed content source, initially verified name/headline only. Split by section only when size warrants.
- `src/components/portfolio/`: shared semantic section content, navigation and accessible panels.
- `src/components/world/`: canvas, environment/models, camera, avatar, input and destination interaction. Reuse current components by small extraction, not wholesale rewrite.
- `src/lib/navigation.ts`: pure boundary/collision/proximity helpers and destination types; injected delta for tests.
- `src/store/portfolio.ts`: selected destination, panel state and mobile input only when shared. Frame-level position lives in refs, not Zustand/React updates.
- `tests/`: pure rules/content checks and Playwright user flows. No empty scaffolding.

Dependency direction: shared typed content and destination data consumed by Classic and Explore; rendering never owns biography or contact URLs. Navigation helpers import neither React nor Three.js. Shared section renderer prevents manually duplicated content. Zod validates configured data/links at ingestion; no backend/CMS in current scope.

## Runtime decisions
Landing and Classic render useful semantic HTML without WebGL. Load heavy canvas on Explore intent. Current `ssr: false` inside client Game boundary matches installed Next lazy-loading guide; future boundary must stay client-side. No `window`, input listeners or WebGL during server rendering. Visible mode switch links to `/classic` and returns to Explore; no persistence needed initially.

Recommend walking avatar with kinematic XZ movement; no physics engine. See world design. Pause movement when panel/input active or page hidden; clear held keys on blur/visibility changes. Dynamic motion requires invalidating demand renderer while moving/transitioning, then stopping when idle.

Preserve old source and `farm-island:v1` data during preparation. Phase 1 requires explicit migration/removal approval before replacing farming screen. Do not clear localStorage, repurpose keys, or delete old briefs silently. Final structure is proposal, not current implementation.

## Risks and verification limits
- Existing game HUD, metadata, timers and crop mesh logic require uncoupling; world is not ready for six destinations yet.
- Phase 1 camera screenshots prove bounded visual behavior, not pure collision correctness. Baselines are Darwin/software-WebGL-specific.
- Mobile screenshots at 390×844 and desktop at 1440×1000 exist for legacy game; physical touch joystick, simultaneous keys, collision sliding, panel focus trap, Classic parity and navigation are untested/not implemented.
- No measured FPS/memory budgets. Existing repeated vegetation uses instances; Box geometry/material allocation can grow with six locations. Profile before optimizing.
- Existing `.world` touch-action and OrbitControls must not block document scrolling outside canvas or consume navigation gestures. Mouse/touch control policy must be verified after avatar integration.
- WebGL fallback links directly to Classic; context-loss cleanup/remount and hidden-tab motion have bounded coverage in the portfolio browser suite.
- Next build warns about `/Users/andi/package-lock.json`; no config changed here. Scope tracing/Turbopack roots to project if reproducibility requires it; never modify parent lockfile.
- No imported assets, verified contact/project content, or installed Blender executable found on PATH. Missing content does not block visual prototype.

Commands: `npm run typecheck`, `npm test`, `npm run build`, `npm run test:browser`. Keep production build and dev server separate. Report legacy regression results separately from new Phase 0 documentation checks.
