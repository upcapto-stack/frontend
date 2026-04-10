/**
 * SECURITY-HARDENED AUTH STORE
 *
 * Multi-tenant authentication state management with STRICT tenant isolation.
 *
 * SECURITY GUARANTEES:
 * - TenantId ALWAYS derived from JWT token (never localStorage/email)
 * - User cannot exist without tenantId (except super-admin)
 * - Token is single source of truth
 * - Rehydration validates tenant consistency
 * - Mock tokens are rejected
 */
export interface User {
    id: string;
    email: string;
    name: string;
    role: string;
    permissions: string[];
    tenantId: string;
    avatar?: string;
    lastLogin?: string;
    /** HR employee id (for attendance/clock-in); may differ from auth id */
    employeeId?: string;
    /** Snake_case alias from some APIs */
    employee_id?: string;
    /** Store id (for daily sales entry); from backend profile */
    storeId?: string;
    storeName?: string;
    companyId?: string;
    companyName?: string;
    /** Enabled module ids for shell navigation / access checks */
    modules?: Array<string | {
        id?: string;
    }>;
    /** Backend permission revision (JWT or GET /api/permission/user/:id) */
    permRev?: number;
}
interface AuthState {
    user: User | null;
    token: string | null;
    refreshToken: string | null;
    isAuthenticated: boolean;
    loading: boolean;
    isReady: boolean;
    setUser: (user: User) => void;
    setToken: (token: string) => void;
    setRefreshToken: (token: string) => void;
    setAuth: (user: User, token: string, refreshToken: string) => void;
    logout: () => void;
    setLoading: (loading: boolean) => void;
    waitForAuth: () => Promise<void>;
    normalizeRole: (role: string | undefined) => string | null;
}
export declare const useAuthStore: import("zustand").UseBoundStore<Omit<import("zustand").StoreApi<AuthState>, "setState" | "persist"> & {
    setState(partial: AuthState | Partial<AuthState> | ((state: AuthState) => AuthState | Partial<AuthState>), replace?: false | undefined): unknown;
    setState(state: AuthState | ((state: AuthState) => AuthState), replace: true): unknown;
    persist: {
        setOptions: (options: Partial<import("zustand/middleware").PersistOptions<AuthState, {
            user: User | null;
            token: string | null;
            refreshToken: string | null;
            isAuthenticated: boolean;
        }, unknown>>) => void;
        clearStorage: () => void;
        rehydrate: () => Promise<void> | void;
        hasHydrated: () => boolean;
        onHydrate: (fn: (state: AuthState) => void) => () => void;
        onFinishHydration: (fn: (state: AuthState) => void) => () => void;
        getOptions: () => Partial<import("zustand/middleware").PersistOptions<AuthState, {
            user: User | null;
            token: string | null;
            refreshToken: string | null;
            isAuthenticated: boolean;
        }, unknown>>;
    };
}>;
/**
 * Hydrate Zustand from tokenManager keys when the initial module bootstrap ran before `user_data` / token existed
 * (e.g. MFE NavigationContextHandler writes storage asynchronously). Safe to call repeatedly.
 */
export declare function syncAuthFromBrowserStorageIfNeeded(): void;
export declare function useAuth(): {
    user: User | null;
    token: string | null;
    refreshToken: string | null;
    isAuthenticated: boolean;
    isReady: boolean;
    loading: boolean;
    setUser: (user: User) => void;
    setAuth: (user: User, token: string, refreshToken: string) => void;
    logout: () => void;
};
export {};
