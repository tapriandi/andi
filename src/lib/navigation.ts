import { DESTINATIONS, ISLAND_RADIUS, PORTFOLIO_TREES } from "../components/world/portfolio-world";

export type Point = { x: number; z: number };
export type DestinationId = typeof DESTINATIONS[number]["id"];
export const APPROACHES = Object.fromEntries(DESTINATIONS.map(d => [d.id,
  d.id === "about" || d.id === "skills"
    ? { x: d.x, z: d.z + d.depth / 2 + 1 }
    : { x: d.x + (d.x < 0 ? 1 : -1) * (d.width / 2 + 1), z: d.z },
])) as Record<DestinationId, Point>;
const RADIUS = 0.3;
export function walkable(p: Point): boolean {
  if (!Number.isFinite(p.x) || !Number.isFinite(p.z)) return false;
  // Regular cylinder top polygon: normals sit halfway between consecutive vertices.
  for (let i = 0; i < 11; i++) {
    const a = (i + 0.5) * Math.PI * 2 / 11;
    if (p.x * Math.sin(a) + p.z * Math.cos(a) > ISLAND_RADIUS * Math.cos(Math.PI / 11) - RADIUS) return false;
  }
  if (DESTINATIONS.some(d => Math.abs(p.x - d.x) < d.width / 2 + RADIUS && Math.abs(p.z - d.z) < d.depth / 2 + RADIUS)) return false;
  return !PORTFOLIO_TREES.some(([x, z, s]) => Math.hypot(p.x - x, p.z - z) < RADIUS + 0.2 * s);
}
export function move(position: Point, direction: Point, delta: number): Point {
  if (![position.x, position.z, direction.x, direction.z, delta].every(Number.isFinite)) return position;
  const length = Math.hypot(direction.x, direction.z);
  if (!length || delta <= 0) return position;
  const distance = 3 * Math.min(delta, 0.05);
  const steps = Math.ceil(distance / 0.05);
  const dx = direction.x / length * distance / steps, dz = direction.z / length * distance / steps;
  let p = { ...position };
  for (let i = 0; i < steps; i++) {
    const x = { x: p.x + dx, z: p.z };
    if (walkable(x)) p = x;
    const z = { x: p.x, z: p.z + dz };
    if (walkable(z)) p = z;
  }
  return p;
}
export function nearby(p: Point): DestinationId | null {
  let id: DestinationId | null = null, distance = 1.8;
  for (const d of DESTINATIONS) {
    const target = APPROACHES[d.id];
    const value = Math.hypot(p.x - target.x, p.z - target.z);
    if (d.active && value <= distance) { id = d.id; distance = value; }
  }
  return id;
}
