/**
 * Unified Route Configuration
 * Centralized route definitions for all modules
 */
import type { ModuleType } from '../types/module';
export interface RouteConfig {
    path: string;
    label: string;
    module: ModuleType;
    icon?: any;
    roles: string[];
    nested?: boolean;
    children?: RouteConfig[];
    badge?: string | null;
}
export declare const ROUTE_CONFIG: RouteConfig[];
/**
 * Get all routes for a specific role
 */
export declare function getRoutesForRole(role: string): RouteConfig[];
/**
 * Check if a route is accessible by a role
 */
export declare function hasRouteAccess(path: string, role: string): boolean;
/**
 * Get route config by path
 */
export declare function getRouteByPath(path: string): RouteConfig | null;
