'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from 'react';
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
        CRITICAL: 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-200',
        HIGH: 'bg-orange-100 text-orange-800 dark:bg-orange-900/50 dark:text-orange-200',
        MEDIUM: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-200',
        LOW: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-100',
    };
    return (_jsx("span", { className: cn('inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium', colors[priority]), children: priority }));
};
/**
 * Format relative time (e.g., "2h ago", "in 3d")
 */
function formatRelativeTime(dateString) {
    if (dateString == null || String(dateString).trim() === '') {
        return '—';
    }
    const date = new Date(dateString);
    if (Number.isNaN(date.getTime())) {
        return '—';
    }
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
    return (_jsx("div", { className: "overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-900", children: _jsxs("table", { className: "w-full table-fixed border-collapse text-sm", children: [_jsx("thead", { className: "bg-gray-50 dark:bg-gray-800/60", children: _jsx("tr", { children: [1, 2, 3, 4].map((i) => (_jsx("th", { className: "px-4 py-2 text-left text-xs font-semibold text-gray-600 dark:text-gray-300", children: _jsx("div", { className: "h-4 w-24 rounded bg-gray-200 dark:bg-gray-700 animate-pulse" }) }, i))) }) }), _jsx("tbody", { children: Array.from({ length: rows }).map((_, i) => (_jsx("tr", { className: "border-t border-gray-200 dark:border-gray-800", children: [1, 2, 3, 4].map((j) => (_jsx("td", { className: "px-4 py-3", children: _jsx("div", { className: "h-4 w-full rounded bg-gray-100 dark:bg-gray-800 animate-pulse" }) }, j))) }, i))) })] }) }));
};
/**
 * Default columns for TaskTable
 */
const defaultColumns = [
    {
        accessorKey: 'title',
        header: 'Task',
        cell: ({ row }) => {
            return (_jsxs("div", { className: "space-y-1", children: [_jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [_jsx(PriorityBadge, { priority: row.original.priority }), _jsx("span", { className: "font-medium text-gray-900 dark:text-gray-100", children: row.original.title }), row.original.isBlocked && (_jsx(Badge, { variant: "outline", className: "text-[10px] px-1.5 py-0", children: "Blocked" })), typeof row.original.escalationLevel === 'number' && row.original.escalationLevel > 0 && (_jsxs(Badge, { variant: "secondary", className: "text-[10px] px-1.5 py-0", children: ["Esc. ", row.original.escalationLevel] }))] }), _jsx("div", { className: "text-xs text-gray-500 dark:text-gray-300", children: row.original.taskCode ?? `ID: ${row.original.id.slice(0, 8)}…` })] }));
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
            const dueMs = due && String(due).trim() ? new Date(due).getTime() : Number.NaN;
            const hasDue = !Number.isNaN(dueMs);
            const overdue = hasDue &&
                !['COMPLETED', 'DONE', 'CANCELLED', 'ARCHIVED', 'REJECTED'].includes(row.original.status) &&
                dueMs < Date.now();
            return (_jsx("span", { className: cn('text-sm text-gray-700 dark:text-gray-200', overdue && 'font-medium text-red-600 dark:text-red-300'), children: formatRelativeTime(due ?? '') }));
        },
    },
    {
        accessorKey: 'slaStatus',
        header: 'SLA',
        cell: ({ row }) => _jsx(SLAChip, { status: row.original.slaStatus }),
    },
];
const assigneeReviewerColumns = [
    {
        id: 'assignee',
        header: 'Assignee',
        cell: ({ row }) => (_jsx("span", { className: "block max-w-[160px] truncate text-sm text-gray-700 dark:text-gray-200", title: row.original.assigneeLabel, children: row.original.assigneeLabel?.trim() ? row.original.assigneeLabel : '—' })),
    },
    {
        id: 'reviewer',
        header: 'Reviewer',
        cell: ({ row }) => (_jsx("span", { className: "block max-w-[160px] truncate text-sm text-gray-700 dark:text-gray-200", title: row.original.reviewerLabel, children: row.original.reviewerLabel?.trim() ? row.original.reviewerLabel : '—' })),
    },
];
function buildTaskTableColumns(showAssigneeReviewer) {
    if (!showAssigneeReviewer)
        return defaultColumns;
    const [taskCol, ...rest] = defaultColumns;
    return [taskCol, ...assigneeReviewerColumns, ...rest];
}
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
export const TaskTable = ({ data, isLoading, onRowClick, showAssigneeReviewer = false, }) => {
    const columns = React.useMemo(() => buildTaskTableColumns(showAssigneeReviewer), [showAssigneeReviewer]);
    const table = useReactTable({
        data,
        columns,
        getCoreRowModel: getCoreRowModel(),
    });
    if (isLoading) {
        return _jsx(TableSkeleton, { rows: 5 });
    }
    return (_jsx("div", { className: "overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-900", children: _jsxs("table", { className: "w-full table-fixed border-collapse text-sm", children: [_jsx("thead", { className: "bg-gray-50 dark:bg-gray-800/60", children: table.getHeaderGroups().map((headerGroup) => (_jsx("tr", { children: headerGroup.headers.map((header) => (_jsx("th", { className: "px-4 py-2 text-left text-xs font-semibold text-gray-600 dark:text-gray-300", children: flexRender(header.column.columnDef.header, header.getContext()) }, header.id))) }, headerGroup.id))) }), _jsx("tbody", { children: table.getRowModel().rows.length === 0 ? (_jsx("tr", { children: _jsx("td", { colSpan: columns.length, className: "px-4 py-6 text-center text-gray-500 dark:text-gray-400", children: "No tasks found." }) })) : (table.getRowModel().rows.map((row) => (_jsx("tr", { className: cn('cursor-pointer border-t border-gray-200 transition-colors hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-800/40'), onClick: () => onRowClick?.(row.original.id), children: row.getVisibleCells().map((cell) => (_jsx("td", { className: "px-4 py-3 align-top text-gray-900 dark:text-gray-100", children: flexRender(cell.column.columnDef.cell, cell.getContext()) }, cell.id))) }, row.id)))) })] }) }));
};
