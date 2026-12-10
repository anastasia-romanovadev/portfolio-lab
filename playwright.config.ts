import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  workers: 2,
  retries: 0,
  reporter: "list",
  use: {
    baseURL: "http://127.0.0.1:5181",
    channel: process.env.PLAYWRIGHT_CHANNEL ?? "chrome",
    trace: "retain-on-failure",
  },
  projects: [
    {
      name: "desktop-light",
      use: { viewport: { width: 1280, height: 900 }, colorScheme: "light" },
    },
    {
      name: "desktop-dark",
      use: { viewport: { width: 1280, height: 900 }, colorScheme: "dark" },
    },
    {
      name: "mobile-light",
      use: {
        viewport: { width: 375, height: 850 },
        colorScheme: "light",
        hasTouch: true,
        isMobile: true,
      },
    },
    {
      name: "mobile-dark",
      use: {
        viewport: { width: 375, height: 850 },
        colorScheme: "dark",
        hasTouch: true,
        isMobile: true,
      },
    },
  ],
  webServer: {
    command:
      "npm run build && node node_modules/vite/bin/vite.js preview --host 127.0.0.1 --port 5181 --strictPort",
    url: "http://127.0.0.1:5181",
    reuseExistingServer: false,
    timeout: 60000,
  },
});
