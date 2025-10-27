/**
 * Safe API utility functions to handle JSON parsing errors
 */

export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

/**
 * Safely parse JSON response, handling HTML error pages
 */
export async function safeJsonParse<T = any>(response: Response): Promise<ApiResponse<T>> {
  try {
    const text = await response.text()
    
    // Check if response is HTML (error page)
    if (text.trim().startsWith('<!DOCTYPE') || text.trim().startsWith('<html')) {
      return {
        success: false,
        error: 'Server returned HTML instead of JSON',
        message: 'API endpoint may not be available'
      }
    }
    
    // Try to parse as JSON
    const data = JSON.parse(text)
    return {
      success: response.ok,
      data: data.data || data,
      error: response.ok ? undefined : data.message || 'Request failed',
      message: data.message
    }
  } catch (error) {
    return {
      success: false,
      error: 'Failed to parse JSON response',
      message: error instanceof Error ? error.message : 'Unknown parsing error'
    }
  }
}

/**
 * Safe fetch wrapper that handles JSON parsing errors
 */
export async function safeFetch<T = any>(
  url: string, 
  options?: RequestInit
): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers
      }
    })
    
    return await safeJsonParse<T>(response)
  } catch (error) {
    return {
      success: false,
      error: 'Network error',
      message: error instanceof Error ? error.message : 'Unknown network error'
    }
  }
}

/**
 * Check if response is JSON
 */
export function isJsonResponse(response: Response): boolean {
  const contentType = response.headers.get('content-type')
  return contentType?.includes('application/json') ?? false
}

/**
 * Get error message from API response
 */
export function getErrorMessage(error: any): string {
  if (typeof error === 'string') return error
  if (error?.message) return error.message
  if (error?.error) return error.error
  return 'An unknown error occurred'
}
