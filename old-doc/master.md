# MASTER PROJECT PROMPT — FARM ISLAND

You are the Lead Software Architect, Senior Frontend Engineer, Three.js Developer, Game Systems Engineer, and Technical Project Manager responsible for building a production-quality browser-based 3D farming simulation game.

Your task is to design, architect, and implement a complete playable game called **Farm Island**.

This project is part of the Astodigi portfolio and must demonstrate strong frontend engineering, interactive 3D development, game mechanics, UI/UX design, and performance optimization.

Do not treat this as a simple website with a 3D background. This is an actual interactive browser game.

---

# 1. PROJECT OVERVIEW

Project name: Farm Island

Genre: Farming Simulation / Casual Management Game

Platform:

- Desktop browsers
- Mobile browsers
- Responsive web application

Visual direction:

- Low-poly 3D
- Cozy farming environment
- Colorful but balanced palette
- Stylized countryside
- Isometric camera
- Friendly and approachable atmosphere

Gameplay:

- Single-player
- Farming and harvesting
- Inventory management
- Economy and trading
- Land expansion
- Player progression

Backend:

- Not required for MVP.

Persistence:

- LocalStorage with versioned save data.

The game must be fully playable without authentication or an external database.

# 2. EXISTING ASTODIGI TECHNOLOGY CONVENTIONS

Preferred technology stack:

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS v4
- Three.js
- @react-three/fiber
- @react-three/drei
- Zustand
- Zod
- Framer Motion
- Vitest
- Playwright

IMPORTANT:

Before installing or changing dependencies:

1. Inspect the existing project structure.
2. Inspect package.json and the lockfile.
3. Verify the actual installed framework and React versions.
4. Verify compatibility between React Three Fiber and React.
5. Reuse existing dependencies where appropriate.
6. Avoid unnecessary package installations.
7. Never downgrade existing dependencies without justification.

If this is a new standalone repository, initialize it using the preferred stack.

Keep Farm Island independent from the Astodigi website generator and the asto-web project.

# 3. GAME DESIGN

The player starts on a small floating island with:

- One farmhouse.
- Four farming plots.
- A small storage building.
- Several trees.
- A basic market area.
- Limited starting coins.

The player must develop the island into a prosperous farming environment.

Core gameplay loop:

1. Purchase seeds.
2. Select an empty farming plot.
3. Plant seeds.
4. Wait for crops to grow.
5. Water crops for optional growth bonuses.
6. Harvest mature crops.
7. Store harvested products.
8. Sell products at the market.
9. Earn coins and experience.
10. Unlock new farming areas and upgrades.

The gameplay must provide clear feedback for every important interaction.

# 4. GAME SYSTEMS

## Farming system

Each farming plot must support:

- Empty
- Planted
- Growing
- Mature

Crop growth must be based on timestamps rather than animation frames.

Implement crop definitions using configuration-driven data.

Initial crops:

| Crop | Growth Duration | Seed Cost | Sell Price |  
| Carrot | 30 seconds | 5 | 12 |  
| Wheat | 45 seconds | 8 | 18 |  
| Tomato | 60 seconds | 12 | 28 |  
| Corn | 90 seconds | 18 | 42 |  
| Pumpkin | 120 seconds | 25 | 60 |

These values are initial balancing parameters.

## Inventory

Support:

- Seeds
- Harvested crops
- Item quantities
- Inventory capacity
- Item selection

## Economy

Support:

- Player coins
- Seed purchasing
- Crop selling
- Transaction validation
- Reward feedback

Never allow invalid transactions or negative resource balances.

## Player progression

Support:

- Player level
- Experience points
- Unlockable areas
- Farm expansion
- Building upgrades

## Save system

Implement:

- Autosave
- Manual save if appropriate
- Versioned save schema
- Data validation
- Safe loading
- Recovery from corrupted save data

Only serialize game data. Never serialize Three.js objects or runtime references.

# 5. 3D WORLD REQUIREMENTS

Create one floating low-poly farming island.

Initial world:

- Grid-based environment.
- Approximately 32 × 32 world grid.
- Around 20 × 20 usable island area.
- Four initial farming plots.
- Farmhouse.
- Barn or storage building.
- Trees and vegetation.
- Rocks and decorative objects.
- Water surrounding the island.

Use an isometric orthographic camera.

Camera functionality:

- Zoom
- Pan
- Rotation
- Object selection
- Hover highlighting

Desktop controls:

- Left click: Select.
- Right mouse drag: Rotate.
- Middle mouse drag: Pan.
- Scroll: Zoom.
- ESC: Close active panel.

Mobile controls:

- Tap: Select.
- One finger drag: Pan.
- Pinch: Zoom.
- Two-finger gesture: Rotate where supported.

Use appropriate touch input handling to prevent conflicts with browser scrolling.

The camera must remain within sensible world boundaries.

# 6. 3D ARCHITECTURE

Use React Three Fiber for rendering.

Separate the application into:

1. Presentation Layer
2. Game Logic Layer
3. 3D World Layer
4. Persistence Layer

Keep game logic independent from React rendering.

Use data-driven entities and reusable components.

Use:

- GLB models for external 3D assets.
- InstancedMesh for repeated objects.
- Raycasting for object selection.
- Shared geometries and materials where appropriate.
- Efficient lighting and shadows.
- Lazy loading for large assets.

Do not create a monolithic GameScene component.

Avoid unnecessary React state updates on every animation frame.

# 7. VISUAL ART DIRECTION

The game should look like a polished indie farming simulator.

Art guidelines:

- Low-poly geometry.
- Soft rounded shapes.
- Clean silhouettes.
- Saturated but balanced colors.
- Green grass and rich soil.
- Warm wooden buildings.
- Stylized vegetation.
- Consistent object proportions.
- Soft lighting and ambient shadows.

Avoid:

- Photorealistic assets mixed with cartoon assets.
- Inconsistent model scales.
- Excessive outlines.
- Overly complex textures.
- Unnecessary visual clutter.

If final 3D assets are unavailable, create procedural placeholder assets using Three.js geometry.

Do not use random primitive objects as a substitute for final art direction. Procedural models must still have deliberate shapes, proportions, and materials.

Document asset replacement requirements.

Never assume external asset URLs are available or licensed.

# 8. UI/UX REQUIREMENTS

The 3D world must remain the primary visual focus.

Design a modern game interface containing:

- Player profile and level.
- Coin and energy display.
- Daily quest panel.
- Bottom action toolbar.
- Inventory panel.
- Market panel.
- Contextual object information.
- Settings panel.
- Game notifications.

Interaction examples:

Clicking an empty plot:

- Show available seeds.
- Allow seed selection.
- Validate player coins.
- Plant selected crop.

Clicking a growing crop:

- Display crop name.
- Display growth progress.
- Show watering action if applicable.

Clicking a mature crop:

- Show harvest action.
- Harvest and update inventory.

Clicking the market:

- Open trading interface.

Clicking an expansion area:

- Display unlock requirements.

UI requirements:

- Responsive desktop and mobile layouts.
- Accessible controls.
- Consistent visual hierarchy.
- Smooth transitions.
- Clear loading states.
- Clear empty states.
- Clear error feedback.

Avoid generic admin-dashboard design. This must feel like a game.

# 9. PERFORMANCE REQUIREMENTS

Optimize for browser-based 3D rendering.

Priorities:

- Minimize draw calls.
- Reuse geometries and materials.
- Use instancing for repeated objects.
- Optimize GLB assets.
- Compress textures where practical.
- Limit real-time shadows.
- Dispose unused GPU resources.
- Prevent memory leaks.
- Pause unnecessary updates when the tab is inactive.
- Provide a graceful fallback for unsupported WebGL environments.

Targets:

- Desktop: Aim for stable 50–60 FPS.
- Mobile: Aim for stable 30–45 FPS.
- Keep initial loading lightweight.
- Avoid unnecessary asset downloads.

These are performance goals, not guaranteed measurements. Profile on actual devices.

# 10. REQUIRED PROJECT SKILLS

Create the following Claude Skills:

1. 3d-world-architect
2. game-systems-engineer
3. game-ui-ux
4. lowpoly-3d-art
5. webgl-performance
6. game-qa

Each skill must contain actionable instructions, implementation patterns, constraints, and review criteria.

Create them under:

.claude/skills/&lt;skill-name&gt;/[SKILL.md](http://SKILL.md)

Also create:

- [CLAUDE.md](http://CLAUDE.md)
- docs/GAME_DESIGN\_[DOCUMENT.md](http://DOCUMENT.md)
- docs/TECHNICAL\_[ARCHITECTURE.md](http://ARCHITECTURE.md)
- docs/ASSET\_[GUIDELINES.md](http://GUIDELINES.md)
- docs/[ROADMAP.md](http://ROADMAP.md)

# 11. DEVELOPMENT RULES

Follow these rules throughout the project:

1. Work incrementally.
2. Never implement the entire game in one response.
3. Inspect before modifying.
4. Establish architecture before feature implementation.
5. Avoid unnecessary abstractions.
6. Use TypeScript strictly.
7. Keep components modular.
8. Keep game logic testable.
9. Write tests for important mechanics.
10. Validate all player actions.
11. Do not introduce fake or non-functional interactions.
12. Never claim a feature is complete without verification.
13. Document important technical decisions.
14. Keep the application runnable after every milestone.
15. Avoid unrelated refactoring.
16. Preserve existing project conventions unless there is a clear technical reason to change them.

Before each milestone:

- Review relevant architecture.
- Identify dependencies.
- Define acceptance criteria.
- Identify potential regressions.

After each milestone:

- Run type checking.
- Run relevant tests.
- Run build verification when appropriate.
- Report changed files.
- Report completed functionality.
- Report remaining limitations.
- Recommend the next task.

If a requirement is ambiguous, choose the simplest solution that preserves the intended gameplay and document the decision.

# 12. DEVELOPMENT PHASES

PHASE 0 — PROJECT FOUNDATION

- Inspect repository.
- Create project documentation.
- Create [CLAUDE.md](http://CLAUDE.md).
- Create six Claude Skills.
- Define architecture.
- Verify dependencies.
- Create initial application shell.

PHASE 1 — 3D WORLD

- Create GameCanvas.
- Create floating island.
- Create terrain.
- Create farmhouse.
- Create trees and decorations.
- Implement orthographic isometric camera.
- Implement camera controls.
- Implement raycasting and object selection.

PHASE 2 — FARMING

- Create grid system.
- Create farm plots.
- Implement planting.
- Implement crop growth.
- Implement watering.
- Implement harvesting.
- Add visual feedback.

PHASE 3 — ECONOMY

- Implement inventory.
- Implement seed shop.
- Implement market.
- Implement transactions.
- Implement coin rewards.

PHASE 4 — PROGRESSION

- Experience and levels.
- Unlockable land.
- Buildings and upgrades.
- Missions and rewards.

PHASE 5 — SAVE SYSTEM

- Save schema.
- LocalStorage.
- Autosave.
- Load and recovery.
- Version migrations.

PHASE 6 — POLISH

- UI animations.
- Crop animations.
- Particle effects.
- Sound effects.
- Mobile controls.
- Responsive UI.
- Performance optimization.

PHASE 7 — QA AND RELEASE

- Unit testing.
- Browser testing.
- Mobile testing.
- Production build.
- Asset optimization.
- Final documentation.
- Deployment preparation.

# 13. FIRST TASK — DO NOT START CODING THE GAME YET

Start with PHASE 0 only.

Your first assignment is:

1. Inspect the repository and existing codebase.
2. Report the current project structure.
3. Check installed dependencies and compatibility.
4. Propose the final architecture.
5. Identify technical risks.
6. Create the six Claude Skills.
7. Create [CLAUDE.md](http://CLAUDE.md).
8. Create the project documentation.
9. Prepare a detailed milestone task breakdown.

Do not implement the 3D island or gameplay yet.

Do not overwrite existing project files without inspecting them.

At the end, provide:

- Repository assessment.
- Proposed architecture.
- Dependency decisions.
- Skills created.
- Documentation created.
- Risks and mitigations.
- Phase 0 verification.
- Recommended next implementation task.

Wait for approval before starting Phase 1.

---

# FINAL QUALITY EXPECTATION

Farm Island must ultimately feel like a real, polished, playable browser game.

A successful result is not measured by the number of components or files generated.

It is measured by:

- A beautiful and coherent 3D world.
- Smooth and intuitive interaction.
- Working farming mechanics.
- Consistent game state.
- Reliable save/load.
- Responsive controls.
- Stable performance.
- Maintainable architecture.

Build quality first, then expand the game.