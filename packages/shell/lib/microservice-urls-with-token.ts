/**
 * Microservice URL Builder with Token Transfer
 * Automatically adds token to HRMS URLs when user is authenticated
 */

import { getHRMSUrl, buildMicroserviceUrl as baseBuildMicroserviceUrl } from './microservice-urls'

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
      // Get token from localStorage
      const token = localStorage.getItem('access_token') || 
                    localStorage.getItem('accessToken') ||
                    localStorage.getItem('token')
      
      if (token && token.length > 20 && !token.includes('mock') && !token.startsWith('mock-')) {
        // IMPORTANT:
        // Secure code transfer uses sessionStorage and only works same-origin.
        // HRMS is usually a different origin in production, so we must use URL token once,
        // and HRMS will immediately sync it into an HttpOnly cookie + remove URL params.
        const isCrossOrigin = urlObj.origin !== window.location.origin

        const userData = localStorage.getItem('user_data') || localStorage.getItem('userData')
        const refreshToken = localStorage.getItem('refresh_token')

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

