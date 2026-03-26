/**
 * Authentication utilities for API calls
 * Handles token storage and retrieval
 */
import { clearTokenKeysOnly, getAccessToken, setAccessToken } from '@etelios/shared/lib/auth/tokenManager'

/**
 * Get authentication token from storage
 * Tries localStorage first, then cookies, then returns empty string
 */
export function getAuthToken(): string {
  if (typeof window === 'undefined') return ''
  const token = getAccessToken()
  
  if (token) return token
  
  // Try to get from cookies if localStorage doesn't have it
  const cookies = document.cookie.split(';')
  for (const cookie of cookies) {
    const [name, value] = cookie.trim().split('=')
    if (name === 'auth_token' || name === 'token' || name === 'access_token') {
      return decodeURIComponent(value)
    }
  }
  
  return ''
}

/**
 * Set authentication token
 */
export function setAuthToken(token: string): void {
  if (typeof window === 'undefined') return
  setAccessToken(token)
}

/**
 * Remove authentication token
 */
export function clearAuthToken(): void {
  if (typeof window === 'undefined') return
  clearTokenKeysOnly()
}

/**
 * Get authorization header
 */
export function getAuthHeaders(): Record<string, string> {
  const token = getAuthToken()
  if (!token) return {}
  
  return {
    'Authorization': `Bearer ${token}`
  }
}






