export type RegionId = "vegetable-garden" | "fruit-orchard" | "animal-ranch" | "forest-fishing" | "village-harbor";
export type ConnectionType = "road" | "bridge" | "gate" | "trail";
export type WorldRegion = {
  id: RegionId;
  name: string;
  x: number;
  z: number;
  radius: number;
  elevation: number;
  color: string;
  landmark: "farmhouse" | "orchard" | "barn" | "lake" | "harbor";
  unlocked: boolean;
};
export type RegionConnection = {
  id: string;
  from: RegionId;
  to: RegionId;
  type: ConnectionType;
  x: number;
  z: number;
  width: number;
  depth: number;
  rotation: number;
  traversable: boolean;
};

export const WORLD_REGIONS: readonly WorldRegion[] = [
  { id: "vegetable-garden", name: "Vegetable Garden", x: 0, z: 3, radius: 9.5, elevation: 0.18, color: "#8eaa68", landmark: "farmhouse", unlocked: true },
  { id: "fruit-orchard", name: "Fruit Orchard", x: 7, z: -9, radius: 8, elevation: 0.7, color: "#87a960", landmark: "orchard", unlocked: false },
  { id: "animal-ranch", name: "Animal Ranch", x: -4, z: -21, radius: 8.5, elevation: 1.15, color: "#9cad6d", landmark: "barn", unlocked: false },
  { id: "forest-fishing", name: "Forest & Fishing", x: 6, z: -34, radius: 9, elevation: 1.55, color: "#668b5b", landmark: "lake", unlocked: false },
  { id: "village-harbor", name: "Village & Harbor", x: 1, z: -47, radius: 8.5, elevation: 0.45, color: "#a5ad72", landmark: "harbor", unlocked: false },
];

export const REGION_CONNECTIONS: readonly RegionConnection[] = [
  { id: "garden-orchard-road", from: "vegetable-garden", to: "fruit-orchard", type: "gate", x: 3.5, z: -3, width: 2.8, depth: 0.45, rotation: -0.53, traversable: false },
  { id: "orchard-ranch-road", from: "fruit-orchard", to: "animal-ranch", type: "gate", x: 1.5, z: -15, width: 2.8, depth: 0.45, rotation: 0.74, traversable: false },
  { id: "ranch-forest-bridge", from: "animal-ranch", to: "forest-fishing", type: "bridge", x: 1, z: -27.5, width: 3, depth: 4.8, rotation: -0.66, traversable: false },
  { id: "forest-village-road", from: "forest-fishing", to: "village-harbor", type: "gate", x: 3.5, z: -40.5, width: 2.8, depth: 0.45, rotation: 0.37, traversable: false },
];

export const regionById = (id: RegionId) => WORLD_REGIONS.find(region => region.id === id)!;

export function regionAt(point: { x: number; z: number }) {
  return WORLD_REGIONS.find(region => Math.hypot(point.x - region.x, point.z - region.z) <= region.radius);
}

export function regionWalkable(point: { x: number; z: number }) {
  const region = regionAt(point);
  return !region || region.unlocked;
}
