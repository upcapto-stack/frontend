/**
 * Centralized API Response Handler
 * Handles 404, 429, 500, 503 errors consistently across all API routes
 */
import { NextResponse } from 'next/server';
export interface ResponseHandlerOptions {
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
    /**
     * Endpoint name for logging
     */
    endpointName?: string;
}
/**
 * Process API response with proper error handling
 * Returns appropriate status codes: 404 for not found, 503 for service unavailable
 */
export declare function handleApiResponse(response: Response | null, lastError: Error | null, options?: ResponseHandlerOptions): Promise<NextResponse | null>;
/**
 * Process successful API response
 */
export declare function processSuccessResponse(response: Response): Promise<any>;
