import { test, expect } from "@playwright/test";

test("prototype, camera bounds, resize and untouched legacy saves", async ({ page }) => {
  test.setTimeout(180000);
  const errors: string[] = [];
  page.on("pageerror", e => errors.push(e.message));
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.addInitScript(() => {
    if (!localStorage.getItem("farm-island:v1")) localStorage.setItem("farm-island:v1", "legacy-fixture-unchanged");
    const original = HTMLCanvasElement.prototype.getContext;
    const requests: string[] = [];
    Object.defineProperty(window, "__portfolioWebglRequests", { value: requests });
    HTMLCanvasElement.prototype.getContext = function(this: HTMLCanvasElement, type: string, ...args: unknown[]) {
      if (type.startsWith("webgl")) requests.push(type);
      return original.apply(this, [type, ...args] as never);
    } as typeof original;
  });
  await page.goto("/explore");
  await expect(page).toHaveTitle("ANDI — Interactive 3D Portfolio");
  await expect(page.locator('canvas[data-ready="true"]')).toBeVisible();
  await expect(page.locator(".destination-menu summary")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Around the island" })).toHaveCount(0);
  await expect(page.locator(".destination-guide")).toHaveCount(0);
  await expect(page.getByRole("button", { name: /Plant|Buy seed/ })).toHaveCount(0);
  const canvas = page.locator("canvas");
  await page.waitForTimeout(1500);
  await page.screenshot({ path: "test-results/portfolio-desktop.png", fullPage: true });
  const original = await canvas.screenshot();
  for (const action of ["Pan right", "Pan left", "Pan up", "Pan down", "Zoom in", "Zoom out"]) {
    const button = page.getByRole("button", { name: action, exact: true });
    for (let i = 0; i < 40; i++) await button.click();
    await page.waitForTimeout(150);
    const bound = await canvas.screenshot();
    expect(bound).not.toEqual(original);
    await button.click();
    await page.waitForTimeout(150);
    expect(await canvas.screenshot()).toEqual(bound);
    await page.getByRole("button", { name: "Reset camera" }).click();
  }
  await page.getByRole("button", { name: "Rotate camera" }).click();
  await page.waitForTimeout(150);
  expect(await canvas.screenshot()).not.toEqual(original);
  await page.screenshot({ path: "test-results/portfolio-rotated.png", fullPage: true });
  await page.getByRole("button", { name: "Reset camera" }).click();
  const area = await canvas.boundingBox();
  if (!area) throw new Error("Canvas missing");
  await page.mouse.move(area.x + area.width / 2, area.y + area.height / 2);
  const beforeMouse = await canvas.screenshot();
  await page.mouse.down();
  await page.mouse.move(area.x + area.width / 2 + 100, area.y + area.height / 2, { steps: 10 });
  await page.mouse.up();
  expect(await canvas.screenshot()).not.toEqual(beforeMouse);
  await expect(page.getByRole("dialog")).not.toBeVisible();
  const rotated = await canvas.screenshot();
  await page.mouse.wheel(0, -400);
  await page.waitForTimeout(200);
  expect(await canvas.screenshot()).not.toEqual(rotated);
  await page.screenshot({ path: "test-results/portfolio-mouse-zoom.png", fullPage: true });
  await page.getByRole("button", { name: "Reset camera" }).click();
  for (const width of [390, 768, 1280, 1920]) {
    await page.setViewportSize({ width, height: 1000 });
    await expect(canvas).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
  await page.reload();
  expect(await page.evaluate(() => localStorage.getItem("farm-island:v1"))).toBe("legacy-fixture-unchanged");
  expect(errors).toEqual([]);
});

test("mobile touch, reduced motion and malformed save preservation", async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.addInitScript(() => localStorage.setItem("farm-island:v1", "damaged"));
  await page.goto("/explore");
  await expect(page.locator('canvas[data-ready="true"]')).toBeVisible();
  await page.getByRole("button", { name: "Rotate camera" }).tap();
  await page.getByRole("button", { name: "Reset camera" }).tap();
  await page.waitForTimeout(1500);
  const forward = page.getByRole("button", { name: "Walk forward", exact: true });
  await forward.scrollIntoViewIfNeeded();
  const touch = await context.newCDPSession(page);
  const box = await forward.boundingBox();
  if (!box) throw new Error("Walking control missing");
  await touch.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: box.x + box.width / 2, y: box.y + box.height / 2 }] });
  await expect(page.locator(".navigation-status")).toContainText("Near", { timeout: 5000 });
  await touch.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  await page.getByRole("button", { name: /^Interact ·/ }).tap();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.getByRole("button", { name: "Close destination" }).tap();
  expect(await page.evaluate(() => localStorage.getItem("farm-island:v1"))).toBe("damaged");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.screenshot({ path: "test-results/portfolio-mobile.png", fullPage: true });
  await context.close();
});

test("content dialog keeps focus and scrolls on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/explore");
  await page.locator('.destination-menu summary').click();
  const about = page.getByRole("button", { name: "About", exact: true });
  await about.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(page.getByRole("button", { name: "Close destination" })).toBeFocused();
  const dimensions = await dialog.evaluate(element => {
    const content = element.querySelector(".portfolio-content");
    if (!content) throw new Error("Portfolio content missing");
    for (let index = 0; index < 30; index++) {
      const paragraph = document.createElement("p");
      paragraph.textContent = "Synthetic mobile scroll fixture.";
      content.append(paragraph);
    }
    return { clientHeight: element.clientHeight, scrollHeight: element.scrollHeight };
  });
  expect(dimensions.scrollHeight).toBeGreaterThan(dimensions.clientHeight);
  await dialog.evaluate(element => { element.scrollTop = element.scrollHeight; });
  expect(await dialog.evaluate(element => element.scrollTop)).toBeGreaterThan(0);
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await expect(about).toBeFocused();
});

test("walking, proximity, dialog suppression, focus return and blur", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/explore");
  await expect(page.locator('canvas[data-ready="true"]')).toBeVisible();
  await page.waitForTimeout(1000);
  const world = page.getByRole("group", { name: "Island movement area" });
  await world.focus();
  await page.keyboard.down("w");
  await expect(page.locator(".navigation-status")).toContainText("Near", { timeout: 5000 });
  await page.keyboard.up("w");
  await expect(world).toBeFocused();
  await page.keyboard.press("e");
  await expect(page.getByRole("dialog")).toBeVisible();
  const image = await page.locator("canvas").screenshot();
  await page.keyboard.down("w");
  await page.waitForTimeout(250);
  await page.keyboard.up("w");
  expect(await page.locator("canvas").screenshot()).toEqual(image);
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).not.toBeVisible();
  await expect(world).toBeFocused();
  await page.keyboard.down("d");
  await page.waitForTimeout(150);
  await page.evaluate(() => window.dispatchEvent(new Event("blur")));
  await page.waitForTimeout(100);
  const stopped = await page.locator("canvas").screenshot();
  await page.waitForTimeout(250);
  expect(await page.locator("canvas").screenshot()).toEqual(stopped);
  await page.keyboard.up("d");
  await page.locator(".destination-menu summary").click();
  const projects = page.getByRole("button", { name: "Projects", exact: true });
  await projects.click();
  await expect(page.getByRole("dialog")).toContainText("Exhibition");
  await page.keyboard.press("Escape");
  await expect(projects).toBeFocused();
});

test("WebGL failure and context loss keep semantic guide accessible", async ({ page }) => {
  await page.goto("/explore");
  await expect(page.locator('canvas[data-ready="true"]')).toBeVisible();
  await page.locator("canvas").evaluate(canvas => canvas.dispatchEvent(new Event("webglcontextlost", { cancelable: true })));
  await expect(page.getByText("3D view unavailable.", { exact: true })).toBeVisible();
  await expect(page.locator(".destination-menu summary")).toBeVisible();
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function(this: HTMLCanvasElement, type: string, ...args: unknown[]) {
      return type === "webgl2" ? null : original.apply(this, [type, ...args] as never);
    } as typeof original;
  });
  await page.reload();
  await expect(page.getByText("3D view unavailable.", { exact: true })).toBeVisible();
  await expect(page.locator(".destination-menu-list button")).toHaveCount(5);
  await page.getByRole("button", { name: "Reload 3D view" }).focus();
  await expect(page.getByRole("button", { name: "Reload 3D view" })).toBeFocused();
  await page.getByRole("link", { name: "read Classic Portfolio without 3D" }).click();
  await expect(page).toHaveURL(/\/portfolio$/);
  await expect(page.getByRole("heading", { name: "About", exact: true })).toBeVisible();
});

test("landing loads no world and both modes share sections and content", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Tapri Andi." })).toBeVisible();
  await expect(page.locator("canvas")).toHaveCount(0);
  const landingScripts = await page.locator("script[src]").evaluateAll(elements => elements.map(element => element.getAttribute("src")));
  await page.getByRole("link", { name: "View Classic Portfolio" }).click();
  const sections = page.locator(".classic-sections > section");
  await expect(sections).toHaveCount(5);
  await expect(page.getByRole("link", { name: "Achievements", exact: true })).toHaveCount(0);
  const classicContent = await sections.evaluateAll(elements => elements.map(element => ({
    id: element.id,
    label: element.querySelector("h2")!.textContent!,
    content: element.querySelector(".portfolio-content")!.innerHTML.replace(/<!--[\s\S]*?-->/g, ""),
  })));
  const classicScripts = await page.locator("script[src]").evaluateAll(elements => elements.map(element => element.getAttribute("src")));
  await page.getByRole("link", { name: "Explore 3D world" }).click();
  await expect(page.locator('canvas[data-ready="true"]')).toBeVisible();
  const exploreScripts = await page.locator("script[src]").evaluateAll(elements => elements.map(element => element.getAttribute("src")));
  expect(exploreScripts.some(src => !landingScripts.includes(src) && !classicScripts.includes(src))).toBe(true);
  await page.locator(".destination-menu summary").click();
  for (const section of classicContent) {
    await page.getByRole("button", { name: section.label, exact: true }).click();
    // React SSR inserts text-boundary comments absent from client-rendered dialogs.
    expect((await page.locator("dialog .portfolio-content").innerHTML()).replace(/<!--[\s\S]*?-->/g, "")).toBe(section.content);
    await page.keyboard.press("Escape");
  }
  await page.getByRole("link", { name: "Classic", exact: true }).click();
  for (const width of [390, 768, 1280, 1920]) {
    await page.setViewportSize({ width, height: 1000 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
  await page.screenshot({ path: "test-results/classic-desktop.png", fullPage: true });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.screenshot({ path: "test-results/classic-mobile.png", fullPage: true });
});

test("landing and Classic work without JavaScript, WebGL or client navigation", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Explore My World" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "View Classic Portfolio" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/portfolio$/);
  await expect(page.locator(".classic-sections > section")).toHaveCount(5);
  await expect(page.locator("canvas")).toHaveCount(0);
  const contact = page.getByRole("link", { name: "Contact", exact: true });
  await contact.focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#contact$/);
  await expect(page.locator("#contact")).toBeInViewport();
  await expect(page.locator('#contact a[href^="mailto:"]')).toHaveCount(1);
  await expect(page.locator("#contact a")).not.toHaveCount(0);
  await context.close();
});
