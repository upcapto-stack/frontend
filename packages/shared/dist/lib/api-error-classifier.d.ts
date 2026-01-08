/**
 * API Error Classifier
 * Properly classifies errors to prevent false 503 errors
 * Distinguishes between network errors, backend errors, and client errors
 */
export interface ClassifiedError {
    type: 'network' | 'backend' | 'auth' | 'client' | 'unknown';
    status: number;
    message: string;
    retryable: boolean;
    originalError?: any;
}
/**
 * Classify an error to determine proper HTTP status code and error type
 * Prevents false 503 errors from frontend misconfiguration
 *
 * @param error - Error object or response
 * @param response - Optional Response object if available
 * @returns Classified error with proper status code
 */
export declare function classifyError(error: any, response?: Response): ClassifiedError;
/**
 * Check if error is a network error (not a backend error)
 * Network errors should return 502, not 503
 */
export declare function isNetworkError(error: ClassifiedError): boolean;
/**
 * Check if error is retryable
 */
export declare function isRetryableError(error: ClassifiedError): boolean;
