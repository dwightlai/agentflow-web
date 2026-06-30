import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  workers: 2,
  timeout: 45_000,
  use: {
    baseURL: "http://127.0.0.1:5191",
    channel: "chrome"
  },
  webServer: {
    command: "npm exec vite -- --host 127.0.0.1 --port 5191",
    url: "http://127.0.0.1:5191",
    reuseExistingServer: true
  }
});
