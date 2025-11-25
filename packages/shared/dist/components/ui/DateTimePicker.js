/**
 * Unified DateTime Picker Component
 * Combines date and time pickers
 */
'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { DatePicker } from './DatePicker';
import { TimePicker } from './TimePicker';
import { cn } from '../../utils/cn';
export function DateTimePicker({ dateValue, timeValue, onDateChange, onTimeChange, label, required = false, disabled = false, dateMin, dateMax, timeMin, timeMax, className, error, dateError, timeError }) {
    return (_jsxs("div", { className: cn('space-y-4', className), children: [label && (_jsxs("div", { className: "text-sm font-medium text-gray-700 dark:text-gray-300", children: [label, required && _jsx("span", { className: "text-red-500 ml-1", children: "*" })] })), error && (_jsx("p", { className: "text-sm text-red-500 dark:text-red-400", children: error })), _jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [_jsx(DatePicker, { value: dateValue, onChange: onDateChange, label: "Date", required: required, disabled: disabled, min: dateMin, max: dateMax, error: dateError }), _jsx(TimePicker, { value: timeValue, onChange: onTimeChange, label: "Time", required: required, disabled: disabled, min: timeMin, max: timeMax, error: timeError })] })] }));
}
