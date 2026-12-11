---
name: game-systems-engineer
description: Implement validated farming, inventory, economy, progression and save rules.
---

## When to use
Domain actions/configuration, shared game state or persistence changes. Read game design and architecture docs first. These systems are not implemented in Phase 0/1.

## Responsibilities and patterns
Keep rules pure TypeScript under src/game, independent of React/Three.js. Inject time for timestamp growth tests. Model plot states explicitly and use stable IDs. Validate action prerequisites before atomic updates; reject invalid quantities, non-finite numbers, negative balances and capacity overflow. Add Zustand only when shared state is needed, Zod at save/input boundaries.

## Constraints and quality
Serialize plain domain data only. Version saves and validate before use. Preserve malformed/unsupported original saves; catch storage access/quota failures without losing current session. Define unresolved balance rules with user before coding. Prefer small functions over generic systems frameworks.

## Common mistakes
Frame-based growth, rewarding twice, partial purchase mutation, trusting localStorage, overwriting corrupt saves, allowing negative elapsed time and storing scene references.

## Verification
Test exact growth/level thresholds, invalid IDs/quantities, insufficient funds, full inventory, duplicate actions, clock changes, malformed/unknown save versions and storage failures. Use injected clock, no real-time sleeps. Run typecheck/tests/build.

## Definition of done
Valid actions update once; invalid actions leave state unchanged with useful errors. Domain tests cover boundaries and failures. UI uses same rules; saves round-trip safely when approved milestone includes persistence.
