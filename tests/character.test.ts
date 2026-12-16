import { describe, expect, it } from "vitest";
import { readFileSync, statSync } from "node:fs";
import { resolve } from "node:path";

const FARMER_MODEL_SOURCE = readFileSync("src/components/world/FarmerModel.tsx", "utf8");

function glb(path: string) {
  const bytes = readFileSync(resolve(path));
  expect(bytes.subarray(0, 4).toString()).toBe("glTF");
  const jsonLength = bytes.readUInt32LE(12);
  return JSON.parse(bytes.subarray(20, 20 + jsonLength).toString().replace(/\0+$/, ""));
}

describe("rigged farmer asset", () => {
  it("ships a skinned humanoid model and verified locomotion clips", () => {
    const model = glb("public/assets/models/characters/farmer.glb");
    expect(model.skins?.length).toBeGreaterThan(0);
    expect(model.nodes?.length).toBeGreaterThan(20);
    expect(model.meshes?.[0]?.primitives?.[0]?.attributes).toMatchObject({ JOINTS_0: expect.any(Number), WEIGHTS_0: expect.any(Number) });
    for (const [file, clip] of [["farmer-idle.glb", "Idle"], ["farmer-walk.glb", "Walk"], ["farmer-run.glb", "Run"], ["farmer-action.glb", "Attack"]] as const) {
      expect(glb(`public/assets/models/characters/${file}`).animations.map((animation: { name: string }) => animation.name)).toContain(clip);
    }
    expect(statSync("public/assets/skins/farmer-adventurer.png").size).toBeGreaterThan(1000);
    expect(readFileSync("public/assets/models/characters/LICENSE.txt", "utf8")).toMatch(/CC0/i);
  });

  it("keeps texture colors stable and visual forward aligned with controller root", () => {
    expect(FARMER_MODEL_SOURCE).toContain("material.vertexColors = false");
    expect(FARMER_MODEL_SOURCE).toContain('material.color.set("#ffffff")');
    expect(FARMER_MODEL_SOURCE).not.toMatch(/<group ref=\{root\}[^>]*rotation=/);
  });
});
