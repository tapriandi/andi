---
name: game-ui-ux
description: Build accessible responsive Farm Island HUD, contextual panels and feedback.
---

## When to use
Game shell, HUD, inventory/shop/settings panels, notifications or input accessibility. Read game design and approved phase first.

## Responsibilities and patterns
Keep world primary. Use HTML buttons/forms for controls with labels, visible focus and keyboard alternatives. Bind real state/actions only. Show loading, empty, success and error states. Use responsive layouts and readable contrast. Panels dismiss with Escape and restore focus; modal dialogs contain focus. Prefer native HTML and CSS over dependencies.

## Constraints and quality
No fake coin counts, pretend play controls or later-phase panels without working systems. Keep world events separate from HTML controls. Respect reduced motion and avoid color-only state. Keep touch targets usable; do not disable browser gestures outside canvas.

## Common mistakes
Admin-dashboard layouts, hover-only actions, modal focus escaping, overlays blocking all world interaction, stale crop progress and announcing every frame to screen readers.

## Verification
Run typecheck/tests/build. Check keyboard-only flow, focus return, Escape, accessible names, narrow/tall screens, 200% zoom, reduced motion and touch. Verify failures produce actionable feedback, not silent state changes.

## Definition of done
Every visible action works or clearly states unavailable scope. Responsive UI stays usable without pointer/hover. Browser checks and unverified accessibility limits documented.
