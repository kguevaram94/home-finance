import path from "node:path";
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: [
      "src/**/*.test.ts",
      "src/**/__tests__/**/*.ts",
      "tests/**/*.test.ts",
    ],
    environment: "node",
    // Integration suites share one Postgres DB; avoid parallel seed/migrate races.
    fileParallelism: false,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});