import { defineConfig } from 'vitest/config';
export default defineConfig({
  test: {
    environment: 'node',
    coverage: {
      provider: 'v8',
      reportsDirectory: 'coverage',
      reporter: ['text','json','lcov'],
      include: [
        'apps/api/src/util/**',
        'apps/web/lib/**'
      ]
    }
  }
});