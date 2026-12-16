import { BUILDINGS } from "./world";
import { FARM_PLOTS, type ZoneId } from "./farming";
import { DESTINATIONS, insideIsland, PORTFOLIO_TREES } from "../components/world/portfolio-world";
import { FARM_FENCE_SEGMENTS, FARM_LAYOUT, FARM_PROPS, insideFootprint } from "./farm-layout";
import { REGION_CONNECTIONS, regionWalkable } from "./world-regions";

export type FarmPoint = { x: number; z: number };
export type FarmObjectId = typeof BUILDINGS[number]["id"] | typeof FARM_PLOTS[number]["id"];
const PLAYER_RADIUS = 0.3;
function pointInZone(point: FarmPoint, zone: ZoneId) {
  if (zone === "meadow") return point.x < -4.4 && point.x > -8.1 && point.z > -0.3 && point.z < 5.2;
  if (zone === "orchard") return point.x > 4.4 && point.x < 8.1 && point.z > -0.3 && point.z < 5.2;
  return false;
}

export function farmWalkable(point: FarmPoint, unlockedZones: readonly ZoneId[] = ["homestead"]): boolean {
  if (!Number.isFinite(point.x) || !Number.isFinite(point.z) || !insideIsland(point, PLAYER_RADIUS)) return false;
  if (!regionWalkable(point)) return false;
  if (REGION_CONNECTIONS.some(connection => !connection.traversable && insideFootprint(point, connection, PLAYER_RADIUS))) return false;
  if (BUILDINGS.some(building => Math.abs(point.x - building.x) < 1.8 && Math.abs(point.z - building.z) < 1.7)) return false;
  if (DESTINATIONS.some(destination => destination.active && Math.abs(point.x - destination.x) < destination.width / 2 + PLAYER_RADIUS && Math.abs(point.z - destination.z) < destination.depth / 2 + PLAYER_RADIUS)) return false;
  if (FARM_PLOTS.some(plot => insideFootprint(point, { ...plot, width: FARM_LAYOUT.plotSize, depth: FARM_LAYOUT.plotSize }, PLAYER_RADIUS))) return false;
  if (insideFootprint(point, FARM_LAYOUT.greenhouse, PLAYER_RADIUS) || FARM_PROPS.some(prop => insideFootprint(point, prop, PLAYER_RADIUS))) return false;
  const inGate = Math.abs(point.x - FARM_LAYOUT.fence.gateX) < FARM_LAYOUT.fence.gateWidth / 2 - PLAYER_RADIUS;
  if (FARM_FENCE_SEGMENTS.some(segment => insideFootprint(point, segment, PLAYER_RADIUS)) && !(inGate && Math.abs(point.z - FARM_LAYOUT.fence.southZ) < PLAYER_RADIUS + 0.2)) return false;
  if ((["meadow", "orchard"] as const).some(zone => pointInZone(point, zone) && !unlockedZones.includes(zone))) return false;
  return !PORTFOLIO_TREES.some(([x, z, scale]) => Math.hypot(point.x - x, point.z - z) < PLAYER_RADIUS + 0.2 * scale);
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
