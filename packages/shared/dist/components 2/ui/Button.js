'use client';
import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import React from 'react';
const Button = React.forwardRef(({ className = '', variant = 'default', size = 'default', asChild = false, leftIcon, rightIcon, fullWidth = false, loading = false, children, ...props }, ref) => {
    const baseClasses = 'inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-opacity-50 disabled:pointer-events-none disabled:opacity-50 hover:scale-105';
    const variantClasses = {
        default: 'glass-button bg-primary text-white hover:bg-primary/90 border border-primary/20 shadow-lg',
        destructive: 'glass-button bg-red-400 text-white hover:bg-red-600 border border-red-500/20 shadow-lg',
        outline: 'glass-button border border-gray-300 bg-white hover:bg-gray-50 hover:text-gray-900 shadow-md',
        secondary: 'glass-button bg-gray-100 text-gray-900 hover:bg-gray-200 border border-gray-200 shadow-md',
        ghost: 'glass-button hover:bg-gray-100 hover:text-gray-900',
        link: 'text-primary underline-offset-4 hover:underline',
        glass: 'glass-button bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 shadow-lg'
    };
    const sizeClasses = {
        default: 'h-10 px-4 py-2',
        sm: 'h-8 px-3 text-xs',
        lg: 'h-12 px-6 text-base',
        icon: 'h-10 w-10'
    };
    const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${fullWidth ? 'w-full' : ''} ${className}`;
    return (_jsx("button", { className: classes, ref: ref, disabled: loading || props.disabled, ...props, children: loading ? (_jsxs(_Fragment, { children: [_jsx("div", { className: "animate-spin rounded-full h-4 w-4 border-b-2 border-current mr-2" }), "Loading..."] })) : (_jsxs(_Fragment, { children: [leftIcon && _jsx("span", { className: "mr-2 flex items-center", children: leftIcon }), children, rightIcon && _jsx("span", { className: "ml-2 flex items-center", children: rightIcon })] })) }));
});
Button.displayName = 'Button';
export { Button };
