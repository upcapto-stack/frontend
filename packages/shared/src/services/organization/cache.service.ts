/**
 * Organization Cache Service
 * Manages caching for organization data with automatic invalidation
 */

import type { Department, Employee, OrgHierarchy } from './types'
import { HierarchyService } from './hierarchy.service'

export interface CacheEntry<T> {
  data: T
  timestamp: number
  ttl: number // Time to live in milliseconds
}

export class OrganizationCacheService {
  private static cache = new Map<string, CacheEntry<any>>()
  private static readonly DEFAULT_TTL = 5 * 60 * 1000 // 5 minutes

  // Cache Keys
  static readonly CACHE_KEYS = {
    departments: 'org:departments',
    employees: 'org:employees',
    hierarchy: 'org:hierarchy',
    departmentEmployees: (deptId: string) => `org:dept:${deptId}:employees`,
    managerTeam: (managerId: string) => `org:manager:${managerId}:team`,
    department: (deptId: string) => `org:dept:${deptId}`,
    employee: (empId: string) => `org:emp:${empId}`
  }

  /**
   * Get from cache
   */
  static get<T>(key: string): T | null {
    const entry = this.cache.get(key)
    if (!entry) {
      return null
    }

    // Check if expired
    const now = Date.now()
    if (now - entry.timestamp > entry.ttl) {
      this.cache.delete(key)
      return null
    }

    return entry.data as T
  }

  /**
   * Set cache
   */
  static set<T>(key: string, data: T, ttl: number = this.DEFAULT_TTL): void {
    this.cache.set(key, {
      data,
      timestamp: Date.now(),
      ttl
    })
  }

  /**
   * Delete from cache
   */
  static delete(key: string): void {
    this.cache.delete(key)
  }

  /**
   * Clear all cache
   */
  static clear(): void {
    this.cache.clear()
  }

  /**
   * Invalidate by pattern
   */
  static invalidateByPattern(pattern: string): void {
    const regex = new RegExp(pattern)
    const keysToDelete: string[] = []

    this.cache.forEach((_, key) => {
      if (regex.test(key)) {
        keysToDelete.push(key)
      }
    })

    keysToDelete.forEach(key => this.cache.delete(key))
  }

  /**
   * Cache Departments
   */
  static cacheDepartments(departments: Department[]): void {
    this.set(this.CACHE_KEYS.departments, departments)
  }

  /**
   * Get Cached Departments
   */
  static getCachedDepartments(): Department[] | null {
    return this.get<Department[]>(this.CACHE_KEYS.departments)
  }

  /**
   * Cache Employees
   */
  static cacheEmployees(employees: Employee[]): void {
    this.set(this.CACHE_KEYS.employees, employees)
  }

  /**
   * Get Cached Employees
   */
  static getCachedEmployees(): Employee[] | null {
    return this.get<Employee[]>(this.CACHE_KEYS.employees)
  }

  /**
   * Cache Hierarchy
   */
  static cacheHierarchy(hierarchy: OrgHierarchy): void {
    this.set(this.CACHE_KEYS.hierarchy, hierarchy)
  }

  /**
   * Get Cached Hierarchy
   */
  static getCachedHierarchy(): OrgHierarchy | null {
    return this.get<OrgHierarchy>(this.CACHE_KEYS.hierarchy)
  }

  /**
   * Build and Cache Hierarchy
   */
  static buildAndCacheHierarchy(
    departments: Department[],
    employees: Employee[]
  ): OrgHierarchy {
    const hierarchy = HierarchyService.buildCompleteHierarchy(departments, employees)
    this.cacheHierarchy(hierarchy)
    return hierarchy
  }

  /**
   * Invalidate Department Cache
   */
  static invalidateDepartment(deptId?: string): void {
    this.delete(this.CACHE_KEYS.departments)
    this.invalidateByPattern('^org:dept:')
    this.delete(this.CACHE_KEYS.hierarchy)
    
    if (deptId) {
      this.delete(this.CACHE_KEYS.department(deptId))
      this.delete(this.CACHE_KEYS.departmentEmployees(deptId))
    }
  }

  /**
   * Invalidate Employee Cache
   */
  static invalidateEmployee(empId?: string): void {
    this.delete(this.CACHE_KEYS.employees)
    this.invalidateByPattern('^org:emp:')
    this.invalidateByPattern('^org:manager:')
    this.delete(this.CACHE_KEYS.hierarchy)
    
    if (empId) {
      this.delete(this.CACHE_KEYS.employee(empId))
    }
  }

  /**
   * Invalidate All Organization Cache
   */
  static invalidateAll(): void {
    this.invalidateByPattern('^org:')
  }

  /**
   * Cache Department Employees
   */
  static cacheDepartmentEmployees(deptId: string, employees: Employee[]): void {
    this.set(this.CACHE_KEYS.departmentEmployees(deptId), employees)
  }

  /**
   * Get Cached Department Employees
   */
  static getCachedDepartmentEmployees(deptId: string): Employee[] | null {
    return this.get<Employee[]>(this.CACHE_KEYS.departmentEmployees(deptId))
  }

  /**
   * Cache Manager Team
   */
  static cacheManagerTeam(managerId: string, team: Employee[]): void {
    this.set(this.CACHE_KEYS.managerTeam(managerId), team)
  }

  /**
   * Get Cached Manager Team
   */
  static getCachedManagerTeam(managerId: string): Employee[] | null {
    return this.get<Employee[]>(this.CACHE_KEYS.managerTeam(managerId))
  }

  /**
   * Get Cache Stats
   */
  static getCacheStats(): {
    size: number
    keys: string[]
    entries: Array<{ key: string; age: number; ttl: number }>
  } {
    const now = Date.now()
    const entries: Array<{ key: string; age: number; ttl: number }> = []

    this.cache.forEach((entry, key) => {
      entries.push({
        key,
        age: now - entry.timestamp,
        ttl: entry.ttl
      })
    })

    return {
      size: this.cache.size,
      keys: Array.from(this.cache.keys()),
      entries
    }
  }
}

