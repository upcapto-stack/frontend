/**
 * Centralized API Error Handling Utility
 * Ensures consistent 404/503 error handling across all API routes
 */
import { NextResponse } from 'next/server';
export interface ErrorHandlerOptions {
    /**
     * For GET list endpoints, return empty array on 404
     * For GET single item endpoints, return 404 status
     */
    returnEmptyOn404?: boolean;
    /**
     * Custom empty data structure for 404 responses
     */
    emptyData?: any;
    /**
     * Custom error message for 404
     */
    notFoundMessage?: string;
    /**
     * Custom error message for 503
     */
    unavailableMessage?: string;
}
/**
 * Handle API response errors consistently
 * Returns appropriate status codes: 404 for not found, 503 for service unavailable
 */
export declare function handleApiError(response: Response | null, lastError: Error | null, options?: ErrorHandlerOptions): NextResponse | null;
/**
 * Process API response with consistent error handling
 */
export declare function processApiResponse<T>(response: Response, options?: ErrorHandlerOptions): Promise<NextResponse | T>;
