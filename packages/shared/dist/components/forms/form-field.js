'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Controller } from 'react-hook-form';
import { cn } from '../../utils/cn';
/**
 * TextField component with React Hook Form integration
 */
export function TextField({ control, name, label, description, required, className, ...props }) {
    return (_jsx(Controller, { control: control, name: name, render: ({ field, fieldState }) => (_jsxs("div", { className: "space-y-1.5", children: [_jsxs("label", { className: "text-sm font-medium text-gray-800", children: [label, required && _jsx("span", { className: "text-red-500 ml-1", children: "*" })] }), _jsx("input", { ...field, ...props, className: cn('block w-full rounded-md border px-3 py-2 text-sm', 'border-gray-300 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-etelios-primary focus-visible:ring-offset-1', fieldState.error && 'border-red-500 focus-visible:ring-red-500', className) }), description && !fieldState.error && (_jsx("p", { className: "text-xs text-gray-500", children: description })), fieldState.error && (_jsx("p", { className: "text-xs text-red-600", children: fieldState.error.message }))] })) }));
}
/**
 * TextareaField component with React Hook Form integration
 */
export function TextareaField({ control, name, label, description, required, className, ...props }) {
    return (_jsx(Controller, { control: control, name: name, render: ({ field, fieldState }) => (_jsxs("div", { className: "space-y-1.5", children: [_jsxs("label", { className: "text-sm font-medium text-gray-800", children: [label, required && _jsx("span", { className: "text-red-500 ml-1", children: "*" })] }), _jsx("textarea", { ...field, ...props, className: cn('block w-full rounded-md border px-3 py-2 text-sm', 'border-gray-300 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-etelios-primary focus-visible:ring-offset-1', 'min-h-[80px] resize-y', fieldState.error && 'border-red-500 focus-visible:ring-red-500', className) }), description && !fieldState.error && (_jsx("p", { className: "text-xs text-gray-500", children: description })), fieldState.error && (_jsx("p", { className: "text-xs text-red-600", children: fieldState.error.message }))] })) }));
}
