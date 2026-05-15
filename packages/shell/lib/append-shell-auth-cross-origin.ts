import {
  getAccessTokenForCrossOriginHandoff,
  getRefreshToken,
} from '@etelios/shared/lib/auth/tokenManager'

/**
 * When Shell redirects to another origin (e.g. Financial MFE on :3004), cookies are not sent.
 * Append one-time `token` / `refreshToken` / `user` query params so the target app middleware + NavigationContextHandler can establish a session.
 */
export function appendShellAuthToCrossOriginUrl(targetUrl: string, shellOrigin: string): string {
  if (typeof window === 'undefined') return targetUrl
  try {
    const target = new URL(targetUrl)
    const shell = new URL(shellOrigin)
    if (target.origin === shell.origin) return targetUrl

    const token = getAccessTokenForCrossOriginHandoff()
    if (!token || token.length <= 20 || token.includes('mock') || token.startsWith('mock-')) {
      return targetUrl
    }

    const u = new URL(targetUrl)
    if (!u.searchParams.has('token')) {
      u.searchParams.set('token', token)
    }
    const rt = getRefreshToken()
    if (rt && rt.length > 10 && !rt.includes('mock') && !u.searchParams.has('refreshToken')) {
      u.searchParams.set('refreshToken', rt)
    }
    // Intentionally omit `user` query param: it balloons URL length (proxy limits) and breaks handoff;
    // MFEs hydrate user from `/auth/profile` or localStorage after token is applied.
    return u.toString()
  } catch {
    return targetUrl
  }
}
