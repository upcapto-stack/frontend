/**
 * API Error Classifier
 * Properly classifies errors to prevent false 503 errors
 * Distinguishes between network errors, backend errors, and client errors
 */
/**
 * Classify an error to determine proper HTTP status code and error type
 * Prevents false 503 errors from frontend misconfiguration
 *
 * @param error - Error object or response
 * @param response - Optional Response object if available
 * @returns Classified error with proper status code
 */
export function classifyError(error, response) {
    // Network errors (no response received)
    if (!response) {
        const errorMessage = error?.message || String(error);
        // Timeout errors
        if (errorMessage.includes('timeout') ||
            errorMessage.includes('aborted') ||
            error?.name === 'AbortError') {
            return {
                type: 'network',
                status: 504, // Gateway Timeout
                message: 'Request timed out. Backend may be slow or unavailable.',
                retryable: true,
                originalError: error,
            };
        }
        // DNS errors
        if (errorMessage.includes('getaddrinfo') ||
            errorMessage.includes('ENOTFOUND') ||
            errorMessage.includes('DNS')) {
            return {
                type: 'network',
                status: 502, // Bad Gateway
                message: 'DNS resolution failed. Check backend URL configuration.',
                retryable: true,
                originalError: error,
            };
        }
        // Connection refused
        if (errorMessage.includes('ECONNREFUSED') ||
            errorMessage.includes('connection refused')) {
            return {
                type: 'network',
                status: 502, // Bad Gateway
                message: 'Connection refused. Backend may be down or firewall blocking.',
                retryable: true,
                originalError: error,
            };
        }
        // SSL certificate errors
        if (errorMessage.includes('certificate') ||
            errorMessage.includes('SSL') ||
            errorMessage.includes('TLS') ||
            errorMessage.includes('CERT') ||
            error?.code === 'UNABLE_TO_VERIFY_LEAF_SIGNATURE' ||
            error?.code === 'CERT_HAS_EXPIRED' ||
            error?.code === 'SELF_SIGNED_CERT_IN_CHAIN') {
            return {
                type: 'network',
                status: 502, // Bad Gateway
                message: 'SSL certificate error. Backend SSL certificate is invalid.',
                retryable: false,
                originalError: error,
            };
        }
        // Generic network error
        return {
            type: 'network',
            status: 502, // Bad Gateway
            message: 'Network error. Unable to connect to backend server.',
            retryable: true,
            originalError: error,
        };
    }
    // HTTP status codes
    switch (response.status) {
        case 401:
            return {
                type: 'auth',
                status: 401,
                message: 'Authentication required. Please login.',
                retryable: false,
                originalError: error,
            };
        case 403:
            return {
                type: 'auth',
                status: 403,
                message: 'Access forbidden. You do not have permission.',
                retryable: false,
                originalError: error,
            };
        case 404:
            return {
                type: 'client',
                status: 404,
                message: 'Resource not found.',
                retryable: false,
                originalError: error,
            };
        case 429:
            return {
                type: 'backend',
                status: 429,
                message: 'Too many requests. Please try again later.',
                retryable: true,
                originalError: error,
            };
        case 500:
            return {
                type: 'backend',
                status: 500,
                message: 'Backend server error. Please try again later.',
                retryable: true,
                originalError: error,
            };
        case 502:
            return {
                type: 'backend',
                status: 502,
                message: 'Bad gateway. Backend service is temporarily unavailable.',
                retryable: true,
                originalError: error,
            };
        case 503:
            return {
                type: 'backend',
                status: 503,
                message: 'Service unavailable. Backend service is temporarily unavailable.',
                retryable: true,
                originalError: error,
            };
        case 504:
            return {
                type: 'backend',
                status: 504,
                message: 'Gateway timeout. Backend service is slow or unavailable.',
                retryable: true,
                originalError: error,
            };
        default:
            return {
                type: 'unknown',
                status: response.status,
                message: `HTTP ${response.status} error.`,
                retryable: response.status >= 500,
                originalError: error,
            };
    }
}
/**
 * Check if error is a network error (not a backend error)
 * Network errors should return 502, not 503
 */
export function isNetworkError(error) {
    return error.type === 'network';
}
/**
 * Check if error is retryable
 */
export function isRetryableError(error) {
    return error.retryable;
}
