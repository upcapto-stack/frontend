'use client';
import { jsx as _jsx } from "react/jsx-runtime";
export const PageTransition = ({ children, className = '', }) => {
    return (_jsx("main", { className: `h-full w-full animate-fade-in ${className}`, style: {
            animation: 'fadeIn 0.18s ease-out',
        }, children: children }));
};
