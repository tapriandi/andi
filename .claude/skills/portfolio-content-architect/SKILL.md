---
name: portfolio-content-architect
description: Define and validate shared verified portfolio content for Explore and Classic.
---

## When to use
Profile, skill, project, experience, achievement, contact or content-schema work. Read docs/CONTENT_SCHEMA.md and docs/PORTFOLIO_DESIGN.md.

## Responsibilities and patterns
One typed data source, shared semantic section renderer. Zod at ingestion/build boundary. Stable unique IDs and checked project references. Optional fields omitted when unknown; hide empty achievements in both modes/world navigation.

## Technical constraints
Never invent biography, expertise percentages, employers, results, metrics or contacts. Do not expose confidential employer work. HTTPS external URLs only, no credentials or unsafe schemes; validate email separately. Check asset existence/rights. Missing content is pending, not fake demonstration claims. No external lookup publishing private project/user details.

## Common mistakes
Deriving proficiency from dependencies; guessed handles; placeholder links; duplicated contact records; absent end date silently claiming current employment; broken image URLs; content drift across modes.

## Validation checklist
Test missing fields, unsafe URLs, malformed dates/ranges, duplicate IDs, dangling references, absent achievements and shared-mode parity. Run typecheck/tests/build. Verify public copy with supplied facts; record pending content.

## Definition of Done
Both modes consume same validated content, unsupported claims/links absent, missing owner inputs explicit, tests pass. No publication without permission.
