import type { Page } from '@playwright/test'

/**
 * Base URL for HRMS in E2E. Match `NEXT_PUBLIC_HRMS_URL` in local shell, or set `HRMS_E2E_BASE` for Playwright
 * (Playwright does not read `.env.local` unless you load it).
 */
export function getHrmsE2eBaseUrl(): string {
  const b = (process.env.HRMS_E2E_BASE || process.env.NEXT_PUBLIC_HRMS_URL || 'http://localhost:5002').trim()
  return b.replace(/\/+$/, '')
}

/** Read access token from current page storage (shell origin after login). */
export async function readShellAccessToken(page: Page): Promise<string> {
  return page.evaluate(() => {
    return (
      localStorage.getItem('access_token') ||
      localStorage.getItem('accessToken') ||
      localStorage.getItem('token') ||
      ''
    )
  })
}

type GotoHrmsOptions = { tokenOverride?: string }

/**
 * Open an HRMS path. When HRMS is another origin, append `token` in query (Sidebar cross-origin pattern).
 * After navigation to HRMS, `readShellAccessToken` only sees the HRMS origin — use `tokenOverride` from
 * a capture on the shell (localhost:3000) right after login.
 */
export async function gotoHrmsPathFromShell(
  page: Page,
  path: string,
  options?: GotoHrmsOptions
): Promise<void> {
  const base = getHrmsE2eBaseUrl()
  const pathPart = path.startsWith('/') ? path : `/${path}`
  const url = new URL(base + pathPart)
  let token = (options?.tokenOverride || '').trim()
  if (!token) {
    token = (await readShellAccessToken(page)).trim()
  }
  if (token && token.length > 20 && !token.startsWith('mock-') && !token.includes('mock')) {
    url.searchParams.set('token', token)
  }
  await page.goto(url.toString(), { waitUntil: 'domcontentloaded' })
  await page.waitForTimeout(800)
}
