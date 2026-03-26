'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { flexRender, getCoreRowModel, useReactTable, } from '@tanstack/react-table';
import { cn } from '../../utils/cn';
import { StatusBadge } from './status-badge';
import { Badge } from '../ui/badge';
import { SLAChip } from './sla-indicator';
/**
 * Priority Badge component
 */
const PriorityBadge = ({ priority, }) => {
    const colors = {
        CRITICAL: 'bg-red-100 text-red-800',
        HIGH: 'bg-orange-100 text-orange-800',
        MEDIUM: 'bg-yellow-100 text-yellow-800',
        LOW: 'bg-gray-100 text-gray-800',
    };
    return (_jsx("span", { className: cn('inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium', colors[priority]), children: priority }));
};
/**
 * Format relative time (e.g., "2h ago", "in 3d")
 */
function formatRelativeTime(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = date.getTime() - now.getTime();
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    if (Math.abs(diffMins) < 60) {
        return diffMins >= 0 ? `in ${diffMins}m` : `${Math.abs(diffMins)}m ago`;
    }
    if (Math.abs(diffHours) < 24) {
        return diffHours >= 0 ? `in ${diffHours}h` : `${Math.abs(diffHours)}h ago`;
    }
    return diffDays >= 0 ? `in ${diffDays}d` : `${Math.abs(diffDays)}d ago`;
}
/**
 * Table Skeleton component for loading state
 */
const TableSkeleton = ({ rows = 5 }) => {
    return (_jsx("div", { className: "overflow-hidden rounded-xl border bg-white", children: _jsxs("table", { className: "w-full table-fixed border-collapse text-sm", children: [_jsx("thead", { className: "bg-gray-50", children: _jsx("tr", { children: [1, 2, 3, 4].map((i) => (_jsx("th", { className: "px-4 py-2 text-left text-xs font-semibold text-gray-600", children: _jsx("div", { className: "h-4 w-24 bg-gray-200 rounded animate-pulse" }) }, i))) }) }), _jsx("tbody", { children: Array.from({ length: rows }).map((_, i) => (_jsx("tr", { className: "border-t", children: [1, 2, 3, 4].map((j) => (_jsx("td", { className: "px-4 py-3", children: _jsx("div", { className: "h-4 w-full bg-gray-100 rounded animate-pulse" }) }, j))) }, i))) })] }) }));
};
/**
 * Default columns for TaskTable
 */
const defaultColumns = [
    {
        accessorKey: 'title',
        header: 'Task',
        cell: ({ row }) => {
            return (_jsxs("div", { className: "space-y-1", children: [_jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [_jsx(PriorityBadge, { priority: row.original.priority }), _jsx("span", { className: "font-medium", children: row.original.title }), row.original.isBlocked && (_jsx(Badge, { variant: "outline", className: "text-[10px] px-1.5 py-0", children: "Blocked" })), typeof row.original.escalationLevel === 'number' && row.original.escalationLevel > 0 && (_jsxs(Badge, { variant: "secondary", className: "text-[10px] px-1.5 py-0", children: ["Esc. ", row.original.escalationLevel] }))] }), _jsx("div", { className: "text-xs text-gray-500", children: row.original.taskCode ?? `ID: ${row.original.id.slice(0, 8)}…` })] }));
        },
    },
    {
        accessorKey: 'status',
        header: 'Status',
        cell: ({ row }) => _jsx(StatusBadge, { status: row.original.status }),
    },
    {
        accessorKey: 'dueAt',
        header: 'Due',
        cell: ({ getValue, row }) => {
            const due = getValue();
            const overdue = !['COMPLETED', 'DONE', 'CANCELLED', 'ARCHIVED', 'REJECTED'].includes(row.original.status) &&
                !Number.isNaN(new Date(due).getTime()) &&
                new Date(due).getTime() < Date.now();
            return (_jsx("span", { className: cn('text-sm', overdue && 'font-medium text-red-600'), children: formatRelativeTime(due) }));
        },
    },
    {
        accessorKey: 'slaStatus',
        header: 'SLA',
        cell: ({ row }) => _jsx(SLAChip, { status: row.original.slaStatus }),
    },
];
/**
 * TaskTable component using TanStack Table
 *
 * @example
 * ```tsx
 * <TaskTable
 *   data={tasks}
 *   isLoading={loading}
 *   onRowClick={(id) => router.push(`/tasks/${id}`)}
 * />
 * ```
 */
export const TaskTable = ({ data, isLoading, onRowClick, }) => {
    const table = useReactTable({
        data,
        columns: defaultColumns,
        getCoreRowModel: getCoreRowModel(),
    });
    if (isLoading) {
        return _jsx(TableSkeleton, { rows: 5 });
    }
    return (_jsx("div", { className: "overflow-hidden rounded-xl border bg-white", children: _jsxs("table", { className: "w-full table-fixed border-collapse text-sm", children: [_jsx("thead", { className: "bg-gray-50", children: table.getHeaderGroups().map((headerGroup) => (_jsx("tr", { children: headerGroup.headers.map((header) => (_jsx("th", { className: "px-4 py-2 text-left text-xs font-semibold text-gray-600", children: flexRender(header.column.columnDef.header, header.getContext()) }, header.id))) }, headerGroup.id))) }), _jsx("tbody", { children: table.getRowModel().rows.length === 0 ? (_jsx("tr", { children: _jsx("td", { colSpan: defaultColumns.length, className: "px-4 py-6 text-center text-gray-500", children: "No tasks found." }) })) : (table.getRowModel().rows.map((row) => (_jsx("tr", { className: cn('border-t hover:bg-gray-50 cursor-pointer transition-colors'), onClick: () => onRowClick?.(row.original.id), children: row.getVisibleCells().map((cell) => (_jsx("td", { className: "px-4 py-3 align-top", children: flexRender(cell.column.columnDef.cell, cell.getContext()) }, cell.id))) }, row.id)))) })] }) }));
};
