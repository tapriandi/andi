import { test, expect } from "@playwright/test";

test("session: Home and Explore preserve canvas, camera and farm state", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", e => errors.push(e.message));
  await page.goto("/");
  await expect(page.locator('[data-experience="home"]')).toBeVisible();
  await expect(page.getByRole("heading", { name: /Your Little World/ })).toBeVisible();
  await expect(page.locator("canvas")).toHaveCount(1);
  await expect(page.locator(".farm-dock")).toHaveCount(0);
  await expect(page.locator(".session-world")).toHaveAttribute("inert", "");
  await page.evaluate(() => { (window as unknown as { originalCanvas: Element | null }).originalCanvas = document.querySelector("canvas"); });
  await page.getByRole("button", { name: "PLAY NOW" }).click();
  await expect(page.locator('[data-experience="exploring"]')).toBeVisible();
  await page.getByRole("button", { name: /Plot 1/ }).click();
  await page.getByRole("button", { name: "Buy seed · 5" }).click();
  await page.getByRole("button", { name: "Plant carrot" }).click();
  await page.getByRole("button", { name: "Rotate camera", exact: true }).click();
  const cameraView = await page.locator("canvas").evaluate(canvas => (canvas as HTMLCanvasElement).toDataURL());
  await page.getByRole("button", { name: "Pause" }).click();
  await page.getByRole("link", { name: "Return Home" }).click();
  await expect(page.locator('[data-experience="home"]')).toBeVisible();
  await expect(page.locator(".farm-dock")).toHaveCount(0);
  await page.getByRole("button", { name: "PLAY NOW" }).click();
  await expect(page.locator('[data-experience="exploring"]')).toBeVisible();
  await expect(page.locator(".wallet strong")).toHaveText("95");
  await expect(page.getByRole("button", { name: /Plot 1/ })).toContainText("Carrot");
  expect(await page.evaluate(() => (window as unknown as { originalCanvas: Element }).originalCanvas === document.querySelector("canvas"))).toBe(true);
  expect(await page.locator("canvas").evaluate(canvas => (canvas as HTMLCanvasElement).toDataURL())).toBe(cameraView);
  await page.getByRole("button", { name: "Pause" }).click();
  await page.getByRole("link", { name: "Return Home" }).click();
  await expect(page.locator('[data-experience="home"]')).toBeVisible();
  await page.getByRole("link", { name: "VIEW PORTFOLIO" }).click();
  await expect(page.locator("main.classic")).toBeVisible();
  await expect(page.locator("canvas")).toHaveCount(0);
  expect(errors).toEqual([]);
});

test("routes: landing opens farming and clasic keeps portfolio without JavaScript", async ({ browser, page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "PLAY NOW" }).click();
  await expect(page).toHaveURL(/\/explore$/);
  await expect(page.getByRole("heading", { name: "Farm Island." })).toBeVisible();
  const context = await browser.newContext({ javaScriptEnabled: false });
  const classic = await context.newPage();
  for (const route of ["/clasic", "/classic", "/portfolio"]) {
    await classic.goto(route);
    await expect(classic.locator("main.classic")).toBeVisible();
    await expect(classic.getByRole("link", { name: "Play Farm Island" })).toHaveAttribute("href", "/explore");
    await expect(classic.locator("canvas")).toHaveCount(0);
  }
  await context.close();
});

test("world: raycast selection, hover, drag rejection and bounded camera", async ({ page }) => {
  test.setTimeout(180000);
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/explore");
  const canvas = page.locator("canvas");
  await expect(canvas).toBeVisible();
  // Fixed orthographic view: plot 1 center, before any camera movement.
  await expect(async () => {
    await page.mouse.click(660, 374);
    await expect(page.getByRole("button", { name: /Plot 1/ })).toHaveAttribute("aria-pressed", "true", { timeout: 500 });
  }).toPass();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: /Plot 1/ })).toBeFocused();
  await page.mouse.move(660, 374);
  const hover = await canvas.screenshot();
  await page.mouse.move(100, 450);
  expect(await canvas.screenshot()).not.toEqual(hover);
  await page.mouse.move(660, 374);
  await page.mouse.down();
  await page.mouse.move(700, 410, { steps: 10 });
  await page.mouse.up();
  await expect(page.getByRole("button", { name: /Plot 1/ })).toHaveAttribute("aria-pressed", "false");
  await page.getByRole("button", { name: /Plot 2/ }).click();
  await page.mouse.click(100, 450);
  await expect(page.getByRole("button", { name: /Plot 2/ })).toHaveAttribute("aria-pressed", "false");

  const original = await canvas.screenshot();
  for (const action of ["Pan right", "Zoom in", "Rotate camera"]) {
    await page.getByRole("button", { name: action, exact: true }).click();
    await page.mouse.move(100, 450);
    expect(await canvas.screenshot()).not.toEqual(original);
    await page.getByRole("button", { name: "Reset camera", exact: true }).click();
  }
  for (const action of ["Pan right", "Pan left", "Pan up", "Pan down", "Zoom in", "Zoom out"]) {
    const button = page.getByRole("button", { name: action, exact: true });
    for (let i = 0; i < (action.startsWith("Pan") ? 7 : 10); i++) await button.click();
    await page.mouse.move(100, 450);
    await expect(canvas).toHaveScreenshot(`camera-${action.toLowerCase().replaceAll(" ", "-")}.png`, { maxDiffPixelRatio: 0.015 });
    await button.click();
    await page.mouse.move(100, 450);
    await expect(canvas).toHaveScreenshot(`camera-${action.toLowerCase().replaceAll(" ", "-")}.png`, { maxDiffPixelRatio: 0.015 });
    await page.getByRole("button", { name: "Reset camera", exact: true }).click();
  }
  await page.screenshot({ path: "test-results/phase-1-desktop.png", fullPage: true });
});

test("explore: keyboard movement and contextual interaction", async ({ page }) => {
  await page.goto("/explore");
  await expect(page.getByRole("button", { name: /Interact/ })).toBeDisabled();
  await page.getByRole("button", { name: /Plot 1/ }).click();
  await expect(page.locator('.plot-list button[aria-pressed="true"]')).toHaveCount(1);
  await page.locator("canvas").click({ position: { x: 20, y: 400 } });
  await page.keyboard.down("a");
  await page.waitForTimeout(550);
  await page.keyboard.up("a");
  await expect(page.locator('[data-experience="exploring"]')).toBeVisible();
});

test("pause menu freezes input, traps focus, resumes, and navigates", async ({ page }) => {
  await page.goto("/explore");
  await page.getByRole("button", { name: "Pause" }).click();
  await expect(page.locator('[data-experience="paused"]')).toBeVisible();
  await expect(page.getByRole("dialog", { name: "FARM ISLAND" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Resume Adventure" })).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(page.getByRole("link", { name: "Classic Portfolio" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(page.locator('[data-experience="exploring"]')).toBeVisible();
  await expect(page.getByRole("button", { name: "Pause" })).toBeFocused();
  await page.keyboard.press("Escape");
  await page.getByRole("link", { name: "Return Home" }).click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator('[data-experience="home"]')).toBeVisible();
});

test("desktop: buy, plant, water, refresh, harvest and camera", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", e => errors.push(e.message));
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.clock.install({ time: new Date("2026-12-08T12:00:00Z") });
  await page.goto("/explore");
  await expect(page.getByRole("button", { name: "Buy seed · 5" })).toBeEnabled();
  await expect(page.locator("canvas")).toBeVisible();
  await page.getByRole("button", { name: /Plot 1/ }).click();
  await page.getByRole("button", { name: "Buy seed · 5" }).click();
  await expect(page.locator(".wallet strong")).toHaveText("95");
  await page.getByRole("button", { name: "Plant carrot" }).click();
  await expect(page.getByRole("button", { name: "Harvest crop" })).toBeDisabled();
  await page.getByRole("button", { name: "Water · 20% faster" }).click();
  await expect(page.getByRole("button", { name: "Watered", exact: true })).toBeDisabled();
  await page.reload();
  await page.getByRole("button", { name: /Plot 1/ }).click();
  await expect(page.getByRole("button", { name: "Watered", exact: true })).toBeDisabled();
  await page.clock.fastForward(25000);
  await expect(page.getByRole("button", { name: "Harvest crop" })).toBeEnabled();
  await page.screenshot({ path: "test-results/desktop-mature.png", fullPage: true });
  await page.getByRole("button", { name: "Harvest crop" }).click();
  await expect(page.getByRole("status")).toContainText("harvested and stored");
  await page.getByRole("button", { name: "Storage", exact: true }).click();
  await expect(page.locator(".storage-list p").first()).toHaveText("Carrot1");
  await page.getByRole("button", { name: "Sell carrot · 12" }).click();
  await expect(page.locator(".wallet strong")).toHaveText("107");
  await expect(page.getByRole("button", { name: "Sell carrot · 12" })).toBeDisabled();
  for (const name of ["Zoom in", "Zoom out", "Rotate camera", "Pan left", "Pan right", "Pan up", "Pan down", "Reset camera"]) await page.getByRole("button", { name, exact: true }).click();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("heading", { name: "A fresh start" })).toBeVisible();
  expect(errors).toEqual([]);
});

test("mobile layout and malformed-save preservation", async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const page = await context.newPage();
  await page.addInitScript(() => { if (!localStorage.getItem("test-initialized")) { localStorage.setItem("farm-island:v1", "damaged"); localStorage.setItem("test-initialized", "yes"); } });
  await page.goto("/explore");
  await expect(page.getByRole("status")).toContainText("Original data preserved");
  await page.getByRole("button", { name: /Plot 2/ }).tap();
  await page.getByRole("button", { name: "Buy seed · 5" }).tap();
  await page.getByRole("button", { name: "Plant carrot" }).tap();
  expect(await page.evaluate(() => localStorage.getItem("farm-island:v1"))).toBe("damaged");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.screenshot({ path: "test-results/mobile.png", fullPage: true });
  await context.close();
});

test("WebGL failure keeps accessible farming usable", async ({ page }) => {
  await page.addInitScript(() => { const original = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function(this: HTMLCanvasElement, type: string, ...args: unknown[]) { return type === "webgl2" ? null : original.apply(this, [type, ...args] as never); } as typeof original; });
  await page.goto("/explore");
  await expect(page.getByText(/3D view unavailable/)).toBeVisible();
  await page.getByRole("button", { name: /Plot 1/ }).click();
  await page.getByRole("button", { name: "Buy seed · 5" }).click();
  await page.getByRole("button", { name: "Plant carrot" }).click();
  await expect(page.locator(".feedback")).toContainText("Carrot planted");
});
