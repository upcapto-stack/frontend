/**
 * Organization Cache Service
 * Manages caching for organization data with automatic invalidation
 */
import type { Department, Employee, OrgHierarchy } from './types';
export interface CacheEntry<T> {
    data: T;
    timestamp: number;
    ttl: number;
}
export declare class OrganizationCacheService {
    private static cache;
    private static readonly DEFAULT_TTL;
    static readonly CACHE_KEYS: {
        departments: string;
        employees: string;
        hierarchy: string;
        departmentEmployees: (deptId: string) => string;
        managerTeam: (managerId: string) => string;
        department: (deptId: string) => string;
        employee: (empId: string) => string;
    };
    /**
     * Get from cache
     */
    static get<T>(key: string): T | null;
    /**
     * Set cache
     */
    static set<T>(key: string, data: T, ttl?: number): void;
    /**
     * Delete from cache
     */
    static delete(key: string): void;
    /**
     * Clear all cache
     */
    static clear(): void;
    /**
     * Invalidate by pattern
     */
    static invalidateByPattern(pattern: string): void;
    /**
     * Cache Departments
     */
    static cacheDepartments(departments: Department[]): void;
    /**
     * Get Cached Departments
     */
    static getCachedDepartments(): Department[] | null;
    /**
     * Cache Employees
     */
    static cacheEmployees(employees: Employee[]): void;
    /**
     * Get Cached Employees
     */
    static getCachedEmployees(): Employee[] | null;
    /**
     * Cache Hierarchy
     */
    static cacheHierarchy(hierarchy: OrgHierarchy): void;
    /**
     * Get Cached Hierarchy
     */
    static getCachedHierarchy(): OrgHierarchy | null;
    /**
     * Build and Cache Hierarchy
     */
    static buildAndCacheHierarchy(departments: Department[], employees: Employee[]): OrgHierarchy;
    /**
     * Invalidate Department Cache
     */
    static invalidateDepartment(deptId?: string): void;
    /**
     * Invalidate Employee Cache
     */
    static invalidateEmployee(empId?: string): void;
    /**
     * Invalidate All Organization Cache
     */
    static invalidateAll(): void;
    /**
     * Cache Department Employees
     */
    static cacheDepartmentEmployees(deptId: string, employees: Employee[]): void;
    /**
     * Get Cached Department Employees
     */
    static getCachedDepartmentEmployees(deptId: string): Employee[] | null;
    /**
     * Cache Manager Team
     */
    static cacheManagerTeam(managerId: string, team: Employee[]): void;
    /**
     * Get Cached Manager Team
     */
    static getCachedManagerTeam(managerId: string): Employee[] | null;
    /**
     * Get Cache Stats
     */
    static getCacheStats(): {
        size: number;
        keys: string[];
        entries: Array<{
            key: string;
            age: number;
            ttl: number;
        }>;
    };
}
