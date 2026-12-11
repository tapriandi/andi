import { BUILDINGS, TREES } from "./world";
import { FARM_PLOTS, ZONES, type ZoneId } from "./farming";

export type FarmPoint = { x: number; z: number };
export type FarmObjectId = typeof BUILDINGS[number]["id"] | typeof FARM_PLOTS[number]["id"];
const PLAYER_RADIUS = 0.3;
const ISLAND_RADIUS = 9.6;
function pointInZone(point: FarmPoint, zone: ZoneId) {
  if (zone === "meadow") return point.x < -4.4 && point.x > -8.1 && point.z > -0.3 && point.z < 5.2;
  if (zone === "orchard") return point.x > 4.4 && point.x < 8.1 && point.z > -0.3 && point.z < 5.2;
  return false;
}

export function farmWalkable(point: FarmPoint, unlockedZones: readonly ZoneId[] = ["homestead"]): boolean {
  if (!Number.isFinite(point.x) || !Number.isFinite(point.z) || Math.hypot(point.x, point.z) > ISLAND_RADIUS - PLAYER_RADIUS) return false;
  if (BUILDINGS.some(building => Math.abs(point.x - building.x) < 1.8 && Math.abs(point.z - building.z) < 1.7)) return false;
  if ((["meadow", "orchard"] as const).some(zone => pointInZone(point, zone) && !unlockedZones.includes(zone))) return false;
  return !TREES.some(([x, z, scale]) => Math.hypot(point.x - x, point.z - z) < PLAYER_RADIUS + 0.3 * scale);
}

export function moveFarmPlayer(position: FarmPoint, direction: FarmPoint, delta: number, unlockedZones: readonly ZoneId[] = ["homestead"]): FarmPoint {
  if (![position.x, position.z, direction.x, direction.z, delta].every(Number.isFinite)) return position;
  const length = Math.hypot(direction.x, direction.z);
  if (!length || delta <= 0) return position;
  const distance = 3 * Math.min(delta, 0.05);
  const steps = Math.ceil(distance / 0.05);
  const dx = direction.x / length * distance / steps;
  const dz = direction.z / length * distance / steps;
  let next = { ...position };
  for (let i = 0; i < steps; i++) {
    const x = { x: next.x + dx, z: next.z };
    if (farmWalkable(x, unlockedZones)) next = x;
    const z = { x: next.x, z: next.z + dz };
    if (farmWalkable(z, unlockedZones)) next = z;
  }
  return next;
}

export function nearbyFarmObject(point: FarmPoint, unlockedZones: readonly ZoneId[] = ["homestead"]): FarmObjectId | null {
  const objects = [...FARM_PLOTS.filter(plot => unlockedZones.includes(plot.zone)).map(plot => ({ id: plot.id, x: plot.x, z: plot.z })), ...BUILDINGS];
  let nearest: FarmObjectId | null = null;
  let distance = 2.2;
  for (const object of objects) {
    const value = Math.hypot(point.x - object.x, point.z - object.z);
    if (value <= distance) { nearest = object.id; distance = value; }
  }
  return nearest;
}
