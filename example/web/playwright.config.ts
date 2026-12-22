import { defineConfig } from "@playwright/test";
export default defineConfig({
  workers: 1,
  timeout: 30000,
  use: {
    launchOptions: { executablePath: process.env.CHROMIUM_PATH },
    reducedMotion: "reduce",
  },
  webServer: [
    {
      command:
        "npx --no-install vite preview --host 127.0.0.1 --port 4189 --strictPort",
      url: "http://127.0.0.1:4189",
    },
    {
      command: "npx --no-install next start --hostname 127.0.0.1 --port 3199",
      url: "http://127.0.0.1:3199",
    },
  ],
  projects: [
    { name: "React", use: { baseURL: "http://127.0.0.1:4189" } },
    { name: "Next", use: { baseURL: "http://127.0.0.1:3199" } },
  ],
});
