/**
 * Safe API utility functions
 * Re-exported from HRMS or created for Shell
 */

export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export async function safeFetch<T = any>(
  url: string,
  options?: RequestInit
): Promise<ApiResponse<T>> {
  try {
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 10000) // 10 second timeout

    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers
      }
    })

    clearTimeout(timeoutId)

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Request failed' }))
      return {
        success: false,
        error: error.message || `HTTP ${response.status}`,
        message: error.message
      }
    }

    const data = await response.json()
    return {
      success: true,
      data: data.data || data,
      message: data.message
    }
  } catch (error: any) {
    if (error.name === 'AbortError') {
      return {
        success: false,
        error: 'Request timeout',
        message: 'Request exceeded timeout'
      }
    }
    return {
      success: false,
      error: 'Network error',
      message: error.message || 'Unknown network error'
    }
  }
}

export function getErrorMessage(error: any): string {
  if (typeof error === 'string') return error
  if (error?.message) return error.message
  if (error?.error) return error.error
  return 'An unknown error occurred'
}

