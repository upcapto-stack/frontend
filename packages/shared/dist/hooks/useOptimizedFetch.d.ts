interface UseOptimizedFetchOptions {
    enabled?: boolean;
    ttl?: number;
    refetchInterval?: number;
    onSuccess?: (data: any) => void;
    onError?: (error: Error) => void;
}
export declare function useOptimizedFetch<T = any>(url: string | null, options?: RequestInit, fetchOptions?: UseOptimizedFetchOptions): {
    data: T | null;
    loading: boolean;
    error: Error | null;
    refetch: () => void;
    invalidate: () => void;
};
export {};
