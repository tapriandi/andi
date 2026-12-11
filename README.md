# ANDI — Interactive 3D Portfolio

Current direction: [master-update.md](master-update.md). **Farming Phase 5: save/load in progress.** Landing opens shared Farm Island world, Explore provides farming gameplay and progression, and Classic renders portfolio content without JavaScript or WebGL.

## Run application
Node.js 24 recommended (installed Vitest 5 requires Node ^22.12, ^24 or >=26); npm and `package-lock.json` only. Next.js alone accepts >=20.9, which does not cover the full development toolchain.

```sh
npm ci
npm run dev
# http://localhost:3002
npm run typecheck
npm test
npm run build
npm run test:browser
```

Browser tests start production server at `127.0.0.1:3012`; build first. Do not run dev/build concurrently using `.next`.

## Portfolio docs
- [Design and missing owner content](docs/PORTFOLIO_DESIGN.md)
- [Architecture and repository audit](docs/TECHNICAL_ARCHITECTURE.md)
- [World layout and navigation](docs/WORLD_DESIGN.md)
- [Shared content schema](docs/CONTENT_SCHEMA.md)
- [Assets and manifest](docs/ASSET_GUIDELINES.md)
- [Approval-gated roadmap](docs/ROADMAP.md)
- [Phase 4 implementation and verification](docs/PHASE_4_REPORT.md)

Portfolio and game skills live under `.claude/skills/`. Farming Phase 4 progression and Phase 5 save/load were explicitly resumed from `old-doc/phase-4.md` and `old-doc/phase-5.md`. Save key remains `farm-island:v1`; legacy saves migrate in place only after valid parsing.

