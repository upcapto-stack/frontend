/**
 * Auth Readiness Hook
 * Waits for auth state to be ready (hydrated from localStorage)
 * Prevents race conditions where APIs fire before auth is loaded
 */
/**
 * Hook to wait for auth state to be ready (hydrated)
 * Prevents race conditions where APIs fire before auth is loaded
 *
 * @returns boolean - true when auth state is ready
 *
 * @example
 * ```tsx
 * function MyComponent() {
 *   const isAuthReady = useAuthReady()
 *
 *   if (!isAuthReady) {
 *     return <div>Loading...</div>
 *   }
 *
 *   // Safe to make API calls now
 *   return <div>Content</div>
 * }
 * ```
 */
export declare function useAuthReady(): boolean;
