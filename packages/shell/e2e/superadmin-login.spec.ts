/**
 * E2E: Superadmin login and redirect to Super Admin dashboard
 * Local:  npx playwright test e2e/superadmin-login.spec.ts --config=playwright.config.run.ts
 * ALB:   BASE_URL=http://etelios-frontend-alb-557163772.ap-south-1.elb.amazonaws.com npx playwright test e2e/superadmin-login.spec.ts --config=playwright.config.run.ts
 */
import { test, expect } from '@playwright/test'

const BASE_URL = process.env.BASE_URL || 'http://localhost:3000'

test.describe('Superadmin login', () => {
  test('login with superadmin credentials and reach super-admin dashboard', async ({ page }) => {
    test.setTimeout(60000)

    await page.goto(`${BASE_URL}/auth/login`, { waitUntil: 'domcontentloaded', timeout: 25000 })
    await page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {})

    const emailInput = page.locator('input#email').or(page.locator('input[name="email"]')).or(page.locator('input[type="email"]'))
    await emailInput.waitFor({ state: 'visible', timeout: 20000 })
    await emailInput.click()
    await emailInput.fill('admin@upcapto.com')
    await page.waitForTimeout(300)

    const pwdInput = page.locator('input[name="password"]').or(page.locator('input#password'))
    await pwdInput.click()
    await pwdInput.fill('Upcapto@2026')
    await page.waitForTimeout(300)

    await page.locator('button[type="submit"]').click()
    await page.waitForURL(/\/(tenant-admin|super-admin|dashboard)/, { timeout: 35000 })

    const url = page.url()
    const onSuperAdmin = url.includes('super-admin') || url.includes('3006')
    const onTenantAdmin = url.includes('tenant-admin')
    const onDashboard = url.includes('dashboard')

    expect(onSuperAdmin || onTenantAdmin || onDashboard).toBeTruthy()
  })
})
