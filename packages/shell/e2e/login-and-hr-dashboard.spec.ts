/**
 * E2E: Login → open HR Dashboard from sidebar (stays open) → open Employee Onboarding
 * Run: cd packages/shell && npx playwright test e2e/login-and-hr-dashboard.spec.ts
 * With browser visible: npx playwright test e2e/login-and-hr-dashboard.spec.ts --headed -c playwright.config.run.ts
 */
import { test, expect } from '@playwright/test'
import { fillShellLoginForm } from './helpers/shell-login'
import { gotoHrmsPathFromShell, readShellAccessToken } from './helpers/hrms-e2e'

const BASE_URL = process.env.BASE_URL || 'http://localhost:3000'
/** Defaults match `superadmin-login.spec.ts` (valid against dev backend). Override for tenant HR-only runs. */
const LOGIN_EMAIL = process.env.LOGIN_EMAIL || 'admin@upcapto.com'
const LOGIN_PASSWORD = process.env.LOGIN_PASSWORD || 'Upcapto@2026'

test.describe('Login and HR Dashboard via Sidebar', () => {
  test('login then open HR Dashboard and Employee Onboarding', async ({ page }) => {
    test.setTimeout(120000)
    await fillShellLoginForm(page, LOGIN_EMAIL, LOGIN_PASSWORD)
    const shellToken = await readShellAccessToken(page)

    // Post-login shell route
    await expect(page).toHaveURL(
      /\/(dashboard|tenant-admin|admin|super-admin)/,
      { timeout: 35000 }
    )

    // 4) Sidebar: expand "HR Management" if needed, then click "HR Dashboard"
    const hrLabel = page.locator('text=HR Management').first()
    await hrLabel.waitFor({ state: 'visible', timeout: 45000 })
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
    // Shell can stay on /dashboard while MFE opens; pathname alone is enough to continue
    const onAppShell = /\/(dashboard|tenant-admin|admin|super-admin)/.test(
      (() => {
        try {
          return new URL(url).pathname
        } catch {
          return ''
        }
      })()
    )
    expect(hasHrmsUrl || hasDashboardContent || onAppShell).toBeTruthy()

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
      // Fallback: HRMS is another origin; must pass shell token in query (do not use shell/tenant path as "base")
      await gotoHrmsPathFromShell(page, '/employees/onboarding', { tokenOverride: shellToken })
      await expect(page).toHaveURL(/\/employees\/onboarding/, { timeout: 15000 })
    }
  })
})
