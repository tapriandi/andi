# ANDI — Interactive 3D Portfolio

## Authority and scope
`prompt_assets/new concept/farms new.md` is current product brief. It supersedes older implementation sequencing while preserving working farming systems, saves, and portfolio content. `prompt/master-update-2.md`, `master-update-1.md`, `master-update.md` and `old-doc/phase-*.md` are historical references unless user explicitly returns to them.

Current milestone: new-concept Phase 1 connected-world foundation. Phase 0 audit: `docs/NEW_CONCEPT_PHASE_0_AUDIT.md`. Only Vegetable Garden receives production-level detail; Fruit Orchard, Animal Ranch, Forest & Fishing, and Village & Harbor remain visible locked blockouts. Camera collision, true tool visuals and soil-preparation state remain incomplete.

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
