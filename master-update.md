# FARM ISLAND — MASTER IMPLEMENTATION PROMPT

## UX Architecture, Routing, 3D Scene Transitions &amp; Immersive Navigation

You are a Senior Frontend Engineer, Creative Developer, and 3D Web Game Architect.

Your task is to improve and implement the existing Farm Island project into a cohesive 3D interactive experience that combines a cozy farming adventure with a professional developer portfolio.

This is an existing project. You must inspect and understand its current architecture before making changes.

Do not rebuild the project from scratch.

---

# 1. PROJECT VISION

Farm Island is a 3D cozy farming and exploration experience that also serves as an interactive developer portfolio.

The project has three primary experiences:


| Route      | Experience | Purpose                               |
| ---------- | ---------- | ------------------------------------- |
| `/`        | Home       | Cinematic introduction to Farm Island |
| `/explore` | Explore    | Full interactive gameplay             |
| `/clasic`  | Classic    | Traditional professional portfolio    |


The goal is to create an experience where visitors can:

1. Discover Farm Island through a cinematic landing page.
2. Enter the island and play as a character.
3. Explore different areas.
4. Complete quests and mini-games.
5. Earn XP, coins, and seasonal points.
6. Discover the developer's projects and professional background.
7. Access a conventional portfolio when needed.

The final product should feel like one cohesive world, not three disconnected websites.

## Locked Design Decisions

These decisions have already been made and must not be changed without explicit approval.

### Decision 1: Same World

Home and Explore use the same island world.

- Home is the cinematic presentation mode.
- Explore is the interactive gameplay mode.
- Pressing PLAY NOW activates gameplay in the existing world.
- Avoid recreating the 3D scene unnecessarily.
- Preserve player position and valid world state across supported transitions.

### Decision 2: Immersive Navigation

Primary website navigation is hidden during active gameplay.

- Gameplay HUD remains visible.
- Pause Menu becomes the main navigation entry point.
- Visitors can access Home, Classic, Leaderboard, and Settings through Pause Menu.
- Home and Classic may use conventional navigation.

---

# 2. PHASE 0 — PROJECT AUDIT (MANDATORY)

Before writing or modifying code, inspect the entire existing project.

Do not assume the project uses a particular rendering engine, framework, or state management library.

Inspect:

### Project Architecture

- Framework and version.
- Routing architecture.
- Existing layouts and page structure.
- State management.
- Styling conventions.
- Component organization.
- Existing dependencies.

### 3D Architecture

- Rendering engine.
- Main game canvas.
- Scene initialization.
- Camera implementation.
- Character controller.
- Animation system.
- Asset loading.
- Lighting and environment.
- Existing game loop.
- Event listeners and cleanup.

### Existing Routes

Inspect:

- `/`
- `/explore`
- `/clasic`

Understand what each route currently does and identify reusable implementations.

### Existing Gameplay

Inspect:

- Player movement.
- Camera controls.
- Interaction system.
- Farming mechanics.
- Inventory.
- Quests.
- Player progression.
- Existing persistence.

### Technical Risks

Identify:

- Duplicate scene initialization.
- Duplicate WebGL renderers.
- Duplicate game loops.
- Unnecessary page reloads.
- State loss during navigation.
- Performance bottlenecks.
- Mobile compatibility issues.
- Unused or duplicated components.

### Phase 0 Deliverables

Before implementation, report:

1. Current architecture.
2. Current route behavior.
3. Existing 3D scene lifecycle.
4. Existing state management.
5. Reusable components.
6. Technical limitations.
7. Proposed architecture.
8. Implementation phases.
9. Files expected to change.
10. Potential risks and recommended solutions.

**STOP AFTER PHASE 0.**

Do not implement major changes until the audit and implementation plan have been presented and approved.

---

# 3. EXPERIENCE ARCHITECTURE

The application should distinguish between three experiences:

### Home Presentation Mode

- Cinematic camera.
- Ambient environment.
- Minimal interface.
- Gameplay controls disabled.
- Gameplay HUD hidden.

### Active Gameplay Mode

- Player controls enabled.
- Gameplay camera active.
- Gameplay HUD visible.
- Character interactions enabled.
- Website navigation hidden.

### Paused Gameplay Mode

- Player movement disabled.
- Gameplay interactions disabled.
- World remains visible.
- Pause Menu displayed.
- Navigation options available.

Classic Portfolio remains a separate conventional web experience.

## Suggested Experience States

Use an appropriate typed state model based on the existing architecture.

Possible states:

- `home`
- `exploring`
- `paused`
- `transitioning`
- `loading`

Avoid inconsistent state combinations.

For example, gameplay controls must not remain active while the game is paused or transitioning.

## Suggested Component Architecture

Adapt these names to the existing codebase instead of forcing a new structure.

- `GameWorld`
- `HomeExperience`
- `ExploreExperience`
- `ClassicPortfolio`
- `GameSessionProvider`
- `SceneTransition`
- `PauseMenu`
- `GameHUD`
- `PlayerController`
- `CameraController`

The architecture should support shared world rendering without unnecessary remounting.

---

# 4. ROUTE 1 — HOME (`/`)

## Purpose

Home is the first impression of Farm Island.

It introduces the world, establishes the visual identity, and invites visitors to start exploring.

It is not a separate gameplay scene.

## Visual Direction

- Full-screen 3D island.
- Cozy and colorful environment.
- Stylized low-poly or polished cartoon 3D aesthetic.
- Cinematic camera movement.
- Soft lighting.
- Water, clouds, trees, grass, and ambient environmental animation.
- Natural movement in the environment.
- Clean, minimal interface.

## Layout

### Header

- Farm Island logo.
- Home.
- Classic.
- Sound toggle.

Avoid showing the entire gameplay navigation system.

### Hero

Headline:

"Your Little World of Adventure"

Supporting text:

"Explore, grow, discover, and create your own story."

Primary CTA:

`PLAY NOW`

Secondary CTA:

`VIEW PORTFOLIO`

### Island Presentation

- Show the main island.
- Character can be visible in the environment.
- Camera slowly moves or follows a cinematic path.
- Important island areas should be visible from a distance.
- The environment should feel alive.

### Optional Information

- Continue Adventure.
- Player level.
- Small leaderboard preview.
- Short developer introduction.

Do not overload the Home screen with information.

## Home Interactions

### PLAY NOW

This action must:

1. Prevent repeated clicks.
2. Start the transition to gameplay.
3. Switch the camera from cinematic to playable mode.
4. Enable character controls.
5. Show gameplay HUD.
6. Change experience state to `exploring`.

The same world should be reused wherever the existing architecture permits.

### VIEW PORTFOLIO

Navigate to `/clasic`.

Persist the current session if necessary.

### SOUND

Provide an accessible sound toggle.

Respect the user's audio preference where appropriate.

## Performance

Home should display quickly.

Do not initialize unnecessary gameplay systems before they are required.

Use progressive loading and reuse already loaded assets.

---

# 5. ROUTE 2 — EXPLORE (`/explore`)

## Purpose

Explore is the primary interactive gameplay experience.

The player can move around the island, interact with the environment, complete challenges, and discover portfolio content.

## World Structure

The island should contain the following areas.

### A. Main Farm

- Farming plots.
- Planting.
- Watering.
- Crop growth.
- Harvesting.
- Farm decorations.

Initial crops:

- Carrot.
- Tomato.
- Corn.
- Strawberry.
- Pumpkin.

### B. Village

- NPC interactions.
- Quest board.
- Shop.
- Social environment.
- Village decorations.

### C. Forest

- Collectibles.
- Treasure hunting.
- Hidden locations.
- Exploration quests.

### D. Beach

- Fishing.
- Beach collectibles.
- Relaxing environment.
- Additional mini-games.

### E. Developer House

An interactive showcase of the developer's identity.

Include:

- Introduction.
- Professional background.
- Technical skills.
- Development interests.

### F. Project Exhibition

Display selected developer projects as interactive objects.

Each project should have:

- Project name.
- Short description.
- Technologies.
- Preview.
- Link to its detailed portfolio page.

Use verified project information. Never invent awards, clients, testimonials, or achievements.

## Player Controls

Desktop:

- WASD / Arrow Keys: Movement.
- Mouse: Camera control, where supported.
- E: Interact.
- Space: Jump.
- ESC: Pause.

Mobile:

- Virtual joystick.
- Touch interaction button.
- Pause button.
- Responsive HUD.

Follow the existing input architecture.

Avoid conflicts between keyboard controls and UI inputs.

## Gameplay HUD

### Top Left

- Player avatar.
- Username.
- Level.
- XP progress.

### Top Right

- Coins.
- Seasonal points.
- Pause button.

### Bottom Left

- Movement controls on mobile.
- Optional minimap.

### Bottom Right

- Contextual interaction.
- Inventory shortcut.

### Quest Indicator

- Active quest.
- Quest progress.
- Reward preview.

HUD must remain unobtrusive and responsive.

## Gameplay Interaction

All gameplay interactions must use the existing interaction architecture or a consistent reusable interaction system.

Examples:

- Interact with NPC.
- Plant seeds.
- Water crops.
- Harvest crops.
- Open treasure chests.
- Collect items.
- Start mini-games.

Do not implement each interaction as an isolated hardcoded system if a shared interaction pattern is practical.

---

# 6. ROUTE 3 — CLASSIC (`/clasic`)

## Purpose

Classic is a conventional professional portfolio.

It must prioritize clarity, readability, performance, and professional presentation.

It is not another 3D gameplay scene.

## Sections

### Hero

- Andi.
- Frontend Developer &amp; Creative Developer.
- Professional introduction.
- View Projects.
- Contact Me.

### Selected Projects

Examples:

- Farm Island.
- Astodigi.
- Wira Healthcare.
- Other verified projects.

### Professional Experience

- Company.
- Role.
- Responsibilities.
- Relevant achievements.

### Skills &amp; Technologies

- Frontend development.
- Creative development.
- 3D web experiences.
- Tools and technologies.

### About

- Professional background.
- Development interests.

### Contact

- Email.
- GitHub.
- LinkedIn.
- Other verified public links.

Use only verified information already available in the project or explicitly provided by the developer.

## Navigation

Classic should have conventional visible navigation.

Include a clear action:

`RETURN TO ISLAND`

This should take visitors back to `/explore` or `/` according to the intended entry behavior.

Prefer returning to the previous valid gameplay session when available.

---

# 7. IMMERSIVE NAVIGATION &amp; PAUSE MENU

During active gameplay:

- Hide primary website navigation.
- Keep gameplay HUD visible.
- Provide a clear Pause button.
- Support ESC on desktop.

## Pause Menu

Title:

`FARM ISLAND`

Options:

1. Resume Adventure.
2. Return Home.
3. Classic Portfolio.
4. Leaderboard.
5. Settings.

Footer:

- Username.
- Player level.
- Save status.

## Visual Direction

- Cozy game-inspired interface.
- Semi-transparent dark background.
- Soft rounded panels.
- Subtle blur where supported.
- Clear hierarchy.
- Smooth opening and closing animations.
- Accessible contrast.
- Keyboard focus states.

## Pause Behavior

When paused:

- Freeze player movement.
- Disable gameplay interactions.
- Preserve camera position.
- Preserve world state.
- Keep the 3D world visible in the background.
- Avoid destroying the game scene.

When resumed:

- Close the menu.
- Restore gameplay state.
- Re-enable controls.
- Continue from the previous valid position.

Do not let the game accidentally resume while another modal is open.

---

# 8. ROUTING &amp; SCENE TRANSITIONS

This is one of the most important parts of the implementation.

Home and Explore must feel like two modes of the same world.

## A. Home → Explore

Transition name: `Enter Adventure`

Sequence:

1. User clicks PLAY NOW.
2. Prevent repeated activation.
3. Begin subtle visual transition.
4. Camera moves from cinematic framing toward the playable camera position.
5. Ensure the world and character are ready.
6. Enable player controls.
7. Reveal gameplay HUD.
8. Set experience state to `exploring`.

Target duration: approximately 1–2 seconds, depending on actual readiness.

The transition should feel like entering the island, not loading a different game.

## B. Explore → Pause

1. Player presses ESC or Pause.
2. Freeze movement.
3. Disable interactions.
4. Preserve camera and player position.
5. Display Pause Menu.
6. Keep the world visible.

## C. Explore → Home

1. Open Pause Menu.
2. Select Return Home.
3. Persist valid gameplay state.
4. Transition camera into cinematic mode.
5. Disable gameplay controls.
6. Hide gameplay HUD.
7. Set experience state to `home`.

Reuse the same world instance where technically feasible.

## D. Explore → Classic

1. Open Pause Menu.
2. Select Classic Portfolio.
3. Save the current session.
4. Navigate to `/clasic`.
5. Display the conventional portfolio.

## E. Classic → Explore

1. Click Return to Island.
2. Navigate to `/explore`.
3. Restore the world and valid player state.
4. Restore the camera and player position.
5. Enable gameplay only after the world is ready.

## F. Explore → Leaderboard

Leaderboard can be displayed as:

- A dedicated route.
- An in-game overlay.
- An interactive terminal inside the world.

Choose the approach that best fits the existing architecture.

If using a dedicated route, preserve the current game session and return to the previous gameplay state when possible.

## Transition Engineering Requirements

- Avoid unnecessary full page reloads.
- Avoid duplicate game canvases.
- Avoid duplicate WebGL renderers.
- Avoid duplicate animation loops.
- Avoid duplicate event listeners.
- Prevent camera jumps.
- Preserve valid game state.
- Handle loading errors.
- Handle interrupted transitions.
- Prevent repeated transition activation.
- Respect reduced-motion preferences.

If the existing routing architecture cannot preserve the same scene instance, implement a robust alternative using a shared persistent world shell or state restoration.

Do not claim true scene-instance persistence unless it is actually implemented and tested.

---

# 9. SUPPORTING ROUTES

Prepare the architecture for these supporting routes:


| Route                 | Purpose               |
| --------------------- | --------------------- |
| `/leaderboard`        | Player rankings       |
| `/profile/[username]` | Player profile        |
| `/projects/[slug]`    | Project detail        |
| `/about`              | Developer information |


Do not build all supporting routes immediately if they are outside the approved phase.

Focus on the primary three experiences first.

---

# 10. PLAYER PROGRESSION &amp; SCORING

Maintain three separate values.

### Lifetime XP

- Permanent progression.
- Determines player level.
- Never resets between seasons.

### Seasonal Points

- Used for weekly or monthly competitions.
- Resets according to season rules.
- Used for seasonal leaderboard rankings.

### Coins

- In-game currency.
- Used for purchasing items and other game features.
- Not a leaderboard score.

Example rewards:


| Activity          | Lifetime XP | Seasonal Points |
| ----------------- | ----------- | --------------- |
| Plant crop        | +2          | +2              |
| Water crop        | +2          | +2              |
| Harvest crop      | +10         | +10             |
| Discover location | +25         | +25             |


Actual rewards should be configurable and validated server-side.

## Level Progression

Use the existing progression system if present.

If no progression system exists, the proposed thresholds are:


| Level | Required Total XP |
| ----- | ----------------- |
| 1     | 0                 |
| 2     | 100               |
| 3     | 250               |
| 4     | 450               |
| 5     | 700               |
| 6     | 1000              |
| 7     | 1350              |
| 8     | 1750              |
| 9     | 2200              |
| 10    | 2700              |


Do not overwrite existing progression data without approval.

---

# 11. GAME STATE &amp; PERSISTENCE

Separate presentation state from persistent gameplay state.

## Presentation State

Examples:

- Current route.
- Experience mode.
- Camera mode.
- Menu visibility.
- Transition state.
- HUD visibility.

## Persistent Gameplay State

Examples:

- Player position.
- Player progression.
- Lifetime XP.
- Seasonal points.
- Coins.
- Inventory.
- Farm plots.
- Quests.
- Achievements.
- Collectibles.

## Persistence Rules

- Route changes must not reset gameplay data.
- Preserve player position when possible.
- Restore valid game state after navigation.
- Handle guest sessions.
- Avoid duplicate reward events.
- Validate persistent actions.
- Handle save failures gracefully.

If Supabase or another backend is already integrated, inspect and reuse it.

If backend persistence is not yet implemented, establish a clean abstraction so local development state can later be replaced with server-authoritative persistence.

Never allow the client to directly assign authoritative player scores.

Use server-side validation, idempotency, and appropriate anti-cheat controls when persistent rewards are implemented.

---

# 12. PERFORMANCE &amp; RESPONSIVE DESIGN

## Performance

- Load essential Home assets first.
- Defer unnecessary gameplay systems.
- Reuse assets between Home and Explore.
- Avoid unnecessary scene remounts.
- Optimize 3D models.
- Optimize textures.
- Optimize lighting and shadows.
- Avoid excessive render loops.
- Clean up listeners and resources correctly.
- Avoid unnecessary dependencies.

## Responsive Design

Support:

- Desktop.
- Laptop.
- Tablet.
- Mobile.

Mobile must have:

- Touch movement.
- Interaction button.
- Pause button.
- Responsive HUD.
- Usable menus.
- Appropriate camera behavior.

## Accessibility

- Keyboard navigation for UI.
- Visible focus states.
- Readable contrast.
- Reduced-motion support.
- Clear interaction feedback.
- Avoid relying exclusively on color to communicate status.

## Fallbacks

Handle:

- WebGL unavailable.
- Asset loading failure.
- Network failure.
- Missing player session.
- Invalid saved player position.
- Failed persistence.
- Unsupported device capabilities.

Provide graceful fallback UI rather than a blank screen.

---

# 13. IMPLEMENTATION PHASES

Work incrementally.

Do not implement everything in one large change.

## Phase 0 — Audit

Inspect and report the existing architecture.

STOP for approval.

## Phase 1 — Experience Architecture

Establish shared world architecture and presentation/gameplay states.

## Phase 2 — Home Experience

Implement cinematic presentation and PLAY NOW behavior.

## Phase 3 — Explore Experience

Implement or refine gameplay HUD, controls, and interaction.

## Phase 4 — Immersive Navigation

Implement Pause Menu and navigation behavior.

## Phase 5 — Scene Transitions

Implement all primary transitions and state restoration.

## Phase 6 — Classic Integration

Refine the professional portfolio and Return to Island behavior.

## Phase 7 — Persistence

Implement or refine game state persistence and progression integration.

## Phase 8 — Performance &amp; QA

Test the complete experience across supported devices.

For every phase:

1. Explain intended changes.
2. Identify affected files.
3. Implement changes.
4. Run relevant checks.
5. Report completed functionality.
6. Report failed tests.
7. Report limitations.
8. List remaining tasks.

Wait for approval before major architectural changes or scope expansion.

---

# 14. ACCEPTANCE CRITERIA

The implementation is complete only when the following criteria are satisfied.

### Home

- Home shows the island in cinematic mode.
- Home has PLAY NOW and VIEW PORTFOLIO.
- Gameplay HUD is hidden.
- Gameplay controls are disabled.
- Initial experience loads efficiently.

### Explore

- Gameplay is active.
- Player movement works.
- Camera works.
- Interaction system works.
- HUD displays correctly.
- Mobile controls work.

### Same World

- Home and Explore share the same world implementation.
- PLAY NOW does not unnecessarily recreate the world.
- Player position is preserved across supported transitions.
- No duplicate canvas or renderer is created.
- No duplicate game loop is created.

### Immersive Navigation

- Primary website navigation is hidden during active gameplay.
- Pause Menu is accessible.
- Pause freezes gameplay correctly.
- Resume restores gameplay correctly.
- Home and Classic are accessible from Pause Menu.
- Leaderboard and Settings are accessible through the intended interface.

### Classic

- Classic remains a conventional professional portfolio.
- Content is readable.
- Projects are displayed correctly.
- Return to Island works.

### Persistence

- Valid player state survives supported route changes.
- Progression values remain separate.
- Failed saves are handled gracefully.
- Duplicate rewards are prevented where backend rewards are implemented.

### Quality

- Browser refresh works.
- Browser back/forward behavior is handled.
- Mobile layout is usable.
- Reduced-motion preference is respected.
- Loading failures have graceful fallbacks.
- Relevant checks and tests pass.

Do not mark an item complete unless it has actually been implemented and tested.

---

# 15. ENGINEERING RULES

1. Preserve existing functionality.
2. Do not rebuild from scratch.
3. Do not assume the existing tech stack.
4. Follow the existing code conventions.
5. Reuse existing dependencies where possible.
6. Avoid unnecessary dependencies.
7. Keep TypeScript types explicit and maintainable.
8. Avoid duplicated configuration.
9. Handle loading and error states.
10. Do not use fake data as real leaderboard data.
11. Do not invent professional achievements or project information.
12. Do not silently skip failed tests.
13. Do not perform destructive changes without approval.
14. Do not refactor unrelated modules.
15. Do not claim functionality is complete without verification.

---

# 16. FINAL EXPERIENCE GOAL

The ideal visitor journey:

1. A visitor opens Farm Island.
2. They see a beautiful cinematic island.
3. They understand the concept immediately.
4. They click PLAY NOW.
5. The camera smoothly transitions into the playable view.
6. They enter the same island as a playable character.
7. They explore, farm, discover, and complete challenges.
8. The traditional website navigation is hidden.
9. They press Pause.
10. They can return Home, open Classic Portfolio, view Leaderboard, or adjust Settings.
11. Their valid gameplay progress is preserved.

The experience should combine:

- The warmth of a cozy farming game.
- The immersion of a 3D exploration world.
- The usability of a professional web application.
- The creativity of an interactive developer portfolio.

**Start with Phase 0 only. Audit the existing project and present your findings and implementation plan. Do not modify code until approval is given.**