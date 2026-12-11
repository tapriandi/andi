---
name: game-qa
description: Verify Farm Island milestones with deterministic checks and real browser interaction.
---

## When to use
Milestone completion, regression fixes, release preparation or claims that game interactions work. Read phase acceptance criteria and docs/ROADMAP.md.

## Responsibilities and patterns
Match checks to implemented scope. Use npm run typecheck, npm test and npm run build. Foundation uses Node test runner; add Vitest for domain mechanics and Playwright for browser interactions when needed. Use injected clocks and deterministic fixtures. Test invalid actions and exact boundaries, not only happy paths.

## Constraints and quality
Never call static source checks browser coverage. No skipped/failing tests reported as passed. Do not claim FPS from emulation or WebGL success from HTTP 200. Keep production builds and dev servers separate when both write .next. Do not implement later phases to satisfy tests.

## Common mistakes
Sleep-based crop tests, brittle screenshot-only assertions, clicks without state assertions, missing touch/keyboard coverage, destructive save fixtures using real player data and unchecked console errors.

## Verification
World: camera limits, rotation/pan/zoom, drag-vs-select, hover, deselect, resize and WebGL fallback. Systems: timestamp thresholds, balances/capacity, duplicate rewards. Saves: reload, corrupt/unknown versions, quota failures and recovery preservation. UI: keyboard/focus, narrow screens and reduced motion. Check context loss and hidden-tab resume at relevant milestone.

## Definition of done
Report commands/results, tested viewport/device, failures, known gaps and next milestone. Stop for approval at phase boundary. Release requires real browser and production verification, not foundation checks alone.
