/**
 * Production-Ready Authentication Service
 * Handles JWT authentication with backend API
 */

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
   */
  private getFullApiUrl(endpoint: string): string {
    const apiEndpoint = this.ensureApiEndpoint(endpoint)
    return `${this.baseURL}${apiEndpoint}`
  }

  /**
   * Mock login with role (calls backend /api/auth/mock-login-fast endpoint)
   * According to Frontend Developer Guide v1.0
   * Endpoint: POST /api/auth/mock-login-fast
   * Request Body: { role: 'admin' | 'hr' | 'manager' | 'employee' | 'superadmin' }
   */
  async mockLogin(role: string, email?: string, name?: string, employeeId?: string): Promise<AuthResponse> {
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 30000) // 30 second timeout

    try {
      // Build full API URL for mock-login-fast endpoint (as per Frontend Developer Guide)
      const mockLoginUrl = this.getFullApiUrl('/auth/mock-login-fast')
      
      // Guide shows only role is required for mock-login-fast
      // Supported roles: 'admin', 'hr', 'manager', 'employee', 'superadmin'
      const response = await fetch(mockLoginUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'X-Requested-With': 'XMLHttpRequest',
        },
        body: JSON.stringify({
          role // Only role is required as per guide
        }),
        signal: controller.signal,
      })

      clearTimeout(timeoutId)

      if (!response.ok) {
        let errorMessage = 'Mock login failed'
        try {
          const error = await response.json()
          errorMessage = error.message || error.error || errorMessage
        } catch {
          errorMessage = `HTTP ${response.status}: ${response.statusText}`
        }
        throw new Error(errorMessage)
      }

      const data = await response.json()
      
      // Handle backend response format: { success: true, data: { user, accessToken, refreshToken } }
      let authData: AuthResponse
      if (data.success && data.data) {
        authData = {
          user: data.data.user,
          accessToken: data.data.accessToken,
          refreshToken: data.data.refreshToken,
          expiresIn: data.data.expiresIn || 3600
        }
      } else {
        // Fallback: assume direct AuthResponse format
        authData = data as AuthResponse
      }
      
      // Validate response structure
      if (!authData.user || !authData.accessToken || !authData.refreshToken) {
        throw new Error('Invalid response format from server')
      }
      
      // Store tokens securely
      this.setTokens(authData.accessToken, authData.refreshToken, false)
      this.setUser(authData.user)
      
      return authData
    } catch (error) {
      // Always clear timeout on error
      clearTimeout(timeoutId)
      
      console.error('Mock login error:', error)
      if (error instanceof Error) {
        // Handle AbortError specifically
        if (error.name === 'AbortError') {
          throw new Error('Request timeout. Please check your connection and try again.')
        }
        throw error
      }
      throw new Error('Network error occurred during mock login')
    }
  }

  /**
   * Login with email/employee ID and password
   * Supports both email and employee ID as per backend documentation
   */
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 30000) // 30 second timeout

    try {
      // Build full API URL
      const loginUrl = this.getFullApiUrl('/auth/login')
      
      // Don't log URLs to prevent exposing sensitive environment variables
      // URL logging removed for security
      
      // Transform credentials to backend format: { emailOrEmployeeId, password }
      const requestBody = {
        emailOrEmployeeId: credentials.emailOrEmployeeId,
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
      
      // Handle backend response format: { success: true, data: { user, accessToken, refreshToken } }
      let data: AuthResponse
      if (responseData.success && responseData.data) {
        data = {
          user: responseData.data.user,
          accessToken: responseData.data.accessToken,
          refreshToken: responseData.data.refreshToken,
          expiresIn: responseData.data.expiresIn || 3600
        }
      } else {
        // Fallback: assume direct AuthResponse format
        data = responseData as AuthResponse
      }
      
      // Validate response structure
      if (!data.user || !data.accessToken || !data.refreshToken) {
        throw new Error('Invalid response format from server')
      }
      
      // Store tokens securely
      this.setTokens(data.accessToken, data.refreshToken, credentials.rememberMe)
      this.setUser(data.user)
      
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

      // Check if this is a mock token (for development/demo)
      if (token.startsWith('mock_access_token_')) {
        const user = this.getUser()
        if (user) {
          return user
        }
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
      // For mock auth, return user from storage
      const user = this.getUser()
      const token = this.getAccessToken()
      if (user && token && token.startsWith('mock_access_token_')) {
        return user
      }
      return null
    }
  }

  /**
   * Check if user is authenticated
   */
  isAuthenticated(): boolean {
    const token = this.getAccessToken()
    const user = this.getUser()
    // Support mock authentication tokens
    const isMockAuth = token?.startsWith('mock_access_token_')
    return !!(token && user) || isMockAuth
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
    const isProduction = process.env.NEXT_PUBLIC_APP_ENV === 'production'
    const isSecure = process.env.NEXT_PUBLIC_COOKIE_SECURE === 'true' || isProduction
    const sameSite = process.env.NEXT_PUBLIC_COOKIE_SAME_SITE || (isProduction ? 'strict' : 'lax')
    
    const expires = rememberMe ? 30 : 1 // 30 days or 1 day
    const maxAge = expires * 24 * 60 * 60
    
    // Access token cookie (short-lived)
    document.cookie = `access_token=${accessToken}; path=/; max-age=${maxAge}; SameSite=${sameSite}${isSecure ? '; Secure' : ''}`
    
    // Refresh token cookie (long-lived, more secure)
    document.cookie = `refresh_token=${refreshToken}; path=/; max-age=${maxAge}; SameSite=${sameSite}${isSecure ? '; Secure' : ''}`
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
   * Clear all authentication data
   */
  private clearAuth(): void {
    if (typeof window === 'undefined') return
    
    localStorage.removeItem(this.accessTokenKey)
    localStorage.removeItem(this.refreshTokenKey)
    localStorage.removeItem(this.userKey)
    
    // Clear cookies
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

// Export types
export type { User, AuthResponse, LoginCredentials }
