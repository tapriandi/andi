# Portfolio roadmap

`new-master.md` governs this roadmap. Phase numbers below replace former farming milestones; `phase-*.md`, `master.md` and game design remain historical. No game phase is automatically a completed portfolio phase. Approval required between every milestone.

## Phase 0 — repository audit and architecture
Audit installed packages/peers/runtime, reusable source, assets and risks. Prepare CLAUDE.md, six portfolio skills, design, architecture, schema, world layout, asset pipeline and this roadmap. Update foundation checks without replacing legacy regression tests. No portfolio application code, package installs, source deletion or save migration.
Gate: typecheck, foundation/domain tests and production build; existing browser regressions reported as legacy coverage. List missing owner content. Stop for approval.

## Phase 1 — visual prototype
Approved and implemented 2026-12-08. `/` now renders portfolio; no legacy source deleted or storage touched. New procedural environment uses five active destinations plus inactive garden. Camera reused with responsive overview fit. No dependencies added. Browser suite selects `portfolio.spec.ts`; original `game.spec.ts` retained but not run against replaced route. Verification details: `docs/PHASE_1_REPORT.md`.
First obtain explicit approval for replacing legacy farming presentation and eventual source cleanup; preserve old localStorage key/data. Extract environment from crop/store dependencies using smallest practical diff. Build art-directed terrain, paths, house, workshop, exhibition, office, optional gallery slot, lighthouse, vegetation, bounded responsive isometric camera and lighting. Use deliberate procedural geometry until verified assets available. No navigation avatar, complete portfolio panels or invented content.
Gate: desktop/mobile visual browser inspection, camera/resize/loading/error checks; clear report of retained legacy files and actual assets. Stop.

## Phase 2 — navigation and interaction
Walking avatar recommendation; pure boundary/collision/proximity rules, WASD/arrows, E/Enter, mobile directional controls, camera behavior, hover/raycast selection, destination detection and meaningful prompts. Minimal factual interaction feedback only; no fabricated biography. Accessible destination navigation, panel/input suppression and reduced motion apply immediately.
Gate: movement normalization, collision/boundary/large-delta tests; desktop/touch browser input, interaction range, focus, blur/hidden-tab resume and WebGL fallback. Stop.

## Phase 3 — portfolio content
Implemented and rechecked 2026-12-09. Explore uses one Zod-validated typed content source and shared semantic section renderer for About, Skills, Projects/details, Experience timeline, optional Achievements and Contact. Missing verified owner content remains pending; empty achievements stay hidden. Checks cover schema failures, claim safety, link and media validation, IDs/references/dates, dialog focus/Escape, movement suppression and mobile scrolling. `npm run typecheck`, `npm test` (24), `npm run build`, `npm run test:browser` (5) passed. Report: `docs/PHASE_3_REPORT.md`. No Classic route or cross-mode parity: Phase 4 not started. Await explicit approval.

## Phase 4 — Classic portfolio
Completed and verified 2026-12-09. `/classic` is an independent server-rendered route with no client components; semantic content and hash navigation work with JavaScript disabled and require no WebGL. Landing links to Explore and Classic without loading the canvas; Explore defers its world until its route. Classic and Explore use the same content source, availability rules, destination IDs and `PortfolioSection` renderer. Achievements stay hidden while empty in both modes. Explore loading, WebGL failure and context-loss fallbacks link directly to Classic; `/explore` includes a no-script Classic link. Responsive Classic layout uses keyboard-accessible section anchors and visible focus. Verification: `docs/PHASE_4_REPORT.md`. Stop; Phase 5 requires separate approval.

## Phase 5 — polish and performance
Approved by user request on 2026-12-09; now in progress. Keep this phase to measured rendering/lifecycle improvements, meaningful transitions/environment animation, optional licensed audio with mute only if real licensed assets are supplied, loading refinements and mobile tuning. No speculative packages, LOD, postprocessing or physics.
Gate: reduced-motion behavior, user-gesture audio if added, context-loss/remount, memory/draw-call/frame-time measurements on named browser/device. Distinguish software emulation from real hardware. Desktop 50–60/mobile 30–45 FPS are targets, not claims. Report findings and stop before Phase 6.


## Phase 6 — QA and release
Content/disclosure/license review, unit/integration/Playwright suites, accessibility/responsive/device tests, production build and deployment instructions. Fix critical failures, document untested devices and known limits. Deployment/publication only after separate permission.

## Missing decisions/content
Biography/location/avatar rights; verified skills/projects/experience/achievements/contact; public language/final copy; approval to retire farming presentation/source. Visual prototype can proceed with supplied name/headline and neutral destination labels, not fake credentials.
