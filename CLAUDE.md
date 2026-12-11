# ANDI — Interactive 3D Portfolio

## Authority and scope
`master-update.md` is current product brief. User explicitly resumed farming milestones from `old-doc/phase-*.md`; approved farming Phase 4 and Phase 5 now extend existing farming systems without backend or multiplayer. Portfolio docs remain valid for `/classic` and portfolio routes.

Current milestone: Farming Phase 5 save/load implementation after user approval. `/` opens shared Farm Island world, `/explore` runs farming gameplay, and `/classic` serves portfolio without JavaScript or WebGL. Do not build farming Phase 6 without separate approval.

## Read first
Read `AGENTS.md`, `docs/TECHNICAL_ARCHITECTURE.md`, `docs/PORTFOLIO_DESIGN.md`, `docs/WORLD_DESIGN.md`, `docs/CONTENT_SCHEMA.md` and approved roadmap phase. Follow installed Next.js documentation before related code changes.

## Rules
- Independent project; never import sibling private source or generator internals.
- npm and existing lockfile only. Inspect installed versions/peers before changes; no speculative packages or directories.
- Strict TypeScript. Typed portfolio content shared by Explore and Classic; no manually duplicated biography/projects.
- Never invent personal details, proficiency percentages, employment, metrics, testimonials or achievements. Missing content stays explicitly pending or hidden.
- Validate external URLs; never publish confidential employer information. Deployment/publication requires permission.
- Keep content, navigation rules, rendering and HTML panels separate. No per-frame React state, SSR browser globals or render-time randomness.
- XZ ground, Y up, centered origin; one unit per tile. Stable IDs, explicit footprints and deterministic placement.
- Keyboard/touch alternatives, visible focus, reduced motion, loading/error/context-loss fallback. Classic must work without WebGL.
- Preserve existing farming source and `farm-island:v1` saves during Phase 0. Later removal/overwrite requires explicit approval; never repurpose its storage key for portfolio.
- Prefer native CSS and current dependencies. No physics engine, Framer Motion or assets without demonstrated need.

## Skills
Portfolio work: `3d-world-architect`, `creative-portfolio-engineer`, `portfolio-content-architect`, `lowpoly-3d-art`, `webgl-performance`, `portfolio-qa`. Read relevant skill before work. Existing `game-*` skills apply only to explicitly requested legacy maintenance.

## Checks
`npm run typecheck`, `npm test`, `npm run build`, `npm run test:browser`.
Run browser suite after production build; do not run dev/build concurrently against `.next`. Existing browser suite tests legacy game, not portfolio acceptance. Report files, dependencies, checks, failures, limitations and next approval gate. Never infer real-device FPS from emulation.
