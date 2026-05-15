/**
 * Shared validation for HRMS bearer-style tokens (access or refresh) when the
 * product rule is: length > 20 and not mock. Matches previous dashboard inline checks.
 */
export function isValidHrmsAccessToken(token: string | null | undefined): token is string {
  if (!token) return false
  if (token.length <= 20) return false
  if (token.includes('mock') || token.startsWith('mock-')) return false
  return true
}
