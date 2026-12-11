---
name: creative-portfolio-engineer
description: Build portfolio navigation, destination interactions, accessible panels and mode switching.
---

## When to use
Avatar/input/proximity work, portfolio UI panels, landing or Explore/Classic switching. Read current roadmap, design and world contracts first.

## Responsibilities and patterns
Use lightweight kinematic avatar, normalized delta-based movement and pure collision helpers. Refs for frame motion; Zustand only shared UI state. Stable destination IDs connect world and semantic HTML. One shared content renderer for both modes. Lazy-load heavy canvas on Explore intent.

## Technical constraints
Do not add physics/pathfinding/Framer Motion speculatively. Clear keys on blur/hidden tab; pause input for dialogs/text fields. Do not intercept Enter on focused HTML controls. Focus entry/return, Escape, visible close, mobile directional controls and reduced motion required. Legacy save keys never reused.

## Common mistakes
Duplicating biography per mode, per-frame store writes, diagonal speed boost, tunneling, browser arrow scrolling during active movement, blocked Classic access and decorative controls with no action.

## Validation checklist
Test normalized movement, bounds/collisions/proximity, repeated interaction, hidden-tab resume, keyboard/touch, panel focus and close, mode parity and unsupported WebGL. Run typecheck/tests/build and browser flows for implemented scope.

## Definition of Done
Visitors reach approved destinations predictably with accessible alternatives; panels use shared data, inputs never conflict, checks/limits reported. Stop at milestone gate.
