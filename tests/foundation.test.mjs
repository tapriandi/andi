import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);
const read = (path) => readFile(new URL(path, root), "utf8");
const skills = ["3d-world-architect", "creative-portfolio-engineer", "portfolio-content-architect", "lowpoly-3d-art", "webgl-performance", "portfolio-qa"];

test("portfolio preparation documents and six specialized skills exist", async () => {
  for (const path of ["CLAUDE.md", "README.md", "prompt/master-update-2.md", "docs/PORTFOLIO_DESIGN.md", "docs/TECHNICAL_ARCHITECTURE.md", "docs/WORLD_DESIGN.md", "docs/CONTENT_SCHEMA.md", "docs/ASSET_GUIDELINES.md", "docs/ROADMAP.md"]) {
    assert.ok((await read(path)).trim().length > 100, path);
  }
  for (const name of skills) {
    const content = await read(`.claude/skills/${name}/SKILL.md`);
    assert.ok(content.startsWith(`---\nname: ${name}\ndescription: `), name);
    for (const heading of ["When to use", "Responsibilities and patterns", "Technical constraints", "Common mistakes", "Validation checklist", "Definition of Done"]) {
      assert.ok(content.includes(`## ${heading}`), `${name}: ${heading}`);
    }
  }
});

test("portfolio keeps standalone framework and preserves legacy farming source", async () => {
  const pkg = JSON.parse(await read("package.json"));
  assert.match(pkg.dependencies.next, /^16\./);
  assert.match(pkg.dependencies.react, /^19\./);
  assert.equal(pkg.dependencies.react, pkg.dependencies["react-dom"]);
  assert.equal(JSON.parse(await read("tsconfig.json")).compilerOptions.strict, true);
  assert.match(await read("src/components/HomeExperience.tsx"), /PLAY NOW/);
  assert.match(await read("src/components/HomeExperience.tsx"), /href="\/clasic"/);
  assert.match(await read("src/app/clasic/page.tsx"), /export \{ default \} from "\.\.\/portfolio\/page"/);
  assert.match(await read("src/app/classic/page.tsx"), /export \{ default \} from "\.\.\/portfolio\/page"/);
  assert.match(await read("src/app/(world)/explore/page.tsx"), /<Game/);
  assert.match(await read("src/components/Game.tsx"), /function Game/);
  assert.match(await read("src/game/farming.ts"), /farm-island:v1/);
  assert.match(await read("CLAUDE.md"), /prompt\/master-update-2\.md/);
  assert.match(await read("src/components/world/GameCanvas.tsx"), /UnifiedIsland/);
  assert.match(await read("src/components/world/UnifiedIsland.tsx"), /PortfolioIsland/);
  assert.match(await read("src/components/world/UnifiedIsland.tsx"), /FarmPlot/);
});
