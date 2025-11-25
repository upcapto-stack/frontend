/**
 * Rate Limit Configuration for Different Endpoints
 *
 * @module RateLimitConfig
 * @author HRMS Team
 * @version 2.0.0
 */
import { RATE_LIMIT_PRESETS } from '../lib/rate-limiter';
/**
 * Rate limit configurations per endpoint type
 */
export const RATE_LIMIT_CONFIG = {
    // Authentication endpoints - Very strict
    auth: {
        login: {
            windowMs: 15 * 60 * 1000, // 15 minutes
            maxRequests: 5, // Max 5 login attempts
            message: 'Too many login attempts. Please try again after 15 minutes.',
        },
        register: {
            windowMs: 60 * 60 * 1000, // 1 hour
            maxRequests: 3, // Max 3 registrations per hour
            message: 'Too many registration attempts. Please try again later.',
        },
        forgotPassword: {
            windowMs: 60 * 60 * 1000, // 1 hour
            maxRequests: 3, // Max 3 password reset requests
            message: 'Too many password reset requests. Please try again later.',
        },
        verifyToken: {
            windowMs: 60 * 1000, // 1 minute
            maxRequests: 10,
        },
    },
    // Employee endpoints - Standard
    employees: {
        list: {
            windowMs: 60 * 1000, // 1 minute
            maxRequests: 30,
        },
        create: {
            windowMs: 60 * 1000, // 1 minute
            maxRequests: 10, // Max 10 employee creations per minute
        },
        update: {
            windowMs: 60 * 1000,
            maxRequests: 20,
        },
        delete: {
            windowMs: 60 * 1000,
            maxRequests: 5, // Strict limit on deletions
        },
        bulkImport: {
            windowMs: 60 * 60 * 1000, // 1 hour
            maxRequests: 5, // Max 5 bulk imports per hour
        },
    },
    // Attendance endpoints - Standard
    attendance: {
        list: {
            windowMs: 60 * 1000,
            maxRequests: 30,
        },
        checkIn: {
            windowMs: 60 * 1000,
            maxRequests: 2, // Max 2 check-ins per minute (prevent duplicates)
        },
        checkOut: {
            windowMs: 60 * 1000,
            maxRequests: 2,
        },
        bulkUpdate: {
            windowMs: 60 * 60 * 1000,
            maxRequests: 10,
        },
    },
    // Payroll endpoints - Strict
    payroll: {
        list: {
            windowMs: 60 * 1000,
            maxRequests: 20,
        },
        process: {
            windowMs: 60 * 60 * 1000, // 1 hour
            maxRequests: 5, // Very strict for payroll processing
        },
        salaries: {
            windowMs: 60 * 1000,
            maxRequests: 30,
        },
        reports: {
            windowMs: 60 * 1000,
            maxRequests: 10, // Reports are heavy operations
        },
    },
    // Reports endpoints - Limited (resource intensive)
    reports: {
        generate: {
            windowMs: 60 * 1000,
            maxRequests: 5, // Max 5 report generations per minute
        },
        export: {
            windowMs: 60 * 1000,
            maxRequests: 3, // Max 3 exports per minute
        },
        download: {
            windowMs: 60 * 1000,
            maxRequests: 10,
        },
    },
    // Search endpoints - Moderate (to prevent abuse)
    search: {
        employees: {
            windowMs: 60 * 1000,
            maxRequests: 30,
        },
        global: {
            windowMs: 60 * 1000,
            maxRequests: 20,
        },
    },
    // File upload endpoints - Strict
    uploads: {
        document: {
            windowMs: 60 * 1000,
            maxRequests: 10, // Max 10 file uploads per minute
        },
        image: {
            windowMs: 60 * 1000,
            maxRequests: 20,
        },
        bulk: {
            windowMs: 60 * 60 * 1000, // 1 hour
            maxRequests: 5, // Max 5 bulk uploads per hour
        },
    },
    // Dashboard/Analytics - Generous
    dashboard: {
        metrics: {
            windowMs: 60 * 1000,
            maxRequests: 60, // Allow frequent refreshes
        },
        charts: {
            windowMs: 60 * 1000,
            maxRequests: 30,
        },
    },
    // Health checks - Very generous
    health: {
        check: {
            windowMs: 60 * 1000,
            maxRequests: 100, // Health checks should be frequent
        },
    },
    // Default rate limits
    default: RATE_LIMIT_PRESETS.STANDARD,
};
/**
 * Role-based rate limit multipliers
 * Higher roles get higher limits
 */
export const ROLE_MULTIPLIERS = {
    'super-admin': 10, // 10x the normal limit
    admin: 5,
    'tenant-admin': 5,
    moc: 3,
    'module-owner': 3,
    hr: 2,
    manager: 2,
    employee: 1, // Normal limit
};
/**
 * Apply role-based multiplier to rate limit config
 */
export function applyRoleMultiplier(config, role) {
    const multiplier = ROLE_MULTIPLIERS[role] || 1;
    return {
        ...config,
        maxRequests: config.maxRequests * multiplier,
    };
}
/**
 * Get rate limit config for specific endpoint
 */
export function getRateLimitConfig(endpoint) {
    const parts = endpoint.split('.');
    let config = RATE_LIMIT_CONFIG;
    for (const part of parts) {
        if (config[part]) {
            config = config[part];
        }
        else {
            return RATE_LIMIT_CONFIG.default;
        }
    }
    return config;
}
export default RATE_LIMIT_CONFIG;
