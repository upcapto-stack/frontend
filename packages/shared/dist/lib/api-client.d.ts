/**
 * Unified API Client
 * Centralized API communication with JWT authentication
 * Used across all micro-frontends
 */
import { AxiosInstance, AxiosRequestConfig } from 'axios';
declare const apiClient: AxiosInstance;
export default apiClient;
export { apiClient };
export declare const apiUtils: {
    /**
     * Make authenticated API request
     */
    request<T>(config: AxiosRequestConfig): Promise<T>;
    /**
     * GET request
     */
    get<T>(url: string, config?: AxiosRequestConfig): Promise<T>;
    /**
     * POST request
     */
    post<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T>;
    /**
     * PUT request
     */
    put<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T>;
    /**
     * PATCH request
     */
    patch<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T>;
    /**
     * DELETE request
     */
    delete<T>(url: string, config?: AxiosRequestConfig): Promise<T>;
};
export declare function checkAPIHealth(): Promise<boolean>;
