---
name: 3d-world-architect
description: Design portfolio island, camera, destination layout and world interaction boundaries.
---

## When to use
Portfolio scene/layout/camera work. Read docs/TECHNICAL_ARCHITECTURE.md and docs/WORLD_DESIGN.md; only approved milestone.

## Responsibilities and patterns
Separate canvas, environment, camera and input. Stable destination IDs, explicit footprints, XZ ground/Y up. Reuse existing procedural scene after uncoupling crops/store. Keep overview bounded and responsive. Pure collision/proximity rules independent from React/Three.js.

## Technical constraints
No SSR browser globals, render randomness or frame-level React state. Demand renderer invalidates during motion, stops idle. No physics engine without need. Classic/fallback cannot depend on WebGL. Preserve legacy source/saves until approved retirement.

## Common mistakes
Treating old farming phase numbers as portfolio progress; unbounded camera; mesh names as IDs; touch pan selecting objects; avatar moving behind dialogs; inaccessible destination labels.

## Validation checklist
Typecheck/tests/build; desktop/mobile visual inspection; camera limits, resize, raycast hover, drag rejection, collisions, interaction range and lifecycle cleanup as milestone requires. No FPS claim from screenshots.

## Definition of Done
Approved world scope renders coherently, IDs match navigation, fallback accessible, checks and limits reported. Stop before next phase.
