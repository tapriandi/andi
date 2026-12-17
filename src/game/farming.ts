import { z } from "zod";

export const CROPS = {
  carrot: { name: "Carrot", growthSeconds: 30, seedCost: 5, sellPrice: 12, color: "#ef9946" },
  wheat: { name: "Wheat", growthSeconds: 45, seedCost: 8, sellPrice: 18, color: "#e6c469" },
  tomato: { name: "Tomato", growthSeconds: 60, seedCost: 12, sellPrice: 28, color: "#d9644b" },
  corn: { name: "Corn", growthSeconds: 90, seedCost: 18, sellPrice: 42, color: "#edcf65" },
  pumpkin: { name: "Pumpkin", growthSeconds: 120, seedCost: 25, sellPrice: 60, color: "#d9803b" },
  strawberry: { name: "Strawberry", growthSeconds: 50, seedCost: 10, sellPrice: 22, color: "#d94745" },
} as const;
export type CropId = keyof typeof CROPS;
export const CROP_IDS = Object.keys(CROPS) as CropId[];

export const PLOTS = [
  { id: "plot-1", x: -2, z: 1, zone: "homestead" }, { id: "plot-2", x: 1, z: 1, zone: "homestead" },
  { id: "plot-3", x: -2, z: 4, zone: "homestead" }, { id: "plot-4", x: 1, z: 4, zone: "homestead" },
] as const;
const ZONE_PLOTS = {
  meadow: [{ id: "plot-5", x: -5.5, z: -1, zone: "meadow" }, { id: "plot-6", x: -5.5, z: 2.2, zone: "meadow" }],
  orchard: [{ id: "plot-7", x: 5.5, z: -1, zone: "orchard" }, { id: "plot-8", x: 5.5, z: 2.2, zone: "orchard" }],
  workshop: [],
} as const;
export const FARM_PLOTS = [...PLOTS, ...ZONE_PLOTS.meadow, ...ZONE_PLOTS.orchard, ...ZONE_PLOTS.workshop] as const;

export const ZONES = {
  homestead: { name: "Homestead", description: "Your original four plots.", unlockLevel: 1, cost: 0 },
  meadow: { name: "Sunlit Meadow", description: "Two new plots on open ground.", unlockLevel: 2, cost: 100 },
  orchard: { name: "Quiet Orchard", description: "Two new plots beside the trees.", unlockLevel: 3, cost: 250 },
  workshop: { name: "Maker's Workshop", description: "A new place to improve island buildings.", unlockLevel: 4, cost: 500 },
} as const;
export type ZoneId = keyof typeof ZONES;
export type UnlockableZoneId = Exclude<ZoneId, "homestead">;
export const ZONE_IDS = Object.keys(ZONES) as ZoneId[];

export const XP_REWARDS = { plant: 5, water: 3, harvest: 10, sell: 2 } as const;
export const LEVEL_THRESHOLDS = [0, 50, 150, 300, 500] as const;
export function levelForXp(xp: number) {
  let level = 1;
  for (let i = 1; i < LEVEL_THRESHOLDS.length; i++) if (xp >= LEVEL_THRESHOLDS[i]) level = i + 1;
  return level;
}

export const DAILY_QUESTS = {
  plant: { id: "plant-3", label: "Plant 3 crops", type: "plant", target: 3, rewardXp: 15, rewardCoins: 20 },
  harvest: { id: "harvest-2", label: "Harvest 2 crops", type: "harvest", target: 2, rewardXp: 20, rewardCoins: 30 },
  sell: { id: "sell-2", label: "Sell 2 crops", type: "sell", target: 2, rewardXp: 25, rewardCoins: 40 },
} as const;
export type QuestType = keyof typeof DAILY_QUESTS;
export type QuestId = typeof DAILY_QUESTS[QuestType]["id"];

export const ACHIEVEMENTS = {
  firstPlant: { id: "first-plant", name: "First Sprout", description: "Plant your first crop." },
  firstHarvest: { id: "first-harvest", name: "Gatherer", description: "Harvest your first crop." },
  firstSale: { id: "first-sale", name: "Market Day", description: "Sell your first crop." },
  levelTwo: { id: "level-two", name: "Growing Strong", description: "Reach level 2." },
  firstExpansion: { id: "first-expansion", name: "More Room", description: "Unlock your first expansion." },
  firstUpgrade: { id: "first-upgrade", name: "Built Better", description: "Upgrade your first building." },
} as const;
export type AchievementId = typeof ACHIEVEMENTS[keyof typeof ACHIEVEMENTS]["id"];

export const BUILDING_UPGRADES = {
  farmhouse: [
    { level: 2, requiredLevel: 2, cost: 150, label: "Farmhouse II" },
  ],
  storage: [
    { level: 2, requiredLevel: 2, cost: 150, label: "Storage II" },
    { level: 3, requiredLevel: 3, cost: 300, label: "Storage III" },
  ],
} as const;
export type BuildingId = keyof typeof BUILDING_UPGRADES;

export type Plot = { id: string; x: number; z: number; zone: ZoneId; crop: CropId | null; plantedAt: number | null; watered: boolean };
export type DailyQuestState = { date: string; progress: Record<QuestType, number>; claimed: QuestId[] };
export type Progression = { xp: number; level: number; unlockedZones: ZoneId[]; buildingLevels: Record<BuildingId, number>; quests: DailyQuestState; achievements: AchievementId[] };
export type GameData = { coins: number; seeds: Record<CropId, number>; harvest: Record<CropId, number>; plots: Plot[]; progression: Progression };
const emptyItems = (): Record<CropId, number> => ({ carrot: 0, wheat: 0, tomato: 0, corn: 0, pumpkin: 0, strawberry: 0 });
const emptyQuestProgress = (): Record<QuestType, number> => ({ plant: 0, harvest: 0, sell: 0 });
export function initialProgression(): Progression {
  return { xp: 0, level: 1, unlockedZones: ["homestead"], buildingLevels: { farmhouse: 1, storage: 1 }, quests: { date: "", progress: emptyQuestProgress(), claimed: [] }, achievements: [] };
}
function emptyPlot(plot: typeof FARM_PLOTS[number]): Plot {
  return { ...plot, crop: null, plantedAt: null, watered: false };
}
export function initialGame(): GameData {
  return { coins: 100, seeds: emptyItems(), harvest: emptyItems(), plots: PLOTS.map(emptyPlot), progression: initialProgression() };
}
function validClock(now: number) {
  if (!Number.isFinite(now) || now < 0 || now > 8640000000000000) throw new Error("Invalid clock.");
}
function dateKey(now: number) { return new Date(now).toISOString().slice(0, 10); }
export function dailyQuests(progression: Progression, now: number) {
  validClock(now);
  const state = progression.quests.date === dateKey(now) ? progression.quests : { date: dateKey(now), progress: emptyQuestProgress(), claimed: [] as QuestId[] };
  return (Object.values(DAILY_QUESTS) as typeof DAILY_QUESTS[QuestType][]).map(quest => ({ ...quest, progress: Math.min(quest.target, state.progress[quest.type]), completed: state.claimed.includes(quest.id) }));
}
export function cropProgress(plot: Plot, now: number) {
  if (!plot.crop || plot.plantedAt === null) return 0;
  const duration = CROPS[plot.crop].growthSeconds * 1000 * (plot.watered ? 0.8 : 1);
  return Math.min(1, Math.max(0, (now - plot.plantedAt) / duration));
}
export function cropState(plot: Plot, now: number) {
  if (!plot.crop) return "empty";
  const progress = cropProgress(plot, now);
  return progress >= 1 ? "mature" : progress < 0.1 ? "planted" : "growing";
}
export type Action =
  | { type: "buy"; crop: CropId }
  | { type: "sell"; crop: CropId }
  | { type: "plant"; id: string; crop: CropId }
  | { type: "water" | "harvest"; id: string }
  | { type: "unlockZone"; zone: UnlockableZoneId }
  | { type: "upgradeBuilding"; building: BuildingId };
type ProgressEvent = { type: "plant" | "water" | "harvest" | "sell" } | { type: "unlockZone"; zone: UnlockableZoneId } | { type: "upgradeBuilding"; building: BuildingId };
type Result = { data: GameData; message: string };

function addCoins(coins: number, amount: number) {
  if (!Number.isSafeInteger(coins) || coins < 0 || amount < 0 || coins > Number.MAX_SAFE_INTEGER - amount) throw new Error("Coin storage limit reached.");
  return coins + amount;
}
function withProgression(data: GameData, event: ProgressEvent | null, now: number, message: string): Result {
  if (!event) return { data, message };
  const progression = structuredClone(data.progression);
  const today = dateKey(now);
  if (progression.quests.date !== today) progression.quests = { date: today, progress: emptyQuestProgress(), claimed: [] };
  const notes: string[] = [message];
  const grantXp = (amount: number) => {
    if (!Number.isSafeInteger(progression.xp) || progression.xp > Number.MAX_SAFE_INTEGER - amount) throw new Error("XP storage limit reached.");
    progression.xp += amount;
    progression.level = levelForXp(progression.xp);
  };
  if (event.type === "plant" || event.type === "water" || event.type === "harvest" || event.type === "sell") {
    grantXp(XP_REWARDS[event.type]);
    if (event.type !== "water") progression.quests.progress[event.type] += 1;
    for (const quest of Object.values(DAILY_QUESTS) as typeof DAILY_QUESTS[QuestType][]) {
      if (!progression.quests.claimed.includes(quest.id) && progression.quests.progress[quest.type] >= quest.target) {
        progression.quests.claimed = [...progression.quests.claimed, quest.id];
        data = { ...data, coins: addCoins(data.coins, quest.rewardCoins) };
        grantXp(quest.rewardXp);
        notes.push(`Daily quest complete: ${quest.label} (+${quest.rewardCoins} coins, +${quest.rewardXp} XP).`);
      }
    }
  }
  const achievements: AchievementId[] = [];
  const addAchievement = (id: AchievementId) => {
    if (!progression.achievements.includes(id)) { progression.achievements = [...progression.achievements, id]; achievements.push(id); }
  };
  if (event.type === "plant") addAchievement(ACHIEVEMENTS.firstPlant.id);
  if (event.type === "harvest") addAchievement(ACHIEVEMENTS.firstHarvest.id);
  if (event.type === "sell") addAchievement(ACHIEVEMENTS.firstSale.id);
  if (progression.level >= 2) addAchievement(ACHIEVEMENTS.levelTwo.id);
  if (event.type === "unlockZone") addAchievement(ACHIEVEMENTS.firstExpansion.id);
  if (event.type === "upgradeBuilding") addAchievement(ACHIEVEMENTS.firstUpgrade.id);
  for (const id of achievements) notes.push(`Achievement unlocked: ${Object.values(ACHIEVEMENTS).find(item => item.id === id)?.name ?? id}.`);
  if (progression.level > data.progression.level) notes.push(`Level up! You reached level ${progression.level}.`);
  return { data: { ...data, progression }, message: notes.join(" ") };
}

export function act(data: GameData, action: Action, now: number): Result {
  validClock(now);
  if (!action || !["buy", "sell", "plant", "water", "harvest", "unlockZone", "upgradeBuilding"].includes(action.type)) throw new Error("Unknown action.");
  if (action.type === "buy" || action.type === "sell" || action.type === "plant") {
    if (!Object.hasOwn(CROPS, action.crop)) throw new Error("Unknown crop.");
  }
  if (action.type === "sell") {
    const crop = CROPS[action.crop];
    if (!Number.isSafeInteger(data.harvest[action.crop]) || data.harvest[action.crop] < 1) throw new Error("Harvest a crop before selling.");
    return withProgression({ ...data, coins: addCoins(data.coins, crop.sellPrice), harvest: { ...data.harvest, [action.crop]: data.harvest[action.crop] - 1 } }, action, now, `${crop.name} sold for ${crop.sellPrice} coins.`);
  }
  if (action.type === "buy") {
    const crop = CROPS[action.crop];
    if (!Number.isSafeInteger(data.coins) || data.coins < crop.seedCost) throw new Error("Not enough coins for this seed.");
    if (!Number.isSafeInteger(data.seeds[action.crop]) || data.seeds[action.crop] < 0 || data.seeds[action.crop] === Number.MAX_SAFE_INTEGER) throw new Error("Seed storage limit reached.");
    return { data: { ...data, coins: data.coins - crop.seedCost, seeds: { ...data.seeds, [action.crop]: data.seeds[action.crop] + 1 } }, message: `${crop.name} seed purchased.` };
  }
  if (action.type === "unlockZone") {
    if (!Object.hasOwn(ZONES, action.zone)) throw new Error("Unknown zone.");
    const zone = ZONES[action.zone];
    if (data.progression.unlockedZones.includes(action.zone)) throw new Error("This zone is already unlocked.");
    if (data.progression.level < zone.unlockLevel) throw new Error(`Reach level ${zone.unlockLevel} to unlock this zone.`);
    if (data.coins < zone.cost) throw new Error(`You need ${zone.cost} coins to unlock this zone.`);
    const unlockedZones = [...data.progression.unlockedZones, action.zone];
    const additions = FARM_PLOTS.filter(plot => unlockedZones.includes(plot.zone));
    return withProgression({ ...data, coins: data.coins - zone.cost, plots: additions.map(plot => data.plots.find(current => current.id === plot.id) ?? emptyPlot(plot)), progression: { ...data.progression, unlockedZones } }, action, now, `${zone.name} unlocked. New ground is ready.`);
  }
  if (action.type === "upgradeBuilding") {
    if (!Object.hasOwn(BUILDING_UPGRADES, action.building)) throw new Error("Unknown building.");
    const currentLevel = data.progression.buildingLevels[action.building];
    const upgrade = BUILDING_UPGRADES[action.building].find(item => item.level > currentLevel);
    if (!upgrade) throw new Error("This building is fully upgraded.");
    if (data.progression.level < upgrade.requiredLevel) throw new Error(`Reach level ${upgrade.requiredLevel} to upgrade this building.`);
    if (data.coins < upgrade.cost) throw new Error(`You need ${upgrade.cost} coins for this upgrade.`);
    return withProgression({ ...data, coins: data.coins - upgrade.cost, progression: { ...data.progression, buildingLevels: { ...data.progression.buildingLevels, [action.building]: upgrade.level } } }, action, now, `${upgrade.label} complete.`);
  }
  const plot = data.plots.find(p => p.id === action.id);
  if (!plot) throw new Error("Unknown plot.");
  let next = { ...plot };
  let seeds = data.seeds;
  let harvest = data.harvest;
  let message: string;
  if (action.type === "plant") {
    if (plot.crop) throw new Error("This plot is already planted.");
    if (!Number.isSafeInteger(seeds[action.crop]) || seeds[action.crop] < 1) throw new Error("Buy a seed before planting.");
    seeds = { ...seeds, [action.crop]: seeds[action.crop] - 1 };
    next = { ...plot, crop: action.crop, plantedAt: now, watered: false };
    message = `${CROPS[action.crop].name} planted. Good things take time.`;
  } else if (action.type === "water") {
    if (!plot.crop) throw new Error("Plant a crop before watering.");
    if (cropState(plot, now) === "mature") throw new Error("This crop is ready to harvest.");
    if (plot.watered) throw new Error("Already watered. One bonus per crop.");
    next.watered = true;
    message = "Freshly watered. Growth time reduced by 20%.";
  } else {
    if (!plot.crop || cropState(plot, now) !== "mature") throw new Error("This crop is not ready yet.");
    if (!Number.isSafeInteger(harvest[plot.crop]) || harvest[plot.crop] < 0 || harvest[plot.crop] === Number.MAX_SAFE_INTEGER) throw new Error("Harvest storage limit reached.");
    harvest = { ...harvest, [plot.crop]: harvest[plot.crop] + 1 };
    message = `${CROPS[plot.crop].name} harvested and stored!`;
    next = { ...plot, crop: null, plantedAt: null, watered: false };
  }
  return withProgression({ ...data, seeds, harvest, plots: data.plots.map(p => p.id === next.id ? next : p) }, action, now, message);
}

const count = z.number().int().min(0).max(Number.MAX_SAFE_INTEGER);
// strawberry defaults to 0 so legacy v1 saves (written before Strawberry existed) still parse; wheat stays required.
const items = z.object({ carrot: count, wheat: count, tomato: count, corn: count, pumpkin: count, strawberry: count.default(0) }).strict();
const zoneId = z.enum(["homestead", "meadow", "orchard", "workshop"]);
const questType = z.enum(["plant", "harvest", "sell"]);
const questId = z.enum(["plant-3", "harvest-2", "sell-2"]);
const achievementId = z.enum(["first-plant", "first-harvest", "first-sale", "level-two", "first-expansion", "first-upgrade"]);
const progressionSchema = z.object({
  xp: count,
  level: z.number().int().min(1).max(LEVEL_THRESHOLDS.length),
  unlockedZones: z.array(zoneId).min(1).max(ZONE_IDS.length),
  buildingLevels: z.object({ farmhouse: z.number().int().min(1).max(2), storage: z.number().int().min(1).max(3) }).strict(),
  quests: z.object({ date: z.string(), progress: z.object({ plant: count, harvest: count, sell: count }).strict(), claimed: z.array(questId) }).strict(),
  achievements: z.array(achievementId),
}).strict().refine(value => value.unlockedZones.includes("homestead") && new Set(value.unlockedZones).size === value.unlockedZones.length, "Invalid unlocked zones.").refine(value => value.achievements.length === new Set(value.achievements).size, "Duplicate achievements.");
const plotSchema = z.object({ id: z.string(), x: z.number(), z: z.number(), zone: zoneId.optional(), crop: z.enum(["carrot", "wheat", "tomato", "corn", "pumpkin", "strawberry"]).nullable(), plantedAt: z.number().finite().min(0).max(8640000000000000).nullable(), watered: z.boolean() }).strict().refine(p => p.crop === null ? p.plantedAt === null && !p.watered : p.plantedAt !== null, "Inconsistent crop state");
const saveSchema = z.object({ version: z.literal(1), data: z.object({ coins: count, seeds: items, harvest: items, plots: z.array(plotSchema).min(PLOTS.length).max(FARM_PLOTS.length), progression: progressionSchema.optional() }).strict() }).strict().refine(save => {
  const { plots, progression } = save.data;
  if (progression && progression.level !== levelForXp(progression.xp)) return false;
  const unlockedZones = progression?.unlockedZones ?? ["homestead" as const];
  const expectedPlots = unlockedZones.flatMap(zone => FARM_PLOTS.filter(plot => plot.zone === zone));
  return plots.length === expectedPlots.length && plots.every((plot, i) => plot.id === expectedPlots[i].id && plot.x === expectedPlots[i].x && plot.z === expectedPlots[i].z && (!plot.zone || plot.zone === expectedPlots[i].zone));
}, "Invalid progression or plot layout.");
export const SAVE_KEY = "farm-island:v1";
export function parseSave(raw: string): GameData {
  const parsed = saveSchema.parse(JSON.parse(raw));
  const plotsById = new Map(FARM_PLOTS.map(plot => [plot.id, plot]));
  return { ...parsed.data, plots: parsed.data.plots.map(plot => ({ ...plot, zone: plotsById.get(plot.id as typeof FARM_PLOTS[number]["id"])!.zone })), progression: parsed.data.progression ?? initialProgression() };
}
export function serializeSave(data: GameData) {
  const normalized = { ...data, progression: progressionSchema.parse(data.progression ?? initialProgression()) };
  return JSON.stringify(saveSchema.parse({ version: 1, data: normalized }));
}
