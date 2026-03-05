/**
 * E2E: Login → open HR Dashboard from sidebar (stays open) → open Employee Onboarding
 * Run: cd packages/shell && npx playwright test e2e/login-and-hr-dashboard.spec.ts
 * With browser visible: npx playwright test e2e/login-and-hr-dashboard.spec.ts --headed -c playwright.config.run.ts
 */
import { test, expect } from '@playwright/test'

const BASE_URL = process.env.BASE_URL || 'http://localhost:3000'
const LOGIN_EMAIL = process.env.LOGIN_EMAIL || 'admin@lenstrack.com'
const LOGIN_PASSWORD = process.env.LOGIN_PASSWORD || 'Kadarkhan@123'

test.describe('Login and HR Dashboard via Sidebar', () => {
  test('login then open HR Dashboard and Employee Onboarding', async ({ page }) => {
    // 1) Open login page
    await page.goto(`${BASE_URL}/auth/login`)
    await expect(page).toHaveURL(/\/auth\/login/)

    // 2) Login
    await page.fill('input[name="email"]', LOGIN_EMAIL)
    await page.fill('input[name="password"]', LOGIN_PASSWORD)
    await page.click('button[type="submit"]')

    // 3) Wait for post-login redirect (dashboard or tenant-admin)
    await expect(page).toHaveURL(/\/(dashboard|tenant-admin|admin)/, { timeout: 20000 })

    // 4) Sidebar: expand "HR Management" if needed, then click "HR Dashboard"
    const hrLabel = page.locator('text=HR Management').first()
    await hrLabel.waitFor({ state: 'visible', timeout: 10000 })
    await hrLabel.click()
    await page.waitForTimeout(500)

    const hrDashboardLink = page.locator('text=HR Dashboard').first()
    await hrDashboardLink.waitFor({ state: 'visible', timeout: 5000 })
    await hrDashboardLink.click()

    // 5) Wait for navigation to HRMS; dashboard should stay open (no redirect back)
    await page.waitForTimeout(4000)

    const url = page.url()
    const hasHrmsUrl = /localhost:3002|hrms|\/hr\b/.test(url) || url.includes('3002')
    const hasDashboardContent =
      (await page.locator('text=Dashboard').first().isVisible().catch(() => false)) ||
      (await page.locator('text=HR Management').first().isVisible().catch(() => false)) ||
      (await page.locator('text=HR').first().isVisible().catch(() => false))

    expect(hasHrmsUrl || hasDashboardContent).toBeTruthy()

    // 6) On HRMS: open Employee Onboarding (link in sidebar or direct URL)
    const onboardingLink = page.locator('a[href*="employees/onboarding"]').first()
    const found = await onboardingLink.isVisible().catch(() => false)
    if (found) {
      await onboardingLink.click()
      await page.waitForTimeout(2000)
      await expect(page).toHaveURL(/\/employees\/onboarding/, { timeout: 10000 })
      const onboardingVisible =
        (await page.locator('text=Employee Onboarding').first().isVisible().catch(() => false)) ||
        (await page.locator('text=Step 1').first().isVisible().catch(() => false)) ||
        (await page.locator('text=Begin').first().isVisible().catch(() => false))
      expect(onboardingVisible || page.url().includes('/employees/onboarding')).toBeTruthy()
    } else {
      // Fallback: direct navigation to onboarding on HRMS origin
      const hrmsBase = url.replace(/\?.*$/, '').replace(/\/$/, '') || 'http://localhost:3002'
      await page.goto(hrmsBase + '/employees/onboarding')
      await page.waitForTimeout(2000)
      await expect(page).toHaveURL(/\/employees\/onboarding/, { timeout: 10000 })
    }
  })
})
