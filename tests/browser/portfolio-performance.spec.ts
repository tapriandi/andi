import { test, expect } from "@playwright/test";

// Browser-side WebGL counters, not GPU byte estimates or real-device FPS.
test("render budget, idle, resource cleanup and repeated remount", async ({ browser }, testInfo) => {
  test.setTimeout(120000);
  const results = [];
  for (const mobile of [false, true]) {
    const context = await browser.newContext({ viewport: mobile ? { width: 390, height: 844 } : { width: 1440, height: 1000 }, deviceScaleFactor: mobile ? 3 : 1, isMobile: mobile, hasTouch: mobile });
    const page = await context.newPage();
    await page.addInitScript(() => {
      const stats = { draws: 0, triangles: 0, uploads: 0, frames: [] as number[], live: { buffer: 0, texture: 0, program: 0 }, lastDraws: 0, lastTime: 0 };
      Object.assign(window, { __renderStats: stats });
      for (const name of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced", "bufferSubData"] as const) {
        const original = WebGL2RenderingContext.prototype[name];
        Object.defineProperty(WebGL2RenderingContext.prototype, name, { value: function (this: WebGL2RenderingContext, ...args: unknown[]) {
          if (name === "bufferSubData") stats.uploads++;
          else {
            stats.draws++;
            if (args[0] === this.TRIANGLES) {
              const count = Number(args[name.startsWith("drawElements") ? 1 : 2]);
              const instances = name === "drawElementsInstanced" ? Number(args[4]) : name === "drawArraysInstanced" ? Number(args[3]) : 1;
              stats.triangles += count / 3 * instances;
            }
          }
          return Reflect.apply(original, this, args);
        } });
      }
      for (const [kind, create, remove] of [["buffer", "createBuffer", "deleteBuffer"], ["texture", "createTexture", "deleteTexture"], ["program", "createProgram", "deleteProgram"]] as const) {
        for (const [method, increment] of [[create, 1], [remove, -1]] as const) {
          const original = WebGL2RenderingContext.prototype[method];
          Object.defineProperty(WebGL2RenderingContext.prototype, method, { value: function (this: WebGL2RenderingContext, ...args: unknown[]) {
            const result = Reflect.apply(original, this, args);
            if (increment === 1 ? result : args[0]) stats.live[kind] += increment;
            return result;
          } });
        }
      }
      function sample(time: number) {
        if (stats.draws !== stats.lastDraws) {
          if (stats.lastTime) stats.frames.push(time - stats.lastTime);
          stats.lastTime = time;
          stats.lastDraws = stats.draws;
        }
        requestAnimationFrame(sample);
      }
      requestAnimationFrame(sample);
    });
    await page.goto("/explore");
    await expect(page.locator('canvas[data-ready="true"]')).toBeVisible();
    await page.waitForTimeout(2000);
    const read = () => page.evaluate(() => {
      const stats = (window as unknown as { __renderStats: { draws: number; triangles: number; uploads: number; frames: number[]; live: Record<string, number> } }).__renderStats;
      return JSON.parse(JSON.stringify(stats)) as typeof stats;
    });
    const settled = await read();
    await page.waitForTimeout(500);
    const idle = await read();
    expect(idle.draws).toBe(settled.draws);
    const world = page.getByRole("group", { name: "Island movement area" });
    await world.focus();
    await page.keyboard.down("d");
    await page.waitForTimeout(1000);
    await page.keyboard.up("d");
    await page.waitForTimeout(150);
    const active = await read();
    expect(active.draws).toBeGreaterThan(idle.draws);
    expect(active.uploads).toBe(idle.uploads); // Static instances upload once, never per walking frame.
    expect(active.triangles).toBeGreaterThan(idle.triangles);
    const delivery = await page.evaluate(() => ({
      scriptBytes: performance.getEntriesByType("resource").filter(entry => (entry as PerformanceResourceTiming).initiatorType === "script").reduce((bytes, entry) => bytes + (entry as PerformanceResourceTiming).encodedBodySize, 0),
      canvasPixels: { width: document.querySelector("canvas")!.width, height: document.querySelector("canvas")!.height },
      userAgent: navigator.userAgent,
    }));
    const samples = active.frames.slice(idle.frames.length + 1).sort((a, b) => a - b);
    const snapshot = { mobileEmulation: mobile, browser: browser.version(), viewport: page.viewportSize(), idleDraws: idle.draws - settled.draws, activeDraws: active.draws - idle.draws, activeTriangles: active.triangles - idle.triangles, delivery, activeUploads: active.uploads - idle.uploads, renderedFrames: samples.length, frameIntervalMedianMs: samples[Math.floor(samples.length / 2)], frameIntervalP95Ms: samples[Math.floor(samples.length * .95)], liveResources: active.live };
    for (let cycle = 0; cycle < 2; cycle++) {
      await page.locator("canvas").evaluate(canvas => canvas.dispatchEvent(new Event("webglcontextlost", { cancelable: true })));
      await expect(page.getByText("3D view unavailable.", { exact: true })).toBeVisible();
      await expect.poll(async () => (await read()).live.buffer).toBeLessThan(20);
      await expect.poll(async () => (await read()).live.program).toBeLessThanOrEqual(active.live.program);
      await page.getByRole("link", { name: "Classic", exact: true }).click();
      await expect(page.locator("canvas")).toHaveCount(0);
      await page.getByRole("link", { name: "Explore 3D world" }).click();
      await expect(page.locator('canvas[data-ready="true"]')).toBeVisible();
      await page.waitForTimeout(1200);
      const mounted = await read();
      expect(mounted.live.buffer).toBe(active.live.buffer);
      expect(mounted.live.texture).toBe(active.live.texture);
    }
    results.push(snapshot);
    await context.close();
  }
  await testInfo.attach("render-measurements", { body: JSON.stringify(results, null, 2), contentType: "application/json" });
  console.log(JSON.stringify(results));
});
