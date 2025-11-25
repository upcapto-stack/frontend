/**
 * Unified Route Configuration
 * Centralized route definitions for all modules
 */
import { Home, Users, Clock, Calendar, DollarSign, Target, Award, UserPlus, GraduationCap, Heart, Shield, Building2, FileText, Store, ArrowRightLeft, BarChart3, Settings, Timer, CheckCircle, Activity, TrendingUp } from 'lucide-react';
export const ROUTE_CONFIG = [
    // Dashboard
    {
        path: '/',
        label: 'Dashboard',
        module: 'hrms',
        icon: Home,
        roles: ['employee', 'manager', 'hr', 'tenant-admin', 'super-admin'],
    },
    // Employee Management
    {
        path: '/employees',
        label: 'Employee Management',
        module: 'hrms',
        icon: Users,
        roles: ['hr', 'manager', 'tenant-admin', 'super-admin'],
        children: [
            {
                path: '/employees/onboarding',
                label: 'Onboarding',
                module: 'hrms',
                icon: UserPlus,
                roles: ['hr', 'tenant-admin', 'super-admin'],
            },
        ],
    },
    // JTS - Jobs & Performance
    {
        path: '/tasks',
        label: 'JTS - Jobs & Performance',
        module: 'hrms',
        icon: Target,
        roles: ['employee', 'manager', 'hr', 'tenant-admin', 'super-admin'],
        children: [
            {
                path: '/tasks',
                label: 'My Tasks',
                module: 'hrms',
                icon: CheckCircle,
                roles: ['employee'], // Only for employees
            },
            {
                path: '/tasks/board',
                label: 'Task Board',
                module: 'hrms',
                icon: Activity,
                roles: ['employee', 'manager', 'hr', 'tenant-admin', 'super-admin'],
            },
            {
                path: '/tasks/approvals',
                label: 'Task Approvals',
                module: 'hrms',
                icon: CheckCircle,
                roles: ['manager', 'hr', 'tenant-admin', 'super-admin'],
            },
            {
                path: '/performance/employee',
                label: 'My Performance',
                module: 'hrms',
                icon: TrendingUp,
                roles: ['employee', 'manager', 'hr', 'tenant-admin', 'super-admin'],
            },
            {
                path: '/performance/team',
                label: 'Team Performance',
                module: 'hrms',
                icon: Users,
                roles: ['manager', 'hr', 'tenant-admin', 'super-admin'],
            },
        ],
    },
    // Departments
    {
        path: '/hr/departments',
        label: 'Departments',
        module: 'hrms',
        icon: Building2,
        roles: ['hr', 'tenant-admin', 'super-admin'],
    },
    // Org Chart
    {
        path: '/hr/org-chart',
        label: 'Org Chart',
        module: 'hrms',
        icon: Building2,
        roles: ['hr', 'manager', 'tenant-admin', 'super-admin'],
    },
    // Attendance
    {
        path: '/attendance',
        label: 'Attendance',
        module: 'hrms',
        icon: Clock,
        roles: ['employee', 'manager', 'hr', 'tenant-admin', 'super-admin'],
        nested: true,
        children: [
            {
                path: '/attendance/list',
                label: 'Attendance List',
                module: 'hrms',
                icon: FileText,
                roles: ['employee', 'manager', 'hr', 'tenant-admin', 'super-admin'],
            },
            {
                path: '/attendance/history',
                label: 'Attendance History',
                module: 'hrms',
                icon: Clock,
                roles: ['employee', 'manager', 'hr', 'tenant-admin', 'super-admin'],
            },
            {
                path: '/attendance/timesheets',
                label: 'Timesheets',
                module: 'hrms',
                icon: FileText,
                roles: ['employee', 'manager', 'hr', 'tenant-admin', 'super-admin'],
            },
            {
                path: '/attendance/reports',
                label: 'Attendance Reports',
                module: 'hrms',
                icon: BarChart3,
                roles: ['manager', 'hr', 'tenant-admin', 'super-admin'],
            },
        ],
    },
    // Time Tracking
    {
        path: '/hr/time-tracking',
        label: 'Time Tracking',
        module: 'hrms',
        icon: Timer,
        roles: ['employee', 'manager', 'hr', 'tenant-admin', 'super-admin'],
        nested: true,
    },
    // Roster
    {
        path: '/roster',
        label: 'Roster',
        module: 'hrms',
        icon: Calendar,
        roles: ['manager', 'hr', 'tenant-admin', 'super-admin'],
        nested: true,
        children: [
            {
                path: '/roster/calendar',
                label: 'Roster Calendar',
                module: 'hrms',
                icon: Calendar,
                roles: ['manager', 'hr', 'tenant-admin', 'super-admin'],
            },
        ],
    },
    // Leave Management
    {
        path: '/leaves',
        label: 'Leave Management',
        module: 'hrms',
        icon: Calendar,
        roles: ['employee', 'manager', 'hr', 'tenant-admin', 'super-admin'],
        nested: true,
        children: [
            {
                path: '/leaves/dashboard',
                label: 'Leave Dashboard',
                module: 'hrms',
                icon: Home,
                roles: ['employee', 'manager', 'hr', 'tenant-admin', 'super-admin'],
            },
            {
                path: '/leaves/calendar',
                label: 'Leave Calendar',
                module: 'hrms',
                icon: Calendar,
                roles: ['employee', 'manager', 'hr', 'tenant-admin', 'super-admin'],
            },
            {
                path: '/leaves/applications',
                label: 'Leave Applications',
                module: 'hrms',
                icon: FileText,
                roles: ['employee', 'manager', 'hr', 'tenant-admin', 'super-admin'],
            },
        ],
    },
    // Payroll
    {
        path: '/payroll',
        label: 'Payroll',
        module: 'hrms',
        icon: DollarSign,
        roles: ['hr', 'tenant-admin', 'super-admin'],
        nested: true,
        children: [
            {
                path: '/payroll/salaries',
                label: 'Salaries',
                module: 'hrms',
                icon: DollarSign,
                roles: ['hr', 'tenant-admin', 'super-admin'],
            },
            {
                path: '/payroll/payslips',
                label: 'Payslips',
                module: 'hrms',
                icon: FileText,
                roles: ['employee', 'hr', 'tenant-admin', 'super-admin'],
            },
            {
                path: '/payroll/process',
                label: 'Process Payroll',
                module: 'hrms',
                icon: Activity,
                roles: ['hr', 'tenant-admin', 'super-admin'],
            },
            {
                path: '/payroll/reports',
                label: 'Payroll Reports',
                module: 'hrms',
                icon: BarChart3,
                roles: ['hr', 'tenant-admin', 'super-admin'],
            },
        ],
    },
    // Performance
    {
        path: '/performance',
        label: 'Performance',
        module: 'hrms',
        icon: Award,
        roles: ['employee', 'manager', 'hr', 'tenant-admin', 'super-admin'],
        nested: true,
        children: [
            {
                path: '/performance/goals',
                label: 'Goals',
                module: 'hrms',
                icon: Target,
                roles: ['employee', 'manager', 'hr', 'tenant-admin', 'super-admin'],
            },
            {
                path: '/performance/reviews',
                label: 'Performance Reviews',
                module: 'hrms',
                icon: FileText,
                roles: ['employee', 'manager', 'hr', 'tenant-admin', 'super-admin'],
            },
            {
                path: '/performance/coaching',
                label: 'Coaching',
                module: 'hrms',
                icon: TrendingUp,
                roles: ['employee', 'manager', 'hr', 'tenant-admin', 'super-admin'],
            },
            {
                path: '/performance/mentoring',
                label: 'Mentoring',
                module: 'hrms',
                icon: Users,
                roles: ['employee', 'manager', 'hr', 'tenant-admin', 'super-admin'],
            },
            {
                path: '/performance/analytics',
                label: 'Performance Analytics',
                module: 'hrms',
                icon: BarChart3,
                roles: ['hr', 'tenant-admin', 'super-admin'],
            },
        ],
    },
    // Training
    {
        path: '/training',
        label: 'Training',
        module: 'hrms',
        icon: GraduationCap,
        roles: ['employee', 'manager', 'hr', 'tenant-admin', 'super-admin'],
        nested: true,
    },
    // Benefits
    {
        path: '/benefits',
        label: 'Benefits',
        module: 'hrms',
        icon: Heart,
        roles: ['employee', 'hr', 'tenant-admin', 'super-admin'],
        nested: true,
    },
    // Compliance
    {
        path: '/compliance',
        label: 'Compliance',
        module: 'hrms',
        icon: Shield,
        roles: ['hr', 'tenant-admin', 'super-admin'],
        nested: true,
    },
    // Stores
    {
        path: '/stores',
        label: 'Stores',
        module: 'hrms',
        icon: Store,
        roles: ['hr', 'tenant-admin', 'super-admin'],
        nested: true,
    },
    // Transfers
    {
        path: '/transfers',
        label: 'Transfers',
        module: 'hrms',
        icon: ArrowRightLeft,
        roles: ['hr', 'tenant-admin', 'super-admin'],
        nested: true,
    },
    // Reports
    {
        path: '/reports',
        label: 'Reports',
        module: 'hrms',
        icon: BarChart3,
        roles: ['hr', 'tenant-admin', 'super-admin'],
        nested: true,
    },
    // Settings
    {
        path: '/settings',
        label: 'Settings',
        module: 'hrms',
        icon: Settings,
        roles: ['employee', 'manager', 'hr', 'tenant-admin', 'super-admin'],
        nested: true,
    },
];
/**
 * Get all routes for a specific role
 */
export function getRoutesForRole(role) {
    return ROUTE_CONFIG.filter(route => route.roles.includes(role) || route.roles.includes('*')).map(route => ({
        ...route,
        children: route.children?.filter(child => child.roles.includes(role) || child.roles.includes('*')),
    }));
}
/**
 * Check if a route is accessible by a role
 */
export function hasRouteAccess(path, role) {
    const checkRoute = (routes) => {
        for (const route of routes) {
            if (route.path === path && route.roles.includes(role)) {
                return true;
            }
            if (route.children && checkRoute(route.children)) {
                return true;
            }
        }
        return false;
    };
    return checkRoute(ROUTE_CONFIG);
}
/**
 * Get route config by path
 */
export function getRouteByPath(path) {
    const findRoute = (routes) => {
        for (const route of routes) {
            if (route.path === path) {
                return route;
            }
            if (route.children) {
                const found = findRoute(route.children);
                if (found)
                    return found;
            }
        }
        return null;
    };
    return findRoute(ROUTE_CONFIG);
}
