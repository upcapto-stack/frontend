import type { Page } from '@playwright/test'

const base = () => process.env.BASE_URL || 'http://localhost:3000'

/** Matches `superadmin-login.spec.ts` — avoids flaky `fill` before hydration. */
export async function fillShellLoginForm(page: Page, email: string, password: string) {
  await page.goto(`${base()}/auth/login`, { waitUntil: 'domcontentloaded' })
  await page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {})

  const emailInput = page
    .locator('input#email')
    .or(page.locator('input[name="email"]'))
    .or(page.locator('input[type="email"]'))
  await emailInput.waitFor({ state: 'visible', timeout: 20000 })
  await emailInput.click()
  await emailInput.fill(email)
  await page.waitForTimeout(200)

  const pwdInput = page.locator('input[name="password"]').or(page.locator('input#password'))
  await pwdInput.click()
  await pwdInput.fill(password)
  await page.waitForTimeout(200)

  await page.locator('button[type="submit"]').click()
}
