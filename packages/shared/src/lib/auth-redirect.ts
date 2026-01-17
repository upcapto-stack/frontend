/**
 * Shared utility for redirecting to Shell login page
 * Used across all microservices when token validation fails or 401 errors occur
 */

/**
 * Get Shell login URL with return URL
 * @param currentUrl - Current page URL to return to after login
 * @returns Shell login URL with returnUrl parameter
 */
export function getShellLoginUrl(currentUrl?: string): string {
  // Get shell URL from environment variable
  let shellUrl = process.env.NEXT_PUBLIC_SHELL_URL || ''
  
  // Validate shell URL - check if it's a valid URL and not a literal string like $(NEXT_PUBLIC_SHELL_URL)
  if (!shellUrl || 
      shellUrl.includes('$(') || 
      shellUrl.includes('${') || 
      shellUrl.trim() === '' ||
      !shellUrl.startsWith('http://') && !shellUrl.startsWith('https://')) {
    // Use fallback URL
    if (process.env.NODE_ENV === 'production') {
      // In production, try to construct from current request if available
      // Fallback to a default production URL
      shellUrl = 'https://etelios-shell-appservice-ewgde3dpewhubzhs.centralindia-01.azurewebsites.net'
    } else {
      shellUrl = 'http://localhost:3000'
    }
  }
  
  // Remove trailing slash if present
  shellUrl = shellUrl.replace(/\/$/, '')
  
  if (currentUrl) {
    const returnUrl = encodeURIComponent(currentUrl)
    return `${shellUrl}/auth/login?returnUrl=${returnUrl}`
  }
  
  return `${shellUrl}/auth/login`
}

/**
 * Redirect to Shell login page
 * Clears local auth data before redirecting
 * @param currentUrl - Optional current URL to return to after login
 */
export function redirectToShellLogin(currentUrl?: string): void {
  if (typeof window === 'undefined') {
    console.warn('⚠️ redirectToShellLogin called on server-side - skipping redirect')
    return
  }

  // Clear all auth tokens
  const tokenKeys = [
    'access_token',
    'accessToken',
    'auth_token',
    'auth-token',
    'token',
    'refresh_token',
    'refreshToken'
  ]
  
  tokenKeys.forEach(key => {
    localStorage.removeItem(key)
    sessionStorage.removeItem(key)
  })
  
  // Clear user data
  localStorage.removeItem('user_data')
  localStorage.removeItem('userData')
  localStorage.removeItem('userRole')
  localStorage.removeItem('user_role')
  
  // Clear Zustand auth store if available
  try {
    const { useAuthStore } = require('@etelios/shared/stores')
    const store = useAuthStore.getState()
    if (store.clearAuth) {
      store.clearAuth()
    } else if (store.logout) {
      store.logout()
    } else if (store.setAuth) {
      store.setAuth(null, null, null)
    }
  } catch (e) {
    // Auth store not available, continue
  }
  
  // Get current URL if not provided
  const urlToReturn = currentUrl || window.location.href
  const loginUrl = getShellLoginUrl(urlToReturn)
  
  console.log('🔐 Redirecting to Shell login:', loginUrl)
  window.location.href = loginUrl
}

/**
 * Check if token is valid format (basic check)
 * @param token - Token to validate
 * @returns true if token looks valid
 */
export function isTokenFormatValid(token: string | null): boolean {
  if (!token) return false
  
  // Reject mock tokens
  if (token.startsWith('mock_access_token_') || token.startsWith('mock_')) {
    return false
  }
  
  // Check JWT format (3 parts separated by dots)
  const parts = token.split('.')
  if (parts.length !== 3) return false
  
  // Check minimum length
  if (token.length < 20) return false
  
  return true
}

/**
 * Validate JWT token with backend
 * @param token - JWT token to validate
 * @returns User object if valid, null otherwise
 */
export async function validateJWTToken(token: string): Promise<any> {
  try {
    const isProduction = process.env.NEXT_PUBLIC_APP_ENV === 'production'
    const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL
    
    if (!apiBaseUrl || apiBaseUrl === '') {
      console.warn('⚠️  NEXT_PUBLIC_API_BASE_URL is not set. Skipping token validation.')
      if (!isProduction) {
        return { id: 'dev-user', role: 'admin', email: 'dev@localhost' }
      }
      return null
    }
    
    // Reject mock tokens
    if (token.startsWith('mock_access_token_') || token.startsWith('mock_')) {
      console.error('❌ SECURITY: Mock tokens are not allowed')
      return null
    }
    
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 5000) // 5 second timeout
    
    // Try multiple endpoints
    const possibleEndpoints = [
      `${apiBaseUrl}/auth/profile`,
      `${apiBaseUrl}/auth/me`,
      `${apiBaseUrl}/auth/verify-token`,
    ]
    
    let response: Response | null = null
    
    for (const endpoint of possibleEndpoints) {
      try {
        response = await fetch(endpoint, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
            'Accept': 'application/json',
          },
          signal: controller.signal,
        })
        
        if (response.ok) {
          clearTimeout(timeoutId)
          const result = await response.json()
          const user = result.data || result.user || result
          return user
        }
      } catch (error) {
        continue
      }
    }
    
    clearTimeout(timeoutId)
    
    if (!response || !response.ok) {
      console.warn('⚠️  Backend token validation failed. Status:', response?.status || 'No response')
      // In development, if backend validation fails but token looks valid, allow access
      if (!isProduction && isTokenFormatValid(token)) {
        console.warn('⚠️  Development mode: Backend validation failed but token looks valid - allowing access')
        return { id: 'dev-user', role: 'admin', email: 'dev@localhost' }
      }
      return null
    }
    
    const result = await response.json()
    const user = result.data || result.user || result
    return user
  } catch (error) {
    console.error('JWT validation error:', error)
    const isProduction = process.env.NEXT_PUBLIC_APP_ENV === 'production'
    if (!isProduction) {
      console.warn('⚠️  Development mode: JWT validation error, allowing access')
      return { id: 'dev-user', role: 'admin', email: 'dev@localhost' }
    }
    return null
  }
}
