import { test, expect } from "@playwright/test";

test("reduced motion, focus trap and narrow responsive layouts", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/explore");
  await page.locator(".destination-menu summary").click();
  const about = page.getByRole("button", { name: "About", exact: true });
  await about.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  expect(await dialog.evaluate(element => getComputedStyle(element).animationName)).toBe("none");
  const close = page.getByRole("button", { name: "Close destination" });
  await page.keyboard.press("Shift+Tab");
  await expect(close).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(about).toBeFocused();
  for (const route of ["/", "/portfolio", "/explore"]) {
    await page.goto(route);
    for (const viewport of [{ width: 320, height: 568 }, { width: 844, height: 390 }]) {
      await page.setViewportSize(viewport);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    }
  }
});

test("landing motion fallback and full-viewport Explore", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const viewport of [{ width: 390, height: 844 }, { width: 1440, height: 900 }]) {
    await page.setViewportSize(viewport);
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "Tapri Andi." })).toBeVisible();
    expect(await page.locator(".landing-reveal").first().evaluate(element => ({ opacity: getComputedStyle(element).opacity, animation: getComputedStyle(element).animationName }))).toEqual({ opacity: "1", animation: "none" });
    await expect(page.locator("canvas")).toHaveCount(0);
    await page.screenshot({ path: `test-results/landing-${viewport.width}.png`, fullPage: true });
    await page.goto("/explore");
    expect(await page.locator(".portfolio-world").evaluate(element => Math.round(element.getBoundingClientRect().height))).toBe(viewport.height);
    expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBe(viewport.height);
    await expect(page.locator(".destination-guide")).toHaveCount(0);
    await expect(page.getByRole("link", { name: "Classic", exact: true })).toBeVisible();
  }
});

test("hidden-tab input clears, resume stays still and reload recovers 3D", async ({ page }) => {
  await page.goto("/explore");
  await expect(page.locator('canvas[data-ready="true"]')).toBeVisible();
  await page.waitForTimeout(1000);
  const world = page.getByRole("group", { name: "Island movement area" });
  await world.focus();
  await page.keyboard.down("d");
  await page.waitForTimeout(150);
  // Synthetic Page Visibility transition; not a claim of OS background-tab testing.
  await page.evaluate(() => {
    Object.defineProperty(document, "hidden", { configurable: true, value: true });
    document.dispatchEvent(new Event("visibilitychange"));
  });
  await page.waitForTimeout(100);
  const stopped = await page.locator("canvas").screenshot();
  await page.evaluate(() => {
    Object.defineProperty(document, "hidden", { configurable: true, value: false });
    document.dispatchEvent(new Event("visibilitychange"));
  });
  await page.waitForTimeout(200);
  expect(await page.locator("canvas").screenshot()).toEqual(stopped);
  await page.keyboard.up("d");
  await page.locator("canvas").evaluate(canvas => canvas.dispatchEvent(new Event("webglcontextlost", { cancelable: true })));
  await page.getByRole("button", { name: "Reload 3D view" }).click();
  await expect(page.locator('canvas[data-ready="true"]')).toBeVisible();
});
