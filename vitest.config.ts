import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    coverage: {
      enabled: true,
      reporter: ['cobertura', 'html'],
    },
    reporters: ['junit', 'verbose'],
    outputFile: {
      junit: './reports/junit.xml',
    },
  },
});
