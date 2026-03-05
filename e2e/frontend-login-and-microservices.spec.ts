/**
 * E2E: Frontend login (with tenant) + travel through dashboard and microservices
 * Run against live ALB: BASE_URL=http://etelios-frontend-alb-557163772.ap-south-1.elb.amazonaws.com npx playwright test e2e/frontend-login-and-microservices.spec.ts
 * Or local: BASE_URL=http://localhost:3000 npx playwright test e2e/frontend-login-and-microservices.spec.ts
 */
import { test, expect } from '@playwright/test'

const BASE_URL = process.env.BASE_URL || 'http://etelios-frontend-alb-557163772.ap-south-1.elb.amazonaws.com'

test.describe('Frontend login + microservices travel', () => {
  test('login with tenant and open dashboard', async ({ page }) => {
    await page.goto(`${BASE_URL}/auth/login`)
    await page.fill('input[name="email"]', 'admin@apitest1771147024.com')
    await page.fill('input[name="tenantId"]', 'apitest1771147024')
    await page.fill('input[name="password"]', 'Test123!@#')
    await page.click('button[type="submit"]')
    await expect(page).toHaveURL(/\/(tenant-admin|dashboard)/, { timeout: 15000 })
  })

  test('after login, visit HR, Financial, Inventory, Sales', async ({ page }) => {
    await page.goto(`${BASE_URL}/auth/login`)
    await page.fill('input[name="email"]', 'admin@apitest1771147024.com')
    await page.fill('input[name="tenantId"]', 'apitest1771147024')
    await page.fill('input[name="password"]', 'Test123!@#')
    await page.click('button[type="submit"]')
    await expect(page).toHaveURL(/\/(tenant-admin|dashboard)/, { timeout: 15000 })

    const routes = [
      { path: '/hr', name: 'HR' },
      { path: '/financial', name: 'Financial' },
      { path: '/inventory', name: 'Inventory' },
      { path: '/sales', name: 'Sales' },
    ]
    for (const { path, name } of routes) {
      await page.goto(`${BASE_URL}${path}`)
      await page.waitForLoadState('domcontentloaded')
      await expect(page).toHaveURL(new RegExp(path), { timeout: 10000 })
    }
  })
})
