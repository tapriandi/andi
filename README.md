# ANDI — Interactive 3D Portfolio

Current direction: [master-update-2.md](prompt/master-update-2.md). **Third-person farming upgrade in progress.** Rigged humanoid farmer is published; locomotion controller, perspective 360° camera, corrected entrances and farming action animation are implemented locally. Classic remains available without JavaScript or WebGL.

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

## Project docs
- [Design and missing owner content](docs/PORTFOLIO_DESIGN.md)
- [Architecture and repository audit](docs/TECHNICAL_ARCHITECTURE.md)
- [World layout and navigation](docs/WORLD_DESIGN.md)
- [Shared content schema](docs/CONTENT_SCHEMA.md)
- [Assets and manifest](docs/ASSET_GUIDELINES.md)
- [Approval-gated roadmap](docs/ROADMAP.md)
- [Portfolio Phase 4 implementation and verification](docs/PHASE_4_REPORT.md)
- [Farming Phase 6 polish report](docs/FARMING_PHASE_6_REPORT.md)
- [Farming Phase 7 release report](docs/FARMING_PHASE_7_RELEASE_REPORT.md)
- [Unified world Phase 1 report](docs/MASTER_UPDATE_1_PHASE_1_REPORT.md)
- [Third-person Phase 0 audit](docs/MASTER_UPDATE_2_PHASE_0_AUDIT.md)
- [Rigged farmer Phase 1 report](docs/MASTER_UPDATE_2_PHASE_1_REPORT.md)
- [Controller Phase 2 report](docs/MASTER_UPDATE_2_PHASE_2_REPORT.md)
- [Camera Phase 3 report](docs/MASTER_UPDATE_2_PHASE_3_REPORT.md)

Portfolio and game skills live under `.claude/skills/`. Farming Phase 4 progression and Phase 5 save/load were explicitly resumed from `old-doc/phase-4.md` and `old-doc/phase-5.md`. Save key remains `farm-island:v1`; legacy saves migrate in place only after valid parsing.

