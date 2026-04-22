import { defineConfig, devices } from '@playwright/test'

/**
 * HRMS / shell E2E only — excludes `critical-flows.spec.ts` (legacy template: /login, POS/catalog routes).
 * Use: npx playwright test -c playwright.config.hrms.ts
 */
export default defineConfig({
  testDir: './e2e',
  testIgnore: ['**/critical-flows.spec.ts'],
  fullyParallel: false,
  retries: 0,
  workers: 1,
  timeout: 120000,
  use: {
    baseURL: process.env.BASE_URL || 'http://localhost:3000',
    trace: 'on-first-retry',
    actionTimeout: 20000,
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
})
