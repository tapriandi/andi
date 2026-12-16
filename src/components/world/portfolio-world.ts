export const WORLD_SCALE = 3;
export const ISLAND_RADIUS = 10.8 * WORLD_SCALE;

export const ISLAND_OUTLINE = [
  [0, 34], [11, 32], [19, 26], [23, 17], [20, 8], [24, -2],
  [21, -13], [15, -20], [18, -29], [15, -39], [9, -49], [3, -58],
  [-5, -57], [-12, -51], [-17, -42], [-15, -32], [-21, -23], [-24, -13],
  [-20, -3], [-24, 8], [-21, 18], [-14, 27], [-7, 32],
] as const;

export const ISLAND_SPINE = [
  [0, 29], [-4, 20], [5, 11], [-5, 2], [7, -8], [10, -17],
  [-5, -25], [-8, -34], [7, -42], [2, -53],
] as const;

export function insideIsland(point: { x: number; z: number }, margin = 0) {
  let inside = false;
  let edgeDistance = Infinity;
  for (let i = 0, j = ISLAND_OUTLINE.length - 1; i < ISLAND_OUTLINE.length; j = i++) {
    const [xi, zi] = ISLAND_OUTLINE[i];
    const [xj, zj] = ISLAND_OUTLINE[j];
    if ((zi > point.z) !== (zj > point.z) && point.x < (xj - xi) * (point.z - zi) / (zj - zi) + xi) inside = !inside;
    const dx = xj - xi, dz = zj - zi;
    const t = Math.max(0, Math.min(1, ((point.x - xi) * dx + (point.z - zi) * dz) / (dx * dx + dz * dz)));
    edgeDistance = Math.min(edgeDistance, Math.hypot(point.x - xi - t * dx, point.z - zi - t * dz));
  }
  return inside && edgeDistance >= margin;
}

const destinations = [
  { id: "about", label: "About", building: "Main house", x: -4, z: -4, width: 3, depth: 3, active: true },
  { id: "skills", label: "Skills", building: "Workshop", x: 3, z: -4, width: 3, depth: 3, active: true },
  { id: "projects", label: "Projects", building: "Exhibition", x: -4, z: 1, width: 3, depth: 2.5, active: true },
  { id: "experience", label: "Experience", building: "Office", x: 4, z: 1, width: 3, depth: 2.5, active: true },
  { id: "achievements", label: "Achievements", building: "Reserved garden", x: -4, z: 5, width: 2.5, depth: 2, active: false },
  { id: "contact", label: "Contact", building: "Lighthouse", x: 4, z: 5, width: 2, depth: 2, active: true },
] as const;
export const DESTINATIONS = destinations.map(d => ({ ...d, x: d.x * WORLD_SCALE, z: d.z * WORLD_SCALE }));

const trees = [
  [-7, -5, 1], [-6, -7, 0.85], [-2, -8, 1.1], [2, -8, 0.8], [6, -6, 1],
  [8, -3, 0.85], [-8, -1, 0.9], [-8, 3, 0.8], [-6, 6, 0.85], [-2, 8, 0.65], [7, 5, 0.7],
] as const;
export const PORTFOLIO_TREES = trees.flatMap(([x, z, s]) =>
  [[0, 0], [1.8, 0.6], [-1.2, 1.6]].map(([dx, dz]) => [x * WORLD_SCALE + dx, z * WORLD_SCALE + dz, s] as const));
