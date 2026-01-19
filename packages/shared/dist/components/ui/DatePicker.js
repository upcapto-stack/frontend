/**
 * Unified Date Picker Component
 * Consistent date picker across all modules
 */
'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React from 'react';
import { Calendar } from 'lucide-react';
import { Input } from './input';
import { Label } from './label';
import { cn } from '../../utils/cn';
export function DatePicker({ value, onChange, label, placeholder = 'Select date', required = false, disabled = false, min, max, className, error }) {
    const inputRef = React.useRef(null);
    const handleChange = (e) => {
        if (onChange) {
            onChange(e.target.value);
        }
    };
    const handleCalendarClick = () => {
        if (!disabled && inputRef.current) {
            if (typeof inputRef.current.showPicker === 'function') {
                inputRef.current.showPicker();
            }
            else {
                inputRef.current.focus();
            }
        }
    };
    return (_jsxs("div", { className: cn('space-y-2', className), children: [label && (_jsxs(Label, { className: "text-sm font-medium text-gray-700 dark:text-gray-300", children: [label, required && _jsx("span", { className: "text-red-500 ml-1", children: "*" })] })), _jsxs("div", { className: "relative", children: [_jsx(Calendar, { className: cn("absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 dark:text-gray-500", !disabled && "cursor-pointer hover:text-gray-600 dark:hover:text-gray-300"), onClick: handleCalendarClick }), _jsx(Input, { ref: inputRef, type: "date", value: value || '', onChange: handleChange, placeholder: placeholder, required: required, disabled: disabled, min: min, max: max, className: cn('pl-10 cursor-pointer date-input-light dark:date-input-dark', error && 'border-red-500 focus:border-red-500 focus:ring-red-500') })] }), error && (_jsx("p", { className: "text-sm text-red-500 dark:text-red-400", children: error }))] }));
}
