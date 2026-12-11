Implement Phase 5: Save and Load System.

Build:

- Versioned save schema.
- Zod validation.
- LocalStorage persistence.
- Autosave.
- Save/load utilities.
- Corrupted save recovery.
- Version migration strategy.
- New game and reset functionality.
- Save status feedback.

Requirements:

- Save only serializable game data.
- Never save runtime Three.js objects.
- Prevent overwriting valid saves with invalid state.
- Handle missing or malformed data.
- Preserve crop growth timestamps.
- Test save/load round trips.
- Test corrupted data recovery.
- Test migration behavior.

Verify that the game remains consistent after refresh and reopening the browser.