/**
 * Unified Sidebar Component
 * Single sidebar component for all modules using route configuration
 */
'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, ChevronRight, X } from 'lucide-react';
import { getRoutesForRole } from '../../config/routes';
import { useAuthStore } from '../../stores/authStore';
import { navigateToModule } from '../../lib/cross-module-navigation';
export function UnifiedSidebar({ isOpen, onClose, module = 'hrms', className = '' }) {
    const pathname = usePathname();
    const { user } = useAuthStore();
    const [expandedSections, setExpandedSections] = useState([]);
    // Get routes for current user role
    const routes = useMemo(() => {
        if (!user?.role)
            return [];
        return getRoutesForRole(user.role);
    }, [user?.role]);
    // Auto-expand sections based on current path
    useEffect(() => {
        if (!pathname)
            return;
        const activeSections = [];
        routes.forEach(route => {
            if (pathname.startsWith(route.path)) {
                activeSections.push(route.path);
                if (route.children) {
                    route.children.forEach(child => {
                        if (pathname.startsWith(child.path)) {
                            activeSections.push(route.path);
                        }
                    });
                }
            }
        });
        if (activeSections.length > 0) {
            setExpandedSections(prev => [...new Set([...prev, ...activeSections])]);
        }
    }, [pathname, routes]);
    const toggleSection = (path) => {
        setExpandedSections(prev => prev.includes(path)
            ? prev.filter(p => p !== path)
            : [...prev, path]);
    };
    const isActive = (path) => {
        if (!pathname)
            return false;
        return pathname === path || pathname.startsWith(path + '/');
    };
    const handleNavigation = (route, e) => {
        if (e) {
            e.preventDefault();
        }
        // If route is in different module, use cross-module navigation
        if (route.module !== module) {
            navigateToModule(route.module, route.path);
        }
        else {
            // Same module, use regular Link navigation
            // This will be handled by the Link component
        }
    };
    const renderRoute = (route, level = 0) => {
        const hasChildren = route.children && route.children.length > 0;
        const isExpanded = expandedSections.includes(route.path);
        const active = isActive(route.path);
        const Icon = route.icon;
        if (hasChildren) {
            return (_jsxs("div", { children: [_jsxs("button", { onClick: () => toggleSection(route.path), className: `
              flex items-center justify-between w-full px-3 py-2 text-sm font-medium rounded-md transition-colors
              ${level > 0 ? 'ml-4' : ''}
              ${active
                            ? 'bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300'
                            : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'}
            `, children: [_jsxs("div", { className: "flex items-center space-x-2", children: [Icon && _jsx(Icon, { className: "h-4 w-4" }), _jsx("span", { children: route.label }), route.badge && (_jsx("span", { className: "ml-2 px-1.5 py-0.5 text-xs font-semibold bg-blue-500 text-white rounded", children: route.badge }))] }), isExpanded ? (_jsx(ChevronDown, { className: "h-4 w-4" })) : (_jsx(ChevronRight, { className: "h-4 w-4" }))] }), isExpanded && (_jsx("div", { className: "mt-1 space-y-0.5", children: route.children?.map(child => renderRoute(child, level + 1)) }))] }, route.path));
        }
        // Leaf route - render as link
        if (route.module !== module) {
            // Cross-module navigation
            return (_jsxs("a", { href: route.path, onClick: (e) => handleNavigation(route, e), className: `
            flex items-center space-x-2 px-3 py-2 text-sm font-medium rounded-md transition-colors
            ${level > 0 ? 'ml-4' : ''}
            ${active
                    ? 'bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'}
          `, children: [Icon && _jsx(Icon, { className: "h-4 w-4" }), _jsx("span", { children: route.label }), route.badge && (_jsx("span", { className: "ml-2 px-1.5 py-0.5 text-xs font-semibold bg-blue-500 text-white rounded", children: route.badge }))] }, route.path));
        }
        // Same module - use Next.js Link
        return (_jsxs(Link, { href: route.path, className: `
          flex items-center space-x-2 px-3 py-2 text-sm font-medium rounded-md transition-colors
          ${level > 0 ? 'ml-4' : ''}
          ${active
                ? 'bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300'
                : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'}
        `, children: [Icon && _jsx(Icon, { className: "h-4 w-4" }), _jsx("span", { children: route.label }), route.badge && (_jsx("span", { className: "ml-2 px-1.5 py-0.5 text-xs font-semibold bg-blue-500 text-white rounded", children: route.badge }))] }, route.path));
    };
    if (!user) {
        return null;
    }
    return (_jsxs(_Fragment, { children: [isOpen && (_jsx("div", { className: "fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden", onClick: onClose })), _jsx("aside", { className: `
          fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800
          transform transition-transform duration-300 ease-in-out
          lg:translate-x-0 lg:static lg:inset-0
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
          ${className}
        `, children: _jsxs("div", { className: "flex flex-col h-full", children: [_jsxs("div", { className: "flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-800", children: [_jsx("h2", { className: "text-lg font-semibold text-gray-900 dark:text-white", children: "Navigation" }), _jsx("button", { onClick: onClose, className: "lg:hidden p-1 rounded-md text-gray-500 hover:text-gray-700 dark:hover:text-gray-300", children: _jsx(X, { className: "h-5 w-5" }) })] }), _jsx("nav", { className: "flex-1 overflow-y-auto py-4 px-2", children: _jsx("div", { className: "space-y-1", children: routes.length > 0 ? (routes.map(route => renderRoute(route))) : (_jsx("div", { className: "px-3 py-2 text-sm text-gray-500 dark:text-gray-400", children: "No routes available for your role" })) }) }), _jsxs("div", { className: "p-4 border-t border-gray-200 dark:border-gray-800", children: [_jsx("div", { className: "text-xs text-gray-500 dark:text-gray-400", children: user.name || user.email }), _jsx("div", { className: "text-xs text-gray-400 dark:text-gray-500 capitalize", children: user.role })] })] }) })] }));
}
