/**
 * QA / E2E: Shell login API contract (BFF POST /api/auth/login)
 *
 * Confirms:
 * - Response includes defaultLandingPath + redirectPath (auth routing handoff)
 * - When permission_denials includes route:* codes, those codes are not duplicated in permissions
 *
 * Requires: shell dev server, valid LOGIN_EMAIL / LOGIN_PASSWORD (see login-and-hr-dashboard.spec.ts)
 * Skip: set SKIP_LOGIN_E2E=1
 */
import { test, expect } from '@playwright/test'

type LoginOkJson = {
  defaultLandingPath?: string
  redirectPath?: string
  permissions?: string[]
  permission_denials?: Array<{ code?: string } | string>
}

/**
 * Override with LOGIN_EMAIL / LOGIN_PASSWORD. Defaults match `superadmin-login.spec.ts` (known-good against dev backend).
 * Tenant-only HR flows use different users — see `login-and-hr-dashboard.spec.ts`.
 */
const LOGIN_EMAIL = process.env.LOGIN_EMAIL || 'admin@upcapto.com'
const LOGIN_PASSWORD = process.env.LOGIN_PASSWORD || 'Upcapto@2026'
const skip = process.env.SKIP_LOGIN_E2E === '1'

test.describe('Auth login contract (QA)', () => {
  test.skip(skip, 'Set SKIP_LOGIN_E2E=1 to skip')

  test('POST /api/auth/login JSON: landing paths + no denied routes in permissions', async ({
    page,
  }) => {
    test.setTimeout(90_000)

    await page.goto('/auth/login', { waitUntil: 'domcontentloaded' })
    await page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {})

    const loginResponsePromise = page.waitForResponse(
      (res) =>
        res.url().includes('/api/auth/login') && res.request().method() === 'POST'
    )

    const emailInput = page
      .locator('input#email')
      .or(page.locator('input[name="email"]'))
      .or(page.locator('input[type="email"]'))
    await emailInput.waitFor({ state: 'visible', timeout: 20000 })
    await emailInput.click()
    await emailInput.fill(LOGIN_EMAIL)
    await page.waitForTimeout(200)

    const pwdInput = page.locator('input[name="password"]').or(page.locator('input#password'))
    await pwdInput.click()
    await pwdInput.fill(LOGIN_PASSWORD)
    await page.waitForTimeout(200)

    await page.locator('button[type="submit"]').click()

    const loginRes = await loginResponsePromise
    const status = loginRes.status()
    const raw = await loginRes.text()
    if (status !== 200) {
      throw new Error(
        `POST /api/auth/login expected 200, got ${status}. Body (truncated): ${raw.slice(0, 800)}`
      )
    }
    let json: LoginOkJson
    try {
      json = JSON.parse(raw) as LoginOkJson
    } catch {
      throw new Error(`Login response was not JSON: ${raw.slice(0, 400)}`)
    }

    expect(json.defaultLandingPath, 'defaultLandingPath must be present').toBeTruthy()
    expect(typeof json.defaultLandingPath).toBe('string')
    expect(json.redirectPath, 'redirectPath must be present').toBeTruthy()
    expect(typeof json.redirectPath).toBe('string')

    const perms = Array.isArray(json.permissions) ? json.permissions : []
    const denialsRaw = Array.isArray(json.permission_denials) ? json.permission_denials : []
    const denialCodes = denialsRaw.map((d) =>
      typeof d === 'string' ? d : (d?.code ?? '')
    ).filter(Boolean)

    for (const code of denialCodes) {
      if (code.startsWith('route:')) {
        expect(
          perms,
          `permissions must not include denied shell route: ${code}`
        ).not.toContain(code)
      }
    }
  })
})
