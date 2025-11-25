/**
 * Unified Layout Component
 * Consistent layout wrapper for all modules
 */
'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { UnifiedSidebar } from '../navigation/UnifiedSidebar';
import { Menu, X } from 'lucide-react';
import { cn } from '../../utils/cn';
export function UnifiedLayout({ children, module = 'hrms', title, className, showSidebar = true }) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    return (_jsxs("div", { className: "min-h-screen bg-gray-50 dark:bg-gray-900", children: [_jsx("header", { className: "sticky top-0 z-40 w-full border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900", children: _jsx("div", { className: "flex h-16 items-center justify-between px-4", children: _jsxs("div", { className: "flex items-center gap-4", children: [showSidebar && (_jsx("button", { onClick: () => setIsSidebarOpen(!isSidebarOpen), className: "lg:hidden p-2 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800", children: isSidebarOpen ? (_jsx(X, { className: "h-6 w-6" })) : (_jsx(Menu, { className: "h-6 w-6" })) })), title && (_jsx("h1", { className: "text-xl font-semibold text-gray-900 dark:text-white", children: title }))] }) }) }), _jsxs("div", { className: "flex", children: [showSidebar && (_jsx(UnifiedSidebar, { isOpen: isSidebarOpen, onClose: () => setIsSidebarOpen(false), module: module })), _jsx("main", { className: cn('flex-1 p-4 sm:p-6 lg:p-8', showSidebar && 'lg:ml-0', className), children: children })] })] }));
}
