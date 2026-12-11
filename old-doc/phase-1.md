Implement Phase 1: 3D World for Farm Island.

Read [CLAUDE.md](http://CLAUDE.md), the project documentation, and relevant Claude Skills first.

Build a playable 3D environment containing:

- One floating low-poly island.
- Stylized grass terrain and island cliffs.
- One farmhouse.
- One storage building.
- Trees, rocks, bushes, and decorations.
- Four empty farming plots.
- Orthographic isometric camera.
- Camera pan, zoom, and rotation.
- Raycasting-based object selection.
- Hover and selection indicators.

Technical requirements:

- Use React Three Fiber and Drei.
- Use reusable components.
- Keep the world data-driven.
- Use consistent world coordinates.
- Keep camera controls within world boundaries.
- Implement responsive canvas sizing.
- Use deliberate procedural geometry if custom GLB assets are not yet available.

Do not implement crop growth, inventory, economy, or progression yet.

The result must be visually coherent, interactive, and performant.

After implementation:

1. Run typecheck and relevant tests.
2. Run the application.
3. Verify camera controls.
4. Verify object selection.
5. Report changed files and known limitations.

Do not proceed to Phase 2 automatically.