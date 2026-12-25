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
    // Integration tests share one PostgreSQL database (CI service container).
    fileParallelism: !process.env.DATABASE_URL,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});