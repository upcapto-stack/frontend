/**
 * Production-Ready Authentication Service
 * Handles JWT authentication with backend API
 */

import { clearTokens } from '@etelios/shared/lib/auth/tokenManager'

export interface User {
  id: string
  email: string
  name: string
  role: string
  permissions: string[]
  tenantId?: string
  avatar?: string
  lastLogin?: string
}

export interface AuthResponse {
  user: User
  accessToken: string
  refreshToken: string
  expiresIn: number
}

export interface LoginCredentials {
  emailOrEmployeeId: string  // Changed from 'email' to support both email and employee ID
  password: string
  rememberMe?: boolean
}

class AuthService {
  private baseURL: string
  private refreshTokenKey = 'refresh_token'
  private accessTokenKey = 'access_token'
  private userKey = 'user_data'

  constructor() {
    // Get base URL from environment variable
    // Support both with and without /api suffix
    this.baseURL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || ''
    
    // Normalize baseURL - remove trailing slashes
    if (this.baseURL) {
      this.baseURL = this.baseURL.replace(/\/+$/, '')
    }
    
    // Log warning if baseURL is not set
    if (!this.baseURL) {
      console.warn('⚠️ NEXT_PUBLIC_API_BASE_URL is not set. Please set it in your .env.local file.')
    }
  }
  
  /**
   * Helper to build full endpoint URL
   * Handles baseURL that may or may not include /api
   */
  private ensureApiEndpoint(endpoint: string): string {
    // Normalize endpoint - ensure it starts with /
    const normalizedEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`
    
    // If baseURL already ends with /api (with or without trailing slash), use endpoint as is
    if (this.baseURL.endsWith('/api') || this.baseURL.endsWith('/api/')) {
      // BaseURL already has /api, just use the endpoint
      return normalizedEndpoint
    }
    
    // If endpoint already starts with /api/, return as is
    if (normalizedEndpoint.startsWith('/api/')) {
      return normalizedEndpoint
    }
    
    // If endpoint already starts with /api (without trailing slash), add trailing slash
    if (normalizedEndpoint.startsWith('/api')) {
      return normalizedEndpoint
    }
    
    // Add /api prefix if baseURL doesn't have it
    return `/api${normalizedEndpoint}`
  }
  
  /**
   * Get full API URL for an endpoint
   * In browser, use relative URLs to call frontend API routes (which proxy to backend)
   * On server, use full backend URLs
   */
  private getFullApiUrl(endpoint: string): string {
    const apiEndpoint = this.ensureApiEndpoint(endpoint)
    
    // In browser, always use relative URLs to call frontend API routes
    // Frontend API routes handle proxying to backend
    if (typeof window !== 'undefined') {
      return apiEndpoint
    }
    
    // On server-side, use full backend URL
    return `${this.baseURL}${apiEndpoint}`
  }

  /**
   * Login with email/employee ID and password
   * Supports both email and employee ID as per backend documentation
   */
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 30000) // 30 second timeout

    try {
      // Build full API URL (relative URL in browser, full URL on server)
      const loginUrl = this.getFullApiUrl('/auth/login')
      
      console.log('🔐 Attempting login via:', typeof window !== 'undefined' ? 'Frontend API route' : 'Backend API')
      
      // Frontend API route accepts both 'email' and 'emailOrEmployeeId'
      // It will transform to backend format internally
      const requestBody = {
        email: credentials.emailOrEmployeeId, // Frontend API accepts 'email' field
        emailOrEmployeeId: credentials.emailOrEmployeeId, // Also send emailOrEmployeeId for compatibility
        password: credentials.password
      }
      
      const response = await fetch(loginUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'X-Requested-With': 'XMLHttpRequest',
        },
        body: JSON.stringify(requestBody),
        signal: controller.signal,
      })

      clearTimeout(timeoutId)

      if (!response.ok) {
        let errorMessage = 'Login failed'
        try {
          const error = await response.json()
          errorMessage = error.message || error.error || errorMessage
        } catch {
          errorMessage = `HTTP ${response.status}: ${response.statusText}`
        }
        throw new Error(errorMessage)
      }

      const responseData = await response.json()
      console.log('🔐 Login response received:', {
        hasSuccess: !!responseData.success,
        hasData: !!responseData.data,
        hasUser: !!responseData.user,
        hasAccessToken: !!(responseData.accessToken || responseData.data?.accessToken),
        hasRefreshToken: !!(responseData.refreshToken || responseData.data?.refreshToken)
      })
      
      // Handle backend response format: { success: true, data: { user, accessToken, refreshToken } }
      let data: AuthResponse
      if (responseData.success && responseData.data) {
        data = {
          user: responseData.data.user,
          accessToken: responseData.data.accessToken || responseData.data.token,
          refreshToken: responseData.data.refreshToken || responseData.data.refresh_token,
          expiresIn: responseData.data.expiresIn || responseData.data.expires_in || 3600
        }
      } else {
        // Fallback: assume direct AuthResponse format
        data = {
          user: responseData.user,
          accessToken: responseData.accessToken || responseData.token,
          refreshToken: responseData.refreshToken || responseData.refresh_token,
          expiresIn: responseData.expiresIn || responseData.expires_in || 3600
        }
      }
      
      // Validate response structure
      if (!data.user || !data.accessToken) {
        console.error('❌ Invalid response format:', {
          hasUser: !!data.user,
          hasAccessToken: !!data.accessToken,
          hasRefreshToken: !!data.refreshToken,
          responseData
        })
        throw new Error('Invalid response format from server: missing user or accessToken')
      }
      
      // Store tokens securely
      console.log('💾 Storing tokens...', {
        accessTokenLength: data.accessToken.length,
        refreshTokenLength: data.refreshToken?.length || 0,
        userId: data.user.id,
        userEmail: data.user.email
      })
      this.setTokens(data.accessToken, data.refreshToken || '', credentials.rememberMe)
      this.setUser(data.user)
      
      // Verify token was stored
      const storedToken = this.getAccessToken()
      if (!storedToken || storedToken !== data.accessToken) {
        console.error('❌ Token storage verification failed!', {
          expected: data.accessToken.substring(0, 20) + '...',
          stored: storedToken?.substring(0, 20) + '...' || 'null'
        })
      } else {
        console.log('✅ Token stored successfully')
      }
      
      return data
    } catch (error) {
      // Always clear timeout on error
      clearTimeout(timeoutId)
      
      console.error('Login error:', error)
      if (error instanceof Error) {
        // Handle AbortError specifically
        if (error.name === 'AbortError') {
          throw new Error('Request timeout. Please check your connection and try again.')
        }
        throw error
      }
      throw new Error('Network error occurred during login')
    }
  }

  /**
   * Logout user
   */
  async logout(): Promise<void> {
    // Get refresh token before clearing state
    const refreshToken = this.getRefreshToken()
    
    // Try to notify backend, but don't fail if it doesn't work
    if (refreshToken && typeof window !== 'undefined') {
      try {
        const controller = new AbortController()
        const timeoutId = setTimeout(() => controller.abort(), 5000) // 5 second timeout for logout

        const logoutUrl = this.getFullApiUrl('/auth/logout')
        const accessToken = this.getAccessToken()
        await fetch(logoutUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${accessToken}`, // Use accessToken as per guide
            'Accept': 'application/json',
          },
          body: JSON.stringify({ refreshToken }),
          signal: controller.signal,
        }).catch(() => {
          // Silently ignore network errors for logout
        })

        clearTimeout(timeoutId)
      } catch (error) {
        // Silently ignore logout API errors
        // Local state will be cleared below regardless
        if (process.env.NODE_ENV === 'development') {
          // Logout error (ignored)
        }
      }
    }
    
    // Always clear local auth state, even if API call failed
    // This ensures logout always completes successfully from user's perspective
    this.clearAuth()
  }

  /**
   * Refresh access token
   */
  async refreshAccessToken(): Promise<string | null> {
    try {
      const refreshToken = this.getRefreshToken()
      
      if (!refreshToken) {
        return null
      }

      // Use /api/auth/refresh-token as per Frontend Developer Guide v1.0
      const refreshUrl = this.getFullApiUrl('/auth/refresh-token')
      const response = await fetch(refreshUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({ refreshToken }),
      })

      if (!response.ok) {
        this.clearAuth()
        return null
      }

      const data = await response.json()
      
      // Handle response format: { success: true, data: { accessToken } }
      const accessToken = data.success && data.data 
        ? data.data.accessToken 
        : data.accessToken
      
      if (!accessToken) {
        this.clearAuth()
        return null
      }
      
      this.setAccessToken(accessToken)
      
      return accessToken
    } catch (error) {
      console.error('Token refresh error:', error)
      this.clearAuth()
      return null
    }
  }

  /**
   * Get current user
   */
  async getCurrentUser(): Promise<User | null> {
    try {
      const token = this.getAccessToken()
      
      if (!token) {
        return null
      }

      // Production-ready: Reject mock tokens
      if (token.startsWith('mock_access_token_')) {
        console.error('❌ SECURITY: Mock tokens are not allowed')
        return null
      }

      // Use /api/auth/profile as per Frontend Developer Guide v1.0
      const profileUrl = this.getFullApiUrl('/auth/profile')
      const response = await fetch(profileUrl, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
      })

      if (!response.ok) {
        // Try to refresh token
        const newToken = await this.refreshAccessToken()
        if (!newToken) {
          return null
        }

        // Retry with new token
        const retryResponse = await fetch(profileUrl, {
          headers: {
            'Authorization': `Bearer ${newToken}`,
            'Content-Type': 'application/json',
            'Accept': 'application/json',
          },
        })

        if (!retryResponse.ok) {
          return null
        }

        const userData = await retryResponse.json()
        
        // Handle response format: { success: true, data: { ... } }
        const user = userData.success && userData.data 
          ? userData.data 
          : userData
        
        this.setUser(user)
        return user
      }

      const userData = await response.json()
      
      // Handle response format: { success: true, data: { ... } }
      const user = userData.success && userData.data 
        ? userData.data 
        : userData
      
      this.setUser(user)
      return user
    } catch (error) {
      console.error('Get current user error:', error)
      return null
    }
  }

  /**
   * Check if user is authenticated
   */
  isAuthenticated(): boolean {
    const token = this.getAccessToken()
    const user = this.getUser()
    // Production-ready: Only real tokens allowed
    if (token?.startsWith('mock_access_token_')) {
      return false // Reject mock tokens
    }
    return !!(token && user)
  }

  /**
   * Get access token
   */
  getAccessToken(): string | null {
    if (typeof window === 'undefined') return null
    return localStorage.getItem(this.accessTokenKey)
  }

  /**
   * Get refresh token
   */
  getRefreshToken(): string | null {
    if (typeof window === 'undefined') return null
    return localStorage.getItem(this.refreshTokenKey)
  }

  /**
   * Get current user from storage
   */
  getUser(): User | null {
    if (typeof window === 'undefined') return null
    
    try {
      const userData = localStorage.getItem(this.userKey)
      if (userData) {
        const user = JSON.parse(userData)
        // Support mock users
        if (user && (user.role || user.email)) {
          return user as User
        }
      }
      return null
    } catch (error) {
      console.error('Error parsing user data:', error)
      return null
    }
  }

  /**
   * Set tokens securely
   */
  private setTokens(accessToken: string, refreshToken: string, rememberMe: boolean = false): void {
    if (typeof window === 'undefined') return

    // Store access token (short-lived) in localStorage
    localStorage.setItem(this.accessTokenKey, accessToken)
    
    // Set secure cookies for production
    // IMPORTANT: For localhost development, use 'Lax' SameSite and no Secure flag
    const isProduction = process.env.NEXT_PUBLIC_APP_ENV === 'production'
    const isLocalhost = typeof window !== 'undefined' && window.location.hostname === 'localhost'
    const isSecure = (process.env.NEXT_PUBLIC_COOKIE_SECURE === 'true' || isProduction) && !isLocalhost
    const sameSite = process.env.NEXT_PUBLIC_COOKIE_SAME_SITE || (isLocalhost ? 'Lax' : (isProduction ? 'strict' : 'lax'))
    
    const expires = rememberMe ? 30 : 1 // 30 days or 1 day
    const maxAge = expires * 24 * 60 * 60
    
    // Access token cookie (short-lived)
    // Use Lax for localhost to ensure cookies are sent with redirect
    const cookieOptions = `path=/; max-age=${maxAge}; SameSite=${sameSite}${isSecure ? '; Secure' : ''}`
    document.cookie = `access_token=${accessToken}; ${cookieOptions}`
    
    console.log('🍪 Setting cookies:', {
      sameSite,
      secure: isSecure,
      isLocalhost,
      cookieOptions
    })
    
    // Refresh token cookie (long-lived, more secure)
    document.cookie = `refresh_token=${refreshToken}; ${cookieOptions}`
    
    // Verify cookie was set
    const cookieSet = document.cookie.includes('access_token=')
    console.log('🍪 Cookie set verification:', {
      cookieSet,
      cookieString: document.cookie.substring(0, 150) + '...'
    })
  }

  /**
   * Set access token
   */
  private setAccessToken(token: string): void {
    if (typeof window === 'undefined') return
    localStorage.setItem(this.accessTokenKey, token)
  }

  /**
   * Set user data
   */
  private setUser(user: User): void {
    if (typeof window === 'undefined') return
    localStorage.setItem(this.userKey, JSON.stringify(user))
  }

  /**
   * Clear all authentication data.
   * Delegates the token-key wipe to tokenManager.clearTokens() so all 5 access-key
   * aliases (access_token, accessToken, token, auth_token, auth-token) AND both
   * sessionStorage copies are cleared — not just the 3 canonical keys this class
   * happens to write to. Prevents stale-token resurrection if any code path
   * (legacy migration, direct localStorage.setItem) wrote to an alias key.
   */
  private clearAuth(): void {
    if (typeof window === 'undefined') return

    // Belt-and-suspenders: keep the original removeItem calls for clarity,
    // then delegate the full alias-aware wipe to tokenManager.
    localStorage.removeItem(this.accessTokenKey)
    localStorage.removeItem(this.refreshTokenKey)
    localStorage.removeItem(this.userKey)
    clearTokens()

    // Clear cookies (tokenManager handles only storage, not cookies)
    document.cookie = 'access_token=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;'
    document.cookie = 'refresh_token=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;'
  }

  /**
   * Change password
   */
  async changePassword(currentPassword: string, newPassword: string): Promise<void> {
    const token = this.getAccessToken()
    
    if (!token) {
      throw new Error('Not authenticated')
    }

    const changePasswordUrl = this.getFullApiUrl('/auth/change-password')
    const response = await fetch(changePasswordUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({
        currentPassword,
        newPassword,
      }),
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.message || 'Password change failed')
    }
  }

  /**
   * Forgot password
   */
  async forgotPassword(email: string): Promise<void> {
    const forgotPasswordUrl = this.getFullApiUrl('/auth/forgot-password')
    const response = await fetch(forgotPasswordUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email }),
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.message || 'Password reset request failed')
    }
  }

  /**
   * Reset password
   */
  async resetPassword(token: string, newPassword: string): Promise<void> {
    const resetPasswordUrl = this.getFullApiUrl('/auth/reset-password')
    const response = await fetch(resetPasswordUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        token,
        newPassword,
      }),
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.message || 'Password reset failed')
    }
  }
}

// Export singleton instance
export const authService = new AuthService()
