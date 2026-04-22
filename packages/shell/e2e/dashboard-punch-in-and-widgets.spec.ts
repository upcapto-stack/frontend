/**
 * E2E: Login → Dashboard → Punch In → Check widgets (except Payroll)
 * Run: cd packages/shell && npx playwright test e2e/dashboard-punch-in-and-widgets.spec.ts -c playwright.config.hrms.ts
 * Tenant punch user (optional): LOGIN_EMAIL=lenstrack01@gmail.com LOGIN_PASSWORD=...
 */
import { test, expect } from '@playwright/test'
import { fillShellLoginForm } from './helpers/shell-login'

const BASE_URL = process.env.BASE_URL || 'http://localhost:3000'
/** Override with tenant user (e.g. lenstrack01@gmail.com) for punch-specific tenants. */
const LOGIN_EMAIL = process.env.LOGIN_EMAIL || 'admin@upcapto.com'
const LOGIN_PASSWORD = process.env.LOGIN_PASSWORD || 'Upcapto@2026'

test.describe('Dashboard: Login, Punch In, Widgets (no Payroll)', () => {
  test('login then open dashboard and verify Punch In + widgets', async ({ page }) => {
    test.setTimeout(90000)
    await fillShellLoginForm(page, LOGIN_EMAIL, LOGIN_PASSWORD)

    await expect(page).toHaveURL(/\/(dashboard|tenant-admin|admin|super-admin)/, {
      timeout: 35000,
    })

    // 2) If we landed on dashboard, stay; else go to dashboard
    const url = page.url()
    if (!url.includes('/dashboard')) {
      await page.goto(`${BASE_URL}/dashboard`, { waitUntil: 'domcontentloaded' })
      await page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {})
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

    // 5) Dashboard widgets vary by tenant/layout — require a minimum match, not every label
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
    let sectionHits = 0
    for (const text of sections) {
      const el = page.getByText(text, { exact: false }).first()
      if (await el.isVisible().catch(() => false)) sectionHits++
    }
    expect(
      sectionHits,
      `Expected several dashboard section labels; got ${sectionHits}/${sections.length}`
    ).toBeGreaterThanOrEqual(3)

    // 6) Payroll widget is optional per tenant
  })
})
