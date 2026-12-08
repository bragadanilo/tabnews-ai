import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.js"],
    globalSetup: ["./tests/global-setup.mjs"],
    testTimeout: 30_000,
    hookTimeout: 300_000,
  },
});
