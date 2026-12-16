# New Concept Phase 1 — World Foundation

Implemented locally 2026-12-14 against `prompt_assets/new concept/farms new.md`.

## Delivered

- Added typed connected-world data for five stable regions:
  - Vegetable Garden, unlocked.
  - Fruit Orchard, locked.
  - Animal Ranch, locked.
  - Forest & Fishing, locked.
  - Village & Harbor, locked.
- Added typed gate/bridge connection entities from Vegetable Garden to every future region.
- Added deterministic low-detail region landforms, elevation bands, route strips, locked gates, damaged bridge blockout, and distant lock markers.
- Added recognizable locked landmarks: orchard trees, ranch barn, forest lake/dock, and harbor pier.
- Kept existing Vegetable Garden detail, crop IDs, plot coordinates, farming state, and `farm-island:v1` contract unchanged.
- Added shared region and connection collision rules so locked regions and blocked connections are not traversable.
- Promoted new concept brief as current project authority in `CLAUDE.md`.

## Files

- `src/game/world-regions.ts`
- `src/components/world/ConnectedIsland.tsx`
- `src/components/world/UnifiedIsland.tsx`
- `src/game/navigation.ts`
- `tests/navigation.test.ts`
- `CLAUDE.md`

## Verification

- Typecheck passed.
- 41 focused Vitest tests passed.
- Production build passed.
- Production Chromium checked desktop 1440×900 and mobile 390×844.
- No page errors.
- No viewport overflow.

## Deliberate limits

- Landforms remain low-detail blockouts; only Vegetable Garden is production-detail scope.
- Current base portfolio terrain still underlies connected regions; replacing it with one authored coastline mesh comes after save-safe region foundation approval.
- Elevation is visual only. Player terrain height sampling belongs Phase 2.
- Locked markers are visual placeholders, not final UI.
- Bridge/gate state is static locked data. Construction and persistence belong Phase 5.
- Camera collision remains incomplete.
- No new dependency or external asset added.
