/**
 * Cache Configuration for Different Data Types
 *
 * @module CacheConfig
 * @author HRMS Team
 * @version 2.0.0
 */
/**
 * Cache configurations per data type
 */
export declare const CACHE_CONFIG: {
    user: {
        profile: {
            ttl: number;
            prefix: string;
            tags: string[];
        };
        preferences: {
            ttl: number;
            prefix: string;
            tags: string[];
        };
        permissions: {
            ttl: number;
            prefix: string;
            tags: string[];
        };
    };
    employee: {
        list: {
            ttl: number;
            prefix: string;
            tags: string[];
        };
        details: {
            ttl: number;
            prefix: string;
            tags: string[];
        };
        search: {
            ttl: number;
            prefix: string;
            tags: string[];
        };
    };
    department: {
        list: {
            ttl: number;
            prefix: string;
            tags: string[];
        };
        details: {
            ttl: number;
            prefix: string;
            tags: string[];
        };
        hierarchy: {
            ttl: number;
            prefix: string;
            tags: string[];
        };
    };
    attendance: {
        list: {
            ttl: number;
            prefix: string;
            tags: string[];
        };
        summary: {
            ttl: number;
            prefix: string;
            tags: string[];
        };
        reports: {
            ttl: number;
            prefix: string;
            tags: string[];
        };
    };
    payroll: {
        salaries: {
            ttl: number;
            prefix: string;
            tags: string[];
        };
        payslips: {
            ttl: number;
            prefix: string;
            tags: string[];
        };
        processed: {
            ttl: number;
            prefix: string;
            tags: string[];
        };
    };
    reports: {
        dashboard: {
            ttl: number;
            prefix: string;
            tags: string[];
        };
        analytics: {
            ttl: number;
            prefix: string;
            tags: string[];
        };
        exported: {
            ttl: number;
            prefix: string;
            tags: string[];
        };
    };
    api: {
        health: {
            ttl: number;
            prefix: string;
            tags: string[];
        };
        metrics: {
            ttl: number;
            prefix: string;
            tags: string[];
        };
        static: {
            ttl: number;
            prefix: string;
            tags: string[];
        };
    };
    session: {
        data: {
            ttl: number;
            prefix: string;
            tags: string[];
        };
        tokens: {
            ttl: number;
            prefix: string;
            tags: string[];
        };
    };
};
/**
 * Cache invalidation rules
 * When certain actions occur, these caches should be invalidated
 */
export declare const CACHE_INVALIDATION_RULES: {
    employee: {
        onCreate: string[];
        onUpdate: string[];
        onDelete: string[];
    };
    department: {
        onCreate: string[];
        onUpdate: string[];
        onDelete: string[];
    };
    attendance: {
        onCreate: string[];
        onUpdate: string[];
        onDelete: string[];
    };
    payroll: {
        onProcess: string[];
        onUpdate: string[];
    };
    user: {
        onUpdate: string[];
        onLogout: string[];
    };
};
/**
 * Get cache config for specific data type
 */
export declare function getCacheConfig(dataType: string): any;
/**
 * Get cache tags to invalidate for an action
 */
export declare function getCacheInvalidationTags(entity: string, action: string): string[];
export default CACHE_CONFIG;
