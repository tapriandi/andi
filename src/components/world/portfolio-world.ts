export const WORLD_SCALE = 3;
export const ISLAND_RADIUS = 10.8 * WORLD_SCALE;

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
