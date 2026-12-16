export type FarmFootprint = { x: number; z: number; width: number; depth: number };

export const FARM_LAYOUT = {
  ground: { x: 0, z: 3, width: 11.6, depth: 8 },
  plotSize: 2.6,
  greenhouse: { x: 4.25, z: 3, width: 2.2, depth: 3.4 },
  fence: {
    westX: -5.8,
    eastX: 5.8,
    northZ: -1,
    southZ: 7,
    gateX: -0.5,
    gateWidth: 2.4,
  },
} as const;

const { westX, eastX, northZ, southZ, gateX, gateWidth } = FARM_LAYOUT.fence;
const sideDepth = southZ - northZ;
const southSegmentWidth = (eastX - westX - gateWidth) / 2;

export const FARM_PROPS: readonly FarmFootprint[] = [
  { x: -3.1, z: -0.3, width: 0.9, depth: 0.9 },
  { x: 3.7, z: -0.2, width: 0.95, depth: 0.95 },
];

export const FARM_FENCE_SEGMENTS: readonly FarmFootprint[] = [
  { x: westX, z: (northZ + southZ) / 2, width: 0.16, depth: sideDepth },
  { x: eastX, z: (northZ + southZ) / 2, width: 0.16, depth: sideDepth },
  { x: (westX + eastX) / 2, z: northZ, width: eastX - westX, depth: 0.16 },
  { x: westX + southSegmentWidth / 2, z: southZ, width: southSegmentWidth, depth: 0.16 },
  { x: eastX - southSegmentWidth / 2, z: southZ, width: southSegmentWidth, depth: 0.16 },
];

export function insideFootprint(point: { x: number; z: number }, footprint: FarmFootprint, margin = 0) {
  return Math.abs(point.x - footprint.x) < footprint.width / 2 + margin && Math.abs(point.z - footprint.z) < footprint.depth / 2 + margin;
}
