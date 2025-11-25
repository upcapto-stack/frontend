/**
 * Cache Configuration for Different Data Types
 *
 * @module CacheConfig
 * @author HRMS Team
 * @version 2.0.0
 */
import { CACHE_TTL, CACHE_PREFIX } from '../lib/cache-manager';
/**
 * Cache configurations per data type
 */
export const CACHE_CONFIG = {
    // User data - Short cache (5 minutes)
    user: {
        profile: {
            ttl: CACHE_TTL.SHORT,
            prefix: `${CACHE_PREFIX.USER}:profile`,
            tags: ['user'],
        },
        preferences: {
            ttl: CACHE_TTL.MEDIUM,
            prefix: `${CACHE_PREFIX.USER}:preferences`,
            tags: ['user', 'preferences'],
        },
        permissions: {
            ttl: CACHE_TTL.SHORT,
            prefix: `${CACHE_PREFIX.USER}:permissions`,
            tags: ['user', 'permissions'],
        },
    },
    // Employee data - Medium cache (30 minutes)
    employee: {
        list: {
            ttl: CACHE_TTL.SHORT,
            prefix: `${CACHE_PREFIX.EMPLOYEE}:list`,
            tags: ['employee', 'list'],
        },
        details: {
            ttl: CACHE_TTL.MEDIUM,
            prefix: `${CACHE_PREFIX.EMPLOYEE}:details`,
            tags: ['employee'],
        },
        search: {
            ttl: CACHE_TTL.SHORT,
            prefix: `${CACHE_PREFIX.EMPLOYEE}:search`,
            tags: ['employee', 'search'],
        },
    },
    // Department data - Long cache (1 hour)
    department: {
        list: {
            ttl: CACHE_TTL.LONG,
            prefix: `${CACHE_PREFIX.DEPARTMENT}:list`,
            tags: ['department'],
        },
        details: {
            ttl: CACHE_TTL.LONG,
            prefix: `${CACHE_PREFIX.DEPARTMENT}:details`,
            tags: ['department'],
        },
        hierarchy: {
            ttl: CACHE_TTL.LONG,
            prefix: `${CACHE_PREFIX.DEPARTMENT}:hierarchy`,
            tags: ['department', 'hierarchy'],
        },
    },
    // Attendance data - Short cache (attendance changes frequently)
    attendance: {
        list: {
            ttl: CACHE_TTL.SHORT,
            prefix: `${CACHE_PREFIX.ATTENDANCE}:list`,
            tags: ['attendance'],
        },
        summary: {
            ttl: CACHE_TTL.SHORT,
            prefix: `${CACHE_PREFIX.ATTENDANCE}:summary`,
            tags: ['attendance', 'summary'],
        },
        reports: {
            ttl: CACHE_TTL.MEDIUM,
            prefix: `${CACHE_PREFIX.ATTENDANCE}:reports`,
            tags: ['attendance', 'reports'],
        },
    },
    // Payroll data - No cache (sensitive data)
    payroll: {
        salaries: {
            ttl: 0, // No cache
            prefix: `${CACHE_PREFIX.PAYROLL}:salaries`,
            tags: ['payroll', 'salaries'],
        },
        payslips: {
            ttl: 0, // No cache
            prefix: `${CACHE_PREFIX.PAYROLL}:payslips`,
            tags: ['payroll'],
        },
        processed: {
            ttl: CACHE_TTL.MEDIUM, // Can cache processed data
            prefix: `${CACHE_PREFIX.PAYROLL}:processed`,
            tags: ['payroll', 'processed'],
        },
    },
    // Reports - Medium to long cache (expensive operations)
    reports: {
        dashboard: {
            ttl: CACHE_TTL.SHORT,
            prefix: `${CACHE_PREFIX.REPORT}:dashboard`,
            tags: ['report', 'dashboard'],
        },
        analytics: {
            ttl: CACHE_TTL.MEDIUM,
            prefix: `${CACHE_PREFIX.REPORT}:analytics`,
            tags: ['report', 'analytics'],
        },
        exported: {
            ttl: CACHE_TTL.VERY_LONG,
            prefix: `${CACHE_PREFIX.REPORT}:exported`,
            tags: ['report', 'export'],
        },
    },
    // API responses - Variable cache based on endpoint
    api: {
        health: {
            ttl: 10, // 10 seconds
            prefix: `${CACHE_PREFIX.API}:health`,
            tags: ['api', 'health'],
        },
        metrics: {
            ttl: CACHE_TTL.SHORT,
            prefix: `${CACHE_PREFIX.API}:metrics`,
            tags: ['api', 'metrics'],
        },
        static: {
            ttl: CACHE_TTL.VERY_LONG,
            prefix: `${CACHE_PREFIX.API}:static`,
            tags: ['api', 'static'],
        },
    },
    // Session data - Short cache
    session: {
        data: {
            ttl: CACHE_TTL.SHORT,
            prefix: `${CACHE_PREFIX.SESSION}:data`,
            tags: ['session'],
        },
        tokens: {
            ttl: CACHE_TTL.MEDIUM,
            prefix: `${CACHE_PREFIX.SESSION}:tokens`,
            tags: ['session', 'tokens'],
        },
    },
};
/**
 * Cache invalidation rules
 * When certain actions occur, these caches should be invalidated
 */
export const CACHE_INVALIDATION_RULES = {
    // When employee is created/updated/deleted
    employee: {
        onCreate: ['employee:list', 'employee:search', 'department'],
        onUpdate: ['employee:details', 'employee:list', 'employee:search'],
        onDelete: ['employee:list', 'employee:search', 'department'],
    },
    // When department is created/updated/deleted
    department: {
        onCreate: ['department:list', 'department:hierarchy'],
        onUpdate: ['department', 'employee'],
        onDelete: ['department', 'employee'],
    },
    // When attendance is recorded
    attendance: {
        onCreate: ['attendance'],
        onUpdate: ['attendance'],
        onDelete: ['attendance'],
    },
    // When payroll is processed
    payroll: {
        onProcess: ['payroll', 'report'],
        onUpdate: ['payroll'],
    },
    // When user data changes
    user: {
        onUpdate: ['user'],
        onLogout: ['user', 'session'],
    },
};
/**
 * Get cache config for specific data type
 */
export function getCacheConfig(dataType) {
    const parts = dataType.split('.');
    let config = CACHE_CONFIG;
    for (const part of parts) {
        if (config[part]) {
            config = config[part];
        }
        else {
            return {
                ttl: CACHE_TTL.SHORT,
                prefix: CACHE_PREFIX.API,
                tags: ['default'],
            };
        }
    }
    return config;
}
/**
 * Get cache tags to invalidate for an action
 */
export function getCacheInvalidationTags(entity, action) {
    const rule = CACHE_INVALIDATION_RULES[entity];
    if (!rule)
        return [];
    const actionKey = `on${action.charAt(0).toUpperCase()}${action.slice(1)}`;
    return rule[actionKey] || [];
}
export default CACHE_CONFIG;
