import { describe, expect, it } from "vitest";
import { APPROACHES, move, nearby, walkable } from "../src/lib/navigation";
import { DESTINATIONS, ISLAND_RADIUS, WORLD_SCALE } from "../src/components/world/portfolio-world";

describe("navigation", () => {
  it("expands land area ninefold without scaling buildings", () => {
    expect(WORLD_SCALE ** 2).toBe(9);
    expect(ISLAND_RADIUS).toBeCloseTo(32.4);
    expect(walkable({ x: 0, z: 25 })).toBe(true);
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
    expect(p.z).toBeLessThan(ISLAND_RADIUS);
    expect(walkable({ x: ISLAND_RADIUS, z: ISLAND_RADIUS })).toBe(false);
  });
  it("all active approaches walkable and resolve correct IDs", () => {
    for (const d of DESTINATIONS.filter(d => d.active)) {
      expect(walkable(APPROACHES[d.id]), d.id).toBe(true);
      expect(nearby(APPROACHES[d.id])).toBe(d.id);
    }
    expect(nearby({ x: 0, z: -9 })).toBeNull();
    expect(nearby(APPROACHES.achievements)).not.toBe("achievements");
  });
});
