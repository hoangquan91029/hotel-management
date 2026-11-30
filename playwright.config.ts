import "dotenv/config";
import { defineConfig } from "@playwright/test";
const url = new URL(process.env.DATABASE_URL!);
url.pathname = "/hoangyen_test";
process.env.DATABASE_URL = url.toString();
process.env.APP_ORIGIN = "http://127.0.0.1:3100";
process.env.COOKIE_SECURE = "false";
export default defineConfig({
  testDir: "tests/e2e",
  workers: 1,
  timeout: 45000,
  use: {
    channel: process.env.PLAYWRIGHT_CHANNEL ?? "chrome",
    baseURL: "http://127.0.0.1:3100",
    extraHTTPHeaders: { Origin: "http://127.0.0.1:3100" },
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  webServer: {
    command: "npm run dev -- --port 3100",
    url: "http://127.0.0.1:3100/login",
    reuseExistingServer: false,
    timeout: 120000,
  },
  reporter: [["list"], ["html", { open: "never" }]],
});
