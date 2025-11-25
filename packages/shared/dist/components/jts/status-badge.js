'use client';
import { jsx as _jsx } from "react/jsx-runtime";
import { cn } from '../../utils/cn';
import { statusColorMap } from '../../design/tokens';
export const StatusBadge = ({ status, size = 'sm', }) => {
    const { bg, text } = getStatusColors(status);
    const label = status.replace(/_/g, ' ');
    return (_jsx("span", { className: cn('inline-flex items-center rounded-full font-medium', size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm', bg, text), children: label }));
};
function getStatusColors(status) {
    return statusColorMap[status] || { bg: 'bg-gray-100', text: 'text-gray-700' };
}
