/**
 * Microservice URL Builder with Token Transfer
 * Automatically adds token and navigation context to HRMS URLs when user is authenticated
 * so "Back to Dashboard" on HRMS returns to the exact shell page (e.g. /dashboard).
 */

import { getHRMSUrl, buildMicroserviceUrl as baseBuildMicroserviceUrl } from './microservice-urls'

const NAV_PARAMS_CONTEXT = '_nav_ctx'

function readAccessToken(): string | null {
  try {
    const { getAccessToken } = require('@etelios/shared/lib/auth/tokenManager')
    return getAccessToken()
  } catch {
    return localStorage.getItem('access_token') || localStorage.getItem('accessToken') || localStorage.getItem('token')
  }
}

function readRefreshToken(): string | null {
  try {
    const { getRefreshToken } = require('@etelios/shared/lib/auth/tokenManager')
    return getRefreshToken()
  } catch {
    return localStorage.getItem('refresh_token')
  }
}

function readUserDataStr(): string | null {
  try {
    const { readUserDataJson } = require('@etelios/shared/lib/auth/tokenManager')
    return readUserDataJson()
  } catch {
    return localStorage.getItem('user_data') || localStorage.getItem('userData')
  }
}

/**
 * Build microservice URL with token if user is authenticated
 * This ensures token is passed when navigating from Shell to HRMS
 */
export function buildMicroserviceUrlWithToken(
  baseUrl: string | null | undefined,
  path: string = '/'
): string {
  if (typeof window === 'undefined') {
    // Server-side: return URL without token (token will be added client-side)
    if (!baseUrl) return path
    return baseBuildMicroserviceUrl(baseUrl, path)
  }

  if (!baseUrl) {
    return path
  }

  // Build base URL
  const url = baseBuildMicroserviceUrl(baseUrl, path)
  
  // Check if this is an HRMS URL
  const hrmsUrl = getHRMSUrl()
  if (!hrmsUrl) {
    return url
  }

  try {
    const urlObj = new URL(url)
    const hrmsUrlObj = new URL(hrmsUrl)
    
    // If target is HRMS (different origin), add token
    if (urlObj.origin === hrmsUrlObj.origin) {
      // Get token from localStorage first, then auth store (in case store was set before localStorage sync)
      let token = readAccessToken()
      if (!token || token.length <= 20 || token.includes('mock') || token.startsWith('mock-')) {
        try {
          const store = require('@etelios/shared/stores').useAuthStore.getState()
          if (store?.token && store.token.length > 20 && !store.token.includes('mock')) {
            token = store.token
          }
        } catch (_) { /* ignore */ }
      }

      if (token && token.length > 20 && !token.includes('mock') && !token.startsWith('mock-')) {
        // IMPORTANT:
        // Secure code transfer uses sessionStorage and only works same-origin.
        // HRMS is usually a different origin in production, so we must use URL token once,
        // and HRMS will immediately sync it into an HttpOnly cookie + remove URL params.
        const isCrossOrigin = urlObj.origin !== window.location.origin

        const userData = readUserDataStr()
        const refreshToken = readRefreshToken()

        if (!isCrossOrigin) {
          // Same-origin: can use secure code
          try {
            const { storeTokenWithCode } = require('@etelios/shared/lib/secure-token-transfer')
            const user = userData ? JSON.parse(userData) : null
            const code = storeTokenWithCode(
              token,
              user,
              refreshToken && !refreshToken.includes('mock') && !refreshToken.startsWith('mock-')
                ? refreshToken
                : undefined
            )
            urlObj.searchParams.set('code', code)
            // Pass navigation context for "Back to Dashboard"
            try {
              let userRole: string | undefined
              if (userData) {
                try {
                  const u = JSON.parse(userData) as { role?: string }
                  userRole = u.role
                } catch { /* ignore */ }
              }
              urlObj.searchParams.set(NAV_PARAMS_CONTEXT, btoa(JSON.stringify({
                sourceUrl: window.location.href,
                sourceModule: 'shell',
                timestamp: Date.now(),
                userRole
              })))
            } catch (_) { /* ignore */ }
            return urlObj.toString()
          } catch (e) {
            // fall through to token param
          }
        }

        // Cross-origin (production-safe operational fix): pass token once
        urlObj.searchParams.set('token', token)
        if (userData) {
          try {
            const user = JSON.parse(userData)
            urlObj.searchParams.set('user', btoa(JSON.stringify(user)))
          } catch {}
        }
        if (refreshToken && !refreshToken.includes('mock') && !refreshToken.startsWith('mock-')) {
          urlObj.searchParams.set('refreshToken', refreshToken)
        }
        // Pass navigation context so HRMS "Back to Dashboard" returns to this exact page
        try {
          let userRole: string | undefined
          if (userData) {
            try {
              const u = JSON.parse(userData) as { role?: string }
              userRole = u.role
            } catch { /* ignore */ }
          }
          const navContext = {
            sourceUrl: window.location.href,
            sourceModule: 'shell',
            timestamp: Date.now(),
            userRole
          }
          urlObj.searchParams.set(NAV_PARAMS_CONTEXT, btoa(JSON.stringify(navContext)))
        } catch (_) { /* ignore */ }
        return urlObj.toString()
      } else {
        console.warn('⚠️ [microservice-urls-with-token] No valid token found in localStorage')
      }
    }
  } catch (e) {
    // URL parsing failed - return original URL
    console.warn('[microservice-urls-with-token] Failed to parse URL:', e)
  }
  
  return url
}

/**
 * Build HRMS URL with token if user is authenticated
 */
export function buildHRMSUrlWithToken(path: string = '/'): string {
  const hrmsUrl = getHRMSUrl()
  return buildMicroserviceUrlWithToken(hrmsUrl, path)
}

