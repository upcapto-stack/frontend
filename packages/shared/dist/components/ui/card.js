'use client';
import { jsx as _jsx } from "react/jsx-runtime";
import * as React from 'react';
import { cn } from '../../utils/cn';
export const Card = React.forwardRef(({ className, variant = 'default', ...props }, ref) => (_jsx("div", { ref: ref, className: cn('rounded-xl border bg-white text-gray-900', variant === 'default' && 'shadow-sm', variant === 'interactive' &&
        'hover:shadow-md hover:-translate-y-[1px] transition-all cursor-pointer', className), ...props })));
Card.displayName = 'Card';
export const CardHeader = React.forwardRef(({ className, ...props }, ref) => (_jsx("div", { className: cn('border-b px-4 py-3', className), ref: ref, ...props })));
CardHeader.displayName = 'CardHeader';
export const CardTitle = React.forwardRef(({ className, ...props }, ref) => (_jsx("h3", { className: cn('text-base font-semibold', className), ref: ref, ...props })));
CardTitle.displayName = 'CardTitle';
export const CardDescription = React.forwardRef(({ className, ...props }, ref) => (_jsx("p", { ref: ref, className: cn('text-sm text-gray-500', className), ...props })));
CardDescription.displayName = 'CardDescription';
export const CardContent = React.forwardRef(({ className, ...props }, ref) => (_jsx("div", { className: cn('px-4 py-3', className), ref: ref, ...props })));
CardContent.displayName = 'CardContent';
export const CardFooter = React.forwardRef(({ className, ...props }, ref) => (_jsx("div", { className: cn('border-t px-4 py-3', className), ref: ref, ...props })));
CardFooter.displayName = 'CardFooter';
