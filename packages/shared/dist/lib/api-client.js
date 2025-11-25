/**
 * Unified API Client
 * Centralized API communication with JWT authentication
 * Used across all micro-frontends
 */
import axios from 'axios';
// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || '';
const API_TIMEOUT = parseInt(process.env.NEXT_PUBLIC_API_TIMEOUT || '30000'); // 30 seconds
const API_RETRY_ATTEMPTS = parseInt(process.env.NEXT_PUBLIC_API_RETRY_ATTEMPTS || '3');
// Helper function to get auth token from storage
function getAuthToken() {
    if (typeof window === 'undefined')
        return null;
    return localStorage.getItem('access_token');
}
// Helper function to get user from storage
function getUser() {
    if (typeof window === 'undefined')
        return null;
    try {
        const userData = localStorage.getItem('user_data');
        return userData ? JSON.parse(userData) : null;
    }
    catch {
        return null;
    }
}
// Helper function to refresh token
async function refreshToken() {
    if (typeof window === 'undefined')
        return null;
    try {
        const refreshTokenValue = localStorage.getItem('refresh_token');
        if (!refreshTokenValue)
            return null;
        const refreshEndpoint = API_BASE_URL.includes('/api')
            ? `${API_BASE_URL}/auth/refresh`
            : `${API_BASE_URL}/api/auth/refresh`;
        const response = await fetch(refreshEndpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ refreshToken: refreshTokenValue }),
        });
        if (!response.ok) {
            // Clear auth on refresh failure
            localStorage.removeItem('access_token');
            localStorage.removeItem('refresh_token');
            localStorage.removeItem('user_data');
            if (typeof window !== 'undefined') {
                window.location.href = '/auth/login';
            }
            return null;
        }
        const data = await response.json();
        if (data.accessToken) {
            localStorage.setItem('access_token', data.accessToken);
            return data.accessToken;
        }
        return null;
    }
    catch (error) {
        console.error('Token refresh error:', error);
        return null;
    }
}
// Generate unique idempotency key
function generateIdempotencyKey() {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}
// Create axios instance
const apiClient = axios.create({
    baseURL: API_BASE_URL,
    timeout: API_TIMEOUT,
    headers: {
        'Content-Type': 'application/json',
    },
});
// Request interceptor - Add auth token and tenant context
apiClient.interceptors.request.use(async (config) => {
    // Get access token
    const token = getAuthToken();
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    // Add tenant context
    const user = getUser();
    if (user?.tenantId) {
        config.headers['X-Tenant-Id'] = user.tenantId;
    }
    // Add idempotency key for POST/PUT/PATCH
    if (['POST', 'PUT', 'PATCH'].includes(config.method?.toUpperCase() || '')) {
        config.headers['Idempotency-Key'] = generateIdempotencyKey();
    }
    return config;
}, (error) => Promise.reject(error));
// Response interceptor - Handle token refresh and errors
apiClient.interceptors.response.use((response) => {
    return response;
}, async (error) => {
    const originalRequest = error.config;
    // Handle 401 Unauthorized - Try to refresh token
    if (error.response?.status === 401 && !originalRequest._retry) {
        originalRequest._retry = true;
        try {
            const newToken = await refreshToken();
            if (newToken) {
                // Retry original request with new token
                originalRequest.headers = {
                    ...originalRequest.headers,
                    Authorization: `Bearer ${newToken}`,
                };
                return apiClient(originalRequest);
            }
            else {
                // Refresh failed, redirect to login
                if (typeof window !== 'undefined') {
                    window.location.href = '/auth/login';
                }
            }
        }
        catch (refreshError) {
            console.error('Token refresh failed:', refreshError);
            if (typeof window !== 'undefined') {
                window.location.href = '/auth/login';
            }
        }
    }
    // Handle other errors
    if (error.response) {
        const status = error.response.status;
        const responseData = error.response.data;
        const endpoint = originalRequest?.url || 'unknown endpoint';
        // Extract error message with fallbacks
        const message = responseData?.message || responseData?.error || responseData?.detail || 'An error occurred';
        switch (status) {
            case 400:
                console.error(`❌ Bad Request [${endpoint}]:`, message);
                break;
            case 403:
                console.error(`❌ Forbidden [${endpoint}]:`, message);
                break;
            case 404:
                console.error(`❌ Not Found [${endpoint}]:`, message);
                break;
            case 500:
                console.error(`❌ Server Error [${endpoint}]:`, message);
                break;
            default:
                console.error(`❌ API Error [${endpoint}] (${status}):`, message);
        }
    }
    else if (error.request) {
        const endpoint = originalRequest?.url || 'unknown endpoint';
        console.error(`❌ Network Error [${endpoint}]: No response received from server.`);
    }
    else {
        const endpoint = originalRequest?.url || 'unknown endpoint';
        console.error(`❌ Request Error [${endpoint}]:`, error.message);
    }
    return Promise.reject(error);
});
// Export configured client
export default apiClient;
// Export utility functions
export const apiUtils = {
    /**
     * Make authenticated API request
     */
    async request(config) {
        try {
            const response = await apiClient(config);
            return response.data;
        }
        catch (error) {
            throw error;
        }
    },
    /**
     * GET request
     */
    async get(url, config) {
        return this.request({ ...config, method: 'GET', url });
    },
    /**
     * POST request
     */
    async post(url, data, config) {
        return this.request({ ...config, method: 'POST', url, data });
    },
    /**
     * PUT request
     */
    async put(url, data, config) {
        return this.request({ ...config, method: 'PUT', url, data });
    },
    /**
     * PATCH request
     */
    async patch(url, data, config) {
        return this.request({ ...config, method: 'PATCH', url, data });
    },
    /**
     * DELETE request
     */
    async delete(url, config) {
        return this.request({ ...config, method: 'DELETE', url });
    },
};
// Health check function
export async function checkAPIHealth() {
    try {
        const baseUrl = API_BASE_URL || '';
        const healthEndpoint = baseUrl.endsWith('/api') ? '/health' : '/api/health';
        const response = await apiClient.get(healthEndpoint);
        return response.status === 200;
    }
    catch (error) {
        console.error('API health check failed:', error);
        return false;
    }
}
