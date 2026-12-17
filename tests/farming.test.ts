import { describe, it, expect } from "vitest";
import { ACHIEVEMENTS, act, initialGame, CROPS, CROP_IDS, cropState, cropProgress, parseSave, serializeSave, levelForXp, dailyQuests, FARM_PLOTS, BUILDING_UPGRADES, type GameData } from "../src/game/farming";
import { farmWalkable, moveFarmPlayer, nearbyFarmObject } from "../src/game/navigation";
import { FARM_LAYOUT } from "../src/game/farm-layout";

const start = 100000;
function planted(crop: typeof CROP_IDS[number] = "carrot") {
  let data = initialGame();
  data = act(data, { type: "buy", crop }, start).data;
  return act(data, { type: "plant", id: "plot-1", crop }, start).data;
}
describe("farm navigation", () => {
  it("normalizes movement, blocks buildings, and stays on island", () => {
    const straight = moveFarmPlayer({ x: 0, z: -2 }, { x: 1, z: 0 }, 0.04);
    const diagonal = moveFarmPlayer({ x: 0, z: -2 }, { x: 1, z: 1 }, 0.04);
    expect(Math.hypot(diagonal.x, diagonal.z + 2)).toBeCloseTo(straight.x);
    expect(farmWalkable({ x: -3.8, z: -3.5 })).toBe(false);
    expect(farmWalkable({ x: 50, z: 0 })).toBe(false);
    expect(moveFarmPlayer({ x: 0, z: -2 }, { x: 1, z: 0 }, 100).x).toBeCloseTo(0.15);
  });
  it("finds nearest interactive farm object", () => {
    expect(nearbyFarmObject({ x: -2, z: 1 })).toBe("plot-1");
    expect(nearbyFarmObject({ x: 3, z: -4 })).toBe("storage");
    expect(nearbyFarmObject({ x: 8, z: 0 })).toBeNull();
  });
  it("blocks farm footprints while keeping gate and plot approaches open", () => {
    expect(farmWalkable({ x: -2, z: 1 })).toBe(false);
    expect(farmWalkable(FARM_LAYOUT.greenhouse)).toBe(false);
    expect(farmWalkable({ x: FARM_LAYOUT.fence.westX, z: 3 })).toBe(false);
    expect(farmWalkable({ x: FARM_LAYOUT.fence.gateX, z: FARM_LAYOUT.fence.southZ })).toBe(true);
    expect(farmWalkable({ x: -2, z: 6 })).toBe(true);
    expect(["plot-1", "plot-3"]).toContain(nearbyFarmObject({ x: -2, z: 2.5 }));
  });
});

describe("farming lifecycle", () => {
  it("rejects unknown actions instead of treating them as harvest", () => {
    const data = planted();
    const original = structuredClone(data);
    // @ts-expect-error invalid runtime action must never harvest a mature crop
    expect(() => act(data, { type: "dance", id: "plot-1" }, start + 30000)).toThrow(/Unknown action/);
    expect(data).toEqual(original);
  });
  it("validates counters and prevents unsafe-integer overflow atomically", () => {
    for (const coins of [NaN, Infinity, -1, 0.5]) {
      expect(() => act({ ...initialGame(), coins }, { type: "buy", crop: "carrot" }, start)).toThrow();
    }
    const fullSeeds = initialGame();
    fullSeeds.seeds.carrot = Number.MAX_SAFE_INTEGER;
    expect(() => act(fullSeeds, { type: "buy", crop: "carrot" }, start)).toThrow(/storage limit/);
    const fullHarvest = planted();
    fullHarvest.harvest.carrot = Number.MAX_SAFE_INTEGER;
    const original = structuredClone(fullHarvest);
    expect(() => act(fullHarvest, { type: "harvest", id: "plot-1" }, start + 30000)).toThrow(/storage limit/);
    expect(fullHarvest).toEqual(original);
  });
  it("sells one harvested crop at documented price without duplicate rewards", () => {
    for (const crop of CROP_IDS) {
      const grown = planted(crop);
      const harvested = act(grown, { type: "harvest", id: "plot-1" }, start + CROPS[crop].growthSeconds * 1000).data;
      const sold = act(harvested, { type: "sell", crop }, start).data;
      expect(sold.coins).toBe(100 - CROPS[crop].seedCost + CROPS[crop].sellPrice);
      expect(sold.harvest[crop]).toBe(0);
      expect(harvested.harvest[crop]).toBe(1);
      expect(() => act(sold, { type: "sell", crop }, start)).toThrow(/Harvest a crop/);
      expect(parseSave(serializeSave(sold))).toEqual(sold);
      const full = { ...harvested, coins: Number.MAX_SAFE_INTEGER };
      expect(() => act(full, { type: "sell", crop }, start)).toThrow(/Coin storage/);
      expect(full.harvest[crop]).toBe(1);
    }
  });
  it("spends exact seed cost and preserves unrelated plots", () => {
    const data = { ...initialGame(), coins: 5 };
    const bought = act(data, { type: "buy", crop: "carrot" }, start).data;
    expect(bought.coins).toBe(0);
    expect(bought.seeds.carrot).toBe(1);
    const next = act(bought, { type: "plant", id: "plot-1", crop: "carrot" }, start).data;
    expect(next.seeds.carrot).toBe(0);
    expect(next.plots.slice(1)).toEqual(data.plots.slice(1));
    expect(data.seeds.carrot).toBe(0);
  });
  it("late watering matures immediately and resets bonus after harvest", () => {
    const watered = act(planted(), { type: "water", id: "plot-1" }, start + 25000).data;
    expect(cropState(watered.plots[0], start + 25000)).toBe("mature");
    const harvested = act(watered, { type: "harvest", id: "plot-1" }, start + 25000).data;
    expect(harvested.plots[0]).toMatchObject({ crop: null, plantedAt: null, watered: false });
    expect(() => act(planted(), { type: "water", id: "plot-1" }, start + 30000)).toThrow(/ready to harvest/);
  });
  for (const crop of CROP_IDS) it(`${crop} progresses by timestamp and harvests once`, () => {
    const data = planted(crop);
    const plot = data.plots[0];
    const duration = CROPS[crop].growthSeconds * 1000;
    expect(cropState(plot, start)).toBe("planted");
    expect(cropState(plot, start + duration * 0.1 - 1)).toBe("planted");
    expect(cropState(plot, start + duration * 0.1)).toBe("growing");
    expect(cropState(plot, start + duration / 2)).toBe("growing");
    expect(cropState(plot, start + duration - 1)).toBe("growing");
    expect(cropState(plot, start + duration)).toBe("mature");
    const next = act(data, { type: "harvest", id: plot.id }, start + duration).data;
    expect(next.harvest[crop]).toBe(1);
    expect(next.plots[0].crop).toBeNull();
    expect(() => act(next, { type: "harvest", id: plot.id }, start + duration)).toThrow();
  });
  it("rejects missing seed, occupied plot, immature harvest, unknown IDs and crops", () => {
    expect(() => act(initialGame(), { type: "plant", id: "plot-1", crop: "carrot" }, start)).toThrow(/Buy a seed/);
    const data = planted();
    for (const action of [{ type: "plant", id: "plot-1", crop: "carrot" }, { type: "harvest", id: "plot-1" }, { type: "water", id: "missing" }, { type: "buy", crop: "__proto__" }] as const) {
      const original = JSON.stringify(data);
      // @ts-expect-error deliberately invalid crop at trust boundary
      expect(() => act(data, action, start)).toThrow();
      expect(JSON.stringify(data)).toBe(original);
    }
  });
  it("rejects overspending without changing balances", () => {
    const data = { ...initialGame(), coins: 4 };
    expect(() => act(data, { type: "buy", crop: "carrot" }, start)).toThrow(/Not enough/);
    expect(data.coins).toBe(4);
  });
  it("applies watering once, reducing total duration by 20%", () => {
    const data = act(planted(), { type: "water", id: "plot-1" }, start + 1000).data;
    expect(cropState(data.plots[0], start + 23999)).toBe("growing");
    expect(cropState(data.plots[0], start + 24000)).toBe("mature");
    expect(() => act(data, { type: "water", id: "plot-1" }, start + 1000)).toThrow(/Already watered/);
    expect(() => act(initialGame(), { type: "water", id: "plot-1" }, start)).toThrow();
  });
  it("clamps backward clock and validates clock inputs", () => {
    expect(cropProgress(planted().plots[0], start - 100)).toBe(0);
    expect(() => act(initialGame(), { type: "buy", crop: "carrot" }, NaN)).toThrow();
  });
});
describe("Phase 4 progression", () => {
  const levelTwo: GameData = { ...initialGame(), coins: 250, progression: { ...initialGame().progression, xp: 50, level: 2 } };
  it("uses exact cumulative XP thresholds and awards action XP once", () => {
    expect([0, 49, 50, 149, 150, 299, 300, 499, 500].map(levelForXp)).toEqual([1, 1, 2, 2, 3, 3, 4, 4, 5]);
    let data: GameData = { ...initialGame(), coins: 85, seeds: { ...initialGame().seeds, carrot: 3 } };
    for (const id of ["plot-1", "plot-2", "plot-3"]) data = act(data, { type: "plant", id, crop: "carrot" }, start).data;
        expect(data.progression.level).toBe(1);
    expect(data.progression.quests.progress.plant).toBe(3);
    expect(data.progression.quests.claimed).toEqual(["plant-3"]);
    expect(data.coins).toBe(105);
    expect(data.progression.achievements).toContain(ACHIEVEMENTS.firstPlant.id);
    expect(act(data, { type: "water", id: "plot-1" }, start + 1000).data.progression.quests.progress.plant).toBe(3);
  });
  it("grants harvest and sale quest rewards exactly once", () => {
    let data: GameData = { ...levelTwo, seeds: { ...levelTwo.seeds, carrot: 2 }, coins: 235 };
    data = act(data, { type: "plant", id: "plot-1", crop: "carrot" }, start).data;
    data = act(data, { type: "plant", id: "plot-2", crop: "carrot" }, start).data;
    data = act(data, { type: "harvest", id: "plot-1" }, start + 30000).data;
    data = act(data, { type: "harvest", id: "plot-2" }, start + 30000).data;
    expect(data.progression.quests.claimed).toContain("harvest-2");
    const before = data.progression.xp;
    data = act(data, { type: "sell", crop: "carrot" }, start + 30000).data;
    data = act(data, { type: "sell", crop: "carrot" }, start + 30000).data;
    expect(data.progression.quests.claimed).toContain("sell-2");
    expect(data.progression.xp - before).toBe(29);
    expect(data.coins).toBe(2 * 12 + 30 + 40 + 235);
  });
  it("resets deterministic UTC daily quest counters without mutating old state", () => {
    const progression = initialGame().progression;
    progression.quests = { date: "2026-12-10", progress: { plant: 2, harvest: 1, sell: 0 }, claimed: [] };
    expect(dailyQuests(progression, Date.UTC(2026, 11, 11))).toMatchObject([{ progress: 0 }, { progress: 0 }, { progress: 0 }]);
    expect(progression.quests.date).toBe("2026-12-10");
  });
  it("unlocks each zone once, validates level and funds, then persists stable plots", () => {
    expect(() => act(initialGame(), { type: "unlockZone", zone: "meadow" }, start)).toThrow(/Reach level 2/);
    const poor = { ...levelTwo, coins: 99 };
    expect(() => act(poor, { type: "unlockZone", zone: "meadow" }, start)).toThrow(/100 coins/);
    const unlocked = act({ ...levelTwo, coins: 100 }, { type: "unlockZone", zone: "meadow" }, start).data;
    expect(unlocked.coins).toBe(0);
    expect(unlocked.plots.map(plot => plot.id)).toEqual(FARM_PLOTS.slice(0, 6).map(plot => plot.id));
    expect(unlocked.progression.unlockedZones).toContain("meadow");
    expect(unlocked.progression.achievements).toContain(ACHIEVEMENTS.firstExpansion.id);
    expect(parseSave(serializeSave(unlocked))).toEqual(unlocked);
    expect(() => act(unlocked, { type: "unlockZone", zone: "meadow" }, start)).toThrow(/already unlocked/);
    expect(poor.coins).toBe(99);
  });
  it("checks and applies building levels and costs before mutation", () => {
    expect(() => act(initialGame(), { type: "upgradeBuilding", building: "farmhouse" }, start)).toThrow(/Reach level 2/);
    const poor = { ...levelTwo, coins: 149 };
    expect(() => act(poor, { type: "upgradeBuilding", building: "farmhouse" }, start)).toThrow(/150 coins/);
    const upgraded = act({ ...levelTwo, coins: 150 }, { type: "upgradeBuilding", building: "farmhouse" }, start).data;
    expect(upgraded.coins).toBe(0);
    expect(upgraded.progression.buildingLevels.farmhouse).toBe(2);
    expect(upgraded.progression.achievements).toContain(ACHIEVEMENTS.firstUpgrade.id);
    expect(BUILDING_UPGRADES.storage[1]).toMatchObject({ level: 3, requiredLevel: 3, cost: 300 });
    expect(() => act(upgraded, { type: "upgradeBuilding", building: "farmhouse" }, start)).toThrow(/fully upgraded/);
  });
  it("migrates valid legacy v1 saves without overwriting corrupt saves", () => {
    const legacy = initialGame();
    const { progression: _, ...oldData } = legacy;
    const raw = JSON.stringify({ version: 1, data: { ...oldData, plots: oldData.plots.map(({ zone: _zone, ...plot }) => plot) } });
    expect(parseSave(raw)).toEqual(initialGame());
    expect(() => parseSave(raw.replace('"version":1', '"version":2'))).toThrow();
    expect(() => parseSave(JSON.stringify({ version: 1, data: { ...oldData, progression: { ...initialGame().progression, xp: 50, level: 1 } } }))).toThrow();
  });
  it("keeps v1 saves written before Strawberry readable with wheat preserved", () => {
    const legacy = initialGame();
    const { progression: _, ...oldData } = legacy;
    const { strawberry: _s, ...oldHarvest } = { ...oldData.harvest, wheat: 7 };
    const { strawberry: _t, ...oldSeeds } = oldData.seeds;
    const raw = JSON.stringify({ version: 1, data: { ...oldData, harvest: oldHarvest, seeds: oldSeeds, plots: oldData.plots.map(({ zone: _zone, ...plot }) => plot) } });
    const migrated = parseSave(raw);
    expect(migrated.harvest.wheat).toBe(7);
    expect(migrated.harvest.strawberry).toBe(0);
    expect(migrated.seeds.strawberry).toBe(0);
  });
  it("rejects quest rewards that overflow coin storage atomically", () => {
    const progress = initialGame();
    const data: GameData = { ...progress, coins: Number.MAX_SAFE_INTEGER, seeds: { ...progress.seeds, carrot: 3 } };
    let prepared = { ...data, coins: 0 };
    prepared = act(prepared, { type: "plant", id: "plot-1", crop: "carrot" }, start).data;
    prepared = act(prepared, { type: "plant", id: "plot-2", crop: "carrot" }, start).data;
    prepared = { ...prepared, coins: Number.MAX_SAFE_INTEGER };
    prepared = { ...prepared, seeds: { ...prepared.seeds, carrot: 1 } };
    const original = structuredClone(prepared);
    expect(() => act(prepared, { type: "plant", id: "plot-3", crop: "carrot" }, start)).toThrow(/Coin storage limit/);
    expect(prepared).toEqual(original);
  });
});

describe("minimal versioned persistence", () => {
  it("preserves timestamps across refresh and catches up growth", () => {
    const restored = parseSave(serializeSave(planted()));
    expect(cropState(restored.plots[0], start + 30000)).toBe("mature");
  });
  it("rejects malformed, future-version, negative and inconsistent saves", () => {
    expect(() => parseSave("broken")).toThrow();
    for (const value of [{ version: 2, data: initialGame() }, { version: 1, data: { ...initialGame(), coins: -1 } }, { version: 1, data: { ...initialGame(), plots: [] } }]) expect(() => parseSave(JSON.stringify(value))).toThrow();
    const bad = initialGame(); bad.plots[0].plantedAt = start;
    expect(() => serializeSave(bad)).toThrow();
    const duplicate = initialGame(); duplicate.plots[1] = duplicate.plots[0];
    expect(() => serializeSave(duplicate)).toThrow();
  });
});
