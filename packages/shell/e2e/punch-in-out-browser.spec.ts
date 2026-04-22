/**
 * E2E: Login → Punch In (success) → Punch Out (success) — full flow in browser
 * 1. Login with credentials
 * 2. Open dashboard?e2e=1, click Punch In, wait for location → submit → verify Punch In success (Punch Out dikhe)
 * 3. Click Punch Out → submit → verify Punch Out success (Punch In dikhe)
 * Run: cd packages/shell && LOGIN_EMAIL=... LOGIN_PASSWORD=... npx playwright test e2e/punch-in-out-browser.spec.ts -c playwright.config.run.ts
 */
import { test, expect } from '@playwright/test'

const BASE_URL = process.env.BASE_URL || 'http://localhost:3000'
/** Same defaults as other shell E2E; override for tenant punch user. */
const LOGIN_EMAIL = process.env.LOGIN_EMAIL || 'admin@upcapto.com'
const LOGIN_PASSWORD = process.env.LOGIN_PASSWORD || 'Upcapto@2026'

test.describe('Browser: Login → Punch In → Punch Out (full flow)', () => {
  test('login → punch in success → punch out success', async ({ page, context }) => {
    test.setTimeout(120000)

    await context.grantPermissions(['geolocation'])
    await context.setGeolocation({ latitude: 28.6139, longitude: 77.209 })

    // Accept alerts so API error dialogs don't block the test; capture message for debugging
    let lastDialogMessage = ''
    page.on('dialog', (d) => {
      lastDialogMessage = d.message()
      d.accept()
    })

    // --- 1. Login ---
    await page.goto(`${BASE_URL}/auth/login`)
    await expect(page).toHaveURL(/\/auth\/login/, { timeout: 10000 })
    await page.fill('input[name="email"]', LOGIN_EMAIL)
    await page.fill('input[name="password"]', LOGIN_PASSWORD)
    await page.click('button[type="submit"]')
    await expect(page).toHaveURL(/\/(dashboard|tenant-admin|admin|super-admin)/, { timeout: 20000 })

    await page.goto(`${BASE_URL}/dashboard?e2e=1`, { waitUntil: 'domcontentloaded' })
    await page.waitForLoadState('networkidle', { timeout: 20000 }).catch(() => {})
    await page.waitForTimeout(3000)

    const headerPunchIn = page.locator('button:has-text("Punch In")').first()
    const headerPunchOut = page.locator('button:has-text("Punch Out")').first()

    let canPunchIn = await headerPunchIn.isVisible()
    let canPunchOut = await headerPunchOut.isVisible()
    expect(canPunchIn || canPunchOut).toBeTruthy()

    // Agar pehle se clocked in hai to pehle Punch Out karo, taaki Punch In kar saken
    if (canPunchOut) {
      await headerPunchOut.click()
      await page.waitForTimeout(1500)
      await expect(page.getByRole('heading', { name: 'Punch Out' })).toBeVisible({ timeout: 6000 })
      const modalOut = page.locator('div.fixed.inset-0').locator('button:has-text("Punch Out")').last()
      await modalOut.click()
      await page.waitForLoadState('networkidle')
      await page.waitForTimeout(4000)
      canPunchIn = await headerPunchIn.isVisible()
      canPunchOut = false
    }

    // --- 2. Punch In ---
    await expect(headerPunchIn).toBeVisible({ timeout: 5000 })
    await headerPunchIn.click()
    await page.waitForTimeout(1000)
    await expect(page.getByRole('heading', { name: 'Punch In' })).toBeVisible({ timeout: 8000 })

    const modalPunchInBtn = page.locator('div.fixed.inset-0').locator('button:has-text("Punch In")').last()
    await expect(modalPunchInBtn).toBeEnabled({ timeout: 15000 })
    await modalPunchInBtn.click()

    // After punch in: modal closes and header shows Punch Out (refetch updates state)
    const punchOutBtnAfterIn = page.locator('button:has-text("Punch Out")').first()
    try {
      await expect(punchOutBtnAfterIn).toBeVisible({ timeout: 45000 })
    } catch (e) {
      await page.screenshot({ path: 'test-results/punch-in-failed-no-punch-out.png' })
      const hint = lastDialogMessage ? ` Last alert: ${lastDialogMessage}` : ''
      throw new Error(`Punch Out did not appear after Punch In. Backend may have rejected clock-in or /attendance/today returned no check-in. Check backend logs and NEXT_PUBLIC_API_BASE_URL.${hint}`)
    }

    // --- 3. Punch Out ---
    const punchOutBtn = page.locator('button:has-text("Punch Out")').first()
    await punchOutBtn.click()
    await page.waitForTimeout(2000)
    await expect(page.getByRole('heading', { name: 'Punch Out' })).toBeVisible({ timeout: 8000 })
    const modalPunchOutBtn = page.locator('div.fixed.inset-0').locator('button:has-text("Punch Out")').last()
    await modalPunchOutBtn.click()

    await page.waitForLoadState('networkidle')
    await page.waitForTimeout(5000)
    await expect(page.locator('button:has-text("Punch In")').first()).toBeVisible({ timeout: 15000 })

    await expect(page.getByText('Attendance', { exact: false }).first()).toBeVisible({ timeout: 5000 })
  })
})
