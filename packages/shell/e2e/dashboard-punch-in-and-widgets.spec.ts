/**
 * E2E: Login as lenstrack01 → Dashboard → Punch In → Check all widgets (except Payroll)
 * Run: cd packages/shell && npx playwright test e2e/dashboard-punch-in-and-widgets.spec.ts
 * With browser visible: npx playwright test e2e/dashboard-punch-in-and-widgets.spec.ts --headed -c playwright.config.run.ts
 *
 * Env (optional): LOGIN_EMAIL=lenstrack01@gmail.com LOGIN_PASSWORD=cnbxs2b9A1!
 */
import { test, expect } from '@playwright/test'

const BASE_URL = process.env.BASE_URL || 'http://localhost:3000'
const LOGIN_EMAIL = process.env.LOGIN_EMAIL || 'lenstrack01@gmail.com'
const LOGIN_PASSWORD = process.env.LOGIN_PASSWORD || 'cnbxs2b9A1!'

test.describe('Dashboard: Login, Punch In, Widgets (no Payroll)', () => {
  test('login then open dashboard and verify Punch In + widgets', async ({ page }) => {
    // 1) Login
    await page.goto(`${BASE_URL}/auth/login`)
    await expect(page).toHaveURL(/\/auth\/login/, { timeout: 10000 })

    await page.fill('input[name="email"]', LOGIN_EMAIL)
    await page.fill('input[name="password"]', LOGIN_PASSWORD)
    await page.click('button[type="submit"]')

    await expect(page).toHaveURL(/\/(dashboard|tenant-admin|admin|super-admin)/, { timeout: 20000 })

    // 2) If we landed on dashboard, stay; else go to dashboard
    const url = page.url()
    if (!url.includes('/dashboard')) {
      await page.goto(`${BASE_URL}/dashboard`)
      await page.waitForLoadState('networkidle')
    }

    await page.waitForTimeout(2000)

    // 3) Punch In button visible (or Punch Out if already in)
    const punchInButton = page.locator('button:has-text("Punch In")').first()
    const punchOutButton = page.locator('button:has-text("Punch Out")').first()
    await expect(punchInButton.or(punchOutButton)).toBeVisible({ timeout: 10000 })

    // 4) Click Punch In (only if it says Punch In)
    if (await punchInButton.isVisible()) {
      await punchInButton.click()
      await page.waitForTimeout(1000)
      const modal = page.locator('[role="dialog"], .modal, [class*="Modal"]').first()
      const modalVisible = await modal.isVisible().catch(() => false)
      if (modalVisible) {
        await expect(page.locator('text=Punch In').first()).toBeVisible({ timeout: 3000 })
        // Location may be requested; photo required. In headed run you can allow location and capture photo.
        // For CI we just assert modal opened and close it (skip actual punch-in without camera/location)
        const closeBtn = page.locator('button:has-text("Cancel"), button[aria-label="Close"], [data-testid="close-modal"]').first()
        if (await closeBtn.isVisible().catch(() => false)) {
          await closeBtn.click()
        } else {
          await page.keyboard.press('Escape')
        }
        await page.waitForTimeout(500)
      }
    }

    // 5) Widgets/sections to check (Payroll excluded per request)
    const sections = [
      'Attendance Today',
      'Leave Balance',
      'Shift Today',
      'Tasks Summary',
      'Punch In / Out',
      'Performance',
      'Shift & Roster',
      'Tasks (JTS)',
      'Documents & Announcements',
    ]

    for (const text of sections) {
      const el = page.getByText(text, { exact: false }).first()
      await expect(el).toBeVisible({ timeout: 8000 })
    }

    // 6) Explicitly ensure Payroll section exists but we are not asserting its data (per request: payroll chhod ke)
    const payrollHeading = page.locator('text=Payroll').first()
    await expect(payrollHeading).toBeVisible({ timeout: 5000 })
  })
})
