'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Button } from './ui/Button';
import { Sun, Moon } from 'lucide-react';
import { useGlobalTheme } from '../hooks/useGlobalTheme';
export function GlobalThemeToggle({ className = '', showLabel = false, size = 'md' }) {
    const { toggleTheme, resolvedTheme, isMounted } = useGlobalTheme();
    if (!isMounted) {
        return (_jsx(Button, { variant: "ghost", size: "sm", className: `h-10 w-10 p-2 ${className}`, disabled: true, children: _jsx("div", { className: "h-5 w-5 animate-pulse bg-gray-300 dark:bg-gray-600 rounded" }) }));
    }
    const sizeClasses = {
        sm: 'h-8 w-8 p-1',
        md: 'h-10 w-10 p-2',
        lg: 'h-12 w-12 p-3'
    };
    const iconSizes = {
        sm: 'h-4 w-4',
        md: 'h-5 w-5',
        lg: 'h-6 w-6'
    };
    return (_jsxs(Button, { variant: "ghost", size: "sm", onClick: toggleTheme, className: `${sizeClasses[size]} hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-300 hover:scale-110 active:scale-95 ${className}`, "aria-label": `Switch to ${resolvedTheme === 'light' ? 'dark' : 'light'} mode`, title: `Switch to ${resolvedTheme === 'light' ? 'dark' : 'light'} mode`, children: [_jsxs("div", { className: "relative", children: [resolvedTheme === 'light' ? (_jsx(Moon, { className: `${iconSizes[size]} text-gray-700 dark:text-gray-300 transition-all duration-300` })) : (_jsx(Sun, { className: `${iconSizes[size]} text-yellow-500 dark:text-yellow-400 transition-all duration-300` })), _jsx("div", { className: `absolute inset-0 rounded-full transition-all duration-300 ${resolvedTheme === 'light'
                            ? 'bg-blue-100 dark:bg-blue-900/20 opacity-0'
                            : 'bg-yellow-100 dark:bg-yellow-900/20 opacity-0'}` })] }), showLabel && (_jsx("span", { className: "ml-2 text-sm font-medium", children: resolvedTheme === 'light' ? 'Dark' : 'Light' }))] }));
}
// Simple toggle button for quick theme switching
export function SimpleGlobalThemeToggle({ className = '' }) {
    return _jsx(GlobalThemeToggle, { className: className });
}
