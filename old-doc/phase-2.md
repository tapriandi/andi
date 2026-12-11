Implement Phase 2: Farming Mechanics.

Read the game design document and relevant Skills.

Implement:

- Grid-based farm plot data.
- Empty, planted, growing, and mature crop states.
- Five configurable crop definitions.
- Seed purchasing validation.
- Planting interaction.
- Timestamp-based growth.
- Optional watering bonus.
- Harvest interaction.
- Crop visual growth stages.
- Harvest animation and feedback.
- Game state synchronization through Zustand.

Requirements:

- Keep game rules independent of 3D rendering.
- Avoid frame-based crop growth.
- Validate all actions.
- Prevent planting on occupied plots.
- Prevent harvesting immature crops.
- Ensure crops continue progressing after refresh.
- Write unit tests for crop lifecycle and farming rules.

Integrate with the existing 3D world.

Do not implement market trading or land expansion yet.

Run tests and verify actual gameplay before reporting completion.