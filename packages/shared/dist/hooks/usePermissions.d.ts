export declare function usePermissions(options?: {
    fetchIfEmpty?: boolean;
}): {
    hasPermission: (code: string) => boolean;
    hasAny: (codes: readonly string[]) => boolean;
    permissions: Set<string>;
    user: import("..").User | null;
    refresh: () => Promise<void>;
};
