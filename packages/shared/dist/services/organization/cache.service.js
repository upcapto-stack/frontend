/**
 * Organization Cache Service
 * Manages caching for organization data with automatic invalidation
 */
import { HierarchyService } from './hierarchy.service';
export class OrganizationCacheService {
    /**
     * Get from cache
     */
    static get(key) {
        const entry = this.cache.get(key);
        if (!entry) {
            return null;
        }
        // Check if expired
        const now = Date.now();
        if (now - entry.timestamp > entry.ttl) {
            this.cache.delete(key);
            return null;
        }
        return entry.data;
    }
    /**
     * Set cache
     */
    static set(key, data, ttl = this.DEFAULT_TTL) {
        this.cache.set(key, {
            data,
            timestamp: Date.now(),
            ttl
        });
    }
    /**
     * Delete from cache
     */
    static delete(key) {
        this.cache.delete(key);
    }
    /**
     * Clear all cache
     */
    static clear() {
        this.cache.clear();
    }
    /**
     * Invalidate by pattern
     */
    static invalidateByPattern(pattern) {
        const regex = new RegExp(pattern);
        const keysToDelete = [];
        this.cache.forEach((_, key) => {
            if (regex.test(key)) {
                keysToDelete.push(key);
            }
        });
        keysToDelete.forEach(key => this.cache.delete(key));
    }
    /**
     * Cache Departments
     */
    static cacheDepartments(departments) {
        this.set(this.CACHE_KEYS.departments, departments);
    }
    /**
     * Get Cached Departments
     */
    static getCachedDepartments() {
        return this.get(this.CACHE_KEYS.departments);
    }
    /**
     * Cache Employees
     */
    static cacheEmployees(employees) {
        this.set(this.CACHE_KEYS.employees, employees);
    }
    /**
     * Get Cached Employees
     */
    static getCachedEmployees() {
        return this.get(this.CACHE_KEYS.employees);
    }
    /**
     * Cache Hierarchy
     */
    static cacheHierarchy(hierarchy) {
        this.set(this.CACHE_KEYS.hierarchy, hierarchy);
    }
    /**
     * Get Cached Hierarchy
     */
    static getCachedHierarchy() {
        return this.get(this.CACHE_KEYS.hierarchy);
    }
    /**
     * Build and Cache Hierarchy
     */
    static buildAndCacheHierarchy(departments, employees) {
        const hierarchy = HierarchyService.buildCompleteHierarchy(departments, employees);
        this.cacheHierarchy(hierarchy);
        return hierarchy;
    }
    /**
     * Invalidate Department Cache
     */
    static invalidateDepartment(deptId) {
        this.delete(this.CACHE_KEYS.departments);
        this.invalidateByPattern('^org:dept:');
        this.delete(this.CACHE_KEYS.hierarchy);
        if (deptId) {
            this.delete(this.CACHE_KEYS.department(deptId));
            this.delete(this.CACHE_KEYS.departmentEmployees(deptId));
        }
    }
    /**
     * Invalidate Employee Cache
     */
    static invalidateEmployee(empId) {
        this.delete(this.CACHE_KEYS.employees);
        this.invalidateByPattern('^org:emp:');
        this.invalidateByPattern('^org:manager:');
        this.delete(this.CACHE_KEYS.hierarchy);
        if (empId) {
            this.delete(this.CACHE_KEYS.employee(empId));
        }
    }
    /**
     * Invalidate All Organization Cache
     */
    static invalidateAll() {
        this.invalidateByPattern('^org:');
    }
    /**
     * Cache Department Employees
     */
    static cacheDepartmentEmployees(deptId, employees) {
        this.set(this.CACHE_KEYS.departmentEmployees(deptId), employees);
    }
    /**
     * Get Cached Department Employees
     */
    static getCachedDepartmentEmployees(deptId) {
        return this.get(this.CACHE_KEYS.departmentEmployees(deptId));
    }
    /**
     * Cache Manager Team
     */
    static cacheManagerTeam(managerId, team) {
        this.set(this.CACHE_KEYS.managerTeam(managerId), team);
    }
    /**
     * Get Cached Manager Team
     */
    static getCachedManagerTeam(managerId) {
        return this.get(this.CACHE_KEYS.managerTeam(managerId));
    }
    /**
     * Get Cache Stats
     */
    static getCacheStats() {
        const now = Date.now();
        const entries = [];
        this.cache.forEach((entry, key) => {
            entries.push({
                key,
                age: now - entry.timestamp,
                ttl: entry.ttl
            });
        });
        return {
            size: this.cache.size,
            keys: Array.from(this.cache.keys()),
            entries
        };
    }
}
OrganizationCacheService.cache = new Map();
OrganizationCacheService.DEFAULT_TTL = 5 * 60 * 1000; // 5 minutes
// Cache Keys
OrganizationCacheService.CACHE_KEYS = {
    departments: 'org:departments',
    employees: 'org:employees',
    hierarchy: 'org:hierarchy',
    departmentEmployees: (deptId) => `org:dept:${deptId}:employees`,
    managerTeam: (managerId) => `org:manager:${managerId}:team`,
    department: (deptId) => `org:dept:${deptId}`,
    employee: (empId) => `org:emp:${empId}`
};
