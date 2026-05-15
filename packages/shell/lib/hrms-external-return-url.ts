/**
 * When Shell redirects the browser to HRMS on another origin (e.g. localhost:3000 → :3002),
 * sessionStorage for `hrms_referrer` set on Shell is NOT visible on HRMS. Pass the return URL
 * as a query param once; HRMS strips it and stores `hrms_referrer` on the HRMS origin.
 */
export const HRMS_SHELL_RETURN_QUERY = '_shell_return'

export function appendHrmsShellReturnQueryParam(targetUrl: string, shellReturnUrl: string): string {
  if (typeof window === 'undefined' || !shellReturnUrl.trim()) return targetUrl
  try {
    const target = new URL(targetUrl, window.location.href)
    if (target.origin === window.location.origin) {
      return targetUrl
    }
    const next = new URL(target.toString())
    next.searchParams.set(HRMS_SHELL_RETURN_QUERY, encodeURIComponent(shellReturnUrl))
    return next.toString()
  } catch {
    return targetUrl
  }
}
