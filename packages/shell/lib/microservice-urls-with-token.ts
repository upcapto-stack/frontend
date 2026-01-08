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
        // Token exists - add to URL params
        const separator = urlObj.search ? '&' : '?'
        urlObj.search += `${separator}token=${encodeURIComponent(token)}`
        
        // Also add user data if available
        const userData = localStorage.getItem('user_data') || localStorage.getItem('userData')
        if (userData) {
          try {
            const user = JSON.parse(userData)
            const userDataEncoded = btoa(JSON.stringify(user))
            urlObj.search += `&user=${encodeURIComponent(userDataEncoded)}`
          } catch (e) {
            console.warn('[microservice-urls-with-token] Failed to encode user data:', e)
          }
        }
        
        // Also add refresh token if available
        const refreshToken = localStorage.getItem('refresh_token')
        if (refreshToken && !refreshToken.includes('mock') && !refreshToken.startsWith('mock-')) {
          urlObj.search += `&refreshToken=${encodeURIComponent(refreshToken)}`
        }
        
        console.log('✅ [microservice-urls-with-token] Token added to HRMS URL')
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

