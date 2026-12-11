import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "./tests/browser",
  testMatch: ["portfolio*.spec.ts", "game.spec.ts"],
  use: { baseURL: "http://127.0.0.1:3012", headless: true, launchOptions: { args: ["--enable-unsafe-swiftshader"] } },
  workers: 1,
  timeout: 60000,
  webServer: { command: "npm run start -- --hostname 127.0.0.1 --port 3012", url: "http://127.0.0.1:3012", reuseExistingServer: false },
});
