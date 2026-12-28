import { defineConfig } from "@playwright/test";

const baseURL = "http://localhost:3200";

export default defineConfig({
  testDir: "./e2e",
  // One at a time: parallel pages would compete for the CPU and distort the LCP measurement.
  workers: 1,
  use: {
    baseURL,
    // The installed Chrome, so nobody has to download Playwright's own browsers.
    channel: "chrome",
    locale: "es-MX",
  },
  webServer: {
    // ISR, SSR and real loading times only exist in the production build.
    command: "pnpm build && pnpm start -p 3200",
    url: baseURL,
    timeout: 120_000,
  },
});
