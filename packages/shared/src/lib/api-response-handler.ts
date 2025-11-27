/**
 * Centralized API Response Handler
 * Handles 404, 429, 500, 503 errors consistently across all API routes
 */

import { NextResponse } from 'next/server'

export interface ResponseHandlerOptions {
  /**
   * For GET list endpoints, return empty array on 404
   * For GET single item endpoints, return 404 status
   */
  returnEmptyOn404?: boolean
  /**
   * Custom empty data structure for 404 responses
   */
  emptyData?: any
  /**
   * Custom error message for 404
   */
  notFoundMessage?: string
  /**
   * Custom error message for 503
   */
  unavailableMessage?: string
  /**
   * Endpoint name for logging
   */
  endpointName?: string
}

/**
 * Process API response with proper error handling
 * Returns appropriate status codes: 404 for not found, 503 for service unavailable
 */
export async function handleApiResponse(
  response: Response | null,
  lastError: Error | null,
  options: ResponseHandlerOptions = {}
): Promise<NextResponse | null> {
  const {
    returnEmptyOn404 = false,
    emptyData = [],
    notFoundMessage = 'Resource not found',
    unavailableMessage = 'Backend API is unavailable. Please try again later.',
    endpointName = 'endpoint'
  } = options

  // If no response at all (network error, timeout, etc.)
  if (!response) {
    return NextResponse.json(
      {
        success: false,
        error: 'Network error',
        message: unavailableMessage
      },
      { status: 503 }
    )
  }

  // Handle 404 Not Found
  if (response.status === 404) {
    if (returnEmptyOn404) {
      // For list/stats endpoints, return empty data with success
      return NextResponse.json({
        success: true,
        data: emptyData,
        message: 'No data found'
      })
    } else {
      // For single item endpoints, return 404
      return NextResponse.json(
        {
          success: false,
          error: notFoundMessage,
          message: notFoundMessage
        },
        { status: 404 }
      )
    }
  }

  // Handle 429 Too Many Requests
  if (response.status === 429) {
    return NextResponse.json(
      {
        success: false,
        error: 'Rate limit exceeded',
        message: 'Too many requests. Please try again later.'
      },
      { status: 429 }
    )
  }

  // Handle 500 Internal Server Error
  if (response.status === 500) {
    return NextResponse.json(
      {
        success: false,
        error: 'Internal server error',
        message: 'Backend server error. Please try again later.'
      },
      { status: 500 }
    )
  }

  // Handle 502 Bad Gateway, 503 Service Unavailable, 504 Gateway Timeout
  if ([502, 503, 504].includes(response.status)) {
    return NextResponse.json(
      {
        success: false,
        error: 'Service unavailable',
        message: unavailableMessage
      },
      { status: 503 }
    )
  }

  // Success case - return null to continue processing
  return null
}

/**
 * Process successful API response
 */
export async function processSuccessResponse(response: Response): Promise<any> {
  try {
    return await response.json()
  } catch (error) {
    throw new Error('Invalid JSON response from backend')
  }
}

