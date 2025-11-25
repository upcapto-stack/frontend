/**
 * Rate Limit Configuration for Different Endpoints
 *
 * @module RateLimitConfig
 * @author HRMS Team
 * @version 2.0.0
 */
/**
 * Rate limit configurations per endpoint type
 */
export declare const RATE_LIMIT_CONFIG: {
    auth: {
        login: {
            windowMs: number;
            maxRequests: number;
            message: string;
        };
        register: {
            windowMs: number;
            maxRequests: number;
            message: string;
        };
        forgotPassword: {
            windowMs: number;
            maxRequests: number;
            message: string;
        };
        verifyToken: {
            windowMs: number;
            maxRequests: number;
        };
    };
    employees: {
        list: {
            windowMs: number;
            maxRequests: number;
        };
        create: {
            windowMs: number;
            maxRequests: number;
        };
        update: {
            windowMs: number;
            maxRequests: number;
        };
        delete: {
            windowMs: number;
            maxRequests: number;
        };
        bulkImport: {
            windowMs: number;
            maxRequests: number;
        };
    };
    attendance: {
        list: {
            windowMs: number;
            maxRequests: number;
        };
        checkIn: {
            windowMs: number;
            maxRequests: number;
        };
        checkOut: {
            windowMs: number;
            maxRequests: number;
        };
        bulkUpdate: {
            windowMs: number;
            maxRequests: number;
        };
    };
    payroll: {
        list: {
            windowMs: number;
            maxRequests: number;
        };
        process: {
            windowMs: number;
            maxRequests: number;
        };
        salaries: {
            windowMs: number;
            maxRequests: number;
        };
        reports: {
            windowMs: number;
            maxRequests: number;
        };
    };
    reports: {
        generate: {
            windowMs: number;
            maxRequests: number;
        };
        export: {
            windowMs: number;
            maxRequests: number;
        };
        download: {
            windowMs: number;
            maxRequests: number;
        };
    };
    search: {
        employees: {
            windowMs: number;
            maxRequests: number;
        };
        global: {
            windowMs: number;
            maxRequests: number;
        };
    };
    uploads: {
        document: {
            windowMs: number;
            maxRequests: number;
        };
        image: {
            windowMs: number;
            maxRequests: number;
        };
        bulk: {
            windowMs: number;
            maxRequests: number;
        };
    };
    dashboard: {
        metrics: {
            windowMs: number;
            maxRequests: number;
        };
        charts: {
            windowMs: number;
            maxRequests: number;
        };
    };
    health: {
        check: {
            windowMs: number;
            maxRequests: number;
        };
    };
    default: {
        windowMs: number;
        maxRequests: number;
    };
};
/**
 * Role-based rate limit multipliers
 * Higher roles get higher limits
 */
export declare const ROLE_MULTIPLIERS: {
    'super-admin': number;
    admin: number;
    'tenant-admin': number;
    moc: number;
    'module-owner': number;
    hr: number;
    manager: number;
    employee: number;
};
/**
 * Apply role-based multiplier to rate limit config
 */
export declare function applyRoleMultiplier(config: any, role: string): any;
/**
 * Get rate limit config for specific endpoint
 */
export declare function getRateLimitConfig(endpoint: string): any;
export default RATE_LIMIT_CONFIG;
