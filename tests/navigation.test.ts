import { describe, expect, it } from "vitest";
import { APPROACHES, move, nearby, walkable } from "../src/lib/navigation";
import { DESTINATIONS, insideIsland, ISLAND_OUTLINE, WORLD_SCALE } from "../src/components/world/portfolio-world";
import { REGION_CONNECTIONS, WORLD_REGIONS, regionAt, regionWalkable } from "../src/game/world-regions";

describe("navigation", () => {
  it("uses an organic north-south coastline without scaling buildings", () => {
    expect(WORLD_SCALE ** 2).toBe(9);
    expect(ISLAND_OUTLINE.length).toBeGreaterThan(12);
    expect(insideIsland({ x: 0, z: 25 }, 0.3)).toBe(true);
    expect(insideIsland({ x: 0, z: -53 }, 0.3)).toBe(true);
    expect(insideIsland({ x: 24, z: 30 })).toBe(false);
    expect(DESTINATIONS.find(d => d.id === "about")?.width).toBe(3);
  });
  it("normalizes diagonals and caps large delta", () => {
    const straight = move({ x: 0, z: 0 }, { x: 1, z: 0 }, 0.04);
    const diagonal = move({ x: 0, z: 0 }, { x: 1, z: 1 }, 0.04);
    expect(Math.hypot(diagonal.x, diagonal.z)).toBeCloseTo(straight.x);
    expect(move({ x: 0, z: 0 }, { x: 1, z: 0 }, 100).x).toBeCloseTo(0.15);
    expect(move({ x: 0, z: 0 }, { x: NaN, z: 0 }, 1)).toEqual({ x: 0, z: 0 });
  });
  it("blocks buildings, slides, and stays inside polygon", () => {
    const house = DESTINATIONS.find(d => d.id === "about")!;
    expect(walkable(house)).toBe(false);
    let p = { ...APPROACHES.about };
    for (let i = 0; i < 100; i++) p = move(p, { x: 0, z: -1 }, 0.05);
    expect(p.z).toBeGreaterThanOrEqual(house.z + house.depth / 2 + 0.3);
    const slide = move(p, { x: 1, z: -1 }, 0.05);
    expect(slide.x).toBeGreaterThan(p.x);
    p = { x: 0, z: 0 };
    for (let i = 0; i < 300; i++) p = move(p, { x: 0, z: 1 }, 0.05);
    expect(walkable(p)).toBe(true);
    expect(p.z).toBeLessThan(34);
    expect(walkable({ x: 30, z: 30 })).toBe(false);
  });
  it("all active approaches walkable and resolve correct IDs", () => {
    for (const d of DESTINATIONS.filter(d => d.active)) {
      expect(walkable(APPROACHES[d.id]), d.id).toBe(true);
      expect(nearby(APPROACHES[d.id])).toBe(d.id);
    }
    expect(nearby({ x: 0, z: -9 })).toBeNull();
    expect(nearby(APPROACHES.achievements)).not.toBe("achievements");
  });
  it("defines one unlocked garden and four visible locked regions", () => {
    expect(WORLD_REGIONS).toHaveLength(5);
    expect(new Set(WORLD_REGIONS.map(region => region.id)).size).toBe(5);
    expect(WORLD_REGIONS.filter(region => region.unlocked).map(region => region.id)).toEqual(["vegetable-garden"]);
    for (const region of WORLD_REGIONS) expect(regionAt(region)?.id).toBe(region.id);
    for (const region of WORLD_REGIONS.filter(region => !region.unlocked)) expect(regionWalkable(region)).toBe(false);
  });
  it("models a sequential south-to-north locked route", () => {
    expect(REGION_CONNECTIONS).toHaveLength(4);
    expect(REGION_CONNECTIONS.every(connection => !connection.traversable)).toBe(true);
    expect(REGION_CONNECTIONS.map(connection => [connection.from, connection.to])).toEqual([
      ["vegetable-garden", "fruit-orchard"],
      ["fruit-orchard", "animal-ranch"],
      ["animal-ranch", "forest-fishing"],
      ["forest-fishing", "village-harbor"],
    ]);
  });
});
