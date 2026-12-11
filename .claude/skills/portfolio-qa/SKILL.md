---
name: portfolio-qa
description: Verify portfolio milestones, navigation, content parity, accessibility and browser behavior.
---

## When to use
Milestone verification, regression checks or release claims. Read docs/ROADMAP.md and implemented scope first.

## Responsibilities and patterns
Use pure deterministic navigation/content tests and real Playwright interaction. Existing farming tests are legacy regression checks, not portfolio coverage. Run production build before browser tests; do not run dev/build concurrently against .next. Inspect screenshots after visual milestones.

## Technical constraints
No static-source checks described as gameplay/browser proof. No unmeasured FPS claims or emulation described as real-device testing. Fixtures use nonprivate data; never clear real player storage. Publication requires explicit approval.

## Common mistakes
Screenshot-only assertions, missing input blur/diagonal tests, focus lost after panel close, fallback depending on WebGL, mode content mismatch, fake links, hiding achievements in only one mode and overstated device coverage.

## Validation checklist
Run npm run typecheck, npm test, npm run build, npm run test:browser as applicable. Test keyboard/touch movement, collision/range, raycast drag rejection, resize, dialogs/Escape/focus, reduced motion, Classic parity, URL validation, empty achievements, context loss and hidden-tab resume when implemented. Record exact browser/viewports and gaps.

## Definition of Done
Report files/dependencies/checks/build results, failures, pending content and limitations. No later-phase code merely to make tests pass. Stop for next approval; release needs production, content/license and real-device review.
